import SkillEditForm from "@/components/dashboard/pages/skill/SkillEditForm";
import { ArrowLeft, Pencil } from "lucide-react";
import Link from "next/link";

export default function EditSkillPage() {
    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <div className="mb-2 flex items-center gap-2">
                        <Pencil className="size-5 text-primary" />

                        <span className="text-sm font-medium text-primary">
                            Edit Skill
                        </span>
                    </div>

                    <h1 className="text-2xl font-bold text-foreground">
                        Update Skill
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Update your skill information and settings.
                    </p>
                </div>

                <Link
                    href="/dashboard/skills"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-card"
                >
                    <ArrowLeft className="size-4" />
                    Back to Skills
                </Link>
            </div>

            {/* Form */}
            <div className="rounded-xl border border-border bg-card p-5 sm:p-7">
                <SkillEditForm />
            </div>

        </div>
    );
}
