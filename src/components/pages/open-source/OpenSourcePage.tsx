"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TECHNOLOGIES } from "@/lib/data/technologies";
import { TechCard } from "@/components/ui/TechCard";
import { BackgroundGlow } from "@/components/ui/background-glow";

export function OpenSourcePage() {
    return (
        <div className="min-h-screen w-full bg-[#020405] relative overflow-hidden flex flex-col items-center justify-center pt-48 pb-24">
            <BackgroundGlow variant="top-center" />

            <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center">

                {/* Header - Removed nested animation to prevent double-fade */}
                <div className="text-center mb-12 flex flex-col items-center">
                    <span className="text-gray-400 text-xs md:text-sm tracking-[0.2em] uppercase font-medium mb-3">
                        Demograph's Public Codebase Overview
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
                        Community Driven Code
                    </h1>
                    <p className="text-gray-400 max-w-xl mx-auto text-lg font-light leading-relaxed">
                        Explore, review, and contribute to Demograph's open architecture.
                        Join us in building the future of population analytics.
                    </p>
                </div>

                {/* Tech Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4 md:gap-6 w-full max-w-7xl">
                    {TECHNOLOGIES.map((tech, i) => (
                        <TechCard
                            key={tech.name}
                            name={tech.name}
                            icon={tech.icon}
                            index={i}
                        />
                    ))}
                </div>

                {/* CTA Button - Removed nested animation */}
                <div className="mt-16">
                    <Button asChild variant="shiny" className="h-14 px-8 text-base tracking-wide">
                        <Link
                            href="https://github.com/your-repo/demograph-ai"
                            target="_blank"
                        >
                            <span>View Source Code</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </Button>
                </div>

            </div>
        </div>
    );
}
