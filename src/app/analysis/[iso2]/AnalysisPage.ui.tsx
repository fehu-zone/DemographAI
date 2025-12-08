import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { AnalysisLogicResult } from "./AnalysisPage.types";
import meta from "@/data/meta.json";
import { CountrySelector } from "@/components/ui/CountrySelector";
import { X } from "lucide-react";

interface AnalysisPageUIProps extends AnalysisLogicResult { }

// Centralized Styles
const STYLES = {
    container: "relative z-20 container mx-auto px-4 pt-32 min-h-screen flex flex-col items-center pb-32",
    tabGroup: "relative z-30 flex gap-4 mb-16 p-1 bg-white/5 rounded-full border border-white/5 pointer-events-auto",
    tab: {
        base: "w-48 py-3 rounded-full text-sm font-bold tracking-wider uppercase transition-all duration-300 border cursor-pointer",
        active: "bg-brand-cyan/10 text-brand-cyan border-brand-cyan/30 shadow-[0_0_15px_rgba(0,238,255,0.1)]",
        inactive: "bg-transparent text-gray-500 border-transparent hover:text-gray-300 hover:bg-white/5",
        ghost: "bg-transparent text-gray-500 border-transparent hover:text-white hover:bg-white/10 hover:border-white/10"
    },
    content: {
        wrapper: "w-full max-w-5xl",
        card: "w-full bg-[#0A0C10]/60 border border-white/5 backdrop-blur-xl overflow-hidden relative transition-colors duration-500",
        init: "h-16 rounded-full flex items-center px-8",
        streaming: "min-h-[600px] rounded-3xl p-12 items-start",
        paragraph: "text-gray-300 text-lg md:text-xl font-light leading-relaxed tracking-wide text-justify opacity-90"
    },
    streamingWord: {
        base: "inline-block mr-1.5",
        highlight: "text-brand-cyan font-semibold drop-shadow-[0_0_10px_rgba(0,189,242,0.3)]"
    },
    footer: {
        container: "flex items-center gap-4 mt-8 opacity-40",
        line: "h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent",
        text: "text-xs font-mono text-gray-500 uppercase tracking-widest"
    }
};

export const AnalysisPageUI = ({
    activeTab,
    setActiveTab,
    status,
    visibleWordCount,
    allTokens,
    paragraphs,
    country,
    handleBack,
    isDrawerOpen,
    setIsDrawerOpen
}: AnalysisPageUIProps) => {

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
                        initial={{ opacity: 0, y: 5, filter: "blur(4px)" }} // Premium Slide Up
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{
                            duration: 0.3,
                            ease: [0.25, 0.4, 0.25, 1]
                        }}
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

    if (!country) {
        return <div className="text-white pt-32 text-center">Country not found.</div>;
    }

    return (
        <div className={STYLES.container}>

            {/* Tabs */}
            <div className={STYLES.tabGroup}>
                <button
                    onClick={() => setActiveTab('analysis')}
                    className={cn(
                        STYLES.tab.base,
                        activeTab === 'analysis' ? STYLES.tab.active : STYLES.tab.inactive
                    )}
                >
                    {meta.analysis.tabs.analysis}
                </button>
                <button
                    onClick={() => setActiveTab('demographics')}
                    className={cn(
                        STYLES.tab.base,
                        activeTab === 'demographics' ? STYLES.tab.active : STYLES.tab.inactive
                    )}
                >
                    {meta.analysis.tabs.demographics}
                </button>
                <button
                    onClick={handleBack}
                    className={cn(STYLES.tab.base, STYLES.tab.ghost)}
                >
                    {meta.analysis.tabs.changeCountry}
                </button>
            </div>

            {/* Content Container */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={STYLES.content.wrapper}
            >
                <motion.div
                    layout
                    className={cn(
                        STYLES.content.card,
                        status === 'init' ? STYLES.content.init : STYLES.content.streaming
                    )}
                >
                    {status === 'init' ? (
                        <div className="flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                            <span className="text-gray-400 text-sm font-medium tracking-[0.2em] uppercase animate-pulse">
                                {meta.common.loading}
                            </span>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {paragraphs.map((_, pIndex) => (
                                <p key={pIndex} className={STYLES.content.paragraph}>
                                    {renderParagraphIndices(pIndex)}
                                </p>
                            ))}
                        </div>
                    )}
                </motion.div>

                {/* Footer Line */}
                <div className={STYLES.footer.container}>
                    <div className={STYLES.footer.line} />
                    <span className={STYLES.footer.text}>{meta.common.footer}</span>
                    <div className={STYLES.footer.line} />
                </div>
            </motion.div>

            {/* Change Country Drawer Overlay */}
            <AnimatePresence>
                {isDrawerOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsDrawerOpen(false)}
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-2xl bg-[#0A0C10] border border-white/10 rounded-3xl p-8 shadow-2xl shadow-brand-cyan/10"
                        >
                            <button
                                onClick={() => setIsDrawerOpen(false)}
                                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <h2 className="text-2xl font-medium text-white mb-6 text-center tracking-wide">
                                Select Country for Analysis
                            </h2>

                            <CountrySelector variant="inline" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};
