
/* eslint-disable react-hooks/incompatible-library */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Plus } from "lucide-react";

// Zod Schema
const skillSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(1, "Skill name is required")
            .max(50, "Skill name must be under 50 characters"),

        type: z.string().trim().optional(),

        description: z
            .string()
            .trim()
            .max(200, "Description must be under 200 characters")
            .optional(),

        icon: z
            .string()
            .trim()
            .min(1, "Icon key is required"),

        categoryMode: z.enum(["existing", "new"]),

        categoryId: z.string().optional(),

        newCategory: z.string().trim().optional(),

        learning: z.boolean(),

        sortOrder: z
            .number()
            .int("Display order must be a whole number")
            .min(0, "Display order cannot be negative"),
    })
    .superRefine((data, ctx) => {
        if (data.categoryMode === "existing" && !data.categoryId) {
            ctx.addIssue({
                code: "custom",
                path: ["categoryId"],
                message: "Please select a category",
            });
        }

        if (data.categoryMode === "new" && !data.newCategory) {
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

export default function SkillForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [categories, setCategories] = useState<SkillCategory[]>([]);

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

    // Submit
    const onSubmit = async (data: SkillFormValues) => {
        setIsSubmitting(true);

        try {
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

            const res = await fetch("/api/skill", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formattedData),
            });

            const responseData = await res.json();

            if (!res.ok || !responseData.status) {
                throw new Error(
                    responseData.message || "Failed to add skill"
                );
            }

            console.log("Skill added");

            reset();

            // Refresh categories after creating a new category
            if (data.categoryMode === "new") {
                const categoryRes = await fetch("/api/skill");
                const categoryData = await categoryRes.json();

                if (categoryRes.ok && categoryData.status) {
                    setCategories(categoryData.data.categories);
                }
            }

        } catch (error) {
            console.error("Something went wrong:", error);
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

    // Fetch Categories
    useEffect(() => {
        const getData = async () => {
            try {
                const res = await fetch("/api/skill");
                const resData = await res.json();

                if (res.ok && resData.status) {
                    setCategories(resData.data.categories);
                }
            } catch (error) {
                console.error("Failed to fetch categories:", error);
            }
        };

        getData();
    }, []);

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
                    placeholder="Write a short description about this skill..."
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

                        {categories
                            .filter((category) => category.id !== 0)
                            .map((category) => (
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

                <p className="mt-1.5 text-xs text-muted-foreground">
                    Set the display order of this skill.
                </p>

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

            {/* Submit */}
            <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isSubmitting ? (
                    <>
                        <Loader2 className="size-4 animate-spin" />
                        Submitting...
                    </>
                ) : (
                    <>
                        <Plus className="size-4" />
                        Add Skill
                    </>
                )}
            </button>
        </form>
    );
}
