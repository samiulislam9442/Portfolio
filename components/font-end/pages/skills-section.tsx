/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";

import SectionHeading from "@/components/shared/section-heading";
import SkillCard from "@/components/shared/skill-card";
import { Skill, } from "@/data/skills";
import { cn } from "@/lib/utils";

export default function SkillsSection() {
    const [activeCategory, setActiveCategory] = useState("all");

    const [skillCategories, setSkillCategories] = useState<any[]>([]);
    const [skills, setSkills] = useState<Skill[]>([]);

    const [loading, setLoading] = useState(true);

    // Fetch skills and categories
    useEffect(() => {
        const getSkills = async () => {
            try {
                const res = await fetch("/api/skill");
                const responseData = await res.json();

                if (!res.ok || !responseData.status) {
                    throw new Error(responseData.message);
                }

                setSkillCategories(responseData.data.categories);
                setSkills(responseData.data.skills);

            } catch (error) {
                console.error("Failed to fetch skills:", error);
            } finally {
                setLoading(false);
            }
        };

        getSkills();
    }, []);

    // Show only categories that have skills
    const visibleCategories = skillCategories.filter(
        (category) =>
            category.name === "all" ||
            skills.some((skill) => skill.category === category.name)
    );

    // Filter skills
    const filteredSkills =
        activeCategory === "all"
            ? skills
            : skills.filter(
                (skill) => skill.category === activeCategory
            );

    return (
        <MotionConfig reducedMotion="user">
            <section id="skills" className="scroll-mt-0 pt-20 sm:pt-10 sm:pb-10">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <SectionHeading
                        label="My Expertise"
                        title="Technologies & Skills"
                        subtitle="Technologies and tools I'm learning and working with."
                    />

                    {/* ===== ক্যাটাগরি বাটন ===== */}
                    <div className="mb-8 flex flex-wrap gap-2">
                        {visibleCategories.map((category) => {
                            const isActive = activeCategory === category.name;

                            return (
                                <motion.button
                                    key={category.id}
                                    type="button"
                                    onClick={() => setActiveCategory(category.name)}
                                    whileTap={{ scale: 0.95 }}
                                    aria-pressed={isActive}
                                    className={cn(
                                        "relative rounded-full border px-5 py-2 text-sm font-medium transition-colors duration-300",
                                        isActive
                                            ? "border-transparent text-background"
                                            : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                                    )}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="skills-active-tab"
                                            className="absolute inset-0 rounded-full bg-primary"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                    <span className="relative z-10">{category.label}</span>
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* ===== কার্ড গ্রিড ===== */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        <AnimatePresence mode="popLayout" initial={false}>
                            {filteredSkills.map((skill) => (
                                <motion.div
                                    key={skill.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                >
                                    <SkillCard skill={skill} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    <p className="mt-10 text-center text-sm text-muted-foreground">
                        Currently learning &amp; improving my skills.
                    </p>
                </div>
            </section>
        </MotionConfig>
    );
}