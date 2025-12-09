import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Resources - Demograph AI',
    description: 'Our data sources, methodology, and technical details.',
};

export default function ResourcesPage() {
    return (
        <div className="relative min-h-screen w-full bg-[#020405] overflow-hidden selection:bg-brand-cyan/30 selection:text-white">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="fixed top-0 left-0 w-1/2 h-full bg-gradient-to-r from-brand-cyan/10 via-brand-cyan/5 to-transparent blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 pt-52 pb-24 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-gray-400 text-xs md:text-sm tracking-[0.2em] uppercase font-medium mb-3 block">
                        Demograph's Data & Methodology
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
                        Demographic Data Resources
                    </h1>
                    <p className="text-gray-400 max-w-xl mx-auto text-lg font-light leading-relaxed">
                        Explore our data sources, estimation models, and technical specifications.
                    </p>
                </div>

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Data Sources Column */}
                    <section className="h-full flex flex-col">
                        <h2 className="text-2xl font-semibold mb-6 text-white flex items-center gap-3">
                            <span className="w-8 h-1 bg-brand-cyan rounded-full"></span>
                            Data Sources
                        </h2>
                        <div className="flex-1 prose prose-invert max-w-none bg-white/5 p-10 rounded-2xl border border-white/10 hover:border-brand-cyan/30 transition-colors">
                            <p className="text-gray-400 mb-8 leading-relaxed">
                                Our algorithms aggregate data from multiple reputable international organizations and local census bureaus. We ensure high accuracy by cross-referencing these sources and applying statistical corrections where necessary.
                            </p>
                            <ul className="grid grid-cols-1 gap-4 list-none p-0 m-0">
                                {[
                                    'United Nations Population Division (UNPD)',
                                    'Worldometer',
                                    'National Census Bureaus',
                                    'Official Government Statistics'
                                ].map((source, index) => (
                                    <li key={index} className="flex items-center gap-3 text-gray-300 bg-black/20 p-4 rounded-xl border border-brand-cyan/10 hover:border-brand-cyan/30 transition-colors group">
                                        <div className="w-6 h-6 rounded-full bg-brand-cyan/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-cyan/20 transition-colors">
                                            <svg className="w-3.5 h-3.5 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="font-medium">{source}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Right Column: Methodology & Disclaimer */}
                    <div className="space-y-8 flex flex-col h-full">
                        <section className="flex-1 flex flex-col">
                            <h2 className="text-2xl font-semibold mb-6 text-white flex items-center gap-3">
                                <span className="w-8 h-1 bg-brand-cyan rounded-full"></span>
                                Methodology
                            </h2>
                            <div className="flex-1 prose prose-invert max-w-none bg-white/5 p-10 rounded-2xl border border-white/10 hover:border-brand-cyan/30 transition-colors">
                                <p className="text-gray-400 leading-relaxed mb-6">
                                    DemographAI uses a proprietary <span className="text-brand-cyan font-medium">Linear Growth Model</span> combined with seasonal adjustment factors to estimate real-time changes between official data points. By incorporating live birth and death rate signals, migration patterns, and historical trends, our system provides a dynamic and granular view of population shifts as they happen.
                                </p>
                                <p className="text-gray-400 leading-relaxed">
                                    We continuously calibrate our models against newly released reports to minimize error margins and adapt to demographic shifts. This machine-learning-driven approach ensures that our estimates remain resilient to sudden anomalies, providing researchers and policymakers with the most up-to-date demographic intelligence available.
                                </p>
                            </div>
                        </section>

                        <div className="p-6 bg-brand-cyan/5 border border-brand-cyan/20 rounded-xl flex items-start gap-4">
                            <svg className="w-6 h-6 text-brand-cyan flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
    );
}
