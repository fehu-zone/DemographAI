"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import meta from "@/data/meta.json";
import { TokenObj } from "@/features/analysis/types/analysis.types";

interface StreamingTextProps {
    status: string;
    visibleWordCount: number;
    allTokens: TokenObj[];
    paragraphs: string[];
    isFullscreen: boolean;
}

// Internal Styles specific to text rendering
const STYLES = {
    scrollContent: "flex-1 overflow-y-auto custom-scrollbar p-8 md:p-12 mr-1",
    textContainer: "mx-auto w-full transition-all duration-500",
    streamingWord: {
        base: "inline-block mr-1.5",
        highlight: "text-brand-cyan font-semibold drop-shadow-[0_0_10px_rgba(0,189,242,0.3)]"
    },
    paragraph: "text-gray-300 font-light leading-loose tracking-wide text-justify opacity-90 mb-8 last:mb-0",
    modelLabel: {
        container: "mt-12 pt-6 border-t border-white/10 flex justify-center",
        text: "text-xs font-mono text-brand-cyan/60 uppercase tracking-[0.2em] selection:bg-brand-cyan/30 selection:text-white"
    }
};

export function StreamingText({
    status,
    visibleWordCount,
    allTokens,
    paragraphs,
    isFullscreen
}: StreamingTextProps) {

    // Helper to render words
    const renderParagraphIndices = (pIndex: number) => {
        return allTokens
            .filter(w => w.paragraphIndex === pIndex)
            .map((tokenObj) => {
                const absoluteIndex = allTokens.findIndex(w => w.id === tokenObj.id);
                if (absoluteIndex >= visibleWordCount) return null;

                return (
                    <motion.span
                        key={tokenObj.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0 }}
                        className={cn(
                            STYLES.streamingWord.base,
                            tokenObj.highlight && STYLES.streamingWord.highlight
                        )}
                    >
                        {tokenObj.text}
                    </motion.span>
                );
            });
    };

    return (
        <div className={STYLES.scrollContent}>
            {status === 'init' ? (
                <div className="flex items-center gap-3 h-full justify-center">
                    <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                    <span className="text-gray-400 text-sm font-medium tracking-[0.2em] uppercase animate-pulse">
                        {meta.common.loading}
                    </span>
                </div>
            ) : (
                <div className={cn(
                    STYLES.textContainer,
                    isFullscreen ? "max-w-[1400px] px-4 md:px-0" : "max-w-5xl"
                )}>
                    {paragraphs.map((_, pIndex) => (
                        <p
                            key={pIndex}
                            className={cn(
                                STYLES.paragraph,
                                isFullscreen ? "text-xl md:text-2xl leading-relaxed" : "text-lg md:text-xl"
                            )}
                        >
                            {renderParagraphIndices(pIndex)}
                        </p>
                    ))}

                    <div className={STYLES.modelLabel.container}>
                        <span className={STYLES.modelLabel.text}>
                            {meta.common.footer}
                        </span>
                    </div>

                    <div className="h-4" />
                </div>
            )}
        </div>
    );
}
