import { Metadata } from 'next';
import { PageTransition } from "@/components/layout/PageTransition";

export const metadata: Metadata = {
    title: 'About & Resources - Demograph AI',
    description: 'Our mission, data sources, methodology, and technical details.',
};

export default function ResourcesPage() {
    return (
        <PageTransition>
            <div className="relative min-h-screen w-full bg-[#020405] overflow-hidden selection:bg-brand-cyan/30 selection:text-white font-sans">
                {/* Background Glows */}
                <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-cyan/[0.03] rounded-full blur-[120px] pointer-events-none" />
                <div className="fixed top-0 left-0 w-1/2 h-full bg-gradient-to-r from-brand-cyan/[0.05] via-transparent to-transparent blur-[100px] pointer-events-none" />

                {/* Minimal Grid - Ultra Low Opacity */}
                <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
                        backgroundSize: '100px 100px'
                    }}
                />

                <div className="container mx-auto px-6 md:px-12 pt-40 md:pt-56 pb-32 relative z-10">

                    {/* 1. ABOUT US SECTION - Premium / Apple Style */}
                    <section className="mb-24 md:mb-32 max-w-4xl mx-auto">
                        {/* Eyebrow */}
                        <div className="flex justify-center mb-8">
                            <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase text-gray-400 backdrop-blur-md">
                                About Demograph
                            </span>
                        </div>

                        {/* Main Headline (Reduced Size) */}
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-center text-white tracking-tight leading-[1.1] mb-12">
                            The future becomes clearer when data speaks with <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-white">purpose.</span>
                        </h1>

                        {/* Editorial Text Block */}
                        <div className="space-y-12 text-lg md:text-2xl font-light leading-relaxed text-gray-400 text-center md:px-10">
                            <p>
                                Our platform transforms global demographic trends into meaningful insights—revealing not only how populations grow, move, and evolve, but how these shifts shape the planet we share.
                            </p>

                            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gray-700 to-transparent mx-auto opacity-50"></div>

                            <p>
                                <span className="text-white font-medium">We go beyond numbers.</span><br />
                                We explore the connection between people and sustainability: clean energy adoption, ecological balance, waste cycles, and the environmental footprint of nations. By combining demographic intelligence with sustainability indicators, we aim to give individuals, researchers, and decision-makers a deeper understanding of tomorrow’s world.
                            </p>

                            {/* Mission Box */}
                            <div className="my-16 p-8 md:p-12 rounded-3xl bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 backdrop-blur-sm relative overflow-hidden group hover:border-white/10 transition-colors duration-500">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent blur-[1px] opacity-70"></div>
                                <h3 className="text-sm tracking-[0.2em] uppercase text-brand-cyan mb-4 font-medium opacity-80">Our Mission</h3>
                                <p className="text-xl md:text-3xl text-white font-medium leading-normal">
                                    Turn complex global data into clarity—so a more sustainable future becomes visible, measurable, and achievable.
                                </p>
                            </div>

                            <p className="text-white/60 italic text-xl md:text-2xl">
                                This is not just population analytics.<br />
                                <span className="text-white not-italic font-medium">This is a lens on humanity’s next chapter.</span>
                            </p>
                        </div>
                    </section>


                    {/* DIVIDER - Reduced Spacing */}
                    <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-16 opacity-40"></div>


                    {/* 2. RESOURCES SECTION (Original Data Sources & Methodology) */}
                    <div className="max-w-7xl mx-auto">
                        {/* Header - Reduced Spacing */}
                        <div className="text-center mb-12">
                            <span className="text-brand-cyan text-xs md:text-sm tracking-[0.2em] uppercase font-medium mb-4 block">
                                Technical Overview
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                                Data Sources & Methodology
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                            {/* Data Sources Column */}
                            <section className="h-full flex flex-col">
                                <h3 className="text-xl font-semibold mb-6 text-white flex items-center gap-3">
                                    <span className="w-6 h-1 bg-brand-cyan rounded-full"></span>
                                    Data Sources
                                </h3>
                                <div className="flex-1 prose prose-invert max-w-none bg-[#0A0C10]/40 p-10 rounded-3xl border border-white/5 hover:border-white/10 transition-colors">
                                    <p className="text-gray-400 mb-8 leading-relaxed text-base">
                                        Our algorithms aggregate data from multiple reputable international organizations and local census bureaus. We ensure high accuracy by cross-referencing these sources and applying statistical corrections where necessary.
                                    </p>
                                    <ul className="grid grid-cols-1 gap-4 list-none p-0 m-0">
                                        {[
                                            'United Nations Population Division (UNPD)',
                                            'Worldometer',
                                            'National Census Bureaus',
                                            'Official Government Statistics'
                                        ].map((source, index) => (
                                            <li key={index} className="flex items-center gap-3 text-gray-300 bg-black/20 p-4 rounded-xl border border-white/5 hover:border-brand-cyan/20 transition-colors group">
                                                <div className="w-6 h-6 rounded-full bg-brand-cyan/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-cyan/20 transition-colors">
                                                    <svg className="w-3.5 h-3.5 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </div>
                                                <span className="font-medium text-sm md:text-base">{source}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </section>

                            {/* Methodology Column */}
                            <div className="space-y-8 flex flex-col h-full">
                                <section className="flex-1 flex flex-col">
                                    <h3 className="text-xl font-semibold mb-6 text-white flex items-center gap-3">
                                        <span className="w-6 h-1 bg-brand-cyan rounded-full"></span>
                                        Methodology
                                    </h3>
                                    <div className="flex-1 prose prose-invert max-w-none bg-[#0A0C10]/40 p-10 rounded-3xl border border-white/5 hover:border-white/10 transition-colors">
                                        <p className="text-gray-400 leading-relaxed mb-6 text-base">
                                            DemographAI uses a proprietary <span className="text-brand-cyan font-medium">Linear Growth Model</span> combined with seasonal adjustment factors to estimate real-time changes between official data points. By incorporating live birth and death rate signals, migration patterns, and historical trends, our system provides a dynamic and granular view of population shifts as they happen.
                                        </p>
                                        <p className="text-gray-400 leading-relaxed text-base">
                                            We continuously calibrate our models against newly released reports to minimize error margins and adapt to demographic shifts. This machine-learning-driven approach ensures that our estimates remain resilient to sudden anomalies, providing researchers and policymakers with the most up-to-date demographic intelligence available.
                                        </p>
                                    </div>
                                </section>

                                <div className="p-6 bg-brand-cyan/[0.03] border border-brand-cyan/10 rounded-2xl flex items-start gap-4">
                                    <svg className="w-5 h-5 text-brand-cyan flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <div className="text-gray-400 text-sm leading-relaxed">
                                        <strong className="text-white block mb-1">Disclaimer</strong>
                                        The information presented is based on current data and may contain errors and is for informational purposes only.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </PageTransition>
    );
}
