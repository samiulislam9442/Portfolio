/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { motion, MotionConfig, type Variants } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/helperFn/scroll-to-section";

const smoothEase = [0.22, 1, 0.36, 1] as const;

// হেডস্যার: বাচ্চাদের একে একে আসতে বলে
const container: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
};

// প্রতিটা বাচ্চা: নিচ থেকে ভেসে ওঠে
const item: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: smoothEase },
    },
};

export default function HeroSection({ personalInfo, socialLinks }: { personalInfo: any; socialLinks: any }) {

    return (

        <MotionConfig reducedMotion="user">

            <section id="home" className="relative scroll-mt-0 overflow-hidden">
                {/* ===== ব্যাকগ্রাউন্ড: হালকা গ্রিড ===== */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0
                    bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)]
                    bg-size-[72px_72px] opacity-25
                    [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_70%)]"
                />

                <div className="relative mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-4 pt-28 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20">
                    {/* ===== বাম: লেখা ===== */}
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="flex flex-col items-start"
                    >
                        {/* Status badge */}
                        <motion.div
                            variants={item}
                            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 font-mono text-xs text-muted-foreground shadow-sm"
                        >
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                                <span className="relative inline-flex size-2 rounded-full bg-primary" />
                            </span>
                            Currently Learning {personalInfo.currentlyLearning}
                        </motion.div>

                        <motion.h1
                            variants={item}
                            className="font-mono text-xs uppercase tracking-[0.25em] text-brand sm:text-sm"
                        >
                            {personalInfo.greeting}
                        </motion.h1>

                        <motion.h2
                            variants={item}
                            className="mt-4 max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl"
                        >
                            I build thoughtful{" "}
                            <span className="text-brand">
                                digital experiences
                            </span>{" "}
                            for the web.
                        </motion.h2>

                        <motion.p
                            variants={item}
                            className="mt-5 text-base font-medium text-foreground sm:text-lg"
                        >
                            {personalInfo.title}
                        </motion.p>

                        <motion.p
                            variants={item}
                            className="mt-3 max-w-xl leading-relaxed text-muted-foreground"
                        >
                            {personalInfo.description}
                        </motion.p>

                        {/* CTA বাটন */}
                        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
                            {/* 🔧 তোমার কাজ: onClick এ #projects এ scroll */}
                            <motion.div
                                onClick={() => scrollToSection("projects")}
                                whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>
                                <Button type="button" className="h-11 gap-2 rounded-full px-6">
                                    View My Projects
                                    <ArrowDown />
                                </Button>
                            </motion.div>

                            {/* 🔧 তোমার কাজ: onClick এ #contact এ scroll */}
                            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>
                                <Button
                                    onClick={() => scrollToSection("contact")}
                                    type="button"
                                    variant="outline"
                                    className="h-11 rounded-full border-border bg-transparent px-6 text-foreground hover:bg-card hover:text-brand"
                                >
                                    Contact Me
                                </Button>
                            </motion.div>

                        </motion.div>

                        {/* Social লিংক */}
                        <motion.ul variants={item} className="mt-10 flex items-center gap-6">
                            {socialLinks.map((social: any) => (
                                <li key={social.label}>
                                    <a
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        {social.label}
                                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                                    </a>
                                </li>
                            ))}
                        </motion.ul>
                    </motion.div>

                    {/* ===== ডান: ছবি ===== */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: smoothEase }}
                        className="relative order-first mx-auto w-full max-w-xs sm:max-w-sm lg:order-none lg:max-w-md"
                    >
                        {/* পেছনের arch আকৃতি */}
                        <div
                            aria-hidden
                            className="absolute inset-x-6 top-12 bottom-0 rounded-t-full border border-border bg-card/70"
                        />
                        {/* খুব হালকা ক্রিম আলো */}
                        <div
                            aria-hidden
                            className="absolute top-1/3 left-1/2 size-64 -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
                        />

                        {/* ছবি: আস্তে আস্তে ভাসতে থাকে */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative hidden dark:block aspect-[4/5]"
                        >
                            <Image
                                src={personalInfo.profileImage}
                                alt="Portrait of Samiul Islam"
                                fill
                                priority
                                sizes="(min-width: 1024px) 448px, (min-width: 640px) 384px, 320px"
                                className="object-contain object-bottom"
                            />
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, -0, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative dark:hidden aspect-[4/5]"
                        >
                            <Image
                                src={personalInfo.lightProfileImage}
                                alt="Portrait of Samiul Islam"
                                fill
                                priority
                                sizes="(min-width: 1024px) 448px, (min-width: 640px) 384px, 320px"
                                className="object-contain object-bottom"
                            />
                        </motion.div>

                        {/* নিচে ফেড, যাতে ছবি ব্যাকগ্রাউন্ডে মিশে যায় */}
                        <div
                            aria-hidden
                            className="absolute hidden dark:block inset-x-0 bottom-0 h-24 bg-linear-to-t from-background to-transparent"
                        />

                        {/* ভাসমান ছোট কার্ড */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 1, ease: smoothEase }}
                            className="absolute bottom-16 -left-2 rounded-xl border border-border bg-card/90 px-4 py-3 shadow-lg backdrop-blur-xl sm:-left-8"
                        >
                            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                                Current Focus
                            </p>
                            <p className="mt-1 text-sm font-medium text-foreground">
                                {personalInfo.focus}
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}