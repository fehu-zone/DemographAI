import { motion, AnimatePresence } from "framer-motion";
import { AnalysisLogicResult } from "../types/analysis.types";
import { CountrySelector } from "@/features/change-country/ui/CountrySelector";
import { X } from "lucide-react";
import { DemographicsView } from "@/features/demographics/ui/Demographics";
import { AnalysisWindow } from "./components/AnalysisWindow";
import { StreamingText } from "./components/StreamingText";

interface AnalysisPageUIProps extends AnalysisLogicResult { }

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

    if (!country) {
        return <div className="text-white pt-32 text-center">Country not found.</div>;
    }

    return (
        <div className="relative z-20 w-full h-screen flex flex-col overflow-hidden">

            {/* HEADER SPACER */}
            <div className="shrink-0 h-28" />

            {/* MAIN WINDOW */}
            <AnalysisWindow
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                handleBack={handleBack}
                isFullscreen={isFullscreen}
                toggleFullscreen={toggleFullscreen}
            >
                {activeTab === 'demographics' ? (
                    <div className="flex-1 p-4 md:p-12 mr-1 overflow-hidden flex items-center justify-center animate-in fade-in zoom-in-95 duration-300">
                        <DemographicsView countryName={country.name} />
                    </div>
                ) : (
                    <StreamingText
                        status={status}
                        visibleWordCount={visibleWordCount}
                        allTokens={allTokens}
                        paragraphs={paragraphs}
                        isFullscreen={isFullscreen}
                    />
                )}
            </AnalysisWindow>

            {/* FOOTER SPACER */}
            <div className="shrink-0 h-20" />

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
