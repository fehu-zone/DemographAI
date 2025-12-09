"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

interface ExpandableCardProps {
    title: string;
    content: string;
    isOpen: boolean;
    onToggle: () => void;
    index: number;
    className?: string;
}

export function ExpandableCard({ title, content, isOpen, onToggle, index, className }: ExpandableCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={className}
        >
            <div
                onClick={onToggle}
                className={cn(
                    "group w-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm cursor-pointer transition-all duration-300 overflow-hidden",
                    "hover:bg-white/10 hover:border-brand-cyan/30",
                    isOpen && "bg-white/10 border-brand-cyan/50"
                )}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 md:p-8">
                    <h3 className="text-lg md:text-xl text-gray-200 font-medium pr-8 select-none">
                        {title}
                    </h3>
                    <div className={cn(
                        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300",
                        "text-gray-400 group-hover:text-white",
                        isOpen ? "rotate-90 text-brand-cyan" : "rotate-0"
                    )}>
                        <ChevronRight className="w-5 h-5" />
                    </div>
                </div>

                {/* Content */}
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
                                    {content}
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
