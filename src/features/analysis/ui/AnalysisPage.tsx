import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { AnalysisLogicResult } from "../types/analysis.types";
import meta from "@/data/meta.json";
import { CountrySelector } from "@/features/change-country/ui/CountrySelector";
import { X, Maximize2, Minimize2 } from "lucide-react";
import { DemographicsView } from "@/features/demographics/ui/Demographics";

interface AnalysisPageUIProps extends AnalysisLogicResult { }

// Centralized Styles
const STYLES = {
    // Main Layout: Fixed Screen
    container: "relative z-20 w-full h-screen flex flex-col overflow-hidden",

    // Spacers for Fixed Header/Footer
    headerSpacer: "shrink-0 h-28", // Clear fixed header
    footerSpacer: "shrink-0 h-20", // Clear fixed footer

    // Middle Area: Centered, holds the card
    middleSection: "flex-1 flex flex-col items-center justify-center px-4 pb-4 overflow-hidden min-h-0 transition-all duration-500",

    // The CARD
    card: {
        wrapper: "w-full flex flex-col bg-[#0A0C10]/60 border border-white/5 backdrop-blur-xl rounded-3xl overflow-hidden relative transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-2xl",
        // Normal: Max width 6xl, Fixed Height
        normal: "max-w-6xl h-[65vh]",
        // Fullscreen: Wider, Fills flex height
        fullscreen: "max-w-[95vw] h-full"
    },

    // Card Header (Tabs Area)
    cardHeader: "shrink-0 w-full flex items-center justify-center border-b border-white/5 bg-white/0 transition-all duration-500 ease-in-out relative",

    // Tabs
    tabGroup: "flex gap-2 p-1 bg-transparent rounded-full pointer-events-auto",
    tab: {
        base: "w-40 py-2.5 rounded-full text-sm font-bold tracking-wider uppercase transition-all duration-300 border cursor-pointer",
        active: "bg-brand-cyan/10 text-brand-cyan border-brand-cyan/30 shadow-[0_0_15px_rgba(0,238,255,0.1)]",
        inactive: "bg-transparent text-gray-400 border-transparent hover:text-gray-300 hover:bg-white/5",
        ghost: "bg-transparent text-gray-400 border-transparent hover:text-white hover:bg-white/10 hover:border-white/10"
    },

    // Internal Scrollable Area
    // Removed default space-y so we can control paragraph spacing explicitly
    scrollContent: "flex-1 overflow-y-auto custom-scrollbar p-8 md:p-12 mr-1",

    // Text container base style (Width is handled dynamically in render)
    textContainer: "mx-auto w-full transition-all duration-500",

    streamingWord: {
        base: "inline-block mr-1.5",
        highlight: "text-brand-cyan font-semibold drop-shadow-[0_0_10px_rgba(0,189,242,0.3)]"
    },

    // Paragraph Style: Added margin-bottom for clear separation
    paragraph: "text-gray-300 font-light leading-loose tracking-wide text-justify opacity-90 mb-8 last:mb-0",

    // Embed Label Style (Inside Content)
    modelLabel: {
        container: "mt-12 pt-6 border-t border-white/10 flex justify-center",
        text: "text-xs font-mono text-brand-cyan/60 uppercase tracking-[0.2em] selection:bg-brand-cyan/30 selection:text-white"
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
    setIsDrawerOpen,
    isFullscreen,
    toggleFullscreen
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
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0 }} // Instant appear for typewriter feel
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

            {/* HEADER SPACER */}
            <div className={STYLES.headerSpacer} />

            {/* MIDDLE SECTION */}
            <div className={STYLES.middleSection}>
                <div
                    className={cn(
                        STYLES.card.wrapper,
                        isFullscreen ? STYLES.card.fullscreen : STYLES.card.normal
                    )}
                >
                    {/* CARD HEADER: TABS + FULLSCREEN BUTTON */}
                    <div
                        className={STYLES.cardHeader}
                        style={{
                            height: isFullscreen ? 0 : '72px',
                            opacity: isFullscreen ? 0 : 1,
                            overflow: 'hidden',
                            borderBottomWidth: isFullscreen ? 0 : '1px'
                        }}
                    >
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
                    </div>

                    {/* FULLSCREEN TOGGLE: Absolute Positioning */}
                    <div className={cn(
                        "absolute z-[60] pointer-events-auto transition-all duration-500",
                        isFullscreen ? "top-6 right-6" : "top-[18px] right-6"
                    )}>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleFullscreen();
                            }}
                            className="p-2 text-gray-500 hover:text-white bg-black/20 hover:bg-black/40 backdrop-blur-sm border border-white/5 rounded-full transition-all"
                            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                        >
                            {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
                        </button>
                    </div>

                    {/* SCROLLABLE CONTENT */}
                    {/* SCROLLABLE CONTENT */}
                    {/* SCROLLABLE CONTENT */}
                    <div className={cn(
                        STYLES.scrollContent,
                        activeTab === 'demographics' && "overflow-hidden flex items-center justify-center"
                    )}>
                        {activeTab === 'demographics' ? (
                            <DemographicsView countryName={country?.name || 'Country'} />
                        ) : (
                            status === 'init' ? (
                                <div className="flex items-center gap-3 h-full justify-center">
                                    <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                                    <span className="text-gray-400 text-sm font-medium tracking-[0.2em] uppercase animate-pulse">
                                        {meta.common.loading}
                                    </span>
                                </div>
                            ) : (
                                // DYNAMIC TEXT CONTAINER FOR LAYOUT CONTROL
                                <div className={cn(
                                    STYLES.textContainer,
                                    // Normal: max-w-5xl | Fullscreen: Wider (max-w-[1400px]) but constrained for readability
                                    isFullscreen ? "max-w-[1400px] px-4 md:px-0" : "max-w-5xl"
                                )}>
                                    {paragraphs.map((_, pIndex) => (
                                        <p
                                            key={pIndex}
                                            // DYNAMIC PARAGRAPH TEXT SIZE
                                            className={cn(
                                                STYLES.paragraph,
                                                isFullscreen ? "text-xl md:text-2xl leading-relaxed" : "text-lg md:text-xl"
                                            )}
                                        >
                                            {renderParagraphIndices(pIndex)}
                                        </p>
                                    ))}

                                    {/* Model Label */}
                                    <div className={STYLES.modelLabel.container}>
                                        <span className={STYLES.modelLabel.text}>
                                            {meta.common.footer}
                                        </span>
                                    </div>

                                    <div className="h-4" />
                                </div>
                            )
                        )}
                    </div>
                </div>
            </div>

            {/* FOOTER SPACER */}
            <div className={STYLES.footerSpacer} />

            {/* Change Country Drawer Overlay */}
            <AnimatePresence>
                {isDrawerOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsDrawerOpen(false)}
                        className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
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
