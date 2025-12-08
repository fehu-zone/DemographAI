import { ChevronDown, Github, Linkedin, Globe } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Hero() {
    return (
        <section className="relative flex flex-col items-center justify-center min-h-screen w-full overflow-hidden">
            {/* Background Glow Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute top-1/2 left-[-10%] -translate-y-1/2 w-[900px] h-[900px] bg-brand-cyan/20 rounded-full blur-[128px] pointer-events-none"></div>

            <div className="relative z-10 flex flex-col items-center text-center gap-6 max-w-4xl px-4">
                <div className="flex flex-col items-center gap-6 md:gap-8 mb-4">
                    <h2 className="text-xs md:text-sm text-gray-300 font-medium tracking-[0.2em] uppercase leading-tight">
                        Real-time global population analytics powered by modern data models
                    </h2>
                    <h1 className="relative text-5xl md:text-6xl font-bold text-white tracking-tighter leading-tight drop-shadow-[0_0_25px_rgba(255,255,255,0.15)]">
                        Global Population Metrics
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 font-light tracking-wide leading-relaxed max-w-2xl">
                        Population trends, age structure, migration flows, and growth forecasts. All in one clean, data-driven platform.
                    </p>
                </div>

                <div className="mt-12 w-full max-w-xl">
                    <button className="w-full flex items-center justify-between px-8 py-4 bg-white/5 border border-white/10 rounded-full text-gray-300 hover:bg-white/10 hover:border-white/20 transition-all group backdrop-blur-sm">
                        <span className="text-lg font-light">Select a Country to View the Analysis</span>
                        <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                    </button>
                </div>
            </div>

            {/* Social Links */}
            <div className="absolute bottom-24 flex gap-8">
                <SocialIcon
                    href="https://github.com/fehu-zone/DemographAI"
                    icon={<Github className="w-5 h-5" />}
                />
                <SocialIcon
                    href="https://www.linkedin.com/in/ahmetkaradas/"
                    icon={<Linkedin className="w-5 h-5" />}
                />
                <SocialIcon
                    href="https://ahmetkaradas.site/"
                    icon={<Globe className="w-5 h-5" />}
                />
            </div>
        </section>
    );
}
