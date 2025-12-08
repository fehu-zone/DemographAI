import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Source Statement',
    description: 'Information about our data sources and methodology.',
};

export default function SourceStatementPage() {
    return (
        <div className="container mx-auto px-4 pt-28">
            <h1 className="text-3xl md:text-4xl font-bold mb-10 text-brand-cyan">Source Statement & Methodology</h1>

            <div className="prose prose-invert max-w-none">
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold mb-4 text-white">Data Sources</h2>
                    <p className="text-gray-400 mb-4">
                        Our algorithms aggregate data from multiple reputable international organizations and local census bureaus, including:
                    </p>
                    <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4">
                        <li>United Nations Population Division (UNPD)</li>
                        <li>World Bank Open Data</li>
                        <li>National Census Bureaus</li>
                        <li>Official Government Statistics</li>
                    </ul>
                </section>

                <section className="mb-12">
                    <h2 className="text-2xl font-semibold mb-4 text-white">Estimation Algorithms</h2>
                    <p className="text-gray-400">
                        DemographAI uses a proprietary Linear Growth Model combined with seasonal adjustment factors to estimate real-time changes between official data points.
                        We continuously calibrate our models against newly released reports.
                    </p>
                </section>

                <div className="p-6 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                    <p className="text-yellow-200 text-sm">
                        <strong>Disclaimer:</strong> The numbers presented are estimates and forecasts. They should be used for informational and educational purposes only.
                    </p>
                </div>
            </div>
        </div>
    );
}
