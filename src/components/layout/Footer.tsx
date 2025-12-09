"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Footer() {
    const pathname = usePathname();
    const isResourcesPage = pathname === '/resources';

    return (
        <footer className={cn(
            "py-6 text-center text-xs text-gray-500 z-50 selection:bg-brand-cyan selection:text-white pointer-events-none",
            isResourcesPage ? "w-full relative" : "fixed bottom-0 left-0 right-0"
        )}>
            <p className="pointer-events-auto">
                © 2025 Designed & Powered by Ahmet Karadaş | These analyses are based on estimated data, may contain errors, and are provided for informational purposes only.
            </p>
        </footer>
    );
}
