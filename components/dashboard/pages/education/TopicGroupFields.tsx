// ─────────────────────────────────────
// Nested Topic Group Component
// ─────────────────────────────────────

import { EducationFormValues } from "@/lib/validations/education.schema";
import { Layers, Plus, Trash2 } from "lucide-react";
import { Control, FieldErrors, useFieldArray, UseFormRegister } from "react-hook-form";

export default function TopicGroupFields({
    control,
    register,
    errors,
    groupIndex,
    removeGroup,
}: {
    control: Control<EducationFormValues>;
    register: UseFormRegister<EducationFormValues>;
    errors: FieldErrors<EducationFormValues>;
    groupIndex: number;
    removeGroup: (index: number) => void;
}) {
    const topicName = `topic_groups.${groupIndex}.topics` as `topic_groups.${number}.topics`;

    const {
        fields: topics,
        append: addTopic,
        remove: removeTopic,
    } = useFieldArray({
        control,
        name: topicName,
    });

    const groupError = errors.topic_groups?.[groupIndex];

    return (
        <div className="rounded-xl border border-border bg-surface-alt/50 p-4 sm:p-5 space-y-4">

            {/* Group Header */}
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <Layers className="size-4 text-primary" />
                    <h3 className="font-semibold text-foreground">
                        Topic Group {groupIndex + 1}
                    </h3>
                </div>

                <button
                    type="button"
                    onClick={() => removeGroup(groupIndex)}
                    className="rounded-lg p-2 text-destructive transition-colors hover:bg-destructive/10"
                    aria-label="Remove topic group"
                >
                    <Trash2 className="size-4" />
                </button>
            </div>

            {/* Group Title */}
            <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                    Group Title
                </label>

                <input
                    {...register(`topic_groups.${groupIndex}.title`)}
                    placeholder="e.g. Frontend"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                />

                {groupError?.title && (
                    <p className="text-xs text-destructive">
                        {groupError.title.message}
                    </p>
                )}
            </div>

            {/* Topics */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-foreground">
                        Topics
                    </label>

                    <span className="text-xs text-muted-foreground">
                        {topics.length} Topics
                    </span>
                </div>

                {topics.map((topic, topicIndex) => (
                    <div
                        key={topic.id}
                        className="grid grid-cols-1 gap-3 rounded-lg border border-border bg-card p-3 sm:grid-cols-[1fr_150px_auto]"
                    >
                        {/* Topic Name */}
                        <div className="space-y-1">
                            <input
                                {...register(
                                    `topic_groups.${groupIndex}.topics.${topicIndex}.name`
                                )}
                                placeholder="Topic name"
                                className="w-full min-w-0 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
                            />

                            {groupError?.topics?.[topicIndex]?.name && (
                                <p className="text-xs text-destructive">
                                    {groupError.topics[topicIndex]?.name?.message}
                                </p>
                            )}
                        </div>

                        {/* Topic Status */}
                        <select
                            {...register(
                                `topic_groups.${groupIndex}.topics.${topicIndex}.status`
                            )}
                            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
                        >
                            <option value="completed">Completed</option>
                            <option value="learning">Learning</option>
                            <option value="upcoming">Upcoming</option>
                        </select>

                        {/* Remove Topic */}
                        <button
                            type="button"
                            onClick={() => removeTopic(topicIndex)}
                            className="flex items-center justify-center rounded-lg p-2 text-destructive hover:bg-destructive/10"
                            aria-label="Remove topic"
                        >
                            <Trash2 className="size-4" />
                        </button>
                    </div>
                ))}

                <button
                    type="button"
                    onClick={() =>
                        addTopic({
                            name: "",
                            status: "upcoming",
                        })
                    }
                    className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                    <Plus className="size-4" />
                    Add Topic
                </button>
            </div>
        </div>
    );
}
