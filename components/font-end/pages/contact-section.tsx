/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { motion, MotionConfig, type Variants } from "motion/react";
import { ArrowUpRight, Mail, Phone, } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";

import SectionHeading from "@/components/shared/section-heading";
import ContactEmailForm from "./contactEmailForm";

const smoothEase = [0.22, 1, 0.36, 1] as const;

type ContactMethod = {
    label: string;
    value: string;
    href: string;
    icon: LucideIcon | IconType;
    newTab: boolean;
};




const list: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.12 },
    },
};

const item: Variants = {
    hidden: { opacity: 0, x: -20 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: smoothEase },
    },
};


export default function ContactSection({ contactInfo }: { contactInfo: any }) {


    const contactMethods: ContactMethod[] = [
        {
            label: "Email",
            value: contactInfo.email,
            href: `mailto:${contactInfo.email}`,
            icon: Mail,
            newTab: false,
        },
        {
            label: "WhatsApp",
            value: contactInfo.phoneDisplay,
            href: contactInfo.whatsappLink,
            icon: FaWhatsapp,
            newTab: true,
        },
        {
            label: "Phone & imo",
            value: contactInfo.phoneDisplay,
            href: contactInfo.phoneLink,
            icon: Phone,
            newTab: false,
        },
    ];

    return (
        <MotionConfig reducedMotion="user">
            <section
                id="contact"
                className="scroll-mt-10 py-14 sm:py-16 lg:py-20"
            >
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">

                    <SectionHeading
                        label="Contact"
                        title="Let's Connect"
                        subtitle="Have a project idea, question, or opportunity? Feel free to get in touch."
                    />

                    <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 md:mt-10 md:gap-8 lg:grid-cols-[0.9fr_1.1fr]">

                        {/* Contact Cards */}
                        <motion.ul
                            variants={list}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            className="flex min-w-0 flex-col gap-3 sm:gap-4"
                        >
                            {contactMethods.map((method) => {
                                const Icon = method.icon;

                                return (
                                    <motion.li
                                        key={method.label}
                                        variants={item}
                                        className="min-w-0"
                                    >
                                        <motion.a
                                            href={method.href}
                                            target={method.newTab ? "_blank" : undefined}
                                            rel={method.newTab ? "noopener noreferrer" : undefined}
                                            whileHover={{ y: -4 }}
                                            className="group flex min-w-0 items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors duration-300 hover:border-primary/30 sm:gap-4 sm:rounded-2xl sm:p-5"
                                        >
                                            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-alt text-brand transition-transform duration-300 group-hover:scale-110 sm:size-12 sm:rounded-xl">
                                                <Icon className="size-5" aria-hidden />
                                            </span>

                                            <div className="min-w-0 flex-1">
                                                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs">
                                                    {method.label}
                                                </p>

                                                <p className="mt-1 truncate text-xs font-medium text-foreground sm:text-sm md:text-base">
                                                    {method.value}
                                                </p>
                                            </div>

                                            <ArrowUpRight
                                                aria-hidden
                                                className="size-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                                            />
                                        </motion.a>
                                    </motion.li>
                                );
                            })}
                        </motion.ul>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.6,
                                delay: 0.2,
                                ease: smoothEase,
                            }}
                            className="relative min-w-0 overflow-hidden rounded-xl border border-border bg-card p-4 sm:rounded-2xl sm:p-6 lg:p-8"
                        >
                            <ContactEmailForm />

                        </motion.div>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
