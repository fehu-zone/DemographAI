"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BackgroundGlow } from "@/components/ui/background-glow";
import { FAQS } from "@/lib/data/faqs";
import { ExpandableCard } from "@/components/ui/expandable-card";

export function FaqPage() {
    // State to track expanded items. Single selection mode.
    const [openItem, setOpenItem] = useState<string | null>(null);

    const toggleItem = (id: string) => {
        setOpenItem(prev => prev === id ? null : id);
    };

    return (
        <div className="min-h-screen w-full bg-[#020405] relative overflow-hidden flex flex-col items-center pt-48 pb-24">

            <BackgroundGlow variant="top-center" />

            <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center w-full max-w-7xl">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20 flex flex-col items-center"
                >
                    <span className="text-gray-400 text-xs md:text-sm tracking-[0.2em] uppercase font-medium mb-3">
                        About Demograph — Global Demographic Data Platform
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-gray-400 max-w-xl mx-auto text-lg font-light leading-relaxed">
                        Get essential explanations about how Demograph works and operates
                    </p>
                </motion.div>

                {/* FAQ Masonry Grid */}
                <div className="flex flex-col lg:flex-row gap-6 w-full items-start">
                    {/* Column 1 */}
                    <div className="flex flex-col gap-6 w-full lg:w-1/2">
                        {FAQS.filter((_, i) => i % 2 === 0).map((faq, i) => (
                            <ExpandableCard
                                key={faq.id}
                                title={faq.question}
                                content={faq.answer}
                                isOpen={openItem === faq.id}
                                onToggle={() => toggleItem(faq.id)}
                                index={i}
                            />
                        ))}
                    </div>

                    {/* Column 2 */}
                    <div className="flex flex-col gap-6 w-full lg:w-1/2">
                        {FAQS.filter((_, i) => i % 2 !== 0).map((faq, i) => (
                            <ExpandableCard
                                key={faq.id}
                                title={faq.question}
                                content={faq.answer}
                                isOpen={openItem === faq.id}
                                onToggle={() => toggleItem(faq.id)}
                                index={i + 0.5} // Slight delay offset
                            />
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
