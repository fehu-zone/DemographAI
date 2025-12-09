import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { sponsors } from '@/lib/data/sponsors';
import { PageTransition } from "@/components/layout/PageTransition";

export const metadata: Metadata = {
    title: 'Sponsors - Demograph AI',
    description: 'Our valued partners and sponsors who make open demographic data possible.',
};

export default function SponsorsPage() {
    return (
        <PageTransition>
            <div className="h-screen w-full bg-[#020405] relative overflow-hidden flex flex-col items-center justify-center font-sans selection:bg-brand-cyan/30 selection:text-white">
                {/* Background Glows (Subtler for this page) */}
                <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

                <div className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-[1600px] h-full flex flex-col items-center justify-center">
                    <div className="text-center mb-16">
                        <span className="text-gray-400 text-xs md:text-sm tracking-[0.2em] uppercase font-medium mb-4 block">
                            Supported By
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
                            Our <span className="text-brand-cyan">Sponsors</span>
                        </h1>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                            DemographAI is proudly supported by visionary partners who believe in the power of open demographic data.
                        </p>
                    </div>

                    {/* VISUAL NOTE for USER: 
                    Ensure your WebP logos are roughly 3:1 or 2:1 aspect ratio and have transparent backgrounds 
                    for the best "stone solid" look.
                */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-16 w-full max-w-4xl">
                        {sponsors.map((sponsor) => (
                            <Link
                                key={sponsor.id}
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
                        ))}
                    </div>

                    {/* Call to Action */}
                    <div className="text-center">
                        <p className="text-gray-500 mb-6 uppercase tracking-widest text-sm font-medium">Join our mission</p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border border-white/20 hover:border-brand-cyan/50 text-white rounded-full transition-all duration-300 hover:bg-brand-cyan/5 group"
                        >
                            <span className="font-medium">Become a Sponsor</span>
                            <svg className="w-4 h-4 text-brand-cyan transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}
