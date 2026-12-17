/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion, MotionConfig, type Variants } from "motion/react";
import { Quote, Rocket } from "lucide-react";

import SectionHeading from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import DynamicIcon from "@/components/shared/dynamic-icon";

const smoothEase = [0.22, 1, 0.36, 1] as const;

const grid: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};

const card: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: smoothEase } },
};

// সব কার্ডের একই বেস স্টাইল
const cardBase =
    "rounded-2xl  bg-card p-6 transition-colors duration-300 hover:border-primary/30 sm:p-8";

export default function AboutSection({ aboutStory,
    quickInfo,
    careerVision,
    learningPhilosophy
}: {
    aboutStory: any;
    quickInfo: any;
    careerVision: any;
    learningPhilosophy: any;
}) {
    return (
        <MotionConfig reducedMotion="user">
            <section id="about" className="scroll-mt-20 pt-20 sm:pt-0 sm:pb-10">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <SectionHeading
                        label="About Me"
                        title="About Me"
                        subtitle="A little introduction about who I am and what I do."
                    />

                    <motion.div
                        variants={grid}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="grid gap-4 lg:grid-cols-3"
                    >
                        {/* ===== কার্ড ১: আমার গল্প (বড়) ===== */}
                        <motion.article
                            variants={card}
                            whileHover={{ y: -4 }}
                            className={cn(cardBase, "lg:col-span-2 lg:row-span-2")}
                        >
                            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                                My Story
                            </p>
                            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                                From curiosity to <span className="text-brand">code</span>.
                            </h3>

                            <div className="mt-6 space-y-4">
                                {aboutStory.map((paragraph: string, index: number) => (
                                    <p key={index} className="leading-relaxed text-muted-foreground">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </motion.article>

                        {/* ===== কার্ড ২: ছোট তথ্য ===== */}
                        <motion.article variants={card} whileHover={{ y: -4 }} className={cardBase}>
                            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                                Quick Info
                            </p>

                            <ul className="mt-5 space-y-4">
                                {quickInfo.map((info: any) => {
                                    return (
                                        <li key={info.label} className="flex items-center gap-3">
                                            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-alt text-brand">
                                                <DynamicIcon name={info.icon.trim()} className="size-4" />
                                            </span>
                                            <div>
                                                <p className="text-xs text-muted-foreground">{info.label}</p>
                                                <p className="text-sm font-medium text-foreground">{info.value}</p>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </motion.article>

                        {/* ===== কার্ড ৩: ক্যারিয়ার স্বপ্ন ===== */}
                        <motion.article variants={card} whileHover={{ y: -4 }} className={cardBase}>
                            <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-surface-alt text-brand">
                                <Rocket className="size-5" />
                            </span>
                            <p className="mt-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                                Career Vision
                            </p>
                            <h3 className="mt-2 text-lg font-semibold text-foreground">
                                {careerVision.role}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                {careerVision.description}
                            </p>
                        </motion.article>

                        {/* ===== কার্ড ৪: শেখার দর্শন (পুরো চওড়া) ===== */}
                        <motion.article
                            variants={card}
                            whileHover={{ y: -4 }}
                            className={cn(
                                cardBase,
                                "flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-3"
                            )}
                        >
                            <Quote className="size-8 shrink-0 text-brand" />
                            <div>
                                <blockquote className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                                    {learningPhilosophy}
                                </blockquote>
                                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                                    My Learning Philosophy
                                </p>
                            </div>
                        </motion.article>
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}