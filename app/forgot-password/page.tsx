"use client";

import { authClient } from "@/lib/auth/auth-client";
import { useState } from "react";
export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    async function handleSubmit(
        e: React.FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {
            const { error } =
                await authClient.requestPasswordReset({
                    email,
                    redirectTo:
                        `${window.location.origin}/reset-password`,
                });

            if (error) {
                setMessage(
                    "Unable to process request. Please try again."
                );
                return;
            }

            setMessage(
                "If the account exists, a reset email will be sent."
            );
        } catch {
            setMessage("Something went wrong.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-background flex items-center justify-center p-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-6"
            >
                <h1 className="text-2xl font-bold text-foreground">
                    Forgot Password
                </h1>

                <p className="text-sm text-muted-foreground">
                    Enter your admin email to receive a
                    password reset link.
                </p>

                <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    placeholder="Your email address"
                    className="w-full rounded-lg border border-border bg-background p-3 text-foreground"
                />

                {message && (
                    <p className="text-sm text-muted-foreground">
                        {message}
                    </p>
                )}

                <button
                    disabled={loading}
                    className="w-full rounded-lg bg-brand p-3 font-semibold text-background"
                >
                    {loading ? "Sending..." : "Send Reset Link"}
                </button>
            </form>
        </main>
    );
}