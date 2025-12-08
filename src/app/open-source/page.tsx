import { Metadata } from 'next';
import { Github } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Open Source',
    description: 'DemographAI is committed to open source development.',
};

export default function OpenSourcePage() {
    return (
        <div className="container mx-auto px-4 pt-28">
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan to-brand-blue">
                    Open Source
                </h1>

                <p className="text-xl text-gray-300 mb-12 leading-relaxed">
                    We believe in the power of community-driven data science.
                    Parts of our demographic modeling engine and frontend components are available on GitHub.
                </p>

                <div className="flex justify-center">
                    <Link
                        href="https://github.com/demograph-ai"
                        target="_blank"
                        className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors"
                    >
                        <Github className="w-6 h-6" />
                        <span>View on GitHub</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
