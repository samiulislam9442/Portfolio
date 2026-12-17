import EditEducationForm from "@/components/dashboard/pages/education/EditEducationForm";
import { ArrowLeft, Pencil } from "lucide-react";
import Link from "next/link";

export default function EditEducationPage() {
    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <div className="mb-2 flex items-center gap-2">
                        <Pencil className="size-5 text-primary" />

                        <span className="text-sm font-medium text-primary">
                            Education Management
                        </span>
                    </div>

                    <h1 className="text-2xl font-bold text-foreground">
                        Edit Education
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Update your education and learning journey.
                    </p>
                </div>

                <Link
                    href="/dashboard/education"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-card"
                >
                    <ArrowLeft className="size-4" />
                    Back to Education
                </Link>

            </div>

            {/* Form */}
            <EditEducationForm />

        </div>
    );
}
