import SkillForm from "@/components/dashboard/pages/skill/skill-form";


export default function AddSkillPage() {
    return (
        <div className="mx-auto max-w-3xl space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Add New Skill</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Add a new skill to your portfolio.
                </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
                <SkillForm />
            </div>
        </div>
    );
}