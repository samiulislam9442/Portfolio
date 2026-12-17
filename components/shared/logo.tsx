"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type LogoProps = {
    className?: string;
};

export default function Logo({ className }: LogoProps) {
    return (
        <motion.span
            initial="rest"
            animate="rest"
            whileHover="hover"
            className={cn(
                "inline-flex items-baseline text-xl font-bold tracking-tight text-foreground sm:text-2xl",
                className
            )}
        >
            SAMIUL
            <motion.span
                variants={{
                    rest: { scale: 1, y: 0 },
                    hover: { scale: 1.5, y: -2 },
                }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="inline-block text-brand"
            >
                .
            </motion.span>
        </motion.span>
    );
}