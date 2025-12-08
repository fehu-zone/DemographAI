export interface TokenObj {
    text: string;
    paragraphIndex: number;
    id: string;
    highlight: boolean;
}

export interface AnalysisLogicResult {
    activeTab: 'analysis' | 'demographics';
    setActiveTab: (tab: 'analysis' | 'demographics') => void;
    status: 'init' | 'streaming' | 'done';
    visibleWordCount: number;
    allTokens: TokenObj[];
    paragraphs: string[];
    country: { name: string; iso2: string } | undefined;
    handleBack: () => void;
    isDrawerOpen: boolean;
    setIsDrawerOpen: (isOpen: boolean) => void;
    isFullscreen: boolean;
    toggleFullscreen: () => void;
}
