"use client";

import { cn } from "@/lib/utils";

interface BackgroundGlowProps {
    className?: string;
    variant?: "top-center" | "center" | "left-side" | "subtle";
}

export function BackgroundGlow({ className, variant = "top-center" }: BackgroundGlowProps) {
    return (
        <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
            {variant === "top-center" && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-cyan/5 rounded-full blur-[120px]" />
            )}

            {variant === "subtle" && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-cyan/5 rounded-full blur-[120px]" />
            )}

            {variant === "center" && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] md:w-[1200px] h-[500px] bg-brand-cyan/[0.04] rounded-full blur-[120px]" />
            )}

            {/* Add more specific ad-hoc style support via children or className override if needed, 
                 but variants cover the 3 main cases seen in the codebase. */}
        </div>
    );
}
