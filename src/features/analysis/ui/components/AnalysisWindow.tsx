"use client";

import { cn } from "@/lib/utils";
import meta from "@/data/meta.json";
import { Maximize2, Minimize2 } from "lucide-react";
import { ReactNode } from "react";

interface AnalysisWindowProps {
    activeTab: 'analysis' | 'demographics';
    setActiveTab: (tab: 'analysis' | 'demographics') => void;
    handleBack: () => void;
    isFullscreen: boolean;
    toggleFullscreen: () => void;
    children: ReactNode;
}

// Internal Styles for Window Frame
const STYLES = {
    // Middle Area: Centered, holds the card
    middleSection: "flex-1 flex flex-col items-center justify-center px-4 pb-4 overflow-hidden min-h-0 transition-all duration-500",

    // The CARD
    card: {
        wrapper: "w-full flex flex-col bg-[#0A0C10]/60 border border-white/5 backdrop-blur-xl rounded-3xl overflow-hidden relative transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-2xl",
        normal: "max-w-6xl h-[65vh]",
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
    }
};

export function AnalysisWindow({
    activeTab,
    setActiveTab,
    handleBack,
    isFullscreen,
    toggleFullscreen,
    children
}: AnalysisWindowProps) {
    return (
        <div className={STYLES.middleSection}>
            <div
                className={cn(
                    STYLES.card.wrapper,
                    isFullscreen ? STYLES.card.fullscreen : STYLES.card.normal
                )}
            >
                {/* CARD HEADER: TABS */}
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

                {/* FULLSCREEN TOGGLE */}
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

                {/* CONTENT AREA */}
                {children}

            </div>
        </div>
    );
}
