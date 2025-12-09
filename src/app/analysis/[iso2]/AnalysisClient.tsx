"use client";

import { useAnalysisLogic } from "@/features/analysis/logic/analysis.logic";
import { AnalysisPageUI } from "@/features/analysis/ui/AnalysisPage";

export default function AnalysisClient() {
    const logic = useAnalysisLogic();

    return <AnalysisPageUI {...logic} />;
}
