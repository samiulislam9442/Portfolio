
import { z } from "zod";

const requiredText = z
    .string()
    .min(1, "This field is required")
    .refine((value) => value.trim().length > 0, "Cannot be empty");

export const educationSchema = z.object({
    title: requiredText,

    period: requiredText,

    status: z.enum(["Ongoing", "Completed"]),

    icon: requiredText,

    sort_order: z
        .number()
        .int("Sort order must be an integer")
        .min(0, "Sort order cannot be negative"),

    points: z
        .array(requiredText)
        .min(1, "Add at least one description"),

    topic_groups: z.array(
        z.object({
            title: requiredText,

            topics: z.array(
                z.object({
                    name: requiredText,

                    status: z.enum([
                        "completed",
                        "learning",
                        "upcoming",
                    ]),
                })
            ),
        })
    ),
});

export type EducationFormValues = z.infer<typeof educationSchema>;
