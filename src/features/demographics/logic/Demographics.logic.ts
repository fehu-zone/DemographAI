import { DemographicsData } from "../types/Demographics.types";

export const STYLES = {
    container: "w-full max-w-6xl mx-auto flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 duration-700",

    header: {
        eyebrow: "text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-4",
        title: "text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight",
        description: "text-gray-400 max-w-2xl mx-auto mb-16 text-lg font-light leading-relaxed"
    },

    grid: "grid grid-cols-1 md:grid-cols-3 gap-6 w-full",

    card: {
        wrapper: "bg-[#0A0C10]/40 border border-white/5 rounded-3xl p-6 flex flex-col items-center gap-6 hover:bg-[#0A0C10]/60 transition-colors duration-500 group",
        iconWrapper: "flex items-center gap-3 mb-2",
        icon: "w-5 h-5",
        title: "text-gray-400 font-medium text-sm tracking-wide uppercase",
        subtitle: "text-white font-medium text-lg mb-2 min-h-[3.5rem] flex items-center justify-center",

        dataRow: {
            container: "w-full bg-white/5 border border-white/5 rounded-xl p-4 flex items-center justify-between transition-all group-hover:border-white/10",
            label: "font-bold text-sm md:text-base",
            value: "text-white font-mono text-lg md:text-xl font-medium tracking-wide"
        }
    }
};

export const STATIC_DATA: DemographicsData = {
    placeholder: "8,7675,876"
};
