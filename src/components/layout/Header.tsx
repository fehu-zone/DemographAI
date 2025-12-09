"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAVIGATION } from "@/lib/data/navigation";

export function Header() {
    const pathname = usePathname();
    const isAboutPage = pathname === '/about';

    return (
        <header className={cn(
            "z-50 flex items-center justify-between px-4 md:px-16 pt-6 pb-6 bg-transparent pointer-events-none transition-all duration-300",
            isAboutPage
                ? "absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1920px]"
                : "fixed top-0 left-0 w-full"
        )}>
            {/* Logo Component */}
            <Logo variant="icon" className="pointer-events-auto" />

            <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-8 text-sm font-medium text-gray-200 pointer-events-auto">
                {NAVIGATION.map((nav) => (
                    <Link
                        key={nav.href}
                        href={nav.href}
                        className="hover:text-white transition-colors"
                    >
                        {nav.label}
                    </Link>
                ))}
            </nav>

            <LanguageSelector />
        </header>
    );
}
