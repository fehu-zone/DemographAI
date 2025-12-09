import { Metadata } from 'next';
import { OpenSourcePage } from "@/components/pages/open-source/OpenSourcePage";
import { PageTransition } from "@/components/layout/PageTransition";

export const metadata: Metadata = {
    title: 'Open Source - Demograph AI',
    description: 'Contribute to DemographAI. Explore our open source repositories, documentation, and community guidelines.',
};

export default function Page() {
    return (
        <PageTransition>
            <OpenSourcePage />
        </PageTransition>
    );
}
