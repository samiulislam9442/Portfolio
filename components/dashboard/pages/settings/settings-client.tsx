
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
    UserRound,
    Mail,
    ShieldCheck,
    LockKeyhole,
    Eye,
    EyeOff,
    KeyRound,
    LogOut,
    ArrowUpRight,
    CheckCircle2,
    AlertCircle,
    Fingerprint,
    MonitorSmartphone,
    Info,
    Loader2,
} from "lucide-react";

import { toast } from "react-toastify";

import { authClient } from "@/lib/auth/auth-client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsClient() {
    const router = useRouter();

    // Current authenticated session
    const {
        data: session,
        isPending,
        error: sessionError,
        refetch,
    } = authClient.useSession();

    // Password form
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Password visibility
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    // Loading states
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [logoutLoading, setLogoutLoading] = useState(false);

    // =====================================
    // CHANGE PASSWORD
    // =====================================

    async function handleChangePassword(
        e: React.FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        if (!currentPassword || !newPassword || !confirmPassword) {
            toast.error("Please fill in all password fields.");
            return;
        }

        if (newPassword.length < 12) {
            toast.error("New password must be at least 12 characters.");
            return;
        }

        if (newPassword.length > 128) {
            toast.error("Password cannot exceed 128 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            toast.error("New passwords do not match.");
            return;
        }

        if (currentPassword === newPassword) {
            toast.error("New password must be different from the current password.");
            return;
        }

        setPasswordLoading(true);

        try {
            const { error } = await authClient.changePassword({
                currentPassword,
                newPassword,
                revokeOtherSessions: true,
            });

            if (error) {
                toast.error(
                    error.message || "Unable to change password."
                );
                return;
            }

            toast.success("Password changed successfully!");

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");

            setShowCurrent(false);
            setShowNew(false);
            setShowConfirm(false);

            await refetch();
        } catch (error) {
            console.error("Change password error:", error);

            toast.error("Something went wrong. Please try again.");
        } finally {
            setPasswordLoading(false);
        }
    }

    // =====================================
    // LOGOUT
    // =====================================

    async function handleLogout() {
        const confirmed = window.confirm(
            "Are you sure you want to logout from your account?"
        );

        if (!confirmed) return;

        setLogoutLoading(true);

        try {
            const { error } = await authClient.signOut();

            if (error) {
                toast.error(error.message || "Logout failed.");
                return;
            }

            toast.success("Logged out successfully.");

            router.replace("/login");
            router.refresh();
        } catch (error) {
            console.error("Logout error:", error);

            toast.error("Unable to logout. Please try again.");
        } finally {
            setLogoutLoading(false);
        }
    }

    // =====================================
    // LOADING / SESSION ERROR
    // =====================================

    if (isPending) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <div className="flex items-center gap-3 text-muted-foreground">
                    <Loader2 className="size-5 animate-spin text-brand" />
                    <span className="text-sm">
                        Loading account settings...
                    </span>
                </div>
            </div>
        );
    }

    if (sessionError || !session) {
        return (
            <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
                <ShieldCheck className="size-10 text-muted-foreground" />

                <h2 className="text-lg font-semibold text-foreground">
                    Unable to load your account
                </h2>

                <p className="text-sm text-muted-foreground">
                    Your session may have expired. Please login again.
                </p>

                <Button
                    onClick={() => router.replace("/login")}
                    className="bg-brand text-background hover:bg-brand/90"
                >
                    Go to Login
                </Button>
            </div>
        );
    }

    const user = session.user;

    return (
        <div className="w-full space-y-8 pb-10">

            {/* HEADER */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <span>Dashboard</span>
                        <span>/</span>
                        <span className="text-foreground">Settings</span>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        Account Settings
                    </h1>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Manage your account information and security preferences.
                    </p>
                </div>

                <div className="flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-2">
                    <ShieldCheck className="size-4 text-brand" />

                    <span className="text-xs font-medium text-foreground">
                        Account Security
                    </span>
                </div>
            </div>

            {/* ACCOUNT INFORMATION */}
            <section className="overflow-hidden rounded-2xl border border-border bg-card">

                <div className="border-b border-border px-5 py-5 sm:px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-brand/10">
                            <UserRound className="size-5 text-brand" />
                        </div>

                        <div>
                            <h2 className="font-semibold text-foreground">
                                Account Information
                            </h2>

                            <p className="text-xs text-muted-foreground">
                                Your administrator account details.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="space-y-5 p-5 sm:p-6">

                    <div className="space-y-2">
                        <Label htmlFor="account-email">
                            Email Address
                        </Label>

                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                            <Input
                                id="account-email"
                                type="email"
                                value={user.email}
                                readOnly
                                className="h-11 border-border bg-background pl-10 pr-24 text-foreground"
                            />

                            <span className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-secondary px-2 py-1 text-[10px] font-medium text-muted-foreground">
                                Read only
                            </span>
                        </div>

                        <p className="text-xs text-muted-foreground">
                            This email is associated with your administrator account.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between">

                        <div className="flex items-center gap-3">
                            <div className="flex size-9 items-center justify-center rounded-lg bg-brand/10">
                                <ShieldCheck className="size-4 text-brand" />
                            </div>

                            <div>
                                <p className="text-sm font-medium text-foreground">
                                    Email Verification
                                </p>

                                <p className="text-xs text-muted-foreground">
                                    {user.emailVerified
                                        ? "Your email address is verified."
                                        : "Your email address is not verified."}
                                </p>
                            </div>
                        </div>

                        <span className="flex w-fit items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium">
                            <CheckCircle2
                                className={`size-3.5 ${user.emailVerified
                                    ? "text-brand"
                                    : "text-muted-foreground"
                                    }`}
                            />

                            {user.emailVerified ? "Verified" : "Unverified"}
                        </span>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
                        <Fingerprint className="size-5 shrink-0 text-brand" />

                        <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground">
                                Administrator Account
                            </p>

                            <p className="break-all text-xs text-muted-foreground">
                                User ID: {user.id}
                            </p>
                        </div>
                    </div>

                </div>
            </section>

            {/* CHANGE PASSWORD */}
            <section className="overflow-hidden rounded-2xl border border-border bg-card">

                <div className="border-b border-border px-5 py-5 sm:px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-brand/10">
                            <LockKeyhole className="size-5 text-brand" />
                        </div>

                        <div>
                            <h2 className="font-semibold text-foreground">
                                Change Password
                            </h2>

                            <p className="text-xs text-muted-foreground">
                                Update your password to keep your account secure.
                            </p>
                        </div>
                    </div>
                </div>

                <form
                    onSubmit={handleChangePassword}
                    className="space-y-5 p-5 sm:p-6"
                >

                    {/* CURRENT PASSWORD */}
                    <div className="space-y-2">
                        <Label htmlFor="current-password">
                            Current Password
                        </Label>

                        <div className="relative">
                            <Input
                                id="current-password"
                                type={showCurrent ? "text" : "password"}
                                autoComplete="current-password"
                                placeholder="Enter your current password"
                                value={currentPassword}
                                onChange={(e) =>
                                    setCurrentPassword(e.target.value)
                                }
                                disabled={passwordLoading}
                                className="h-11 border-border bg-background pr-11"
                            />

                            <button
                                type="button"
                                onClick={() => setShowCurrent(!showCurrent)}
                                aria-label="Toggle current password visibility"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                                {showCurrent ? (
                                    <EyeOff className="size-4" />
                                ) : (
                                    <Eye className="size-4" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* NEW PASSWORD */}
                    <div className="space-y-2">
                        <Label htmlFor="new-password">
                            New Password
                        </Label>

                        <div className="relative">
                            <Input
                                id="new-password"
                                type={showNew ? "text" : "password"}
                                autoComplete="new-password"
                                placeholder="Enter your new password"
                                value={newPassword}
                                onChange={(e) =>
                                    setNewPassword(e.target.value)
                                }
                                disabled={passwordLoading}
                                minLength={12}
                                maxLength={128}
                                className="h-11 border-border bg-background pr-11"
                            />

                            <button
                                type="button"
                                onClick={() => setShowNew(!showNew)}
                                aria-label="Toggle new password visibility"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                                {showNew ? (
                                    <EyeOff className="size-4" />
                                ) : (
                                    <Eye className="size-4" />
                                )}
                            </button>
                        </div>

                        <p className="text-xs text-muted-foreground">
                            Password must contain at least 12 characters.
                        </p>
                    </div>

                    {/* CONFIRM PASSWORD */}
                    <div className="space-y-2">
                        <Label htmlFor="confirm-password">
                            Confirm New Password
                        </Label>

                        <div className="relative">
                            <Input
                                id="confirm-password"
                                type={showConfirm ? "text" : "password"}
                                autoComplete="new-password"
                                placeholder="Confirm your new password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                                disabled={passwordLoading}
                                className="h-11 border-border bg-background pr-11"
                            />

                            <button
                                type="button"
                                onClick={() => setShowConfirm(!showConfirm)}
                                aria-label="Toggle confirm password visibility"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                                {showConfirm ? (
                                    <EyeOff className="size-4" />
                                ) : (
                                    <Eye className="size-4" />
                                )}
                            </button>
                        </div>

                        {confirmPassword.length > 0 && (
                            <p
                                className={`text-xs ${newPassword === confirmPassword
                                    ? "text-brand"
                                    : "text-destructive"
                                    }`}
                            >
                                {newPassword === confirmPassword
                                    ? "Passwords match."
                                    : "Passwords do not match."}
                            </p>
                        )}
                    </div>

                    {/* FORGOT PASSWORD */}
                    <div className="flex flex-col gap-3 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between">

                        <div className="flex items-start gap-3">
                            <KeyRound className="mt-0.5 size-4 shrink-0 text-brand" />

                            <div>
                                <p className="text-sm font-medium text-foreground">
                                    Forgot your current password?
                                </p>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    Reset your password using your registered email.
                                </p>
                            </div>
                        </div>

                        <Link
                            href="/forgot-password"
                            className="flex w-fit items-center gap-1 text-sm font-medium text-brand hover:opacity-80"
                        >
                            Reset Password
                            <ArrowUpRight className="size-4" />
                        </Link>
                    </div>

                    {/* SECURITY NOTICE */}
                    <div className="flex items-start gap-3 rounded-xl border border-border bg-background p-4">
                        <Info className="mt-0.5 size-4 shrink-0 text-brand" />

                        <p className="text-xs leading-relaxed text-muted-foreground">
                            Changing your password will revoke your other active
                            sessions. Your current session will remain active.
                        </p>
                    </div>

                    {/* SUBMIT */}
                    <div className="flex justify-end border-t border-border pt-5">
                        <Button
                            type="submit"
                            disabled={passwordLoading}
                            className="h-11 w-full bg-brand px-6 font-semibold text-background hover:bg-brand/90 sm:w-auto"
                        >
                            {passwordLoading ? (
                                <>
                                    <Loader2 className="mr-2 size-4 animate-spin" />
                                    Updating Password...
                                </>
                            ) : (
                                <>
                                    <LockKeyhole className="mr-2 size-4" />
                                    Update Password
                                </>
                            )}
                        </Button>
                    </div>

                </form>
            </section>

            {/* SECURITY INFORMATION */}
            <section className="overflow-hidden rounded-2xl border border-border bg-card">

                <div className="border-b border-border px-5 py-5 sm:px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-brand/10">
                            <Fingerprint className="size-5 text-brand" />
                        </div>

                        <div>
                            <h2 className="font-semibold text-foreground">
                                Security Information
                            </h2>

                            <p className="text-xs text-muted-foreground">
                                Your account protection details.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="divide-y divide-border">

                    <div className="flex items-center gap-3 p-5 sm:px-6">
                        <MonitorSmartphone className="size-5 shrink-0 text-muted-foreground" />

                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-foreground">
                                Session Management
                            </p>

                            <p className="mt-1 text-xs text-muted-foreground">
                                Your account uses secure cookie-based authentication.
                            </p>
                        </div>

                        <ShieldCheck className="size-5 shrink-0 text-brand" />
                    </div>

                    <div className="flex items-center gap-3 p-5 sm:px-6">
                        <Mail className="size-5 shrink-0 text-muted-foreground" />

                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-foreground">
                                Password Recovery
                            </p>

                            <p className="mt-1 text-xs text-muted-foreground">
                                Password reset links are sent to your registered email.
                            </p>
                        </div>

                        <CheckCircle2 className="size-5 shrink-0 text-brand" />
                    </div>

                </div>
            </section>

            {/* DANGER ZONE */}
            <section className="overflow-hidden rounded-2xl border border-destructive/30 bg-card">

                <div className="border-b border-destructive/20 px-5 py-5 sm:px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-destructive/10">
                            <LogOut className="size-5 text-destructive" />
                        </div>

                        <div>
                            <h2 className="font-semibold text-foreground">
                                Danger Zone
                            </h2>

                            <p className="text-xs text-muted-foreground">
                                Manage your administrator session.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

                    <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" />

                        <div>
                            <h3 className="text-sm font-semibold text-foreground">
                                Logout from your account
                            </h3>

                            <p className="mt-1 max-w-lg text-xs leading-relaxed text-muted-foreground">
                                Your current session will be terminated.
                                You will need to login again to access your dashboard.
                            </p>
                        </div>
                    </div>

                    <Button
                        type="button"
                        variant="destructive"
                        disabled={logoutLoading}
                        onClick={handleLogout}
                        className="h-11 w-full shrink-0 sm:w-auto"
                    >
                        {logoutLoading ? (
                            <>
                                <Loader2 className="mr-2 size-4 animate-spin" />
                                Logging out...
                            </>
                        ) : (
                            <>
                                <LogOut className="mr-2 size-4" />
                                Logout
                            </>
                        )}
                    </Button>

                </div>
            </section>

            {/* FOOTER */}
            <div className="flex flex-col gap-2 border-t border-border pt-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
                <p className="text-xs text-muted-foreground">
                    Account settings are managed securely through Better Auth.
                </p>

                <p className="text-xs text-muted-foreground">
                    SAMIUL. <span className="text-brand">•</span> Admin Panel
                </p>
            </div>

        </div>
    );
}
