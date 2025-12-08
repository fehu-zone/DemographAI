"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Search, Check } from "lucide-react";
import { countries } from "@/lib/countries";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export interface CountrySelectorProps {
    onOpenChange?: (isOpen: boolean) => void;
    defaultOpen?: boolean;
    className?: string;
    variant?: 'dropdown' | 'inline';
}

export function CountrySelector({ onOpenChange, defaultOpen = false, className, variant = 'dropdown' }: CountrySelectorProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const [search, setSearch] = useState("");
    const [selectedCode, setSelectedCode] = useState<string | null>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const filteredCountries = countries.filter((country) =>
        country.name.toLowerCase().includes(search.toLowerCase())
    );

    const toggleOpen = (newState: boolean) => {
        setIsOpen(newState);
        onOpenChange?.(newState);
    };

    useEffect(() => {
        function handleGlobalClick(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                if (isOpen && variant === 'dropdown') {
                    toggleOpen(false);
                }
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                if (isOpen) toggleOpen(false);
            }
        }

        document.addEventListener("mousedown", handleGlobalClick);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleGlobalClick);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, variant]);

    const handleSelect = (country: { name: string; iso2: string }) => {
        setSelectedCode(country.iso2);
        if (variant === 'dropdown') {
            toggleOpen(false);
        }
        setSearch("");
        // In inline mode, we likely want to navigate immediately upon selection
        if (variant === 'inline') {
            router.push(`/analysis/${country.iso2}`);
        }
    };

    const handleAnalyze = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent dropdown toggle
        if (selectedCountry) {
            router.push(`/analysis/${selectedCountry.iso2}`);
        }
    };

    const selectedCountry = countries.find((c) => c.iso2 === selectedCode);

    // INLINE VARIANT: Renders just the search and list
    if (variant === 'inline') {
        return (
            <div className={cn("w-full flex flex-col gap-4", className)}>
                {/* Search Input */}
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search country..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        autoFocus
                        className="w-full bg-[#1A1D24] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-base text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-brand-cyan/50 focus:bg-[#1A1D24] transition-all"
                    />
                </div>

                {/* Country List */}
                <div className="max-h-[400px] overflow-y-auto custom-scrollbar pr-2 space-y-1">
                    {filteredCountries.length > 0 ? (
                        filteredCountries.map((country) => (
                            <button
                                key={country.iso2}
                                onClick={() => handleSelect(country)}
                                className="w-full flex items-center justify-between px-4 py-3.5 rounded-lg text-left text-gray-400 hover:bg-white/5 hover:text-white transition-all group/item"
                            >
                                <span className={cn("transition-colors text-lg", selectedCode === country.iso2 && "text-brand-cyan")}>
                                    {country.name}
                                </span>
                                {selectedCode === country.iso2 && (
                                    <Check className="w-5 h-5 text-brand-cyan" />
                                )}
                            </button>
                        ))
                    ) : (
                        <div className="px-4 py-8 text-center text-gray-600 text-sm">
                            No countries found.
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // DROPDOWN VARIANT (Default)
    return (
        <div className={cn("relative w-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]", className)} ref={wrapperRef}>
            {/* Trigger Button */}
            {selectedCountry ? (
                // Selected State: Split Action Bar
                <div className={cn(
                    "w-full flex items-center p-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm transition-all animate-in fade-in zoom-in-95 duration-300",
                    isOpen && "bg-white/10 border-white/20"
                )}>
                    {/* Left: Change Country Trigger */}
                    <button
                        onClick={() => toggleOpen(!isOpen)}
                        className="flex-1 flex items-center justify-between px-6 py-2.5 text-left group/trigger hover:bg-white/5 rounded-full transition-colors"
                    >
                        <span className="text-white font-medium text-lg tracking-wide">{selectedCountry.name}</span>
                        <ChevronDown
                            className={cn(
                                "w-5 h-5 text-gray-400 group-hover/trigger:text-white transition-all duration-300 ml-4",
                                "transition-transform duration-300",
                                isOpen && "rotate-180 text-white"
                            )}
                        />
                    </button>

                    {/* Right: Analyze Button */}
                    <button
                        onClick={handleAnalyze}
                        className="ml-2 px-8 py-3.5 bg-brand-cyan/5 text-brand-cyan border border-brand-cyan/30 font-bold text-sm tracking-wider uppercase rounded-full transition-all duration-300 hover:bg-brand-cyan/10 hover:border-brand-cyan hover:tracking-[0.2em] hover:shadow-[0_0_20px_rgba(0,238,255,0.15)] active:scale-95"
                    >
                        Analyze
                    </button>
                </div>
            ) : (
                // Empty State: Standard Select Button
                <button
                    onClick={() => toggleOpen(!isOpen)}
                    className={cn(
                        "w-full flex items-center justify-between px-6 py-4 bg-white/5 border border-white/10 rounded-full text-gray-300 hover:bg-white/10 hover:border-white/20 transition-all group backdrop-blur-sm",
                        isOpen && "bg-white/10 border-white/20"
                    )}
                >
                    <div className="flex-1 text-left">
                        <span className="text-lg font-light">Select a Country to View the Analysis</span>
                    </div>

                    {/* Separator and Icon Wrapper */}
                    <div className="flex items-center gap-1.5 pl-4">
                        {/* Vertical Line Separator */}
                        <div className="h-8 w-[1px] bg-white/10 group-hover:bg-white/20 transition-colors" />

                        <ChevronDown
                            className={cn(
                                "w-5 h-5 text-gray-400 group-hover:text-white transition-all duration-300",
                                isOpen && "rotate-180 text-white"
                            )}
                        />
                    </div>
                </button>
            )}

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 p-2 bg-[#0A0C10]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    {/* Search Input */}
                    <div className="relative mb-2 px-2">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search country..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            autoFocus
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-brand-cyan/50 focus:bg-white/10 transition-all"
                        />
                    </div>

                    {/* Country List */}
                    <div className="max-h-[400px] overflow-y-auto custom-scrollbar px-2 pb-2 space-y-1">
                        {filteredCountries.length > 0 ? (
                            filteredCountries.map((country) => (
                                <button
                                    key={country.iso2}
                                    onClick={() => handleSelect(country)}
                                    className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-left text-gray-400 hover:bg-white/5 hover:text-white transition-all group/item"
                                >
                                    <span className={cn("transition-colors", selectedCode === country.iso2 && "text-brand-cyan")}>
                                        {country.name}
                                    </span>
                                    {selectedCode === country.iso2 && (
                                        <Check className="w-4 h-4 text-brand-cyan" />
                                    )}
                                </button>
                            ))
                        ) : (
                            <div className="px-4 py-8 text-center text-gray-600 text-sm">
                                No countries found.
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
