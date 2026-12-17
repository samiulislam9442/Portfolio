"use client";

import { useState, Suspense } from "react";

import { useSearchParams, useRouter } from "next/navigation";

import { authClient } from "@/lib/auth/auth-client";

function ResetPasswordForm() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const token = searchParams.get("token");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(
        e: React.FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        if (!token) {
            setMessage("Invalid or missing reset token.");
            return;
        }

        if (password.length < 12) {
            setMessage("Password must be at least 12 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const { error } =
                await authClient.resetPassword({
                    newPassword: password,
                    token,
                });

            if (error) {
                setMessage(error.message as string);
                return;
            }

            setMessage("Password updated successfully.");

            router.replace("/login");
        } catch {
            setMessage("Unable to reset password.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-6"
        >
            <h1 className="text-2xl font-bold text-foreground">
                Create New Password
            </h1>

            <input
                type="password"
                required
                minLength={12}
                value={password}
                onChange={(e) =>
                    setPassword(e.target.value)
                }
                placeholder="New password"
                className="w-full rounded-lg border border-border bg-background p-3 text-foreground"
            />

            <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) =>
                    setConfirmPassword(e.target.value)
                }
                placeholder="Confirm new password"
                className="w-full rounded-lg border border-border bg-background p-3 text-foreground"
            />

            {message && (
                <p className="text-sm text-muted-foreground">
                    {message}
                </p>
            )}

            <button
                disabled={loading || !token}
                className="w-full rounded-lg bg-brand p-3 font-semibold text-background"
            >
                {loading ? "Updating..." : "Update Password"}
            </button>
        </form>
    );
}

export default function ResetPasswordPage() {
    return (
        <main className="min-h-screen bg-background flex items-center justify-center p-4">
            <Suspense fallback={<p>Loading...</p>}>
                <ResetPasswordForm />
            </Suspense>
        </main>
    );
}