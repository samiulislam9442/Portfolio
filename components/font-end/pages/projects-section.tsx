"use client";

import { motion, MotionConfig } from "motion/react";

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import ProjectCard from "@/components/shared/project-card";
import SectionHeading from "@/components/shared/section-heading";
import { useEffect, useState } from "react";
import { ProjectType } from "@/types/projects";


const navButton =
    "static size-11 translate-y-0 rounded-full border-border bg-card text-foreground hover:bg-primary hover:text-background";

export default function ProjectsSection() {

    const [projects, setProjects] = useState<ProjectType[]>([]);

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await fetch("/api/projects");
                const resData = await res.json();

                if (Array.isArray(resData.data)) {
                    const formattedProjects = resData.data.map((project: ProjectType) => {
                        const { features, technologies, ...rest } = project;

                        // যদি string হয় তবেই JSON.parse করবে, নাহলে যা আছে তাই রাখবে
                        const featuresMain = typeof features === "string" ? JSON.parse(features) : (features || []);
                        const technologiesMain = typeof technologies === "string" ? JSON.parse(technologies) : (technologies || []);

                        return {
                            ...rest,
                            features: featuresMain,
                            technologies: technologiesMain,
                        };
                    });
                    setProjects(formattedProjects); // আপনার স্টেটে সেট করুন
                }
            } catch (error) {
                console.error("Error parsing projects:", error);
            }
        };

        getData();
    }, []);



    return (
        <MotionConfig reducedMotion="user">
            <section id="projects" className="scroll-mt-0 pt-20 sm:pt-10 sm:pb-10">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <SectionHeading
                        label="My Work"
                        title="Featured Projects"
                        subtitle="Some of the projects I've built while learning and exploring web development."
                    />

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <Carousel opts={{ align: "start" }}>
                            <CarouselContent className="-ml-4">
                                {projects.map((project) => (
                                    <CarouselItem key={project.id} className="pl-4 md:basis-1/2">
                                        <motion.div whileHover={{ y: -6 }} className="h-full">
                                            <ProjectCard project={project} />
                                        </motion.div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>

                            {/* ===== আগে/পরে বাটন ===== */}
                            <div className="mt-8 flex items-center justify-end gap-3">
                                <CarouselPrevious className={navButton} />
                                <CarouselNext className={navButton} />
                            </div>
                        </Carousel>
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}