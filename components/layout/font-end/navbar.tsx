
"use client";

import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { FileText, Mail, Menu } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

import { navLinks } from "@/data/nav-links";
import { cn } from "@/lib/utils";
import Logo from "@/components/shared/logo";
import { useActiveSection } from "@/hooks/use-active-section";
import { scrollToSection } from "@/lib/helperFn/scroll-to-section";
import ThemeToggle from "@/components/shared/theme-toggle";
import { FaUserPlus } from "react-icons/fa";
import Link from "next/link";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const sectionIds = navLinks.map((item) => item.id);
    const { activeId } = useActiveSection(sectionIds);

    // Mobile navigation handler
    const handleMobileNavigation = (id: string) => {
        scrollToSection(id);
        setIsOpen(false);
    };

    return (
        <MotionConfig reducedMotion="user">
            <motion.header
                initial={{ y: -24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-md"
            >
                <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">

                    {/* Logo */}
                    <button
                        type="button"
                        aria-label="Go to home section"
                        className="justify-self-start rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        <Logo />
                    </button>

                    {/* Desktop Navigation */}
                    <ul className="hidden items-center gap-1 rounded-full border border-border bg-card/60 p-1 lg:flex">
                        {navLinks.map((link) => {
                            const isActive = activeId === link.id;

                            return (
                                <li key={link.id}>
                                    <motion.button
                                        type="button"
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => scrollToSection(link.id)}
                                        aria-current={isActive ? "location" : undefined}
                                        className={cn(
                                            "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300",
                                            isActive
                                                ? "text-background"
                                                : "text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="desktop-active-pill"
                                                className="absolute inset-0 rounded-full bg-primary"
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 380,
                                                    damping: 30,
                                                }}
                                            />
                                        )}

                                        <span className="relative z-10">
                                            {link.title}
                                        </span>
                                    </motion.button>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2 justify-self-end">

                        <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }}>
                            <ThemeToggle />
                        </motion.div>

                        <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }}>
                            <Button
                                onClick={() => scrollToSection('contact')}
                                type="button"
                                variant="outline"
                                size="icon"
                                aria-label="Send me an email"
                                className="rounded-full border-border bg-transparent text-muted-foreground hover:bg-card hover:text-brand"
                            >
                                <Mail />
                            </Button>
                        </motion.div>


                        <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }}>
                            <Link
                                href="/login"
                                aria-label="User login"
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-transparent text-muted-foreground transition-colors hover:bg-card hover:text-brand"
                            >
                                <FaUserPlus className="h-4 w-4" />
                            </Link>
                        </motion.div>




                        {/* Desktop Resume */}
                        <motion.div
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="hidden sm:block"
                        >
                            <Button type="button" className="gap-2 rounded-full px-5">
                                <FileText />
                                Resume
                            </Button>
                        </motion.div>

                        {/* Mobile Menu */}
                        <Sheet open={isOpen} onOpenChange={setIsOpen}>
                            <SheetTrigger
                                aria-label="Open menu"
                                className={cn(
                                    buttonVariants({
                                        variant: "outline",
                                        size: "icon",
                                    }),
                                    "rounded-full border-border bg-transparent text-foreground lg:hidden"
                                )}
                            >
                                <Menu />
                            </SheetTrigger>

                            <SheetContent
                                side="right"
                                className="flex w-[min(18rem,85vw)] flex-col border-border bg-surface-alt"
                            >
                                <SheetHeader>
                                    <SheetTitle className="text-left font-mono text-xs uppercase tracking-widest text-muted-foreground">
                                        Navigation
                                    </SheetTitle>
                                </SheetHeader>

                                {/* Mobile Navigation Links */}
                                <ul className="flex flex-col gap-1 px-4">
                                    {navLinks.map((link, index) => {
                                        const isActive = activeId === link.id;

                                        return (
                                            <motion.li
                                                key={link.id}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{
                                                    delay: 0.05 * index,
                                                    duration: 0.3,
                                                }}
                                            >
                                                <button
                                                    type="button"
                                                    aria-current={isActive ? "location" : undefined}
                                                    onClick={() =>
                                                        handleMobileNavigation(link.id)
                                                    }
                                                    className={cn(
                                                        "relative flex w-full items-center rounded-lg px-4 py-3 text-left text-base transition-colors",
                                                        isActive
                                                            ? "text-brand"
                                                            : "text-muted-foreground hover:bg-card hover:text-foreground"
                                                    )}
                                                >
                                                    {isActive && (
                                                        <motion.span
                                                            layoutId="mobile-active-bg"
                                                            className="absolute inset-0 rounded-lg border border-border bg-card"
                                                            transition={{
                                                                type: "spring",
                                                                stiffness: 380,
                                                                damping: 30,
                                                            }}
                                                        />
                                                    )}

                                                    <span className="relative z-10">
                                                        {link.title}
                                                    </span>
                                                </button>
                                            </motion.li>
                                        );
                                    })}
                                </ul>

                                {/* Mobile Resume */}
                                <div className="mt-auto p-4">
                                    <Button
                                        type="button"
                                        className="w-full gap-2 rounded-full"
                                    >
                                        <FileText />
                                        Resume
                                    </Button>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </nav>
            </motion.header>
        </MotionConfig>
    );
}
