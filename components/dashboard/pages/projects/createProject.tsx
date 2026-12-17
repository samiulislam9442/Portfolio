/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useRef, useState } from "react";
import {
    useForm,
    useFieldArray,
    Controller,
    type Control,
    type UseFormRegister,
    type FieldErrors,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const optionalUrl = z.union([
    z.literal(""),
    z.string().trim().url("Enter a valid URL (https://...)"),
]);

const listItem = z.object({
    value: z.string().trim().min(1, "This field cannot be empty"),
});

const projectSchema = z.object({
    title: z.string().trim().min(3, "Title must be at least 3 characters"),
    description: z.string().trim().min(10, "Description must be at least 10 characters"),
    image: z
        .custom<File>((val) => val instanceof File, "Please select an image")
        .refine((file) => IMAGE_TYPES.includes(file.type), "Only JPG, PNG, or WEBP images are allowed")
        .refine((file) => file.size <= MAX_IMAGE_SIZE, "Image must be under 5MB"),
    // image: z
    //     .custom<File>()
    //     .optional()
    //     .refine((file) => !file || IMAGE_TYPES.includes(file.type), "Only JPG, PNG, or WEBP images are allowed")
    //     .refine((file) => !file || file.size <= MAX_IMAGE_SIZE, "Image must be under 5MB"),
    technologies: z.array(listItem).min(1, "Add at least one technology"),
    features: z.array(listItem).min(1, "Add at least one feature"),
    status: z.enum(["Completed", "In Progress"]),
    liveUrl: optionalUrl,
    githubUrl: optionalUrl,
});

type FormValues = z.infer<typeof projectSchema>;

const inputClass =
    "w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

export default function ProjectForm() {
    const {
        register,
        reset,
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: zodResolver(projectSchema),
        defaultValues: {
            title: "",
            description: "",
            image: undefined,
            technologies: [{ value: "" }],
            features: [{ value: "" }],
            status: "In Progress",
            liveUrl: "",
            githubUrl: "",
        },
    });

    const onSubmit = async (data: FormValues) => {
        const project = {
            ...data,
            technologies: data.technologies.map((item) => item.value),
            features: data.features.map((item) => item.value),
        };

        const formData = new FormData();

        formData.append("title", project.title);
        formData.append("description", project.description);
        formData.append("image", project.image);

        formData.append(
            "technologies",
            JSON.stringify(project.technologies)
        );

        formData.append(
            "features",
            JSON.stringify(project.features)
        );

        formData.append("status", project.status);
        formData.append("liveUrl", project.liveUrl);
        formData.append("githubUrl", project.githubUrl);

        const res = await fetch("/api/projects", {
            method: "POST",
            body: formData,
        });

        reset();
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mx-auto w-full max-w-4xl space-y-6 rounded-2xl border border-border bg-card p-5 sm:p-8"
        >
            <h2 className="text-2xl font-semibold text-primary">Add New Project</h2>

            <Field label="Title" htmlFor="title" error={errors.title?.message}>
                <input id="title" {...register("title")} placeholder="LifeFlow" className={inputClass} />
            </Field>

            <Field label="Description" htmlFor="description" error={errors.description?.message}>
                <textarea
                    id="description"
                    rows={4}
                    {...register("description")}
                    placeholder="Describe what the project does"
                    className={inputClass}
                />
            </Field>

            <Controller
                name="image"
                control={control}
                render={({ field }) => (
                    <ImagePicker
                        file={field.value}
                        onChange={field.onChange}
                        error={errors.image?.message}
                    />
                )}
            />

            <ListField
                name="technologies"
                label="Technologies"
                placeholder="Next.js"
                control={control}
                register={register}
                errors={errors}
            />

            <ListField
                name="features"
                label="Features"
                placeholder="User authentication"
                control={control}
                register={register}
                errors={errors}
            />

            <Field label="Status" htmlFor="status" error={errors.status?.message}>
                <select id="status" {...register("status")} className={inputClass}>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>
            </Field>

            <Field label="Live URL (optional)" htmlFor="liveUrl" error={errors.liveUrl?.message}>
                <input id="liveUrl" type="url" {...register("liveUrl")} placeholder="https://..." className={inputClass} />
            </Field>

            <Field label="GitHub URL (optional)" htmlFor="githubUrl" error={errors.githubUrl?.message}>
                <input id="githubUrl" type="url" {...register("githubUrl")} placeholder="https://github.com/..." className={inputClass} />
            </Field>

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-primary py-3 font-semibold text-background transition hover:opacity-90 disabled:opacity-50"
            >
                Save project
            </button>
        </form>
    );
}

function Field({
    label,
    htmlFor,
    error,
    children,
}: {
    label: string;
    htmlFor: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-2">
            <label htmlFor={htmlFor} className="block text-sm font-medium text-foreground">
                {label}
            </label>
            {children}
            {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
    );
}

function ImagePicker({
    file,
    onChange,
    error,
}: {
    file?: File;
    onChange: (file?: File) => void;
    error?: string;
}) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);

    useEffect(() => {
        if (!file) {
            setPreview(null);
            return;
        }
        const url = URL.createObjectURL(file);
        setPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    const remove = () => {
        onChange(undefined);
        if (inputRef.current) inputRef.current.value = "";
    };

    return (
        <div className="space-y-2">
            <span className="block text-sm font-medium text-foreground">Image</span>

            <label className="flex min-h-48 cursor-pointer items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-border bg-background hover:border-primary focus-within:border-primary">
                <input
                    ref={inputRef}
                    type="file"
                    accept={IMAGE_TYPES.join(",")}
                    className="sr-only"
                    onChange={(e) => onChange(e.target.files?.[0])}
                />
                {preview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={preview} alt="Selected image preview" className="max-h-72 w-full object-contain" />
                ) : (
                    <span className="p-6 text-center text-muted-foreground">
                        Click to select an image
                        <br />
                        <small>JPG, PNG, WEBP (Max 5MB)</small>
                    </span>
                )}

                {error && <p className="text-sm text-destructive">{error}</p>}
            </label>

            {file && (
                <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="truncate text-muted-foreground">{file.name}</span>
                    <button type="button" onClick={remove} className="text-destructive hover:underline">
                        Remove image
                    </button>
                </div>
            )}
            {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
    );
}

function ListField({
    name,
    label,
    placeholder,
    control,
    register,
    errors,
}: {
    name: "technologies" | "features";
    label: string;
    placeholder: string;
    control: Control<FormValues>;
    register: UseFormRegister<FormValues>;
    errors: FieldErrors<FormValues>;
}) {
    const { fields, append, remove } = useFieldArray({ control, name });
    const listError = errors[name]?.root?.message ?? errors[name]?.message;

    return (
        <fieldset className="space-y-2">
            <legend className="mb-2 text-sm font-medium text-foreground">{label}</legend>

            {fields.map((field, index) => (
                <div key={field.id}>
                    <div className="flex gap-2">
                        <input
                            {...register(`${name}.${index}.value`)}
                            aria-label={`${label} ${index + 1}`}
                            placeholder={placeholder}
                            className={inputClass}
                            onKeyDown={(e) => {
                                // Add a new input row on Enter instead of submitting the form
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    append({ value: "" });
                                }
                            }}
                        />
                        {fields.length > 1 && (
                            <button
                                type="button"
                                onClick={() => remove(index)}
                                aria-label={`Remove ${label} ${index + 1}`}
                                className="rounded-lg border border-border px-3 text-destructive hover:border-destructive"
                            >
                                ✕
                            </button>
                        )}
                    </div>
                    {errors[name]?.[index]?.value && (
                        <p className="mt-1 text-sm text-destructive">
                            {errors[name]?.[index]?.value?.message}
                        </p>
                    )}
                </div>
            ))}

            {listError && <p className="text-sm text-destructive">{listError}</p>}

            <button
                type="button"
                onClick={() => append({ value: "" })}
                className="rounded-lg border border-primary px-4 py-2 text-sm text-primary hover:bg-primary hover:text-background"
            >
                + Add another
            </button>
        </fieldset>
    );
}