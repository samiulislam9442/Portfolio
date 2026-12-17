
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { Send, Loader2 } from "lucide-react";
import { motion } from "motion/react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";

// Validation Schema
const contactSchema = z.object({
    name: z
        .string()
        .min(2, "Name must be at least 2 characters")
        .max(100, "Name is too long"),

    email: z
        .string()
        .min(1, "Email is required")
        .email("Please enter a valid email address"),

    subject: z
        .string()
        .min(3, "Subject must be at least 3 characters")
        .max(150, "Subject is too long"),

    message: z
        .string()
        .min(10, "Message must be at least 10 characters")
    // .max(3000, "Message is too long"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactEmailForm() {

    const fieldStyle =
        "h-11 w-full min-w-0 border-border  text-foreground placeholder:text-muted-foreground/60 focus-visible:border-primary/50 focus-visible:ring-primary/20";

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            name: "",
            email: "",
            subject: "",
            message: "",
        },
    });

    // Submit Handler
    const onSubmit = async (data: ContactFormValues) => {

        try {
            const response = await fetch("/api/email", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: data.name,
                    from: data.email,
                    subject: data.subject,
                    message: data.message,
                }),
            });

            const result = await response.json();

            if (!response.ok || !result.status) {
                toast.error(result.message || "Failed to send email!");
                return;
            }

            toast.success("Message sent successfully!");

            reset();

        } catch (error) {
            console.error("Email sending error:", error);
            toast.error("Something went wrong. Please try again.");
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative z-10 space-y-4 sm:space-y-5"
        >
            {/* Name & Email */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

                <div className="min-w-0 space-y-2">
                    <Label htmlFor="name" className="text-foreground">
                        Name
                    </Label>

                    <Input
                        id="name"
                        placeholder="Your name"
                        autoComplete="name"
                        className={fieldStyle}
                        {...register("name")}
                    />

                    {errors.name && (
                        <p className="text-xs text-destructive">
                            {errors.name.message}
                        </p>
                    )}
                </div>

                <div className="min-w-0 space-y-2">
                    <Label htmlFor="email" className="text-foreground">
                        Email
                    </Label>

                    <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        className={fieldStyle}
                        {...register("email")}
                    />

                    {errors.email && (
                        <p className="text-xs text-destructive">
                            {errors.email.message}
                        </p>
                    )}
                </div>
            </div>

            {/* Subject */}
            <div className="min-w-0 space-y-2">
                <Label htmlFor="subject" className="text-foreground">
                    Subject
                </Label>

                <Input
                    id="subject"
                    placeholder="What's this about?"
                    className={fieldStyle}
                    {...register("subject")}
                />

                {errors.subject && (
                    <p className="text-xs text-destructive">
                        {errors.subject.message}
                    </p>
                )}
            </div>

            {/* Message */}
            <div className="min-w-0 space-y-2">
                <Label htmlFor="message" className="text-foreground">
                    Message
                </Label>

                <Textarea
                    id="message"
                    rows={5}
                    placeholder="Tell me about your idea or question..."
                    className={`${fieldStyle} h-auto min-h-32 resize-none sm:min-h-36`}
                    {...register("message")}
                />

                {errors.message && (
                    <p className="text-xs text-destructive">
                        {errors.message.message}
                    </p>
                )}
            </div>

            {/* Submit */}
            <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full"
            >
                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-11 w-full gap-2 rounded-full text-sm sm:text-base"
                >
                    {isSubmitting ? (
                        <>
                            Sending...
                            <Loader2 className="size-4 animate-spin" />
                        </>
                    ) : (
                        <>
                            Send Message
                            <Send className="size-4" />
                        </>
                    )}
                </Button>
            </motion.div>
        </form>
    );
}
