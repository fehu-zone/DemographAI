"use client";

import { useUIStore } from "@/stores/useUIStore";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export function BackgroundCanvas() {
    const { isSearchFocused, viewMode, isAnalysisStreaming } = useUIStore();
    const pathname = usePathname();
    const isResourcesPage = pathname === '/resources';

    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Base Background */}
            <div className="absolute inset-0 bg-[#020405]" />

            {/* Gradient Blobs */}
            <div className="absolute inset-0 w-full h-full">
                {/* 
                   Teal Blob (Bottom Right / Center)
                   - Home & Normal: Bottom Right
                   - Home & Focused: Centers and expands (Fog Flow)
                   - Analysis: Fades out or moves to specific position
                   - Resources: Hidden
                */}
                <div
                    className={cn(
                        "absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-cyan/20 rounded-full blur-[120px] transition-all duration-1000 ease-[cubic-bezier(0.25,0.4,0.25,1)]",
                        viewMode === 'home' && isSearchFocused && "bottom-1/2 right-1/2 translate-x-1/2 translate-y-1/2 w-[800px] h-[800px] opacity-40 animate-fog-flow",
                        viewMode === 'analysis' && "opacity-40 bottom-[-10%] right-[-5%]",
                        isResourcesPage && "opacity-0"
                    )}
                />

                {/* 
                   Blue Blob (Top Left / Center)
                   - Home & Normal: Top Left
                   - Home & Focused: Centers and expands
                   - Analysis: Fades out
                */}
                <div
                    className={cn(
                        "absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-blue/20 rounded-full blur-[100px] transition-all duration-1000 ease-[cubic-bezier(0.25,0.4,0.25,1)]",
                        viewMode === 'home' && isSearchFocused && "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] opacity-30 animate-fog-flow",
                        viewMode === 'analysis' && "opacity-30 top-[-5%] left-[-5%]",
                        isAnalysisStreaming && "animate-pulse-slow duration-3000" // Adding a slow pulse/movement
                    )}
                />
            </div>

            {/* Grid Overlay (Optional, consistent texture) */}
            <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
        </div>
    );
}
