import Link from "next/link";
import { ReactNode } from "react";

interface SocialIconProps {
    href: string;
    icon: ReactNode;
}

export function SocialIcon({ href, icon }: SocialIconProps) {
    return (
        <Link
            href={href}
            target="_blank"
            className="group relative w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/5 backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:scale-110"
        >
            {/* Backlight Glow (External) */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-brand-cyan/20 to-brand-blue/20 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 -z-10"></div>

            {/* Subtle Gradient Glow on Hover (Internal) */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/20 to-brand-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></div>

            {/* Icon */}
            <div className="relative z-10 text-gray-400 group-hover:text-white transition-colors duration-300">
                {icon}
            </div>
        </Link>
    );
}
