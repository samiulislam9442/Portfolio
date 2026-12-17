/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import { Check, ExternalLink, ImageIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import type { ProjectStatus } from "@/data/projects";
import { cn } from "@/lib/utils";

const statusStyles: Record<ProjectStatus, string> = {
    Completed: "border-border bg-surface-alt text-foreground",
    "In Progress": "border-primary/30 bg-primary/10 text-brand",
    Planned: "border-border bg-surface-alt text-muted-foreground",
};

export default function ProjectCard({ project }: { project: any }) {
    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-primary/20">
            {/* ===== ছবি ===== */}
            <div className="relative aspect-video overflow-hidden border-b border-border bg-surface-alt">
                {project.image ? (
                    <Image
                        src={project.image}
                        alt={`Screenshot of ${project.title}`}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex size-full flex-col items-center justify-center gap-2 text-muted-foreground">
                        <ImageIcon className="size-8" aria-hidden />
                        <p className="font-mono text-xs uppercase tracking-widest">
                            Screenshot coming soon
                        </p>
                    </div>
                )}

                <span
                    className={cn(
                        "absolute top-4 left-4 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur-md",
                        statusStyles[project.status as ProjectStatus]
                    )}
                >
                    {project.status}
                </span>
            </div>

            {/* ===== লেখা ===== */}
            <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech: any) => (
                        <li
                            key={tech}
                            className="rounded-md border border-border bg-surface-alt px-2.5 py-1 font-mono text-xs text-muted-foreground"
                        >
                            {tech}
                        </li>
                    ))}
                </ul>

                <ul className="mt-5 space-y-2">
                    {project.features.slice(0, 3).map((feature: any) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Check className="size-4 shrink-0 text-brand" aria-hidden />
                            {feature}
                        </li>
                    ))}
                </ul>

                {/* ===== লিংক (mt-auto দিয়ে সবসময় নিচে) ===== */}
                <div className="mt-auto flex items-center gap-4 pt-6">
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand"
                        >
                            <ExternalLink className="size-4" aria-hidden />
                            Live Demo
                        </a>
                    )}
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand"
                        >
                            <FaGithub className="size-4" aria-hidden />
                            Source Code
                        </a>
                    )}
                    {!project.liveUrl && !project.githubUrl && (
                        <p className="font-mono text-xs text-muted-foreground">Links coming soon</p>
                    )}
                </div>
            </div>
        </article>
    );
}