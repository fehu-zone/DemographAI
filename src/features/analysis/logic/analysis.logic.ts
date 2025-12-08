import { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useUIStore } from "@/stores/useUIStore";
import { countries } from "@/lib/countries";
import { AnalysisLogicResult, TokenObj } from "../types/analysis.types";
import { GENERATE_CONTENT } from "@/data/analysisContent";

export const useAnalysisLogic = (): AnalysisLogicResult => {
    const { iso2 } = useParams();
    const router = useRouter();
    const { setViewMode } = useUIStore();
    const [activeTab, setActiveTab] = useState<'analysis' | 'demographics'>('analysis');

    // Streaming Text State
    const [status, setStatus] = useState<'init' | 'streaming' | 'done'>('init');
    const [visibleWordCount, setVisibleWordCount] = useState(0);

    // Drawer State
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    // Fullscreen State
    const [isFullscreen, setIsFullscreen] = useState(false);
    const toggleFullscreen = () => setIsFullscreen(prev => !prev);

    // Find country data
    const country = countries.find(c => c.iso2 === (iso2 as string)?.toUpperCase());

    // Prepare Text (Memoized)
    const paragraphs = useMemo(() => {
        if (!country) return [];
        return GENERATE_CONTENT(country.name);
    }, [country]);

    // Flatten to words but PRESERVE highlighting logic
    const allTokens = useMemo<TokenObj[]>(() => {
        if (!country) return [];

        return paragraphs.flatMap((p, pIndex) =>
            p.split(" ").map((text, wIndex) => {
                const nameLength = country.name.split(" ").length;
                let highlight = false;
                // Highlight logic: First paragraph, shortly after start
                if (pIndex === 0 && wIndex >= 3 && wIndex < 3 + nameLength) {
                    highlight = true;
                }

                return {
                    text,
                    paragraphIndex: pIndex,
                    id: `${pIndex}-${wIndex}`,
                    highlight
                };
            })
        );
    }, [paragraphs, country]);

    // Switch to Analysis Mode on Mount
    useEffect(() => {
        setViewMode('analysis');
    }, [setViewMode]);

    // Streaming Logic
    useEffect(() => {
        if (status === 'init') {
            const timer = setTimeout(() => setStatus('streaming'), 800);
            return () => clearTimeout(timer);
        }
    }, [status]);

    // Manage View Mode and Streaming State
    useEffect(() => {
        const isStreaming = status === 'streaming';
        useUIStore.getState().setAnalysisStreaming?.(isStreaming);

        // Reset when done
        if (status === 'done' || status === 'init') {
            useUIStore.getState().setAnalysisStreaming?.(false);
        }
    }, [status]);

    useEffect(() => {
        if (status === 'streaming') {
            // Accelerated speed: 30ms per word
            const interval = setInterval(() => {
                setVisibleWordCount(current => {
                    if (current >= allTokens.length) return current;
                    return current + 1;
                });
            }, 30);
            return () => clearInterval(interval);
        }
    }, [status, allTokens.length]);

    useEffect(() => {
        if (status === 'streaming' && visibleWordCount >= allTokens.length) {
            setStatus('done');
        }
    }, [status, visibleWordCount, allTokens.length]);

    // Now opens the drawer instead of redirecting
    const handleBack = () => setIsDrawerOpen(true);

    // ESC Key Handler
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                if (isFullscreen) toggleFullscreen();
                if (isDrawerOpen) setIsDrawerOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isFullscreen, isDrawerOpen, toggleFullscreen]);

    return {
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
    };
};
