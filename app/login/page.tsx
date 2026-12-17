"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { authClient } from "@/lib/auth/auth-client";

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const { error } = await authClient.signIn.email({
                email,
                password,
            });

            if (error) {
                setError("Invalid email or password.");
                return;
            }

            router.replace("/dashboard");
            router.refresh();
        } catch {
            setError("Something went wrong. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="w-full max-w-md space-y-6">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-foreground">
                        SAMIUL.
                    </h1>

                    <p className="text-muted-foreground mt-2">
                        Welcome to your admin dashboard
                    </p>
                </div>

                <form
                    onSubmit={handleLogin}
                    className="space-y-4 rounded-2xl border border-border bg-card p-6"
                >
                    <div>
                        <label>Email Address</label>

                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            className="w-full mt-2 rounded-lg border border-border bg-background p-3 text-foreground"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div>
                        <label>Password</label>

                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            className="w-full mt-2 rounded-lg border border-border bg-background p-3 text-foreground"
                            placeholder="Enter your password"
                        />
                    </div>

                    <div className="text-right">
                        <Link
                            href="/forgot-password"
                            className="text-sm text-brand"
                        >
                            Forgot Password?
                        </Link>
                    </div>

                    {error && (
                        <p className="text-sm text-destructive">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-brand p-3 font-semibold text-background disabled:opacity-50"
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>

                    <Link
                        href="/"
                        className="block w-full text-center rounded-lg border border-border bg-background p-3 font-medium text-foreground hover:bg-muted transition-colors"
                    >
                        ← Back to Home
                    </Link>
                </form>
            </div>
        </main>
    );
}
