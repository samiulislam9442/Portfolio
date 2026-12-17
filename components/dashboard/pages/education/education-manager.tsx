"use client";
import {
    BookOpen,
    Code,
    School,
    GraduationCap,
    Layers,
    BookMarked,
    CheckCircle2,
    Clock3,
    CircleDashed,
    Plus,
    Pencil,
    Trash2,
    ArrowUpRight,
    ListChecks,
    MoreHorizontal,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type {
    EducationItem,
    TopicStatus,
} from "@/data/education";
import Link from "next/link";
import { useState } from "react";

type Props = {
    educationItems: EducationItem[];
};

const iconMap = {
    BookOpen,
    Code,
    School,
    GraduationCap,
};

const topicStatusConfig: Record<
    TopicStatus,
    {
        label: string;
        icon: typeof CheckCircle2;
        className: string;
    }
> = {
    completed: {
        label: "Completed",
        icon: CheckCircle2,
        className: "border-border bg-surface-alt text-foreground",
    },
    learning: {
        label: "Learning",
        icon: Clock3,
        className: "border-primary/30 bg-primary/10 text-brand",
    },
    upcoming: {
        label: "Upcoming",
        icon: CircleDashed,
        className: "border-dashed border-border text-muted-foreground",
    },
};

export default function EducationManager({ educationItems: educationItemsProp, }: Props) {

    const [educationItems, setEducationItems] = useState(() =>
        educationItemsProp.map((item) => ({
            ...item,
            topic_groups: item.topic_groups ?? [],
        }))
    );

    const handleDelete = async (id: string | number) => {

        const isConfirm = confirm('Are you sure you want to remove it?');
        if (!isConfirm) return;

        const res = await fetch(`/api/education`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ id }),
        });

        const resData = await res.json();

        if (resData.status) {
            setEducationItems((prev) => prev.filter((item) => item.id !== id));
        }
    };



    // ─────────────────────────────
    // Overview Calculations
    // ─────────────────────────────

    const totalEducation = educationItems.length;

    const ongoingEducation = educationItems.filter(
        (item) => item.status === "Ongoing"
    ).length;

    const completedEducation = educationItems.filter(
        (item) => item.status === "Completed"
    ).length;

    const totalGroups = educationItems.reduce(
        (total, item) => total + item.topic_groups.length,
        0
    );

    const totalTopics = educationItems.reduce(
        (total, item) =>
            total +
            item.topic_groups.reduce(
                (groupTotal, group) => groupTotal + group.topics.length,
                0
            ),
        0
    );

    const completedTopics = educationItems.reduce(
        (total, item) =>
            total +
            item.topic_groups.reduce(
                (groupTotal, group) =>
                    groupTotal +
                    group.topics.filter(
                        (topic) => topic.status === "completed"
                    ).length,
                0
            ),
        0
    );

    const learningTopics = educationItems.reduce(
        (total, item) =>
            total +
            item.topic_groups.reduce(
                (groupTotal, group) =>
                    groupTotal +
                    group.topics.filter(
                        (topic) => topic.status === "learning"
                    ).length,
                0
            ),
        0
    );

    const upcomingTopics = totalTopics - completedTopics - learningTopics;

    const overview = [
        {
            title: "Total Education",
            value: totalEducation,
            description: "All education records",
            icon: GraduationCap,
        },
        {
            title: "Ongoing",
            value: ongoingEducation,
            description: "Currently in progress",
            icon: Clock3,
        },
        {
            title: "Completed",
            value: completedEducation,
            description: "Finished education",
            icon: CheckCircle2,
        },
        {
            title: "Topic Groups",
            value: totalGroups,
            description: "Learning categories",
            icon: Layers,
        },
        {
            title: "Total Topics",
            value: totalTopics,
            description: "All learning topics",
            icon: BookMarked,
        },
    ];

    return (
        <div className="mx-auto w-full max-w-7xl space-y-8">

            {/* ─────────────────────────────
                Page Header
            ───────────────────────────── */}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <div className="mb-2 flex items-center gap-2 text-brand">
                        <GraduationCap className="size-5" />

                        <span className="text-sm font-medium">
                            Portfolio Management
                        </span>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        Education
                    </h1>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Manage your education and learning journey.
                    </p>
                </div>

                <Link
                    href={"/dashboard/education/create"}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                    <Plus className="size-4" />
                    Add Education
                </Link>
            </div>

            {/* ─────────────────────────────
                Shortcut Overview
            ───────────────────────────── */}

            <section className="space-y-4">

                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-foreground">
                            Overview
                        </h2>

                        <p className="mt-1 text-xs text-muted-foreground">
                            A quick summary of your education records.
                        </p>
                    </div>

                    <span className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
                        Live Summary
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">

                    {overview.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30 sm:p-5"
                            >
                                <div className="flex items-center justify-between gap-2">

                                    <div className="flex size-9 items-center justify-center rounded-lg bg-surface-alt text-brand">
                                        <Icon className="size-4" />
                                    </div>

                                    <ArrowUpRight className="size-4 text-muted-foreground" />
                                </div>

                                <p className="mt-4 text-2xl font-bold tracking-tight text-foreground tabular-nums">
                                    {item.value}
                                </p>

                                <p className="mt-1 text-xs font-medium text-foreground">
                                    {item.title}
                                </p>

                                <p className="mt-1 text-[11px] text-muted-foreground">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}

                </div>
            </section>

            {/* ─────────────────────────────
                Topic Progress Overview
            ───────────────────────────── */}

            <section className="rounded-xl border border-border bg-card p-4 sm:p-6">

                <div className="flex items-center gap-2">
                    <ListChecks className="size-5 text-brand" />

                    <h2 className="font-semibold text-foreground">
                        Learning Progress
                    </h2>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">

                    <div className="rounded-lg bg-surface-alt p-3">
                        <p className="text-xl font-bold text-foreground tabular-nums">
                            {completedTopics}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Completed
                        </p>
                    </div>

                    <div className="rounded-lg bg-primary/10 p-3">
                        <p className="text-xl font-bold text-brand tabular-nums">
                            {learningTopics}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Learning
                        </p>
                    </div>

                    <div className="rounded-lg bg-surface-alt p-3">
                        <p className="text-xl font-bold text-muted-foreground tabular-nums">
                            {upcomingTopics}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Upcoming
                        </p>
                    </div>

                </div>

                <div className="mt-5 flex h-2 overflow-hidden rounded-full bg-surface-alt">
                    {totalTopics > 0 && (
                        <>
                            <div
                                className="bg-brand transition-all"
                                style={{
                                    width: `${(completedTopics / totalTopics) * 100}%`,
                                }}
                            />

                            <div
                                className="bg-primary/40 transition-all"
                                style={{
                                    width: `${(learningTopics / totalTopics) * 100}%`,
                                }}
                            />
                        </>
                    )}
                </div>

                <div className="mt-3 flex justify-between text-xs text-muted-foreground">
                    <span>Topic completion</span>
                    <span className="font-mono text-foreground">
                        {totalTopics > 0
                            ? Math.round((completedTopics / totalTopics) * 100)
                            : 0}%
                    </span>
                </div>

            </section>

            {/* ─────────────────────────────
                Education Records
            ───────────────────────────── */}

            <section className="space-y-5">

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <h2 className="text-lg font-semibold text-foreground">
                            All Education Records
                        </h2>

                        <p className="mt-1 text-xs text-muted-foreground">
                            Manage all your educational information.
                        </p>
                    </div>

                    <span className="text-xs text-muted-foreground">
                        {totalEducation} Records
                    </span>

                </div>

                {educationItems.length === 0 ? (

                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-5 py-14 text-center">

                        <div className="flex size-14 items-center justify-center rounded-full bg-surface-alt text-brand">
                            <GraduationCap className="size-7" />
                        </div>

                        <h3 className="mt-4 font-semibold text-foreground">
                            No Education Found
                        </h3>

                        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                            Start adding your education records to display them here.
                        </p>

                        <button
                            type="button"
                            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
                        >
                            <Plus className="size-4" />
                            Add Education
                        </button>

                    </div>

                ) : (

                    <div className="space-y-5">

                        {educationItems.map((item, index) => {

                            const Icon =
                                iconMap[item.icon as keyof typeof iconMap] ??
                                BookOpen;

                            const itemTopics = item.topic_groups.reduce(
                                (total, group) =>
                                    total + group.topics.length,
                                0
                            );

                            const itemCompleted = item.topic_groups.reduce(
                                (total, group) =>
                                    total +
                                    group.topics.filter(
                                        (topic) => topic.status === "completed"
                                    ).length,
                                0
                            );

                            const itemLearning = item.topic_groups.reduce(
                                (total, group) =>
                                    total +
                                    group.topics.filter(
                                        (topic) => topic.status === "learning"
                                    ).length,
                                0
                            );

                            return (
                                <article
                                    key={item.id}
                                    className="overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/20"
                                >

                                    {/* Card Header */}

                                    <div className="flex flex-col gap-4 p-4 sm:p-6">

                                        <div className="flex items-start justify-between gap-3">

                                            <div className="flex min-w-0 items-start gap-3">

                                                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-alt text-brand">
                                                    <Icon className="size-5" />
                                                </div>

                                                <div className="min-w-0">

                                                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                                        {item.period}
                                                    </p>

                                                    <h3 className="mt-1 break-words text-base font-semibold text-foreground sm:text-lg">
                                                        {item.title}
                                                    </h3>

                                                    <p className="mt-1 text-xs text-muted-foreground">
                                                        Order: {item.sort_order}
                                                    </p>

                                                </div>
                                            </div>

                                            <div className="flex shrink-0 items-center gap-1">

                                                <Link
                                                    href={`/dashboard/education/edit/${item.id}`}
                                                    aria-label={`Edit ${item.title}`}
                                                    className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:bg-surface-alt hover:text-brand"
                                                >
                                                    <Pencil className="size-4" />
                                                </Link>

                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    type="button"
                                                    aria-label={`Delete ${item.title}`}
                                                    className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
                                                >
                                                    <Trash2 className="size-4" />
                                                </button>

                                                <button
                                                    type="button"
                                                    aria-label="More options"
                                                    className="hidden rounded-lg border border-border p-2 text-muted-foreground hover:bg-surface-alt sm:block"
                                                >
                                                    <MoreHorizontal className="size-4" />
                                                </button>

                                            </div>

                                        </div>

                                        <div className="flex flex-wrap items-center gap-2">

                                            <span
                                                className={cn(
                                                    "rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-wider",
                                                    item.status === "Ongoing"
                                                        ? "border-primary/30 bg-primary/10 text-brand"
                                                        : "border-border bg-surface-alt text-muted-foreground"
                                                )}
                                            >
                                                {item.status}
                                            </span>

                                            <span className="rounded-full border border-border px-3 py-1 text-[10px] text-muted-foreground">
                                                {itemTopics} Topics
                                            </span>

                                            <span className="rounded-full border border-border px-3 py-1 text-[10px] text-muted-foreground">
                                                {item.topic_groups.length} Groups
                                            </span>

                                        </div>

                                        {/* Description */}

                                        {item.points.length > 0 && (
                                            <div className="space-y-2 border-t border-border pt-4">

                                                <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                                                    Description
                                                </p>

                                                <ul className="space-y-2">
                                                    {item.points.map((point, pointIndex) => (
                                                        <li
                                                            key={pointIndex}
                                                            className="flex gap-2 text-xs leading-6 text-muted-foreground sm:text-sm"
                                                        >
                                                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                                                            <span>{point}</span>
                                                        </li>
                                                    ))}
                                                </ul>

                                            </div>
                                        )}

                                    </div>

                                    {/* Topic Overview */}

                                    {item.topic_groups.length > 0 && (

                                        <div className="border-t border-border bg-surface-alt/30 p-4 sm:p-6">

                                            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">

                                                <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                                                    <Layers className="size-4 text-brand" />
                                                    Learning Topics
                                                </h4>

                                                <span className="text-xs text-muted-foreground">
                                                    {itemCompleted}/{itemTopics} Completed
                                                </span>

                                            </div>

                                            <div className="space-y-4">

                                                {item.topic_groups.map((group, groupIndex) => (

                                                    <div
                                                        key={`${group.title}-${groupIndex}`}
                                                        className="rounded-lg border border-border bg-card p-3 sm:p-4"
                                                    >

                                                        <div className="mb-3 flex items-center justify-between gap-3">

                                                            <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">
                                                                {group.title}
                                                            </h5>

                                                            <span className="text-[10px] text-muted-foreground">
                                                                {group.topics.length} Topics
                                                            </span>

                                                        </div>

                                                        <div className="flex flex-wrap gap-2">

                                                            {group.topics.map((topic, topicIndex) => {

                                                                const config =
                                                                    topicStatusConfig[topic.status];

                                                                const StatusIcon = config.icon;

                                                                return (
                                                                    <span
                                                                        key={`${topic.name}-${topicIndex}`}
                                                                        className={cn(
                                                                            "inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] sm:text-xs",
                                                                            config.className
                                                                        )}
                                                                    >

                                                                        <StatusIcon className="size-3 shrink-0" />

                                                                        <span className="break-words">
                                                                            {topic.name}
                                                                        </span>

                                                                    </span>
                                                                );
                                                            })}

                                                        </div>

                                                    </div>

                                                ))}

                                            </div>

                                            {/* Individual Topic Progress */}

                                            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[10px] text-muted-foreground">

                                                <span className="flex items-center gap-1.5">
                                                    <CheckCircle2 className="size-3 text-brand" />
                                                    {itemCompleted} Completed
                                                </span>

                                                <span className="flex items-center gap-1.5">
                                                    <Clock3 className="size-3 text-brand" />
                                                    {itemLearning} Learning
                                                </span>

                                                <span className="flex items-center gap-1.5">
                                                    <CircleDashed className="size-3" />
                                                    {itemTopics - itemCompleted - itemLearning} Upcoming
                                                </span>

                                            </div>

                                        </div>

                                    )}

                                </article>
                            );
                        })}

                    </div>

                )}

            </section>

        </div>
    );
}
