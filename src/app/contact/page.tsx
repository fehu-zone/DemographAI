import { Metadata } from 'next';
import { SocialLinks } from "@/components/ui/SocialLinks";
import { PageTransition } from "@/components/layout/PageTransition";

export const metadata: Metadata = {
    title: 'Contact - Demograph AI',
    description: 'Get in touch with us for feedback and contributions.',
};

export default function ContactPage() {
    return (
        <PageTransition>
            <div className="relative min-h-screen w-full bg-[#020405] overflow-hidden selection:bg-brand-cyan/30 selection:text-white font-sans flex flex-col items-center justify-center">

                {/* Background Glows (Wider spread as requested) */}
                <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] md:w-[1200px] h-[500px] bg-brand-cyan/[0.04] rounded-full blur-[120px] pointer-events-none" />

                {/* Minimal Grid */}
                <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
                        backgroundSize: '100px 100px'
                    }}
                />

                <div className="relative z-10 px-6 max-w-3xl w-full text-center">

                    {/* Main Heading */}
                    <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-8">
                        Thank you for viewing our site!
                    </h1>

                    {/* Body Text */}
                    <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed mb-16 max-w-2xl mx-auto">
                        For all your feedback and contributions to open source code, you can use the following communication tools.
                    </p>

                    {/* Social Icons */}
                    <SocialLinks className="gap-6 md:gap-8" />

                </div>
            </div>
        </PageTransition>
    );
}
