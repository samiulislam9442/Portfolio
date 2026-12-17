
"use client";

import Link from "next/link";
import { ProjectType } from "@/types/projects";
import {
    Plus,
    Pencil,
    Trash2,
    ExternalLink,
    FolderKanban,
    Globe,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function ProjectsManager({
    projects,
    handleDeleteProject,
}: {
    projects: ProjectType[];
    handleDeleteProject: (id: number) => void;
}) {






    return (
        <section className="mx-auto w-full max-w-7xl space-y-6">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight text-primary">
                        Projects
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage and organize all your portfolio projects.
                    </p>
                </div>

                <Link
                    href="/dashboard/projects/create"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                    <Plus size={18} />
                    Add New Project
                </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-primary/10 p-2 text-primary">
                            <FolderKanban size={20} />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">
                                Total Projects
                            </p>
                            <h3 className="text-2xl font-semibold">
                                {projects.length}
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-primary/10 p-2 text-primary">
                            <Globe size={20} />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">
                                Completed
                            </p>
                            <h3 className="text-2xl font-semibold">
                                {projects.filter(
                                    (p) => p.status === "Completed"
                                ).length}
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="col-span-2 rounded-xl border border-border bg-card p-5 sm:col-span-1">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-primary/10 p-2 text-primary">
                            <FolderKanban size={20} />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">
                                In Progress
                            </p>
                            <h3 className="text-2xl font-semibold">
                                {projects.filter(
                                    (p) => p.status !== "Completed"
                                ).length}
                            </h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Projects Table */}
            <div className="overflow-hidden rounded-xl border border-border bg-card">

                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                    <div>
                        <h2 className="font-semibold">All Projects</h2>
                        <p className="text-xs text-muted-foreground">
                            A list of all your portfolio projects.
                        </p>
                    </div>

                    <span className="rounded-md bg-muted px-3 py-1 text-xs font-medium">
                        {projects.length} Projects
                    </span>
                </div>

                {projects.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                        <FolderKanban
                            size={40}
                            className="mb-4 text-muted-foreground"
                        />
                        <h3 className="font-semibold">No projects found</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Start by adding your first project.
                        </p>
                        <Link
                            href="/dashboard/projects/create"
                            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground"
                        >
                            <Plus size={16} />
                            Add New Project
                        </Link>
                    </div>
                ) : (
                    <div className="w-full overflow-x-auto">
                        <table className="w-full min-w-[850px] text-left text-sm">

                            <thead className="border-b border-border bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                                <tr>
                                    <th className="px-5 py-4 font-medium">
                                        Project
                                    </th>
                                    <th className="px-5 py-4 font-medium">
                                        Technologies
                                    </th>
                                    <th className="px-5 py-4 font-medium">
                                        Status
                                    </th>
                                    <th className="px-5 py-4 font-medium">
                                        Links
                                    </th>
                                    <th className="px-5 py-4 text-right font-medium">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-border">
                                {projects.map((project) => {
                                    return (
                                        <tr
                                            key={project.id}
                                            className="transition-colors hover:bg-muted/30"
                                        >
                                            {/* Project */}
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                                                        {project.image ? (
                                                            // eslint-disable-next-line @next/next/no-img-element
                                                            <img
                                                                src={project.image}
                                                                alt={project.title}
                                                                className="h-full w-full object-cover"
                                                            />
                                                        ) : (
                                                            <div className="flex h-full items-center justify-center">
                                                                <FolderKanban
                                                                    size={20}
                                                                    className="text-muted-foreground"
                                                                />
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="min-w-0">
                                                        <p className="max-w-[220px] truncate font-medium text-foreground">
                                                            {project.title}
                                                        </p>
                                                        <p className="mt-1 max-w-[220px] truncate text-xs text-muted-foreground">
                                                            {project.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Technologies */}
                                            <td className="px-5 py-4">
                                                <div className="flex max-w-[220px] flex-wrap gap-1.5">
                                                    {project.technologies
                                                        ?.slice(0, 3)
                                                        .map((tech, i) => (
                                                            <span
                                                                key={i}
                                                                className="rounded-md border border-border bg-muted/50 px-2 py-1 text-xs"
                                                            >
                                                                {tech}
                                                            </span>
                                                        ))}

                                                    {(project.technologies?.length ?? 0) > 3 && (
                                                        <span className="rounded-md bg-primary/10 px-2 py-1 text-xs text-primary">
                                                            +{project.technologies!.length - 3}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>

                                            {/* Status */}
                                            <td className="px-5 py-4">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${project.status === "Completed"
                                                        ? "bg-primary/10 text-primary"
                                                        : "bg-amber-500/10 text-amber-600"
                                                        }`}
                                                >
                                                    <span
                                                        className={`h-1.5 w-1.5 rounded-full ${project.status === "Completed"
                                                            ? "bg-primary"
                                                            : "bg-amber-500"
                                                            }`}
                                                    />
                                                    {project.status}
                                                </span>
                                            </td>

                                            {/* Links */}
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    {project.liveUrl && (
                                                        <a
                                                            href={project.liveUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            title="Live Website"
                                                            className="text-muted-foreground transition-colors hover:text-primary"
                                                        >
                                                            <ExternalLink size={18} />
                                                        </a>
                                                    )}

                                                    {project.githubUrl && (
                                                        <a
                                                            href={project.githubUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            title="GitHub Repository"
                                                            className="text-muted-foreground transition-colors hover:text-primary"
                                                        >
                                                            <FaGithub size={18} />
                                                        </a>
                                                    )}

                                                    {!project.liveUrl && !project.githubUrl && (
                                                        <span className="text-xs text-muted-foreground">
                                                            No links
                                                        </span>
                                                    )}
                                                </div>
                                            </td>

                                            {/* Actions */}
                                            <td className="px-5 py-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link
                                                        href={`/dashboard/projects/edit/${project.id}`}
                                                        title="Edit Project"
                                                        className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary"
                                                    >
                                                        <Pencil size={16} />
                                                    </Link>

                                                    <button
                                                        onClick={() => handleDeleteProject(Number(project.id))}
                                                        type="button"
                                                        title="Delete Project"
                                                        className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:border-destructive hover:bg-destructive/10 hover:text-destructive"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>

                        </table>
                    </div>
                )}
            </div>
        </section>
    );
}
