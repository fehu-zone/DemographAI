"use client";

import { Github, Linkedin, Globe } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CountrySelector } from "@/components/ui/CountrySelector";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Hero() {
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    return (
        <section className="relative flex flex-col items-center justify-center min-h-screen w-full overflow-hidden transition-colors duration-700">
            {/* Background Glow Effects */}
            <div className={cn(
                "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none transition-all duration-1000 ease-in-out",
                isSearchFocused && "animate-fog-flow opacity-60 scale-125 translate-x-12 duration-2000"
            )}></div>
            <div className={cn(
                "absolute top-1/2 left-[-10%] -translate-y-1/2 w-[900px] h-[900px] bg-brand-cyan/20 rounded-full blur-[128px] pointer-events-none transition-all duration-1000 ease-in-out",
                isSearchFocused && "animate-fog-flow opacity-70 translate-x-[20%] scale-110 animation-delay-2000 duration-2000"
            )}></div>

            <div className="relative z-10 flex flex-col items-center text-center gap-6 max-w-4xl px-4 w-full">
                {/* Text Content Wrapper */}
                <div className={cn(
                    "flex flex-col items-center gap-6 md:gap-8 mb-4 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
                    isSearchFocused ? "opacity-0 -translate-y-10 pointer-events-none scale-95 blur-sm" : "opacity-100 translate-y-0 blur-0"
                )}>
                    <h2 className="text-xs md:text-sm text-gray-300 font-medium tracking-[0.2em] uppercase leading-tight">
                        Real-time global population analytics powered by modern data models
                    </h2>
                    <h1 className="relative text-5xl md:text-6xl font-bold text-white tracking-tighter leading-tight drop-shadow-[0_0_25px_rgba(255,255,255,0.15)]">
                        Global Population Metrics
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 font-light tracking-wide leading-relaxed max-w-2xl">
                        Population trends, age structure, migration flows, and growth forecasts. All in one clean, data-driven platform.
                    </p>
                </div>

                {/* Country Selector Container */}
                <div className={cn(
                    "mt-12 w-full max-w-xl transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
                    isSearchFocused && "-translate-y-[35vh] max-w-4xl z-50"
                )}>
                    <CountrySelector onOpenChange={setIsSearchFocused} />
                </div>
            </div>

            {/* Social Links */}
            <div className={cn(
                "absolute bottom-24 flex gap-8 transition-all duration-700 delay-100",
                isSearchFocused ? "opacity-0 translate-y-10 pointer-events-none" : "opacity-100 translate-y-0"
            )}>
                <SocialIcon
                    href="https://github.com/fehu-zone/DemographAI"
                    icon={<Github className="w-5 h-5" />}
                />
                <SocialIcon
                    href="https://www.linkedin.com/in/ahmetkaradas/"
                    icon={<Linkedin className="w-5 h-5" />}
                />
                <SocialIcon
                    href="https://ahmetkaradas.site/"
                    icon={<Globe className="w-5 h-5" />}
                />
            </div>
        </section>
    );
}
