import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { sponsors } from '@/lib/data/sponsors';
import { ChevronLeft, ExternalLink } from 'lucide-react';

interface Props {
    params: Promise<{
        slug: string;
    }>;
}

// Generate Metadata dynamically
export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const resolvedParams = await params;
    const sponsor = sponsors.find((s) => s.id === resolvedParams.slug);
    if (!sponsor) return { title: 'Sponsor Not Found' };

    return {
        title: `${sponsor.name} - Demograph AI Sponsor`,
        description: `Learn how ${sponsor.name} supports open demographic data.`,
    };
}

// Ensure static params are generated for known sponsors
export async function generateStaticParams() {
    return sponsors.map((sponsor) => ({
        slug: sponsor.id,
    }));
}

export default async function SponsorDetailPage({ params }: Props) {
    const resolvedParams = await params;
    const sponsor = sponsors.find((s) => s.id === resolvedParams.slug);

    if (!sponsor) {
        notFound();
    }

    return (
        <div className="min-h-screen w-full bg-[#020405] relative overflow-hidden flex flex-col items-center">
            {/* Ambient Background Glows */}
            <div className="fixed top-[-20%] left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-brand-cyan/5 rounded-full blur-[150px] pointer-events-none" />
            <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 pt-32 pb-20 relative z-10 w-full max-w-4xl">

                {/* Back Navigation */}
                <Link
                    href="/sponsors"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-12 group"
                >
                    <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm uppercase tracking-widest font-medium">Back to Sponsors</span>
                </Link>

                {/* Hero / Logo Section */}
                <div className="relative w-full aspect-[2/1] md:aspect-[3/1] flex items-center justify-center mb-16">
                    {/* Glowing Backdrop behind Logo */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-cyan/10 to-transparent blur-3xl opacity-50" />

                    <div className="relative w-[300px] md:w-[400px] h-full">
                        <Image
                            src={sponsor.logo}
                            alt={sponsor.name}
                            fill
                            className="object-contain filter drop-shadow-[0_0_30px_rgba(6,182,212,0.2)] brightness-0 invert"
                            priority
                        />
                    </div>
                </div>

                {/* Content Card */}
                <article className="bg-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-12 mb-12 backdrop-blur-xl shadow-2xl relative overflow-hidden">
                    {/* Decorative Top Line */}
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-cyan/50 to-transparent opacity-50" />

                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight text-center md:text-left">
                        {sponsor.name}
                    </h1>

                    <div className="prose prose-invert prose-lg max-w-none text-gray-300 font-light leading-relaxed mb-10">
                        <p>{sponsor.longDescription}</p>
                    </div>

                    {/* Meta / Website Link */}
                    <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-center md:text-left">
                            <span className="block text-xs uppercase tracking-widest text-gray-500 mb-1">Partnership Status</span>
                            <span className="text-brand-cyan font-medium">Official Data Partner</span>
                        </div>

                        <a
                            href={sponsor.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)] group"
                        >
                            <span>Visit Website</span>
                            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </article>

            </div>
        </div>
    );
}
