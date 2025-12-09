"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Header() {
    const pathname = usePathname();
    const isResourcesPage = pathname === '/resources';

    return (
        <header className={cn(
            "z-50 flex items-center justify-between px-4 md:px-16 pt-6 pb-6 bg-transparent pointer-events-none transition-all duration-300",
            isResourcesPage
                ? "absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1920px]"
                : "fixed top-0 left-0 w-full"
        )}>
            {/* Logo Component */}
            <Logo variant="icon" className="pointer-events-auto" />

            <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-8 text-sm font-medium text-gray-200 pointer-events-auto">
                <Link href="/" className="hover:text-white transition-colors">HOME</Link>
                <Link href="/open-source" className="hover:text-white transition-colors">OPEN SOURCE</Link>
                <Link href="/faq" className="hover:text-white transition-colors">FAQ</Link>
                {/* Renamed RESOURCES to ABOUT as requested */}
                <Link href="/resources" className="hover:text-white transition-colors">ABOUT</Link>
                <Link href="/sponsors" className="hover:text-white transition-colors">SPONSORS</Link>
                <Link href="/contact" className="hover:text-white transition-colors">CONTACT</Link>
            </nav>

            <LanguageSelector />
        </header>
    );
}
