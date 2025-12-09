"use client";

import { motion } from "framer-motion";

interface TechCardProps {
    name: string;
    icon: React.ElementType;
    index: number;
}

export function TechCard({ name, icon: Icon, index }: TechCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -5 }}
            className="group relative aspect-square flex flex-col items-center justify-center bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm cursor-pointer hover:bg-white/10 hover:border-brand-cyan/30 transition-all duration-300"
        >
            <Icon className="w-16 h-16 md:w-24 md:h-24 text-gray-400 group-hover:text-white transition-colors duration-300 mb-6 stroke-[1.5]" />
            <span className="text-gray-500 group-hover:text-brand-cyan text-sm md:text-base font-medium tracking-wider uppercase transition-colors duration-300">
                {name}
            </span>
        </motion.div>
    );
}
