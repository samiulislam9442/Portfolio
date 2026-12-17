/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion } from "motion/react";
import { ArrowUp, ArrowUpRight } from "lucide-react";

import Logo from "@/components/shared/logo";
import { navLinks } from "@/data/nav-links";
import { scrollToSection } from "@/lib/helperFn/scroll-to-section";
import DynamicIcon from "@/components/shared/dynamic-icon";

export default function Footer({ socialLinks }: { socialLinks: any }) {
    const currentYear = 2026;

    return (
        <footer className="border-t border-border bg-surface-alt">
            <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
                    {/* ===== লোগো + বর্ণনা ===== */}
                    <div>
                        <button
                            type="button"
                            onClick={() => scrollToSection("home")}
                            aria-label="Go to home section"
                            className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                            <Logo className="text-3xl sm:text-3xl" />
                        </button>
                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                            Student and aspiring full-stack web developer from Bangladesh,
                            learning and building modern web applications one project at a time.
                        </p>

                        {/* ===== সোশ্যাল আইকন বাটন ===== */}
                        <div className="mt-15 flex items-center gap-3">
                            {socialLinks.map((social: any) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-alt text-brand"
                                >
                                    <DynamicIcon name={social.icon?.trim()} className="size-4" />
                                </a>
                            ))}

                        </div>

                    </div>

                    {/* ===== নেভিগেশন ===== */}
                    <nav aria-label="Footer navigation">
                        <p className="font-mono text-xs uppercase tracking-widest text-brand">Navigation</p>
                        <ul className="mt-4 space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.id}>
                                    <button
                                        type="button"
                                        onClick={() => scrollToSection(link.id)}
                                        className="text-sm text-muted-foreground transition-all duration-300 hover:translate-x-1 hover:text-foreground"
                                    >
                                        {link.title}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* ===== Social ===== */}
                    <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-brand">Connect</p>
                        <ul className="mt-4 space-y-3">
                            {socialLinks.map((social: any) => (
                                <li key={social.label}>
                                    <a
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        {social.label}
                                        <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* ===== নিচের লাইন ===== */}
                <div className="mt-16 flex flex-col-reverse items-center justify-between gap-6 border-t border-border pt-8 sm:flex-row">
                    <p className="text-sm text-muted-foreground">
                        © {currentYear} Samiul Islam. All rights reserved.
                    </p>

                    <motion.button
                        type="button"
                        onClick={() => scrollToSection("home")}
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
                    >
                        Back to top
                        <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-brand" />
                    </motion.button>
                </div>
            </div>
        </footer>
    );
}