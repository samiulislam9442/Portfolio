
function Bone({ className = "" }: { className?: string }) {
    return (
        <div
            className={`animate-pulse rounded-md bg-muted ${className}`}
        />
    );
}

export default function PortfolioSkeleton() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            {/* Navbar */}
            <header className="fixed top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
                    <Bone className="h-5 w-24" />

                    <nav className="hidden items-center gap-6 md:flex">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <Bone key={i} className="h-3 w-12" />
                        ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <Bone className="h-8 w-8 rounded-full" />
                        <Bone className="hidden h-8 w-20 rounded-full sm:block" />
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="mx-auto flex min-h-[750px] max-w-7xl items-center px-5 pb-20 pt-28 md:px-8">
                <div className="grid w-full items-center gap-12 md:grid-cols-2">
                    <div className="space-y-6">
                        <Bone className="h-3 w-36" />

                        <div className="space-y-3">
                            <Bone className="h-10 w-full max-w-lg md:h-14" />
                            <Bone className="h-10 w-4/5 max-w-md md:h-14" />
                            <Bone className="h-10 w-3/5 max-w-sm md:h-14" />
                        </div>

                        <div className="space-y-2">
                            <Bone className="h-3 w-full max-w-md" />
                            <Bone className="h-3 w-11/12 max-w-sm" />
                            <Bone className="h-3 w-3/4 max-w-xs" />
                        </div>

                        <div className="flex gap-3">
                            <Bone className="h-10 w-32 rounded-full" />
                            <Bone className="h-10 w-28 rounded-full" />
                        </div>

                        <div className="flex gap-4">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <Bone key={i} className="h-7 w-7 rounded-full" />
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-center md:justify-end">
                        <Bone className="aspect-[3/4] w-full max-w-[350px] rounded-3xl" />
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
                <div className="mb-8 space-y-3">
                    <Bone className="h-2 w-24" />
                    <Bone className="h-8 w-48" />
                    <Bone className="h-3 w-64 max-w-full" />
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                    <div className="space-y-5 rounded-2xl border border-border bg-card p-6 md:col-span-2">
                        <Bone className="h-5 w-40" />

                        {Array.from({ length: 7 }).map((_, i) => (
                            <Bone
                                key={i}
                                className={`h-3 ${i % 3 === 0 ? "w-full" : i % 3 === 1 ? "w-11/12" : "w-4/5"}`}
                            />
                        ))}
                    </div>

                    <div className="space-y-4">
                        <div className="rounded-2xl border border-border bg-card p-5">
                            <Bone className="mb-5 h-3 w-24" />
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="mb-4 flex items-center gap-3">
                                    <Bone className="h-9 w-9 rounded-lg" />
                                    <div className="flex-1 space-y-2">
                                        <Bone className="h-3 w-24" />
                                        <Bone className="h-2 w-16" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-2xl border border-border bg-card p-5">
                            <Bone className="mb-4 h-10 w-10 rounded-xl" />
                            <Bone className="mb-3 h-4 w-36" />
                            <Bone className="h-3 w-full" />
                            <Bone className="mt-2 h-3 w-4/5" />
                        </div>
                    </div>
                </div>

                <div className="mt-4 rounded-xl border border-border bg-card p-5">
                    <Bone className="h-3 w-4/5" />
                </div>
            </section>

            {/* Skills Section */}
            <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
                <div className="mb-8 space-y-3">
                    <Bone className="h-2 w-24" />
                    <Bone className="h-8 w-64 max-w-full" />
                    <Bone className="h-3 w-56 max-w-full" />
                </div>

                <div className="mb-7 flex flex-wrap gap-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <Bone key={i} className="h-8 w-20 rounded-full" />
                    ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 9 }).map((_, i) => (
                        <div
                            key={i}
                            className="rounded-xl border border-border bg-card p-5"
                        >
                            <div className="mb-5 flex items-center justify-between">
                                <Bone className="h-10 w-10 rounded-xl" />
                                <Bone className="h-3 w-3 rounded-full" />
                            </div>

                            <Bone className="mb-3 h-4 w-28" />
                            <Bone className="mb-2 h-2 w-full" />
                            <Bone className="h-2 w-3/4" />
                        </div>
                    ))}
                </div>
            </section>

            {/* Projects Section */}
            <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
                <div className="mb-8 space-y-3">
                    <Bone className="h-2 w-24" />
                    <Bone className="h-8 w-60 max-w-full" />
                    <Bone className="h-3 w-72 max-w-full" />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div
                            key={i}
                            className="overflow-hidden rounded-2xl border border-border bg-card"
                        >
                            <Bone className="aspect-video w-full rounded-none" />

                            <div className="space-y-4 p-5">
                                <Bone className="h-3 w-20" />
                                <Bone className="h-5 w-40" />
                                <Bone className="h-3 w-full" />
                                <Bone className="h-3 w-4/5" />

                                <div className="flex gap-2">
                                    <Bone className="h-6 w-14 rounded-full" />
                                    <Bone className="h-6 w-14 rounded-full" />
                                    <Bone className="h-6 w-14 rounded-full" />
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <Bone className="h-4 w-20" />
                                    <Bone className="h-4 w-20" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Education Section */}
            <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
                <div className="mb-8 space-y-3">
                    <Bone className="h-2 w-24" />
                    <Bone className="h-8 w-72 max-w-full" />
                    <Bone className="h-3 w-64 max-w-full" />
                </div>

                <div className="mb-7 flex flex-wrap gap-2">
                    <Bone className="h-8 w-20 rounded-full" />
                    <Bone className="h-8 w-24 rounded-full" />
                    <Bone className="h-8 w-20 rounded-full" />
                </div>

                <div className="mx-auto max-w-3xl space-y-5">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div
                            key={i}
                            className="rounded-2xl border border-border bg-card p-6"
                        >
                            <div className="mb-5 flex items-center justify-between">
                                <Bone className="h-9 w-9 rounded-full" />
                                <Bone className="h-6 w-16 rounded-full" />
                            </div>

                            <Bone className="mb-3 h-5 w-52 max-w-full" />
                            <Bone className="mb-5 h-3 w-full" />

                            <div className="flex flex-wrap gap-2">
                                {Array.from({ length: 8 }).map((_, j) => (
                                    <Bone
                                        key={j}
                                        className="h-7 w-16 rounded-full"
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Contact Section */}
            <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
                <div className="mb-8 space-y-3">
                    <Bone className="h-2 w-24" />
                    <Bone className="h-8 w-56 max-w-full" />
                    <Bone className="h-3 w-72 max-w-full" />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Contact Information */}
                    <div className="space-y-4">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5"
                            >
                                <Bone className="h-10 w-10 rounded-xl" />
                                <div className="flex-1 space-y-2">
                                    <Bone className="h-3 w-20" />
                                    <Bone className="h-3 w-36 max-w-full" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Contact Form */}
                    <div className="space-y-5 rounded-2xl border border-border bg-card p-6">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Bone className="h-3 w-12" />
                                <Bone className="h-10 w-full" />
                            </div>
                            <div className="space-y-2">
                                <Bone className="h-3 w-12" />
                                <Bone className="h-10 w-full" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Bone className="h-3 w-16" />
                            <Bone className="h-10 w-full" />
                        </div>

                        <div className="space-y-2">
                            <Bone className="h-3 w-16" />
                            <Bone className="h-32 w-full" />
                        </div>

                        <Bone className="h-10 w-full rounded-lg" />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border bg-card">
                <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
                    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="space-y-4">
                            <Bone className="h-5 w-28" />
                            <Bone className="h-3 w-full" />
                            <Bone className="h-3 w-4/5" />
                            <div className="flex gap-3">
                                {Array.from({ length: 4 }).map((_, i) => (
                                    <Bone key={i} className="h-7 w-7 rounded-lg" />
                                ))}
                            </div>
                        </div>

                        {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="space-y-4">
                                <Bone className="h-4 w-24" />
                                {Array.from({ length: 4 }).map((_, j) => (
                                    <Bone key={j} className="h-3 w-20" />
                                ))}
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row">
                        <Bone className="h-3 w-48" />
                        <Bone className="h-8 w-24 rounded-full" />
                    </div>
                </div>
            </footer>
        </main>
    );
}
