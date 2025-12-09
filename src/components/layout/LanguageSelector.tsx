"use client";

import { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const languages = [
    { code: "EN", label: "ENGLISH" },
    { code: "TR", label: "TÜRKÇE" },
    { code: "DE", label: "DEUTSCH" },
    { code: "FR", label: "FRANÇAIS" },
];

export function LanguageSelector() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLang, setSelectedLang] = useState(languages[0]);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative pointer-events-auto" ref={dropdownRef}>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "flex items-center gap-2 text-sm font-medium transition-colors duration-300",
                    "text-gray-200 hover:text-white", // Matches Header nav links behavior
                    isOpen && "text-white"
                )}
            >
                <Globe className="w-5 h-5" />
                <span>{selectedLang.label}</span>
                <ChevronDown className={cn(
                    "w-4 h-4 transition-transform duration-300",
                    isOpen ? "rotate-180" : "rotate-0"
                )} />
            </button>

            {/* Dropdown Menu */}
            <div className={cn(
                "absolute right-0 mt-4 w-40 py-2 rounded-xl bg-[#0A0C10]/90 backdrop-blur-xl border border-white/10 shadow-2xl transform transition-all duration-200 origin-top-right z-50",
                isOpen
                    ? "opacity-100 scale-100 translate-y-0"
                    : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
            )}>
                {languages.map((lang) => (
                    <button
                        key={lang.code}
                        onClick={() => {
                            setSelectedLang(lang);
                            setIsOpen(false);
                        }}
                        className={cn(
                            "w-full px-4 py-2 text-xs font-medium text-left transition-colors duration-200",
                            selectedLang.code === lang.code
                                ? "text-brand-cyan bg-brand-cyan/5"
                                : "text-gray-400 hover:text-white hover:bg-white/5"
                        )}
                    >
                        {lang.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
