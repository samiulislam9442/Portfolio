import { ArrowUpRight } from "lucide-react";

import { BorderBeam } from "@/components/ui/border-beam";
import type { Skill } from "@/data/skills";
import DynamicIcon from "./dynamic-icon";

export default function SkillCard({ skill }: { skill: Skill }) {
    return (
        <article className="group relative h-full overflow-hidden rounded-2xl border  bg-card p-6 transition-colors duration-300 border-primary/20">
            <div className="flex items-start justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-surface-alt text-brand transition-transform duration-300 group-hover:scale-110">
                    <DynamicIcon name={skill.icon} />
                </span>
                <ArrowUpRight
                    aria-hidden
                    className="size-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                />
            </div>

            <div className="mt-6 flex items-center gap-2">
                <h3 className="text-lg font-semibold text-foreground">{skill.name}</h3>
                {(skill.learning === true || String(skill.learning) === "true") && (
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-brand">
                        Learning
                    </span>
                )}
            </div>
            <p className="mt-1 font-mono text-xs text-muted-foreground">{skill.type}</p>
            <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {skill.description}
            </p>

            {/* Border Beam: hover করলে দেখা যাবে */}
            <BorderBeam
                size={200}
                duration={6}
                colorFrom="var(--color-primary)"
                colorTo="var(--color-border)"
            />
        </article>
    );
}