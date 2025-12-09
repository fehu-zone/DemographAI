"use client";

import Image from "next/image";
import Link from "next/link";
import { Sponsor } from "@/lib/data/sponsors";

interface SponsorCardProps {
    sponsor: Sponsor;
}

export function SponsorCard({ sponsor }: SponsorCardProps) {
    return (
        <Link
            href={`/sponsors/${sponsor.id}`}
            className="block group"
        >
            <div
                className="relative h-[200px] bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-center p-8 transition-all duration-500 ease-out group-hover:bg-white/[0.04] group-hover:border-white/10 group-hover:shadow-[0_10px_40px_-10px_rgba(6,182,212,0.1)] backdrop-blur-sm"
            >
                {/* Logo Container */}
                <div className="relative w-full h-full max-w-[80%] max-h-[70%] filter grayscale group-hover:grayscale-0 transition-all duration-500 ease-out transform group-hover:scale-105 opacity-50 group-hover:opacity-100 flex items-center justify-center">
                    <div className="relative w-full h-full">
                        <Image
                            src={sponsor.logo}
                            alt={sponsor.name}
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    </div>
                </div>
            </div>
        </Link>
    );
}
