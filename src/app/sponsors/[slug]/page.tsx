import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { sponsors } from '@/lib/data/sponsors';
import { SponsorDetail } from '@/components/pages/sponsors/sponsor-detail/SponsorDetail';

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

    return <SponsorDetail sponsor={sponsor} />;
}
