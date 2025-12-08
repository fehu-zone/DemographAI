"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

interface FAQItem {
    id: string;
    question: string;
    answer: string;
}

const FAQS: FAQItem[] = [
    {
        id: "what-is",
        question: "What is Demograph?",
        answer: "Demograph is a global demographic data platform designed to provide accurate, real-time population analytics and insights. It aggregates data from multiple sources to help researchers, businesses, and policymakers make informed decisions."
    },
    {
        id: "metrics-mean",
        question: "What does Global Population Metrics mean?",
        answer: "Global Population Metrics refer to key statistical data points such as total population, growth rates, density, and age distribution collected worldwide. These metrics help identify trends and shifts in human demographics across different regions."
    },
    {
        id: "stats-worldwide",
        question: "What are Worldwide Population Stats?",
        answer: "Worldwide Population Stats encompass a broad range of data including birth rates, death rates, migration patterns, and urbanization levels on a global scale. This data is crucial for understanding the current and future state of humanity."
    },
    // Duplicate items for the 2nd column as per design mockup
    {
        id: "what-is-2",
        question: "What is Demograph?",
        answer: "Demograph is a global demographic data platform designed to provide accurate, real-time population analytics and insights. It aggregates data from multiple sources to help researchers, businesses, and policymakers make informed decisions."
    },
    {
        id: "metrics-mean-2",
        question: "What does Global Population Metrics mean?",
        answer: "Global Population Metrics refer to key statistical data points such as total population, growth rates, density, and age distribution collected worldwide. These metrics help identify trends and shifts in human demographics across different regions."
    },
    {
        id: "stats-worldwide-2",
        question: "What are Worldwide Population Stats?",
        answer: "Worldwide Population Stats encompass a broad range of data including birth rates, death rates, migration patterns, and urbanization levels on a global scale. This data is crucial for understanding the current and future state of humanity."
    }
];

export function FaqPage() {
    // State to track expanded items. Single selection mode.
    const [openItem, setOpenItem] = useState<string | null>(null);

    const toggleItem = (id: string) => {
        setOpenItem(prev => prev === id ? null : id);
    };

    return (
        <div className="min-h-screen w-full bg-[#020405] relative overflow-hidden flex flex-col items-center pt-48 pb-24">

            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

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
                            <FAQCard
                                key={faq.id}
                                faq={faq}
                                isOpen={openItem === faq.id}
                                onToggle={() => toggleItem(faq.id)}
                                index={i}
                            />
                        ))}
                    </div>

                    {/* Column 2 */}
                    <div className="flex flex-col gap-6 w-full lg:w-1/2">
                        {FAQS.filter((_, i) => i % 2 !== 0).map((faq, i) => (
                            <FAQCard
                                key={faq.id}
                                faq={faq}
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

// Extracted Component for cleaner code
function FAQCard({ faq, isOpen, onToggle, index }: { faq: FAQItem, isOpen: boolean, onToggle: () => void, index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <div
                onClick={onToggle}
                className={cn(
                    "group w-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm cursor-pointer transition-all duration-300 overflow-hidden",
                    "hover:bg-white/10 hover:border-brand-cyan/30",
                    isOpen && "bg-white/10 border-brand-cyan/50"
                )}
            >
                {/* Question Header */}
                <div className="flex items-center justify-between p-6 md:p-8">
                    <h3 className="text-lg md:text-xl text-gray-200 font-medium pr-8 select-none">
                        {faq.question}
                    </h3>
                    <div className={cn(
                        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300",
                        "text-gray-400 group-hover:text-white",
                        isOpen ? "rotate-90 text-brand-cyan" : "rotate-0"
                    )}>
                        <ChevronRight className="w-5 h-5" />
                    </div>
                </div>

                {/* Answer Content */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                            <div className="px-6 md:px-8 pb-8 pt-0">
                                <div className="h-[1px] w-full bg-white/10 mb-4" />
                                <p className="text-gray-400 leading-relaxed select-none">
                                    {faq.answer}
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
