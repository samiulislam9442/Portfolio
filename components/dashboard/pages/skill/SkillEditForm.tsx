
/* eslint-disable react-hooks/incompatible-library */
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Save, ArrowLeft } from "lucide-react";

// Schema
const skillSchema = z
    .object({
        name: z.string().trim()
            .min(1, "Skill name is required")
            .max(50, "Skill name must be under 50 characters"),

        type: z.string().trim().optional(),

        description: z.string().trim()
            .max(200, "Description must be under 200 characters")
            .optional(),

        icon: z.string().trim()
            .min(1, "Icon key is required"),

        categoryMode: z.enum(["existing", "new"]),

        categoryId: z.string().optional(),

        newCategory: z.string().trim().optional(),

        learning: z.boolean(),

        sortOrder: z.number()
            .int("Display order must be a whole number")
            .min(0, "Display order cannot be negative"),
    })
    .superRefine((data, ctx) => {
        if (
            data.categoryMode === "existing" &&
            !data.categoryId
        ) {
            ctx.addIssue({
                code: "custom",
                path: ["categoryId"],
                message: "Please select a category",
            });
        }

        if (
            data.categoryMode === "new" &&
            !data.newCategory
        ) {
            ctx.addIssue({
                code: "custom",
                path: ["newCategory"],
                message: "New category name is required",
            });
        }
    });

type SkillFormValues = z.infer<typeof skillSchema>;

type SkillCategory = {
    id: number;
    name: string;
    label: string;
};

type SkillData = {
    id: number;
    name: string;
    type: string | null;
    description: string | null;
    category_id: number;
    icon: string;
    learning: boolean;
    ordering: number;
};

export default function SkillEditForm() {
    const params = useParams<{ id: string }>();
    const router = useRouter();

    const skillId = params.id;

    const [categories, setCategories] = useState<SkillCategory[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [loadError, setLoadError] = useState("");

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm<SkillFormValues>({
        resolver: zodResolver(skillSchema),
        defaultValues: {
            name: "",
            type: "",
            description: "",
            icon: "",
            categoryMode: "existing",
            categoryId: "",
            newCategory: "",
            learning: false,
            sortOrder: 0,
        },
    });

    const categoryMode = watch("categoryMode");

    // Fetch skill and categories
    useEffect(() => {
        const getData = async () => {
            try {
                setIsLoading(true);
                setLoadError("");

                const [skillRes, categoryRes] = await Promise.all([
                    fetch(`/api/skill/${skillId}`),
                    fetch("/api/skill"),
                ]);

                const [skillResponse, categoryResponse] =
                    await Promise.all([
                        skillRes.json(),
                        categoryRes.json(),
                    ]);

                if (!skillRes.ok || !skillResponse.status) {
                    throw new Error(
                        skillResponse.message || "Failed to fetch skill"
                    );
                }

                if (!categoryRes.ok || !categoryResponse.status) {
                    throw new Error(
                        categoryResponse.message || "Failed to fetch categories"
                    );
                }

                const skill: SkillData = skillResponse.data;

                const categoryList: SkillCategory[] =
                    categoryResponse.data.categories.filter(
                        (item: SkillCategory) => item.id !== 0
                    );

                setCategories(categoryList);

                // Set existing values
                reset({
                    name: skill.name,
                    type: skill.type || "",
                    description: skill.description || "",
                    icon: skill.icon,
                    categoryMode: "existing",
                    categoryId: String(skill.category_id),
                    newCategory: "",
                    learning: skill.learning,
                    sortOrder: skill.ordering ?? 0,
                });

            } catch (error) {
                setLoadError(
                    error instanceof Error
                        ? error.message
                        : "Something went wrong!"
                );
            } finally {
                setIsLoading(false);
            }
        };

        if (skillId) getData();
    }, [skillId, reset]);

    // Update Skill
    const onSubmit = async (data: SkillFormValues) => {
        try {
            setIsSubmitting(true);

            const formattedData = {
                name: data.name,
                type: data.type || null,
                description: data.description || null,
                icon: data.icon,

                category:
                    data.categoryMode === "existing"
                        ? {
                            id: Number(data.categoryId),
                            isNew: false,
                        }
                        : {
                            name: data.newCategory,
                            isNew: true,
                        },

                learning: data.learning,
                sortOrder: data.sortOrder,
            };

            const res = await fetch(`/api/skill/${skillId}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formattedData),
            });

            const responseData = await res.json();

            if (!res.ok || !responseData.status) {
                throw new Error(
                    responseData.message || "Failed to update skill"
                );
            }

            alert("Skill updated successfully!");

            router.push("/dashboard/skills");
            router.refresh();

        } catch (error) {
            console.error("Update Skill Error:", error);

            alert(
                error instanceof Error
                    ? error.message
                    : "Something went wrong!"
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputClass =
        "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary";

    const labelClass =
        "mb-2 block text-sm font-medium text-foreground";

    const errorClass =
        "mt-1.5 text-xs text-red-500";

    // Loading
    if (isLoading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center">
                <Loader2 className="size-7 animate-spin text-primary" />
            </div>
        );
    }

    // Error
    if (loadError) {
        return (
            <div className="rounded-xl border border-border bg-card p-6 text-center">
                <p className="text-sm text-red-500">
                    {loadError}
                </p>

                <button
                    type="button"
                    onClick={() => router.back()}
                    className="mt-4 text-sm font-medium text-primary"
                >
                    Go Back
                </button>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
        >
            {/* Skill Name */}
            <div>
                <label className={labelClass}>Skill Name *</label>

                <input
                    {...register("name")}
                    placeholder="e.g. React"
                    className={inputClass}
                />

                {errors.name && (
                    <p className={errorClass}>
                        {errors.name.message}
                    </p>
                )}
            </div>

            {/* Skill Type */}
            <div>
                <label className={labelClass}>Skill Type</label>

                <input
                    {...register("type")}
                    placeholder="e.g. Frontend Development"
                    className={inputClass}
                />
            </div>

            {/* Description */}
            <div>
                <label className={labelClass}>Description</label>

                <textarea
                    {...register("description")}
                    rows={4}
                    placeholder="Write a short description..."
                    className={`${inputClass} resize-none`}
                />

                {errors.description && (
                    <p className={errorClass}>
                        {errors.description.message}
                    </p>
                )}
            </div>

            {/* Icon */}
            <div>
                <label className={labelClass}>Icon Key *</label>

                <input
                    {...register("icon")}
                    placeholder="e.g. FaReact"
                    className={inputClass}
                />

                <p className="mt-1.5 text-xs text-muted-foreground">
                    Use an icon key from your frontend icon registry.
                </p>

                {errors.icon && (
                    <p className={errorClass}>
                        {errors.icon.message}
                    </p>
                )}
            </div>

            {/* Category Mode */}
            <div>
                <label className={labelClass}>
                    Category Option *
                </label>

                <select
                    {...register("categoryMode")}
                    className={inputClass}
                >
                    <option value="existing">
                        Select Existing Category
                    </option>

                    <option value="new">
                        Create New Category
                    </option>
                </select>
            </div>

            {/* Existing Category */}
            {categoryMode === "existing" && (
                <div>
                    <label className={labelClass}>
                        Select Category *
                    </label>

                    <select
                        {...register("categoryId")}
                        className={inputClass}
                    >
                        <option value="">
                            Choose a category
                        </option>

                        {categories.map((category) => (
                            <option
                                key={category.id}
                                value={category.id}
                            >
                                {category.label}
                            </option>
                        ))}
                    </select>

                    {errors.categoryId && (
                        <p className={errorClass}>
                            {errors.categoryId.message}
                        </p>
                    )}
                </div>
            )}

            {/* New Category */}
            {categoryMode === "new" && (
                <div>
                    <label className={labelClass}>
                        New Category Name *
                    </label>

                    <input
                        {...register("newCategory")}
                        placeholder="e.g. DevOps"
                        className={inputClass}
                    />

                    {errors.newCategory && (
                        <p className={errorClass}>
                            {errors.newCategory.message}
                        </p>
                    )}
                </div>
            )}

            {/* Sort Order */}
            <div>
                <label className={labelClass}>
                    Display Order *
                </label>

                <input
                    type="number"
                    {...register("sortOrder", {
                        valueAsNumber: true,
                    })}
                    placeholder="1"
                    className={inputClass}
                />

                {errors.sortOrder && (
                    <p className={errorClass}>
                        {errors.sortOrder.message}
                    </p>
                )}
            </div>

            {/* Currently Learning */}
            <label className="flex cursor-pointer items-center gap-3">
                <input
                    type="checkbox"
                    {...register("learning")}
                    className="size-4 accent-primary"
                />

                <span className="text-sm font-medium text-foreground">
                    Currently Learning
                </span>
            </label>

            {/* Actions */}
            <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row">
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="flex items-center justify-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium text-foreground transition hover:bg-card"
                >
                    <ArrowLeft className="size-4" />
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="size-4 animate-spin" />
                            Updating...
                        </>
                    ) : (
                        <>
                            <Save className="size-4" />
                            Update Skill
                        </>
                    )}
                </button>
            </div>
        </form>
    );
}
