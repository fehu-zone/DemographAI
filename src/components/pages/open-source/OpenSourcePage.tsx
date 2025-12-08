"use client";

import { motion } from "framer-motion";
import { BrandIcons } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const TECHNOLOGIES = [
    { name: "Next.js", icon: BrandIcons.NextJS, category: "Frontend" },
    { name: "React", icon: BrandIcons.React, category: "Core" },
    { name: "Tailwind CSS", icon: BrandIcons.Tailwind, category: "Styling" },
    { name: "Shadcn UI", icon: BrandIcons.Shadcn, category: "UI Lib" },
    { name: "TypeScript", icon: BrandIcons.TypeScript, category: "Language" },
    { name: "TanStack Query", icon: BrandIcons.TanStackQuery, category: "State" },
    { name: "Node.js", icon: BrandIcons.NodeJS, category: "Runtime" },
    { name: "PostgreSQL", icon: BrandIcons.Postgres, category: "Database" },
    { name: "Prisma", icon: BrandIcons.Prisma, category: "ORM" },
    { name: "Redis", icon: BrandIcons.Redis, category: "Cache" },
    { name: "BullMQ", icon: BrandIcons.BullMQ, category: "Queue" },
    { name: "Puppeteer", icon: BrandIcons.Puppeteer, category: "Scraper" },
    { name: "Cheerio", icon: BrandIcons.Cheerio, category: "Parser" },
    { name: "Docker", icon: BrandIcons.Docker, category: "Deploy" },
];

export function OpenSourcePage() {
    return (
        <div className="min-h-screen w-full bg-[#020405] relative overflow-hidden flex flex-col items-center justify-center pt-48 pb-24">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 flex flex-col items-center"
                >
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
                </motion.div>

                {/* Tech Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4 md:gap-6 w-full max-w-7xl">
                    {TECHNOLOGIES.map((tech, i) => (
                        <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: i * 0.05 }}
                            whileHover={{ y: -5 }}
                            className="group relative aspect-square flex flex-col items-center justify-center bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm cursor-pointer hover:bg-white/10 hover:border-brand-cyan/30 transition-all duration-300"
                        >
                            <tech.icon className="w-16 h-16 md:w-24 md:h-24 text-gray-400 group-hover:text-white transition-colors duration-300 mb-6 stroke-[1.5]" />
                            <span className="text-gray-500 group-hover:text-brand-cyan text-sm md:text-base font-medium tracking-wider uppercase transition-colors duration-300">
                                {tech.name}
                            </span>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="mt-16"
                >
                    <Link
                        href="https://github.com/your-repo/demograph-ai" // Replace with actual repo
                        target="_blank"
                        className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/15 border border-white/10 rounded-full text-white font-medium tracking-wide transition-all duration-300 hover:scale-105"
                    >
                        <span>Visit Open Source Code</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

            </div>
        </div>
    );
}
