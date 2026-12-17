import Link from "next/link";

export default function UnauthorizedPage() {
    return (
        <main className="min-h-screen bg-background flex items-center justify-center p-6">
            <div className="max-w-md text-center space-y-4">
                <h1 className="text-4xl font-bold text-destructive">
                    403
                </h1>

                <h2 className="text-2xl font-semibold text-foreground">
                    Access Denied
                </h2>

                <p className="text-muted-foreground">
                    You dont have permission to access
                    this dashboard.
                </p>

                <Link
                    href="/login"
                    className="inline-flex rounded-lg bg-brand px-6 py-3 font-semibold text-background"
                >
                    Back to Login
                </Link>
            </div>
        </main>
    );
}