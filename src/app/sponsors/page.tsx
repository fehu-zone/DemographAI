import { Metadata } from 'next';
import Link from 'next/link';
import { sponsors } from '@/lib/data/sponsors';
import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { SponsorCard } from "@/components/ui/sponsor-card";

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
                            <SponsorCard key={sponsor.id} sponsor={sponsor} />
                        ))}
                    </div>

                    {/* Call to Action */}
                    <div className="text-center">
                        <p className="text-gray-500 mb-6 uppercase tracking-widest text-sm font-medium">Join our mission</p>
                        <Button asChild variant="glow" className="h-14 px-8 text-base">
                            <Link href="/contact">
                                <span className="font-medium">Become a Sponsor</span>
                                <svg className="w-4 h-4 text-brand-cyan transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}
