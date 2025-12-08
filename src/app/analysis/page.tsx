import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Analysis',
    description: 'Detailed demographic analysis and country metrics.',
};

export default function AnalysisPage() {
    return (
        <div className="container mx-auto px-4 pt-28">
            <h1 className="text-4xl font-bold mb-8 text-white">Global Analysis</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-6 bg-card border border-border rounded-xl h-64 flex items-center justify-center">
                    <p className="text-gray-500">Global Population Growth Chart Placeholder</p>
                </div>

                <div className="p-6 bg-card border border-border rounded-xl h-64 flex items-center justify-center">
                    <p className="text-gray-500">Top 10 Populous Countries Table Placeholder</p>
                </div>
            </div>
        </div>
    );
}
