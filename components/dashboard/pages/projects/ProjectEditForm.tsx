/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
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
import { Loader2, Save, ArrowLeft } from "lucide-react";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const optionalUrl = z.union([
    z.literal(""),
    z.string().trim().url("Enter a valid URL (https://...)"),
]);

const listItem = z.object({
    value: z.string().trim().min(1, "This field cannot be empty"),
});

const projectSchema = z.object({
    title: z.string().trim()
        .min(3, "Title must be at least 3 characters"),

    description: z.string().trim()
        .min(10, "Description must be at least 10 characters"),

    // Image is optional during editing
    image: z.custom<File>().optional()
        .refine(
            (file) => !file || IMAGE_TYPES.includes(file.type),
            "Only JPG, PNG, or WEBP images are allowed"
        )
        .refine(
            (file) => !file || file.size <= MAX_IMAGE_SIZE,
            "Image must be under 5MB"
        ),

    technologies: z.array(listItem)
        .min(1, "Add at least one technology"),

    features: z.array(listItem)
        .min(1, "Add at least one feature"),

    status: z.enum(["Completed", "In Progress"]),

    liveUrl: optionalUrl,
    githubUrl: optionalUrl,
});

type FormValues = z.infer<typeof projectSchema>;

type ProjectData = {
    id: number;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    features: string[];
    status: "Completed" | "In Progress";
    liveUrl: string | null;
    githubUrl: string | null;
};

const inputClass =
    "w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";


export default function ProjectEditForm() {
    const params = useParams<{ id: string }>();
    const router = useRouter();

    const projectId = params.id;

    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [currentImage, setCurrentImage] = useState("");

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

    // Fetch project
    useEffect(() => {
        const getProject = async () => {
            try {
                setIsLoading(true);
                setLoadError("");

                const res = await fetch(`/api/projects/${projectId}`);
                const response = await res.json();

                if (!res.ok || !response.success) {
                    throw new Error(
                        response.message || "Failed to fetch project"
                    );
                }

                const project: ProjectData = response.data;

                setCurrentImage(project.image);

                reset({
                    title: project.title,
                    description: project.description,
                    image: undefined,

                    technologies: project.technologies.map(
                        (item) => ({ value: item })
                    ),

                    features: project.features.map(
                        (item) => ({ value: item })
                    ),

                    status: project.status,
                    liveUrl: project.liveUrl || "",
                    githubUrl: project.githubUrl || "",
                });

            } catch (error) {
                setLoadError(
                    error instanceof Error
                        ? error.message
                        : "Something went wrong"
                );
            } finally {
                setIsLoading(false);
            }
        };

        if (projectId) getProject();

    }, [projectId, reset]);


    // Update project
    const onSubmit = async (data: FormValues) => {
        try {
            const formData = new FormData();

            formData.append("title", data.title);
            formData.append("description", data.description);

            // Upload only when a new image is selected
            if (data.image) {
                formData.append("image", data.image);
            }

            formData.append(
                "technologies",
                JSON.stringify(
                    data.technologies.map((item) => item.value)
                )
            );

            formData.append(
                "features",
                JSON.stringify(
                    data.features.map((item) => item.value)
                )
            );

            formData.append("status", data.status);
            formData.append("liveUrl", data.liveUrl);
            formData.append("githubUrl", data.githubUrl);

            const res = await fetch(`/api/projects/${projectId}`, {
                method: "PATCH",
                body: formData,
            });

            const response = await res.json();

            if (!res.ok || !response.success) {
                throw new Error(
                    response.message || "Failed to update project"
                );
            }

            alert("Project updated successfully!");

            router.push("/dashboard/projects");
            router.refresh();

        } catch (error) {
            console.error("Update Project Error:", error);

            alert(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );
        }
    };


    if (isLoading) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <Loader2 className="size-7 animate-spin text-primary" />
            </div>
        );
    }

    if (loadError) {
        return (
            <div className="rounded-xl border border-border bg-card p-6 text-center">
                <p className="text-sm text-destructive">
                    {loadError}
                </p>

                <button
                    type="button"
                    onClick={() => router.back()}
                    className="mt-4 text-sm text-primary"
                >
                    Go Back
                </button>
            </div>
        );
    }


    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mx-auto w-full max-w-4xl space-y-6 rounded-2xl border border-border bg-card p-5 sm:p-8"
        >
            <div>
                <h2 className="text-2xl font-semibold text-primary">
                    Edit Project
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                    Update your project information.
                </p>
            </div>

            {/* Title */}
            <Field
                label="Title"
                htmlFor="title"
                error={errors.title?.message}
            >
                <input
                    id="title"
                    {...register("title")}
                    placeholder="LifeFlow"
                    className={inputClass}
                />
            </Field>

            {/* Description */}
            <Field
                label="Description"
                htmlFor="description"
                error={errors.description?.message}
            >
                <textarea
                    id="description"
                    rows={4}
                    {...register("description")}
                    placeholder="Describe what the project does"
                    className={inputClass}
                />
            </Field>

            {/* Image */}
            <Controller
                name="image"
                control={control}
                render={({ field }) => (
                    <ImagePicker
                        file={field.value}
                        currentImage={currentImage}
                        onChange={field.onChange}
                        error={errors.image?.message}
                    />
                )}
            />

            {/* Technologies */}
            <ListField
                name="technologies"
                label="Technologies"
                placeholder="Next.js"
                control={control}
                register={register}
                errors={errors}
            />

            {/* Features */}
            <ListField
                name="features"
                label="Features"
                placeholder="User authentication"
                control={control}
                register={register}
                errors={errors}
            />

            {/* Status */}
            <Field
                label="Status"
                htmlFor="status"
                error={errors.status?.message}
            >
                <select
                    id="status"
                    {...register("status")}
                    className={inputClass}
                >
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>
            </Field>

            {/* Live URL */}
            <Field
                label="Live URL (optional)"
                htmlFor="liveUrl"
                error={errors.liveUrl?.message}
            >
                <input
                    id="liveUrl"
                    type="url"
                    {...register("liveUrl")}
                    placeholder="https://..."
                    className={inputClass}
                />
            </Field>

            {/* Github URL */}
            <Field
                label="GitHub URL (optional)"
                htmlFor="githubUrl"
                error={errors.githubUrl?.message}
            >
                <input
                    id="githubUrl"
                    type="url"
                    {...register("githubUrl")}
                    placeholder="https://github.com/..."
                    className={inputClass}
                />
            </Field>

            {/* Actions */}
            <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row">

                <button
                    type="button"
                    onClick={() => router.back()}
                    className="flex items-center justify-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium text-foreground transition hover:bg-background"
                >
                    <ArrowLeft className="size-4" />
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="size-4 animate-spin" />
                            Updating...
                        </>
                    ) : (
                        <>
                            <Save className="size-4" />
                            Update Project
                        </>
                    )}
                </button>

            </div>
        </form>
    );
}


// Reusable Field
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
            <label
                htmlFor={htmlFor}
                className="block text-sm font-medium text-foreground"
            >
                {label}
            </label>

            {children}

            {error && (
                <p className="text-sm text-destructive">
                    {error}
                </p>
            )}
        </div>
    );
}


// Image Picker
function ImagePicker({
    file,
    currentImage,
    onChange,
    error,
}: {
    file?: File;
    currentImage: string;
    onChange: (file?: File) => void;
    error?: string;
}) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);

    useEffect(() => {
        if (!file) {
            setPreview(currentImage || null);
            return;
        }

        const url = URL.createObjectURL(file);
        setPreview(url);

        return () => URL.revokeObjectURL(url);

    }, [file, currentImage]);

    const remove = () => {
        onChange(undefined);

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    return (
        <div className="space-y-2">
            <span className="block text-sm font-medium text-foreground">
                Project Image
            </span>

            <label className="flex min-h-48 cursor-pointer items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-border bg-background hover:border-primary focus-within:border-primary">

                <input
                    ref={inputRef}
                    type="file"
                    accept={IMAGE_TYPES.join(",")}
                    className="sr-only"
                    onChange={(e) => {
                        onChange(e.target.files?.[0]);
                    }}
                />

                {preview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={preview}
                        alt="Project preview"
                        className="max-h-72 w-full object-contain"
                    />
                ) : (
                    <span className="p-6 text-center text-muted-foreground">
                        Click to select an image
                        <br />
                        <small>JPG, PNG, WEBP (Max 5MB)</small>
                    </span>
                )}
            </label>

            <p className="text-xs text-muted-foreground">
                Select a new image only if you want to replace the existing one.
            </p>

            {file && (
                <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="truncate text-muted-foreground">
                        {file.name}
                    </span>

                    <button
                        type="button"
                        onClick={remove}
                        className="text-destructive hover:underline"
                    >
                        Remove new image
                    </button>
                </div>
            )}

            {error && (
                <p className="text-sm text-destructive">
                    {error}
                </p>
            )}
        </div>
    );
}


// Technologies & Features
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
    const { fields, append, remove } = useFieldArray({
        control,
        name,
    });

    const listError =
        errors[name]?.root?.message ?? errors[name]?.message;

    return (
        <fieldset className="space-y-2">
            <legend className="mb-2 text-sm font-medium text-foreground">
                {label}
            </legend>

            {fields.map((field, index) => (
                <div key={field.id}>
                    <div className="flex gap-2">
                        <input
                            {...register(`${name}.${index}.value`)}
                            aria-label={`${label} ${index + 1}`}
                            placeholder={placeholder}
                            className={inputClass}
                            onKeyDown={(e) => {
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

            {listError && (
                <p className="text-sm text-destructive">
                    {listError}
                </p>
            )}

            <button
                type="button"
                onClick={() => append({ value: "" })}
                className="rounded-lg border border-primary px-4 py-2 text-sm text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
                + Add another
            </button>
        </fieldset>
    );
}
