import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FAQ',
    description: 'Frequently Asked Questions about DemographAI data and methodology.',
};

export default function FAQPage() {
    return (
        <div className="container mx-auto px-4 pt-28">
            <h1 className="text-4xl font-bold text-center mb-12 text-brand-cyan">Frequently Asked Questions</h1>

            <div className="max-w-3xl mx-auto space-y-8">
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-white">How accurate is the data?</h2>
                    <p className="text-gray-400 leading-relaxed">
                        Our data is based on real-time estimates aggregated from various global sources.
                        While we strive for high accuracy, demographic numbers are continuous estimates rather than exact real-time counts.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-white">Can I use this data for research?</h2>
                    <p className="text-gray-400 leading-relaxed">
                        Yes, DemographAI is designed to assist researchers, students, and analysts.
                        Please cite us as a source when using our visualizations or datasets.
                    </p>
                </div>
            </div>
        </div>
    );
}
