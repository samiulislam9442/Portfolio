"use client";
import { motion, MotionConfig, type Variants } from "motion/react";
import { Check } from "lucide-react";

import SectionHeading from "@/components/shared/section-heading";
import { EducationItem, type TopicStatus } from "@/data/education";
import { cn } from "@/lib/utils";
import DynamicIcon from "@/components/shared/dynamic-icon";
import { useEffect, useState } from "react";

const smoothEase = [0.22, 1, 0.36, 1] as const;

const topicStyles: Record<TopicStatus, string> = {
    completed: "border-border bg-surface-alt text-foreground",
    learning: "border-primary/30 bg-primary/10 text-brand",
    upcoming: "border-dashed border-border text-muted-foreground/60",
};

const legend: { status: TopicStatus; label: string }[] = [
    { status: "completed", label: "Completed" },
    { status: "learning", label: "Learning now" },
    { status: "upcoming", label: "Upcoming" },
];

const list: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.2 },
    },
};

const entry: Variants = {
    hidden: { opacity: 0, x: -20 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: smoothEase },
    },
};

function TopicChip({
    name,
    status,
}: {
    name: string;
    status: TopicStatus;
}) {
    return (
        <span
            className={cn(
                "inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] sm:px-3 sm:text-xs",
                topicStyles[status]
            )}
        >
            {status === "completed" && (
                <Check className="size-3 shrink-0 text-brand" aria-hidden />
            )}

            {status === "learning" && (
                <span
                    className="size-1.5 shrink-0 animate-pulse rounded-full bg-primary"
                    aria-hidden
                />
            )}

            <span className="break-words">{name}</span>
        </span>
    );
}

export default function EducationSection() {


    const [educationItems, setEducationItems] = useState<EducationItem[]>([]);


    useEffect(() => {

        const getData = async () => {

            const res = await fetch('/api/education');

            const resData = await res.json();
            const data = resData.data;

            setEducationItems(data)

        }

        getData();

    }, [])

    return (
        <MotionConfig reducedMotion="user">
            <section
                id="education"
                className="scroll-mt-10 py-14 sm:py-16 lg:py-20"
            >
                <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">

                    <SectionHeading
                        label="My Journey"
                        title="Education & Learning Journey"
                        subtitle="Where I've studied and what I'm learning right now."
                    />

                    {/* Legend */}
                    <div className="mb-8 mt-8 flex flex-wrap gap-2 sm:mb-10">
                        {legend.map((item) => (
                            <TopicChip
                                key={item.status}
                                name={item.label}
                                status={item.status}
                            />
                        ))}
                    </div>

                    {/* Timeline */}
                    <div className="relative">

                        {/* Timeline Line */}
                        <motion.div
                            aria-hidden
                            initial={{ scaleY: 0 }}
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{
                                duration: 1.2,
                                ease: smoothEase,
                            }}
                            className="absolute bottom-2 left-4 top-2 w-px origin-top bg-border sm:left-5"
                        />

                        <motion.ol
                            variants={list}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="space-y-6 sm:space-y-8"
                        >
                            {educationItems.map((item) => {
                                return (
                                    <motion.li
                                        key={item.id}
                                        variants={entry}
                                        className="relative pl-11 sm:pl-14"
                                    >
                                        {/* Timeline Icon */}
                                        <span className="absolute left-0 top-0 flex size-8 items-center justify-center rounded-full border border-border bg-card text-brand sm:size-10">
                                            <DynamicIcon name={item.icon.trim()} />
                                        </span>

                                        {/* Education Card */}
                                        <article className="min-w-0 rounded-xl border border-border bg-card p-4 transition-colors duration-300 hover:border-primary/20 sm:rounded-2xl sm:p-6 lg:p-8">

                                            {/* Header */}
                                            <div className="flex min-w-0 flex-col items-start gap-3 sm:flex-row sm:justify-between">
                                                <div className="min-w-0">
                                                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs">
                                                        {item.period}
                                                    </p>

                                                    <h3 className="mt-2 break-words text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
                                                        {item.title}
                                                    </h3>
                                                </div>

                                                <span
                                                    className={cn(
                                                        "shrink-0 rounded-full border px-3 py-1 font-mono text-[9px] uppercase tracking-wider sm:text-[10px]",
                                                        item.status === "Ongoing"
                                                            ? "border-primary/30 bg-primary/10 text-brand"
                                                            : "border-border bg-surface-alt text-muted-foreground"
                                                    )}
                                                >
                                                    {item.status}
                                                </span>
                                            </div>

                                            {/* Description */}
                                            <ul className="mt-4 space-y-2">
                                                {item.points.map((point) => (
                                                    <li
                                                        key={point}
                                                        className="text-xs leading-6 text-muted-foreground sm:text-sm sm:leading-relaxed"
                                                    >
                                                        {point}
                                                    </li>
                                                ))}
                                            </ul>

                                            {/* Topic Groups */}
                                            {item.topic_groups && (
                                                <div className="mt-5 space-y-5 border-t border-border pt-5 sm:mt-6 sm:pt-6">
                                                    {item.topic_groups.map((group) => (
                                                        <div key={group.title}>
                                                            <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-brand sm:text-xs">
                                                                {group.title}
                                                            </p>

                                                            <div className="flex flex-wrap gap-2">
                                                                {group.topics.map((topic) => (
                                                                    <TopicChip
                                                                        key={topic.name}
                                                                        name={topic.name}
                                                                        status={topic.status}
                                                                    />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </article>
                                    </motion.li>
                                );
                            })}
                        </motion.ol>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
