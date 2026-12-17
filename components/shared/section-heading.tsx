"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
    label: string;
    title: string;
    subtitle?: string;
    className?: string;
};

export default function SectionHeading({
    label,
    title,
    subtitle,
    className,
}: SectionHeadingProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={cn("mb-8 max-w-2xl sm:mb-10", className)}
        >
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-brand">
                <span className="h-px w-8 bg-primary" />
                {label}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {title}
            </h2>
            {subtitle && (
                <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
}