
"use client";

import { useEffect, useState } from "react";
import {
    FolderKanban,
    Code2,
    GraduationCap,
    Plus,
    ArrowUpRight,
    MoreHorizontal,
    Clock3,
    CheckCircle2,
    Pencil,
    UserRound,
} from "lucide-react";
import Link from "next/link";

type Project = {
    id: number;
    title: string;
    description: string;
    image: string;
    status: "Completed" | "In Progress";
    created_at: string;
};

type DashboardStats = {
    projects: number;
    skills: number;
    education: number;
};

export default function AdminOverview() {
    const [stats, setStats] = useState<DashboardStats>({
        projects: 0,
        skills: 0,
        education: 0,
    });

    const [recentProjects, setRecentProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [projectRes, skillRes, educationRes] =
                    await Promise.all([
                        fetch("/api/projects"),
                        fetch("/api/skill"),
                        fetch("/api/education"),
                    ]);

                const [projectResult, skillResult, educationResult] =
                    await Promise.all([
                        projectRes.json(),
                        skillRes.json(),
                        educationRes.json(),
                    ]);

                // PROJECTS
                const projects: Project[] = projectResult.data ?? [];

                const sortedProjects = [...projects].sort(
                    (a, b) =>
                        new Date(b.created_at).getTime() -
                        new Date(a.created_at).getTime()
                );

                setRecentProjects(sortedProjects.slice(0, 3));

                // SKILLS
                const skills = skillResult.data?.skills ?? [];

                // EDUCATION
                const education = educationResult.data ?? [];

                // DASHBOARD STATISTICS
                setStats({
                    projects: projects.length,
                    skills: skills.length,
                    education: education.length,
                });
            } catch (error) {
                console.error("Dashboard data fetch error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const statItems = [
        {
            title: "Total Projects",
            value: stats.projects,
            description: "Projects in your portfolio",
            icon: FolderKanban,
        },
        {
            title: "Total Skills",
            value: stats.skills,
            description: "Across different categories",
            icon: Code2,
        },
        {
            title: "Education",
            value: stats.education,
            description: "Learning topics",
            icon: GraduationCap,
        },
    ];

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    };

    return (
        <div className="space-y-8">

            {/* PAGE HEADING */}
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-brand">
                        Dashboard / Overview
                    </p>

                    <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        Welcome back, Samiul.
                    </h1>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Manage your portfolio and keep everything up to date.
                    </p>
                </div>

                <Link
                    href="/dashboard/projects/create"
                    className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                    <Plus size={17} />
                    Add New Project
                </Link>
            </div>

            {/* STATISTICS */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {statItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.title}
                            className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-brand">
                                    <Icon size={21} />
                                </div>

                                <MoreHorizontal
                                    size={20}
                                    className="text-muted-foreground"
                                />
                            </div>

                            <h2 className="mt-5 text-3xl font-semibold tracking-tight">
                                {loading ? "—" : String(item.value).padStart(2, "0")}
                            </h2>

                            <p className="mt-1 text-sm font-medium">
                                {item.title}
                            </p>

                            <p className="mt-1 text-xs text-muted-foreground">
                                {item.description}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* PROJECTS + QUICK INFO */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* RECENT PROJECTS */}
                <section className="rounded-2xl border border-border bg-card p-5 sm:p-6 xl:col-span-2">

                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="font-semibold">
                                Recent Projects
                            </h2>

                            <p className="mt-1 text-xs text-muted-foreground">
                                Your recently added projects
                            </p>
                        </div>

                        <Link
                            href="/dashboard/projects"
                            className="flex items-center gap-1 text-xs font-medium text-brand"
                        >
                            View All <ArrowUpRight size={15} />
                        </Link>
                    </div>

                    <div className="mt-6 space-y-3">

                        {loading ? (
                            <div className="space-y-3">
                                {[1, 2, 3].map((item) => (
                                    <div
                                        key={item}
                                        className="h-20 animate-pulse rounded-xl bg-muted/10"
                                    />
                                ))}
                            </div>
                        ) : recentProjects.length > 0 ? (
                            recentProjects.map((project) => (
                                <div
                                    key={project.id}
                                    className="flex flex-col justify-between gap-4 rounded-xl border border-border p-4 transition-colors hover:bg-surface-alt/50 sm:flex-row sm:items-center"
                                >
                                    <div className="flex min-w-0 items-center gap-3">

                                        {/* PROJECT IMAGE */}
                                        <div
                                            role="img"
                                            aria-label={project.title}
                                            className="size-14 shrink-0 rounded-xl border border-border bg-cover bg-center bg-no-repeat"
                                            style={{
                                                backgroundImage: `url("${project.image}")`,
                                            }}
                                        />

                                        <div className="min-w-0">
                                            <h3 className="truncate text-sm font-medium">
                                                {project.title}
                                            </h3>

                                            <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                                                {project.description}
                                            </p>

                                            <p className="mt-1 text-[11px] text-muted-foreground">
                                                {formatDate(project.created_at)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between gap-4 sm:justify-end">

                                        <span
                                            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs ${project.status === "Completed"
                                                    ? "bg-primary/10 text-brand"
                                                    : "bg-yellow-500/10 text-yellow-500"
                                                }`}
                                        >
                                            {project.status === "Completed" ? (
                                                <CheckCircle2 size={13} />
                                            ) : (
                                                <Clock3 size={13} />
                                            )}

                                            {project.status}
                                        </span>

                                        <Link
                                            href={`/dashboard/projects/edit/${project.id}`}
                                            aria-label={`Edit ${project.title}`}
                                        >
                                            <Pencil
                                                size={16}
                                                className="text-muted-foreground transition-colors hover:text-brand"
                                            />
                                        </Link>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="rounded-xl border border-dashed border-border py-10 text-center">
                                <FolderKanban
                                    size={28}
                                    className="mx-auto text-muted-foreground"
                                />

                                <p className="mt-3 text-sm font-medium">
                                    No projects found
                                </p>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    Add your first project to see it here.
                                </p>
                            </div>
                        )}

                    </div>
                </section>

                {/* QUICK ACTIONS — UNCHANGED */}
                <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">

                    <h2 className="font-semibold">Quick Actions</h2>

                    <p className="mt-1 text-xs text-muted-foreground">
                        Manage your portfolio content
                    </p>

                    <div className="mt-6 space-y-3">

                        {[
                            { title: "Personal Information", icon: UserRound, href: "/dashboard/personal-info" },
                            { title: "Manage Skills", icon: Code2, href: "/dashboard/skills" },
                            { title: "Manage Projects", icon: FolderKanban, href: "/dashboard/projects" },
                            { title: "Update Education", icon: GraduationCap, href: "/dashboard/education" },
                        ].map((item) => {
                            const Icon = item.icon;

                            return (
                                <Link
                                    href={item.href}
                                    key={item.title}
                                    className="flex items-center justify-between rounded-xl border border-border p-3 transition-colors hover:bg-surface-alt"
                                >
                                    <div className="flex items-center gap-3">
                                        <Icon
                                            size={18}
                                            className="text-brand"
                                        />

                                        <span className="text-sm font-medium">
                                            {item.title}
                                        </span>
                                    </div>

                                    <ArrowUpRight
                                        size={16}
                                        className="text-muted-foreground"
                                    />
                                </Link>
                            );
                        })}

                    </div>
                </section>

            </div>

            {/* FOOTER */}
            <footer className="flex flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
                <p>© 2026 Samiul Islam. All rights reserved.</p>
                <p>Personal Portfolio Admin Panel</p>
            </footer>

        </div>
    );
}
