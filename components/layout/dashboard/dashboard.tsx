"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import {
    LayoutDashboard,
    UserRound,
    Code2,
    FolderKanban,
    GraduationCap,
    LogOut,
    Menu,
    PanelLeftClose,
    PanelLeftOpen,
    X,
    ExternalLink,
} from "lucide-react";
import ThemeToggle from "@/components/shared/theme-toggle";
import { IoSettingsOutline } from "react-icons/io5";
import { authClient } from "@/lib/auth/auth-client";
import { toast } from "react-toastify";

const navGroups = [
    {
        label: "Workspace",
        items: [
            { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
            { label: "Personal Info", href: "/dashboard/personal-info", icon: UserRound },
            { label: "Skills", href: "/dashboard/skills", icon: Code2 },
            { label: "Projects", href: "/dashboard/projects", icon: FolderKanban },
            { label: "Education", href: "/dashboard/education", icon: GraduationCap }
        ],
    },
    {
        label: "Setting",
        items: [
            { label: "Setting", href: "/dashboard/setting", icon: IoSettingsOutline },
        ]
    }

];

export default function AdminShell({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const sidebarWidth = collapsed ? 76 : 260;

    const router = useRouter();


    async function handleLogout() {
        const confirmed = window.confirm(
            "Are you sure you want to logout from your account?"
        );

        if (!confirmed) return;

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
        }
    }



    const sidebarContent = (isMobile = false) => (
        <>
            {/* LOGO */}
            <div className="flex h-20 shrink-0 items-center justify-between border-b border-border px-5">
                <Link href="/dashboard" className="flex items-center gap-2">
                    <span className="text-2xl font-bold tracking-tighter">
                        S<span className="text-brand">.</span>
                    </span>

                    {(!collapsed || isMobile) && (
                        <span className="text-sm font-semibold tracking-wide">
                            SAMIUL
                            <span className="ml-1 font-mono text-[10px] text-muted-foreground">
                                ADMIN
                            </span>
                        </span>
                    )}
                </Link>

                {isMobile && (
                    <button
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg p-2 text-muted-foreground hover:bg-surface-alt"
                        aria-label="Close menu"
                    >
                        <X size={20} />
                    </button>
                )}
            </div>

            {/* NAVIGATION */}
            <div className="flex-1 space-y-8 overflow-y-auto px-3 py-7">
                {navGroups.map((group) => (
                    <div key={group.label}>
                        {(!collapsed || isMobile) && (
                            <p className="mb-3 px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                                {group.label}
                            </p>
                        )}

                        {collapsed && !isMobile && (
                            <div className="mb-3 border-t border-border" />
                        )}

                        <nav className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;
                                const active = pathname === item.href;

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        title={collapsed && !isMobile ? item.label : undefined}
                                        className={`relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-3 text-sm transition-colors ${active
                                            ? "bg-primary/10 font-medium text-brand"
                                            : "text-muted-foreground hover:bg-surface-alt hover:text-foreground"
                                            } ${collapsed && !isMobile ? "justify-center" : ""}`}
                                    >
                                        {active && (
                                            <motion.span
                                                layoutId="admin-active-indicator"
                                                className="absolute inset-0 rounded-xl bg-primary/10"
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 380,
                                                    damping: 32,
                                                }}
                                            />
                                        )}

                                        <Icon size={19} className="relative z-10 shrink-0" />

                                        {(!collapsed || isMobile) && (
                                            <span className="relative z-10 whitespace-nowrap">
                                                {item.label}
                                            </span>
                                        )}

                                        {item.label === "Messages" &&
                                            (!collapsed || isMobile) && (
                                                <span className="relative z-10 ml-auto rounded-md bg-primary/10 px-2 py-0.5 text-[10px] text-brand">
                                                    03
                                                </span>
                                            )}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                ))}
            </div>

            {/* SIDEBAR BOTTOM */}
            <div className="shrink-0 border-t border-border p-3">
                <div className={`flex items-center gap-3 rounded-xl bg-surface-alt p-3 ${collapsed && !isMobile ? "justify-center" : ""}`}>
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-brand">
                        SI
                    </div>

                    {(!collapsed || isMobile) && (
                        <>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium">
                                    Samiul Islam
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Administrator
                                </p>
                            </div>

                            <span
                                onClick={handleLogout}
                            >
                                <LogOut size={17} className="shrink-0 text-muted-foreground" />
                            </span>
                        </>
                    )}
                </div>
            </div>
        </>
    );

    return (
        <MotionConfig reducedMotion="user">
            <div className="min-h-screen bg-background text-foreground">

                {/* DESKTOP SIDEBAR */}
                <motion.aside
                    animate={{ width: sidebarWidth }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="fixed inset-y-0 left-0 z-40 hidden flex-col overflow-hidden border-r border-border bg-card lg:flex"
                >
                    {sidebarContent()}
                </motion.aside>

                {/* MOBILE SIDEBAR */}
                <AnimatePresence>
                    {mobileOpen && (
                        <>
                            <motion.button
                                type="button"
                                aria-label="Close sidebar"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setMobileOpen(false)}
                                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
                            />

                            <motion.aside
                                initial={{ x: "-100%" }}
                                animate={{ x: 0 }}
                                exit={{ x: "-100%" }}
                                transition={{ duration: 0.25, ease: "easeInOut" }}
                                className="fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-border bg-card lg:hidden"
                            >
                                {sidebarContent(true)}
                            </motion.aside>
                        </>
                    )}
                </AnimatePresence>

                {/* MAIN AREA */}
                <motion.div
                    animate={{
                        marginLeft:
                            typeof window !== "undefined" &&
                                window.innerWidth >= 1024
                                ? sidebarWidth
                                : 0,
                    }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="min-h-screen"
                >
                    {/* HEADER */}
                    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl sm:px-7">

                        <div className="flex items-center gap-3">

                            {/* MOBILE MENU */}
                            <button
                                onClick={() => setMobileOpen(true)}
                                className="rounded-lg border border-border p-2 text-muted-foreground hover:bg-surface-alt lg:hidden"
                                aria-label="Open menu"
                            >
                                <Menu size={20} />
                            </button>

                            {/* DESKTOP COLLAPSE */}
                            <button
                                onClick={() => setCollapsed(!collapsed)}
                                className="hidden rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:bg-surface-alt lg:block"
                                aria-label="Toggle sidebar"
                                title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                            >
                                {collapsed ? (
                                    <PanelLeftOpen size={19} />
                                ) : (
                                    <PanelLeftClose size={19} />
                                )}
                            </button>

                            <div>
                                <p className="text-xs text-muted-foreground">
                                    Workspace
                                </p>
                                <p className="text-sm font-medium">
                                    {pathname === "/dashboard"
                                        ? "Overview"
                                        : pathname.split("/").filter(Boolean).pop()?.replaceAll("-", " ")}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">

                            <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-brand">
                                <ThemeToggle />
                            </div>

                            <Link
                                href="/"
                                target="_blank"
                                className="flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-xs font-medium transition-colors hover:bg-surface-alt sm:px-4 sm:text-sm"
                            >
                                <ExternalLink size={15} />
                                <span className="hidden sm:inline">View Portfolio</span>
                            </Link>

                            <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-brand">
                                SI
                            </div>
                        </div>
                    </header>

                    {/* PAGE CONTENT */}
                    <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-7 lg:p-9">
                        {children}
                    </main>
                </motion.div>
            </div>
        </MotionConfig>
    );
}
