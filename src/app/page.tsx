import { Metadata } from 'next';
import { Hero } from "@/components/pages/home/Hero";
import { PageTransition } from "@/components/layout/PageTransition";

export const metadata: Metadata = {
  title: 'Real-Time Global Population Analytics',
  description: 'Track global population trends, age structures, and migration flows with DemographAI. Real-time data visualization and deep demographic insights.',
};

export default function Home() {
  return (
    <PageTransition>
      <Hero />
    </PageTransition>
  );
}