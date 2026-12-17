/* eslint-disable react-hooks/incompatible-library */
"use client";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    educationSchema,
    type EducationFormValues,
} from "@/lib/validations/education.schema";

import {
    Plus,
    Trash2,
    GraduationCap,
    BookOpen,
    Save,
} from "lucide-react";
import TopicGroupFields from "./TopicGroupFields";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";


// ─────────────────────────────────────
// Main Create Form
// ─────────────────────────────────────

export default function CreateEducationForm() {

    const {
        register,
        control,
        watch,
        reset,
        setValue,
        handleSubmit,
        formState: { errors },
    } = useForm<EducationFormValues>({
        resolver: zodResolver(educationSchema),

        defaultValues: {
            title: "",
            period: "",
            status: "Ongoing",
            icon: "BookOpen",
            sort_order: 0,

            points: [""],

            topic_groups: [],
        },
    });

    const router = useRouter();

    // Dynamic Points
    const points = watch("points") ?? [];
    const addPoint = () => setValue("points", [...points, ""]);
    const removePoint = (index: number) =>
        setValue("points", points.filter((_, pointIndex) => pointIndex !== index));

    // Dynamic Topic Groups
    const {
        fields: topicGroups,
        append: addTopicGroup,
        remove: removeTopicGroup,
    } = useFieldArray({
        control,
        name: "topic_groups",
    });

    // Submit Handler

    const onSubmit = async (data: EducationFormValues) => {
        try {
            const res = await fetch("/api/education", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const resData = await res.json();

            // Handle API Error
            if (!res.ok || !resData.status) {
                toast.error(resData.message || "Failed to create education");
                console.error("Education Error:", resData);
                return;
            }

            // Success
            toast.success("Education created successfully!");

            // Reset Form
            reset();

            // Redirect
            router.push("/dashboard/education");

            // Refresh Server Data
            router.refresh();

        } catch (error) {
            console.error("Education Submit Error:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong!"
            );
        }
    };

    return (
        <section className="mx-auto w-full max-w-5xl space-y-8">

            {/* Page Header */}
            <div>
                <div className="mb-2 flex items-center gap-2 text-primary">
                    <GraduationCap className="size-5" />
                    <span className="text-sm font-medium">
                        Portfolio Management
                    </span>
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Create Education
                </h1>

                <p className="mt-2 text-sm text-muted-foreground">
                    Add your educational background and learning journey.
                </p>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-8"
            >

                {/* ───────── Basic Information ───────── */}

                <div className="space-y-5 rounded-xl border border-border bg-card p-4 sm:p-6">

                    <div className="flex items-center gap-2 border-b border-border pb-4">
                        <BookOpen className="size-5 text-primary" />
                        <h2 className="font-semibold text-foreground">
                            Basic Information
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        {/* Title */}
                        <div className="space-y-2 sm:col-span-2">
                            <label className="text-sm font-medium text-foreground">
                                Education Title *
                            </label>

                            <input
                                {...register("title")}
                                placeholder="e.g. Full-Stack Web Development Course"
                                className="w-full rounded-lg border border-border bg-background px-3 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
                            />

                            {errors.title && (
                                <p className="text-xs text-destructive">
                                    {errors.title.message}
                                </p>
                            )}
                        </div>

                        {/* Period */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Period *
                            </label>

                            <input
                                {...register("period")}
                                placeholder="e.g. 150-Day Course · Ongoing"
                                className="w-full rounded-lg border border-border bg-background px-3 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
                            />

                            {errors.period && (
                                <p className="text-xs text-destructive">
                                    {errors.period.message}
                                </p>
                            )}
                        </div>

                        {/* Status */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Education Status *
                            </label>

                            <select
                                {...register("status")}
                                className="w-full rounded-lg border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary"
                            >
                                <option value="Ongoing">Ongoing</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>

                        {/* Icon */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Education Icon *
                            </label>

                            <input
                                type="text"
                                {...register("icon")}
                                className="w-full rounded-lg border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary"
                            />
                        </div>

                        {/* Sort Order */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Sort Order
                            </label>

                            <input
                                type="number"
                                min={0}
                                {...register("sort_order", {
                                    valueAsNumber: true,
                                })}
                                className="w-full rounded-lg border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary"
                            />

                            {errors.sort_order && (
                                <p className="text-xs text-destructive">
                                    {errors.sort_order.message}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* ───────── Points ───────── */}

                <div className="space-y-5 rounded-xl border border-border bg-card p-4 sm:p-6">

                    <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                        <div>
                            <h2 className="font-semibold text-foreground">
                                Education Description
                            </h2>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Add details about your education.
                            </p>
                        </div>
                        <span className="text-xs text-muted-foreground">
                            {points.length} Items
                        </span>
                    </div>

                    {points.map((point, index) => (
                        <div key={index} className="flex gap-2">
                            <div className="min-w-0 flex-1 space-y-1">
                                <textarea
                                    {...register(`points.${index}`)}
                                    rows={2}
                                    placeholder="Write an education description..."
                                    className="w-full resize-y rounded-lg border border-border bg-background px-3 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
                                />

                                {errors.points?.[index] && (
                                    <p className="text-xs text-destructive">
                                        {errors.points[index]?.message}
                                    </p>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={() => removePoint(index)}
                                className="h-11 shrink-0 rounded-lg p-3 text-destructive hover:bg-destructive/10"
                                aria-label="Remove description"
                            >
                                <Trash2 className="size-4" />
                            </button>
                        </div>
                    ))}

                    {errors.points?.message && (
                        <p className="text-xs text-destructive">
                            {errors.points.message}
                        </p>
                    )}

                    <button
                        type="button"
                        onClick={addPoint}
                        className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                    >
                        <Plus className="size-4" />
                        Add Description
                    </button>
                </div>

                {/* ───────── Topic Groups ───────── */}

                <div className="space-y-5 rounded-xl border border-border bg-card p-4 sm:p-6">

                    <div className="flex flex-col justify-between gap-3 border-b border-border pb-4 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="font-semibold text-foreground">
                                Learning Topics
                            </h2>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Create groups and manage your learning topics.
                            </p>
                        </div>

                        <span className="text-xs text-muted-foreground">
                            {topicGroups.length} Groups
                        </span>
                    </div>

                    {topicGroups.map((group, index) => (
                        <TopicGroupFields
                            key={group.id}
                            control={control}
                            register={register}
                            errors={errors}
                            groupIndex={index}
                            removeGroup={removeTopicGroup}
                        />
                    ))}

                    <button
                        type="button"
                        onClick={() =>
                            addTopicGroup({
                                title: "",
                                topics: [
                                    {
                                        name: "",
                                        status: "upcoming",
                                    },
                                ],
                            })
                        }
                        className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-primary/40 px-4 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
                    >
                        <Plus className="size-4" />
                        Add Topic Group
                    </button>
                </div>

                {/* ───────── Submit ───────── */}

                <div className="flex justify-end border-t border-border pt-5">
                    <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
                    >
                        <Save className="size-4" />
                        Validate & Log Data
                    </button>
                </div>

            </form>
        </section>
    );
}
