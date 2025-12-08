import { Globe, TrendingUp, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { STYLES, STATIC_DATA } from "../logic/Demographics.logic";
import { DemographicsProps } from "../types/Demographics.types";

export function DemographicsView({ countryName }: DemographicsProps) {
    return (
        <div className={STYLES.container}>
            {/* Header Section */}
            <div className="flex flex-col items-center">
                <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-6 tracking-tight pb-2">
                    {countryName}
                </h2>
                <p className={STYLES.header.description}>
                    Explore key population metrics, including total size, growth dynamics, and the interaction between reproductive capacity and age structure.
                </p>
            </div>

            {/* Cards Grid */}
            <div className={STYLES.grid}>

                {/* CARD 1: Total Population Share */}
                <div className={STYLES.card.wrapper}>
                    <div className={STYLES.card.iconWrapper}>
                        <Globe className={cn(STYLES.card.icon, "text-[#E9B73A]")} />
                        <span className={cn(STYLES.card.title, "text-[#E9B73A]")}>Total Population Share</span>
                    </div>

                    <span className={STYLES.card.subtitle}>Size & Global Impact</span>

                    <div className="w-full space-y-3">
                        <div className={cn(STYLES.card.dataRow.container, "bg-[#161A20] border-[#1F242C]")}>
                            <span className="text-[#E9B73A] font-bold text-sm">2025 Population:</span>
                            <span className={cn(STYLES.card.dataRow.value, "text-[#F3F3F3]")}>{STATIC_DATA.placeholder}</span>
                        </div>
                        <div className={cn(STYLES.card.dataRow.container, "bg-[#161A20] border-[#1F242C]")}>
                            <span className="text-[#E9B73A] font-bold text-sm">World Share:</span>
                            <span className={cn(STYLES.card.dataRow.value, "text-[#F3F3F3]")}>{STATIC_DATA.placeholder}</span>
                        </div>
                    </div>
                </div>

                {/* CARD 2: Population Growth Rate */}
                <div className={STYLES.card.wrapper}>
                    <div className={STYLES.card.iconWrapper}>
                        <TrendingUp className={cn(STYLES.card.icon, "text-[#E67834]")} />
                        <span className={cn(STYLES.card.title, "text-[#E67834]")}>Population Growth Rate</span>
                    </div>

                    <span className={STYLES.card.subtitle}>Annual Change Rate & Volume</span>

                    <div className="w-full space-y-3">
                        <div className={cn(STYLES.card.dataRow.container, "bg-[#161A20] border-[#1F242C]")}>
                            <span className="text-[#E67834] font-bold text-sm">Net Change:</span>
                            <span className={cn(STYLES.card.dataRow.value, "text-[#F3F3F3]")}>{STATIC_DATA.placeholder}</span>
                        </div>
                        <div className={cn(STYLES.card.dataRow.container, "bg-[#161A20] border-[#1F242C]")}>
                            <span className="text-[#E67834] font-bold text-sm">Annual Change:</span>
                            <span className={cn(STYLES.card.dataRow.value, "text-[#F3F3F3]")}>{STATIC_DATA.placeholder}</span>
                        </div>
                    </div>
                </div>

                {/* CARD 3: Structural Aging Potential */}
                <div className={STYLES.card.wrapper}>
                    <div className={STYLES.card.iconWrapper}>
                        <Users className={cn(STYLES.card.icon, "text-[#13C9E7]")} />
                        <span className={cn(STYLES.card.title, "text-[#13C9E7]")}>Structural Aging Potential</span>
                    </div>

                    <span className={STYLES.card.subtitle}>Fertility & Age Structure</span>

                    <div className="w-full space-y-3">
                        <div className={cn(STYLES.card.dataRow.container, "bg-[#161A20] border-[#1F242C]")}>
                            <span className="text-[#13C9E7] font-bold text-sm">Fertility Rate:</span>
                            <span className={cn(STYLES.card.dataRow.value, "text-[#F3F3F3]")}>{STATIC_DATA.placeholder}</span>
                        </div>
                        <div className={cn(STYLES.card.dataRow.container, "bg-[#161A20] border-[#1F242C]")}>
                            <span className="text-[#13C9E7] font-bold text-sm">Median Age:</span>
                            <span className={cn(STYLES.card.dataRow.value, "text-[#F3F3F3]")}>{STATIC_DATA.placeholder}</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
