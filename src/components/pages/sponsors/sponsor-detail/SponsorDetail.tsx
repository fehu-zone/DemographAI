import Link from 'next/link';
import Image from 'next/image';
import { Sponsor } from '@/lib/data/sponsors';
import { ChevronLeft, ExternalLink } from 'lucide-react';

interface SponsorDetailProps {
    sponsor: Sponsor;
}

export function SponsorDetail({ sponsor }: SponsorDetailProps) {
    return (
        <div className="h-screen w-full bg-[#070606] relative overflow-hidden flex flex-col items-center justify-center font-sans selection:bg-brand-cyan/30 selection:text-white pointer-events-auto">

            {/* 1. Background Design */}
            {/* Base Noise */}
            <div className="fixed inset-0 z-0 opacity-[0.04] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("/assets/noise.png")' }}></div>

            {/* Minimal Grid - Ultra Low Opacity */}
            <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
                    backgroundSize: '100px 100px'
                }}
            />

            {/* Subtle Ambient Light (Boosted for more visibility) */}
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[90vw] h-[600px] bg-brand-cyan/[0.04] blur-[150px] pointer-events-none rounded-full" />


            <div className="container mx-auto px-6 relative z-10 w-full max-w-6xl h-full flex flex-col justify-center">

                {/* 2. Page-Level Back Navigation (GitHub Settings Style) */}
                <div className="w-full flex justify-start mb-6">
                    <Link
                        href="/sponsors"
                        className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-gray-500 hover:text-white hover:bg-white/5 transition-all duration-200"
                    >
                        <ChevronLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                        <span className="font-medium tracking-wide">Back to Sponsors</span>
                    </Link>
                </div>

                {/* 4. Content Card - Premium Box (Demographics Style) */}
                {/* No BG Change on Hover, just subtle border brighten */}
                <article className="w-full bg-[#0A0C10]/40 border border-white/5 rounded-[32px] p-10 md:p-14 relative overflow-hidden transition-all duration-700 hover:border-white/10 hover:shadow-[0_20px_80px_-20px_rgba(0,0,0,0.7)] group">

                    {/* Stronger, Refined Top Gradient (Spotlight Effect) */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-brand-cyan/60 to-transparent shadow-[0_0_20px_rgba(0,238,255,0.5)] blur-[0.5px] group-hover:w-full transition-all duration-1000" />

                    {/* 3. Logo Inside Card - Large & Centered */}
                    <div className="w-full flex flex-col items-center mb-10">
                        {/* Wrapper for Logo Hover Effect */}
                        <div className="relative w-[280px] h-[140px] md:w-[380px] md:h-[180px] mb-6 transition-transform duration-700 hover:scale-105">
                            <Image
                                src={sponsor.logo}
                                alt={sponsor.name}
                                fill
                                className="object-contain filter brightness-0 invert opacity-90 hover:opacity-100 transition-all duration-500 hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                                priority
                            />
                        </div>
                        {/* Minimal Tagline / Description from sponsor object */}
                        <p className="text-gray-500 font-light text-sm tracking-[0.2em] uppercase text-center border-t border-white/5 pt-6 px-10">
                            {sponsor.description}
                        </p>
                    </div>

                    {/* 5. Text Layout */}
                    <div className="flex flex-col items-center">
                        <h1 className="sr-only">{sponsor.name}</h1> {/* Semantic H1, hidden visually since logo is huge */}

                        <div className="prose prose-invert prose-lg max-w-[720px] text-gray-400 font-light leading-relaxed text-center">
                            <p>{sponsor.longDescription}</p>
                        </div>

                        {/* 6. Footer & CTA */}
                        <div className="w-full mt-12 pt-8 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-8">

                            {/* Status */}
                            <div className="flex flex-col items-center md:items-start gap-1">
                                <span className="text-[10px] uppercase tracking-[0.15em] text-gray-600">Current Status</span>
                                <span className="text-white/80 font-medium tracking-wide flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
                                    Active Partner
                                </span>
                            </div>

                            {/* Visit Website Button - Premium Outline */}
                            <a
                                href={sponsor.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-4 px-8 py-3 rounded-full border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300"
                            >
                                <span className="text-sm font-medium tracking-wide text-gray-300 group-hover:text-white transition-colors">Visit Website</span>
                                <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                            </a>
                        </div>
                    </div>
                </article>

            </div>
        </div>
    );
}
