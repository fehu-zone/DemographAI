import { Metadata } from 'next';
import AnalysisClient from './AnalysisClient';
import { countries } from '@/lib/countries';

interface Props {
    params: Promise<{
        iso2: string;
    }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { iso2 } = await params;
    const country = countries.find((c) => c.iso2 === iso2.toUpperCase());
    const countryName = country ? country.name : iso2.toUpperCase();

    return {
        title: `Population of ${countryName} - Demograph AI`,
        description: `Real-time population statistics, growth trends, and demographic analysis for ${countryName}.`,
    };
}

export default function AnalysisPage() {
    return <AnalysisClient />;
}
