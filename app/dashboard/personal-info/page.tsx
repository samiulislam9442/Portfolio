/* eslint-disable react-hooks/incompatible-library */
"use client";
import { useEffect, useState } from "react";
import {
    useForm,
    useFieldArray,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    UserRound,
    Camera,
    Plus,
    Trash2,
    Save,
    FileText,
    Info,
    Target,
    Share2,
    Contact,
    Loader2,
} from "lucide-react";
import Image from "next/image";
import { toast } from "react-toastify";

// ==========================================
// ZOD SCHEMA
// ==========================================

const imageSchema = z
    .union([
        z.string().url("Invalid image URL"),
        z.custom<File>(
            (file) =>
                typeof File !== "undefined" &&
                file instanceof File,
            "Invalid image file"
        ),
        z.null(),
    ])
    .refine(
        (value) =>
            !(value instanceof File) ||
            value.size <= 5 * 1024 * 1024,
        "Image must be less than 5MB"
    )
    .refine(
        (value) =>
            !(value instanceof File) ||
            ["image/jpeg", "image/png", "image/webp"].includes(value.type),
        "Only JPG, PNG and WEBP are allowed"
    );

const personalInfoSchema = z.object({
    // Profile Images
    profileImage: imageSchema,
    lightProfileImage: imageSchema,

    // Basic Information
    greeting: z.string().min(3, "Greeting is required"),
    title: z.string().min(3, "Title is required"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    currentlyLearning: z.string().min(2, "Required"),
    focus: z.string().min(2, "Required"),

    // About
    learningPhilosophy: z.string().min(5, "Required"),

    aboutStory: z.array(
        z.object({
            paragraph: z.string().min(10, "Paragraph must be at least 10 characters"),
        })
    ).min(1, "Add at least one paragraph"),

    // Quick Info
    quickInfo: z.array(
        z.object({
            label: z.string().min(2, "Label is required"),
            value: z.string().min(1, "Value is required"),
            icon: z.string().min(2, "Icon name is required"),
        })
    ),

    // Career
    careerRole: z.string().min(3, "Role is required"),
    careerDescription: z.string().min(10, "Description is required"),

    // Social Links
    socialLinks: z.array(
        z.object({
            label: z.string().min(2, "Platform name is required"),
            href: z.string().min(1, "URL is required"),
            icon: z.string().min(2, "Icon name is required"),
        })
    ),

    // Contact
    email: z.string().email("Enter a valid email address"),
    phoneDisplay: z.string().min(5, "Phone number is required"),
    phoneLink: z.string().min(5, "Phone link is required"),
    whatsappLink: z.string().url("Enter a valid WhatsApp URL"),
    whatsappMessage: z.string().min(5, "Message is required"),
});

type PersonalInfoFormValues = z.infer<typeof personalInfoSchema>;

// ==========================================
// DEFAULT VALUES
// ==========================================

const initialValues: PersonalInfoFormValues = {
    profileImage: null,
    lightProfileImage: null,

    greeting: "",
    title: "",
    description: "",
    currentlyLearning: "",
    focus: "",

    learningPhilosophy: "",
    aboutStory: [],

    quickInfo: [],

    careerRole: "",
    careerDescription: "",

    socialLinks: [],

    email: "",
    phoneDisplay: "",
    phoneLink: "",
    whatsappLink: "",
    whatsappMessage: "",
};

// ==========================================
// REUSABLE STYLES
// ==========================================

const inputClass =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-ring focus:ring-1 focus:ring-ring/30";

const labelClass =
    "mb-2 block text-sm font-medium text-foreground";

const sectionClass =
    "rounded-xl border border-border bg-card p-5 sm:p-6";

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function PersonalInfoPage() {
    const [darkImagePreview, setDarkImagePreview] = useState("");
    const [lightImagePreview, setLightImagePreview] = useState("");

    const {
        register,
        control,
        handleSubmit,
        setValue,
        reset,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<PersonalInfoFormValues>({
        resolver: zodResolver(personalInfoSchema),
        defaultValues: initialValues,
    });

    // Dynamic Fields
    const quickInfoArray = useFieldArray({
        control,
        name: "quickInfo",
    });

    const aboutStoryArray = useFieldArray({
        control,
        name: "aboutStory",
    });

    const socialLinksArray = useFieldArray({
        control,
        name: "socialLinks",
    });

    // ==========================================
    // IMAGE WATCH
    // ==========================================

    const selectedImage = watch("profileImage");
    const selectedLightImage = watch("lightProfileImage");

    // Dark Image Preview
    useEffect(() => {
        if (!(selectedImage instanceof File)) {
            setDarkImagePreview("");
            return;
        }

        const imageUrl = URL.createObjectURL(selectedImage);

        setDarkImagePreview(imageUrl);

        return () => URL.revokeObjectURL(imageUrl);
    }, [selectedImage]);

    // Light Image Preview
    useEffect(() => {
        if (!(selectedLightImage instanceof File)) {
            setLightImagePreview("");
            return;
        }

        const imageUrl = URL.createObjectURL(selectedLightImage);

        setLightImagePreview(imageUrl);

        return () => URL.revokeObjectURL(imageUrl);
    }, [selectedLightImage]);

    // ==========================================
    // FETCH PERSONAL INFORMATION
    // ==========================================

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await fetch("/api/personal");

                const resData = await res.json();

                if (!res.ok || !resData.status) {
                    throw new Error(
                        resData.error || "Failed to fetch personal information"
                    );
                }

                const info = resData.info?.[0];

                if (!info) {
                    return;
                }

                reset({
                    profileImage: info.profileImage || null,
                    lightProfileImage: info.lightProfileImage || null,

                    greeting: info.greeting || "",
                    title: info.title || "",
                    description: info.description || "",
                    currentlyLearning: info.currentlyLearning || "",
                    focus: info.focus || "",

                    learningPhilosophy: info.learningPhilosophy || "",

                    aboutStory: info.aboutStory || [],

                    quickInfo: info.quickInfo || [],

                    careerRole: info.careerRole || "",
                    careerDescription: info.careerDescription || "",

                    socialLinks: info.socialLinks || [],

                    email: info.email || "",
                    phoneDisplay: info.phoneDisplay || "",
                    phoneLink: info.phoneLink || "",
                    whatsappLink: info.whatsappLink || "",
                    whatsappMessage: info.whatsappMessage || "",
                });

            } catch (error) {
                console.error("Personal Info Fetch Error:", error);

                toast.error(
                    error instanceof Error
                        ? error.message
                        : "Failed to load information"
                );
            }
        };

        getData();
    }, [reset]);

    // ==========================================
    // SUBMIT FORM
    // ==========================================

    const onSubmit = async (data: PersonalInfoFormValues) => {
        try {
            const formData = new FormData();

            // Profile Images
            if (data.profileImage instanceof File) {
                formData.append("profileImage", data.profileImage);
            } else {
                formData.append(
                    "profileImage",
                    typeof data.profileImage === "string"
                        ? data.profileImage
                        : "null"
                );
            }

            if (data.lightProfileImage instanceof File) {
                formData.append("lightProfileImage", data.lightProfileImage);
            } else {
                formData.append(
                    "lightProfileImage",
                    typeof data.lightProfileImage === "string"
                        ? data.lightProfileImage
                        : "null"
                );
            }

            // Basic Information
            formData.append("greeting", data.greeting);
            formData.append("title", data.title);
            formData.append("description", data.description);
            formData.append("currentlyLearning", data.currentlyLearning);
            formData.append("focus", data.focus);

            // About
            formData.append("learningPhilosophy", data.learningPhilosophy);
            formData.append("aboutStory", JSON.stringify(data.aboutStory));

            // Quick Info
            formData.append("quickInfo", JSON.stringify(data.quickInfo));

            // Career
            formData.append("careerRole", data.careerRole);
            formData.append("careerDescription", data.careerDescription);

            // Social Links
            formData.append("socialLinks", JSON.stringify(data.socialLinks));

            // Contact
            formData.append("email", data.email);
            formData.append("phoneDisplay", data.phoneDisplay);
            formData.append("phoneLink", data.phoneLink);
            formData.append("whatsappLink", data.whatsappLink);
            formData.append("whatsappMessage", data.whatsappMessage);

            const res = await fetch("/api/personal", {
                method: "POST",
                body: formData,
            });

            const result = await res.json();

            if (!res.ok || !result.status) {
                throw new Error(
                    result.error || "Failed to save changes"
                );
            }

            toast.success("Changes saved successfully!");

            // Update form with saved URLs
            reset({
                ...data,
                profileImage: result.info.profileImage || null,
                lightProfileImage: result.info.lightProfileImage || null,
            });

        } catch (error) {
            console.error("Personal Info Save Error:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );
        }
    };

    // ==========================================
    // LOADING
    // ==========================================

    return (
        <div className="mx-auto w-full max-w-6xl space-y-7 pb-10">

            {/* PAGE HEADER */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-foreground">
                        Personal Information
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage all your portfolio information from one place.
                    </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    All sections in one form
                </div>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
            >

                {/* ================================= */}
                {/* PROFILE INFORMATION */}
                {/* ================================= */}

                <section className={sectionClass}>
                    <SectionHeading
                        icon={<UserRound size={20} />}
                        title="Profile Information"
                        description="Your basic information and profile photos."
                    />

                    {/* DARK MODE IMAGE */}
                    <ImageUploadField
                        title="Dark Mode Profile Image"
                        description="Displayed when your website uses dark mode."
                        inputId="dark-profile-image"
                        preview={darkImagePreview}
                        value={selectedImage}
                        error={errors.profileImage?.message}
                        onChange={(file) => {
                            if (file) {
                                setValue("profileImage", file, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                });
                            }
                        }}
                    />

                    {/* LIGHT MODE IMAGE */}
                    <ImageUploadField
                        title="Light Mode Profile Image"
                        description="Displayed when your website uses light mode."
                        inputId="light-profile-image"
                        preview={lightImagePreview}
                        value={selectedLightImage}
                        error={errors.lightProfileImage?.message}
                        onChange={(file) => {
                            if (file) {
                                setValue("lightProfileImage", file, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                });
                            }
                        }}
                    />

                    <div className="grid gap-5 md:grid-cols-2">

                        <div>
                            <label className={labelClass}>Greeting</label>
                            <input
                                {...register("greeting")}
                                className={inputClass}
                                placeholder="Hello, I'm Samiul Islam"
                            />
                            <ErrorMessage message={errors.greeting?.message} />
                        </div>

                        <div>
                            <label className={labelClass}>Professional Title</label>
                            <input
                                {...register("title")}
                                className={inputClass}
                                placeholder="Student & Aspiring Developer"
                            />
                            <ErrorMessage message={errors.title?.message} />
                        </div>

                        <div className="md:col-span-2">
                            <label className={labelClass}>Description</label>
                            <textarea
                                {...register("description")}
                                rows={4}
                                className={inputClass}
                                placeholder="Write your introduction..."
                            />
                            <ErrorMessage message={errors.description?.message} />
                        </div>

                        <div>
                            <label className={labelClass}>Currently Learning</label>
                            <input
                                {...register("currentlyLearning")}
                                className={inputClass}
                                placeholder="Next.js"
                            />
                            <ErrorMessage message={errors.currentlyLearning?.message} />
                        </div>

                        <div>
                            <label className={labelClass}>Current Focus</label>
                            <input
                                {...register("focus")}
                                className={inputClass}
                                placeholder="React, Next.js, TypeScript"
                            />
                            <ErrorMessage message={errors.focus?.message} />
                        </div>

                    </div>
                </section>

                {/* ================================= */}
                {/* ABOUT INFORMATION */}
                {/* ================================= */}

                <section className={sectionClass}>
                    <SectionHeading
                        icon={<FileText size={20} />}
                        title="About Information"
                        description="Manage your about story and learning philosophy."
                    />

                    <div className="space-y-5">
                        <div>
                            <label className={labelClass}>
                                Learning Philosophy
                            </label>

                            <textarea
                                {...register("learningPhilosophy")}
                                rows={3}
                                className={inputClass}
                                placeholder="Your learning philosophy..."
                            />

                            <ErrorMessage message={errors.learningPhilosophy?.message} />
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between gap-3">
                                <label className={labelClass}>
                                    About Story
                                </label>

                                <span className="text-xs text-muted-foreground">
                                    {aboutStoryArray.fields.length} Paragraphs
                                </span>
                            </div>

                            {aboutStoryArray.fields.map((field, index) => (
                                <div
                                    key={field.id}
                                    className="rounded-lg border border-border bg-background p-4"
                                >
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-xs font-medium text-brand">
                                            Paragraph {index + 1}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() => aboutStoryArray.remove(index)}
                                            className="rounded-md p-2 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>

                                    <textarea
                                        {...register(`aboutStory.${index}.paragraph`)}
                                        rows={4}
                                        className={inputClass}
                                        placeholder="Write your story..."
                                    />

                                    <ErrorMessage
                                        message={errors.aboutStory?.[index]?.paragraph?.message}
                                    />
                                </div>
                            ))}

                            <AddButton
                                label="Add Another Paragraph"
                                onClick={() =>
                                    aboutStoryArray.append({ paragraph: "" })
                                }
                            />

                            <ErrorMessage
                                message={errors.aboutStory?.message}
                            />
                        </div>
                    </div>
                </section>

                {/* ================================= */}
                {/* QUICK INFORMATION */}
                {/* ================================= */}

                <section className={sectionClass}>
                    <SectionHeading
                        icon={<Info size={20} />}
                        title="Quick Information"
                        description="Manage your personal information cards."
                    />

                    <div className="space-y-4">
                        {quickInfoArray.fields.map((field, index) => (
                            <div
                                key={field.id}
                                className="rounded-lg border border-border bg-background p-4"
                            >
                                <div className="mb-4 flex items-center justify-between">
                                    <span className="text-sm font-medium text-brand">
                                        Information {index + 1}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() => quickInfoArray.remove(index)}
                                        className="rounded-md p-2 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>

                                <div className="grid gap-4 md:grid-cols-3">
                                    <div>
                                        <label className={labelClass}>Label</label>
                                        <input
                                            {...register(`quickInfo.${index}.label`)}
                                            className={inputClass}
                                            placeholder="Location"
                                        />
                                        <ErrorMessage message={errors.quickInfo?.[index]?.label?.message} />
                                    </div>

                                    <div>
                                        <label className={labelClass}>Value</label>
                                        <input
                                            {...register(`quickInfo.${index}.value`)}
                                            className={inputClass}
                                            placeholder="Bangladesh"
                                        />
                                        <ErrorMessage message={errors.quickInfo?.[index]?.value?.message} />
                                    </div>

                                    <div>
                                        <label className={labelClass}>Icon Name</label>
                                        <input
                                            {...register(`quickInfo.${index}.icon`)}
                                            className={inputClass}
                                            placeholder="map-pin"
                                        />
                                        <ErrorMessage message={errors.quickInfo?.[index]?.icon?.message} />
                                    </div>
                                </div>
                            </div>
                        ))}

                        <AddButton
                            label="Add Another Information"
                            onClick={() =>
                                quickInfoArray.append({
                                    label: "",
                                    value: "",
                                    icon: "",
                                })
                            }
                        />
                    </div>
                </section>

                {/* ================================= */}
                {/* CAREER VISION */}
                {/* ================================= */}

                <section className={sectionClass}>
                    <SectionHeading
                        icon={<Target size={20} />}
                        title="Career Vision"
                        description="Your long-term career goals and vision."
                    />

                    <div className="space-y-5">
                        <div>
                            <label className={labelClass}>Career Role</label>
                            <input
                                {...register("careerRole")}
                                className={inputClass}
                                placeholder="Software Development Agency Founder"
                            />
                            <ErrorMessage message={errors.careerRole?.message} />
                        </div>

                        <div>
                            <label className={labelClass}>Career Description</label>
                            <textarea
                                {...register("careerDescription")}
                                rows={4}
                                className={inputClass}
                                placeholder="Describe your career vision..."
                            />
                            <ErrorMessage message={errors.careerDescription?.message} />
                        </div>
                    </div>
                </section>

                {/* ================================= */}
                {/* SOCIAL LINKS */}
                {/* ================================= */}

                <section className={sectionClass}>
                    <SectionHeading
                        icon={<Share2 size={20} />}
                        title="Social Links"
                        description="Manage your social media profiles and links."
                    />

                    <div className="space-y-4">
                        {socialLinksArray.fields.map((field, index) => (
                            <div
                                key={field.id}
                                className="rounded-lg border border-border bg-background p-4"
                            >
                                <div className="mb-4 flex items-center justify-between">
                                    <span className="text-sm font-medium text-brand">
                                        Social Link {index + 1}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() => socialLinksArray.remove(index)}
                                        className="rounded-md p-2 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>

                                <div className="grid gap-4 md:grid-cols-3">
                                    <div>
                                        <label className={labelClass}>Platform</label>
                                        <input
                                            {...register(`socialLinks.${index}.label`)}
                                            className={inputClass}
                                            placeholder="GitHub"
                                        />
                                        <ErrorMessage message={errors.socialLinks?.[index]?.label?.message} />
                                    </div>

                                    <div>
                                        <label className={labelClass}>URL</label>
                                        <input
                                            {...register(`socialLinks.${index}.href`)}
                                            className={inputClass}
                                            placeholder="https://github.com/username"
                                        />
                                        <ErrorMessage message={errors.socialLinks?.[index]?.href?.message} />
                                    </div>

                                    <div>
                                        <label className={labelClass}>Icon Name</label>
                                        <input
                                            {...register(`socialLinks.${index}.icon`)}
                                            className={inputClass}
                                            placeholder="github"
                                        />
                                        <ErrorMessage message={errors.socialLinks?.[index]?.icon?.message} />
                                    </div>
                                </div>
                            </div>
                        ))}

                        <AddButton
                            label="Add Another Social Link"
                            onClick={() =>
                                socialLinksArray.append({
                                    label: "",
                                    href: "",
                                    icon: "",
                                })
                            }
                        />
                    </div>
                </section>

                {/* ================================= */}
                {/* CONTACT INFORMATION */}
                {/* ================================= */}

                <section className={sectionClass}>
                    <SectionHeading
                        icon={<Contact size={20} />}
                        title="Contact Information"
                        description="Manage your email, phone and WhatsApp details."
                    />

                    <div className="grid gap-5 md:grid-cols-2">
                        <div className="md:col-span-2">
                            <label className={labelClass}>Email Address</label>
                            <input
                                type="email"
                                {...register("email")}
                                className={inputClass}
                                placeholder="your@email.com"
                            />
                            <ErrorMessage message={errors.email?.message} />
                        </div>

                        <div>
                            <label className={labelClass}>Phone Display</label>
                            <input
                                {...register("phoneDisplay")}
                                className={inputClass}
                                placeholder="+880 1XXX-XXXXXX"
                            />
                            <ErrorMessage message={errors.phoneDisplay?.message} />
                        </div>

                        <div>
                            <label className={labelClass}>Phone Link</label>
                            <input
                                {...register("phoneLink")}
                                className={inputClass}
                                placeholder="tel:+8801XXXXXXXXX"
                            />
                            <ErrorMessage message={errors.phoneLink?.message} />
                        </div>

                        <div className="md:col-span-2">
                            <label className={labelClass}>WhatsApp Link</label>
                            <input
                                {...register("whatsappLink")}
                                className={inputClass}
                                placeholder="https://wa.me/8801XXXXXXXXX"
                            />
                            <ErrorMessage message={errors.whatsappLink?.message} />
                        </div>

                        <div className="md:col-span-2">
                            <label className={labelClass}>WhatsApp Message</label>
                            <textarea
                                {...register("whatsappMessage")}
                                rows={3}
                                className={inputClass}
                                placeholder="Your default WhatsApp message..."
                            />
                            <ErrorMessage message={errors.whatsappMessage?.message} />
                        </div>
                    </div>
                </section>

                {/* ================================= */}
                {/* SAVE BUTTON */}
                {/* ================================= */}

                <div className="sticky bottom-4 z-10 flex justify-end rounded-xl border border-border bg-card/95 p-4 shadow-2xl backdrop-blur">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isSubmitting ? (
                            <Loader2 size={17} className="animate-spin" />
                        ) : (
                            <Save size={17} />
                        )}

                        {isSubmitting ? "Saving..." : "Save Changes"}
                    </button>
                </div>

            </form>
        </div>
    );
}

// ==========================================
// IMAGE UPLOAD COMPONENT
// ==========================================

function ImageUploadField({
    title,
    description,
    inputId,
    preview,
    value,
    error,
    onChange,
}: {
    title: string;
    description: string;
    inputId: string;
    preview: string;
    value: string | File | null;
    error?: string;
    onChange: (file: File | null) => void;
}) {
    const imageSrc =
        preview ||
        (typeof value === "string" ? value : "");

    return (
        <div className="mb-5 rounded-xl border border-border bg-background p-4">
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-foreground">
                    {title}
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                    {description}
                </p>
            </div>

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <div className="relative size-24 shrink-0 overflow-hidden rounded-full border-2 border-brand/50 bg-muted">
                    {imageSrc ? (
                        <Image
                            src={imageSrc}
                            alt={title}
                            fill
                            sizes="96px"
                            unoptimized={imageSrc.startsWith("blob:")}
                            className="object-cover"
                        />
                    ) : (
                        <div className="flex size-full items-center justify-center">
                            <UserRound size={35} className="text-brand" />
                        </div>
                    )}
                </div>

                <div className="space-y-2">
                    <label
                        htmlFor={inputId}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm font-medium text-brand transition hover:border-brand"
                    >
                        <Camera size={16} />
                        Change Image
                    </label>

                    <input
                        id={inputId}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(event) => {
                            const file = event.target.files?.[0] ?? null;

                            onChange(file);

                            event.target.value = "";
                        }}
                    />

                    <p className="text-xs text-muted-foreground">
                        JPG, PNG or WEBP. Maximum size 5MB.
                    </p>

                    {error && (
                        <p className="text-xs text-destructive">
                            {error}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

// ==========================================
// SECTION HEADING
// ==========================================

function SectionHeading({
    icon,
    title,
    description,
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
}) {
    return (
        <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-brand/10 p-2.5 text-brand">
                {icon}
            </div>

            <div>
                <h2 className="font-semibold text-foreground">
                    {title}
                </h2>

                <p className="text-xs text-muted-foreground">
                    {description}
                </p>
            </div>
        </div>
    );
}

// ==========================================
// ADD BUTTON
// ==========================================

function AddButton({
    label,
    onClick,
}: {
    label: string;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="inline-flex items-center gap-2 rounded-lg border border-dashed border-brand/40 px-4 py-2.5 text-sm font-medium text-brand transition hover:border-brand hover:bg-primary/5"
        >
            <Plus size={16} />
            {label}
        </button>
    );
}

// ==========================================
// ERROR MESSAGE
// ==========================================

function ErrorMessage({
    message,
}: {
    message?: string;
}) {
    if (!message) return null;

    return (
        <p className="mt-1.5 text-xs text-destructive">
            {message}
        </p>
    );
}
