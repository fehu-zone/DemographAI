"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PageTransitionProps {
    children: React.ReactNode;
    className?: string;
}

export function PageTransition({ children, className }: PageTransitionProps) {
    return (
        <motion.div
            initial={{ opacity: 0, filter: "blur(12px)", scale: 0.98 }}
            animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            exit={{ opacity: 0, filter: "blur(12px)", scale: 0.98 }}
            transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1] // Custom "Premium" Bezier
            }}
            className={cn("w-full flex flex-col items-center", className)}
        >
            {children}
        </motion.div>
    );
}
