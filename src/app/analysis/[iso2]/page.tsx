"use client";

import { useAnalysisLogic } from "./AnalysisPage.logic";
import { AnalysisPageUI } from "./AnalysisPage.ui";

export default function AnalysisPage() {
    const logic = useAnalysisLogic();

    return <AnalysisPageUI {...logic} />;
}
