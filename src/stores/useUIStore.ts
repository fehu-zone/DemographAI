import { create } from 'zustand';

interface UIState {
    isSearchFocused: boolean;
    viewMode: 'home' | 'analysis';
    setSearchFocused: (focused: boolean) => void;
    setViewMode: (mode: 'home' | 'analysis') => void;
    isAnalysisStreaming?: boolean;
    setAnalysisStreaming?: (isStreaming: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
    isSearchFocused: false,
    viewMode: 'home',
    setSearchFocused: (focused) => set({ isSearchFocused: focused }),
    setViewMode: (mode) => set({ viewMode: mode }),
    setAnalysisStreaming: (isStreaming) => set({ isAnalysisStreaming: isStreaming })
}));
