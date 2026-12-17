
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Code2,
    Plus,
    Search,
    Pencil,
    Trash2,
    X,
    Layers,
    Database,
    CheckCircle2,
} from "lucide-react";
import DynamicIcon from "@/components/shared/dynamic-icon";
import { createClient } from "@/utils/supabase/client";

type Category = {
    id: number;
    name: string;
    label: string;
};

type Skill = {
    id: string;
    name: string;
    type: string;
    description: string;
    icon: string;
    category: string;
    learning: string;
};



export default function SkillsPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [skills, setSkills] = useState<Skill[]>([]);

    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    const db = createClient();

    const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

    const filteredSkills = skills.filter((skill) => {
        const matchesCategory =
            activeCategory === "all" ||
            skill.category === activeCategory;

        const matchesSearch =
            skill.name.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    const getCategoryName = (categoryId: string) => {
        return categories.find(
            (category) => category.name === categoryId
        )?.label ?? "Unknown";
    };

    // Delte Item
    const handleDelete = async (id: string) => {
        const { data, error } = await db
            .from("skills")
            .delete()
            .eq("id", id)
            .select()
            .maybeSingle();

        if (error) {
            console.log("Delete Error:", "Something Error");
            return;
        }

        if (!data) {
            console.log("No skill deleted. ");
            return;
        }

        setSkills((prev) => {
            return prev.filter((item) => item.id != id);
        })

        setSelectedSkill(null);
    };


    useEffect(() => {

        const getData = async () => {

            const res = await fetch("/api/skill")

            const resData = await res.json();

            setCategories(resData.data.categories)
            setSkills(resData.data.skills)


        }
        getData();

    }, [])

    return (
        <div className="min-h-screen space-y-7 p-4 sm:p-6 lg:p-8">

            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <span>Dashboard</span>
                        <span>/</span>
                        <span className="text-foreground">Skills</span>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                        Skills Management
                    </h1>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Manage and organize your technical skills.
                    </p>
                </div>

                <Link
                    href="/dashboard/skills/create"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                >
                    <Plus size={18} />
                    Add New Skill
                </Link>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <div className="rounded-xl border bg-card p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">
                                Total Skills
                            </p>
                            <h2 className="mt-2 text-3xl font-bold">
                                {skills.length}
                            </h2>
                        </div>
                        <div className="rounded-xl bg-primary/10 p-3 text-primary">
                            <Code2 size={24} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border bg-card p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">
                                Categories
                            </p>
                            <h2 className="mt-2 text-3xl font-bold">
                                {categories.length - 1}
                            </h2>
                        </div>
                        <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
                            <Layers size={24} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border bg-card p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">
                                Currently Learning
                            </p>
                            <h2 className="mt-2 text-3xl font-bold">
                                {skills.filter(
                                    (skill) => skill.learning === "true"
                                ).length}
                            </h2>
                        </div>
                        <div className="rounded-xl bg-orange-500/10 p-3 text-orange-500">
                            <Database size={24} />
                        </div>
                    </div>
                </div>

            </div>

            {/* Skills Table Container */}
            <div className="overflow-hidden rounded-xl border bg-card">

                {/* Table Header */}
                <div className="space-y-4 border-b p-4 sm:p-5">

                    <div>
                        <h2 className="text-lg font-semibold">
                            All Skills
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            A complete list of your technical skills.
                        </p>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap items-center gap-2">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.name)}
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${activeCategory === category.name
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                                    }`}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="relative max-w-sm">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search skills..."
                            className="h-10 w-full rounded-lg border bg-background pl-10 pr-4 text-sm outline-none transition focus:border-primary"
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">

                        <thead className="bg-muted/50">
                            <tr className="border-b text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                <th className="px-5 py-4">Skill</th>
                                <th className="px-5 py-4">Category</th>
                                <th className="px-5 py-4">Type</th>
                                <th className="px-5 py-4">Learning</th>
                                <th className="px-5 py-4 text-right">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y">

                            {filteredSkills.map((skill) => (
                                <tr
                                    key={skill.id}
                                    className="transition hover:bg-muted/30"
                                >
                                    {/* Skill */}
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                <DynamicIcon name={skill.icon} size={20} />
                                            </div>

                                            <div>
                                                <p className="font-semibold">
                                                    {skill.name}
                                                </p>
                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    ID: {skill.id}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Category */}
                                    <td className="px-5 py-4">
                                        <span className="rounded-md bg-muted px-3 py-1.5 text-xs font-medium">
                                            {getCategoryName(skill.category)}
                                        </span>
                                    </td>

                                    {/* Type */}
                                    <td className="max-w-48 px-5 py-4">
                                        <p className="truncate text-sm text-muted-foreground">
                                            {skill.type}
                                        </p>
                                    </td>

                                    {/* Learning */}
                                    <td className="px-5 py-4">
                                        {skill.learning === "true" ? (
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                                                <CheckCircle2 size={14} />
                                                Learning
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-3 py-1.5 text-xs font-medium text-green-600 dark:text-green-400">
                                                <CheckCircle2 size={14} />
                                                Learned
                                            </span>
                                        )}
                                    </td>

                                    {/* Actions */}
                                    <td className="px-5 py-4">
                                        <div className="flex items-center justify-end gap-2">

                                            <Link
                                                href={`/dashboard/skills/edit/${skill.id}`}
                                                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition hover:border-primary hover:bg-primary/5 hover:text-primary"
                                            >
                                                <Pencil size={14} />
                                                Edit
                                            </Link>

                                            <button
                                                onClick={() => setSelectedSkill(skill)}
                                                className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/20 px-3 py-2 text-xs font-medium text-red-500 transition hover:bg-red-500/10"
                                            >
                                                <Trash2 size={14} />
                                                Delete
                                            </button>

                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredSkills.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="py-12 text-center">
                                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                            <Search size={28} />
                                            <p className="font-medium">
                                                No skills found
                                            </p>
                                            <p className="text-sm">
                                                Try searching with another keyword.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}

                        </tbody>
                    </table>
                </div>

                {/* Table Footer */}
                <div className="flex flex-col justify-between gap-2 border-t px-5 py-4 text-sm text-muted-foreground sm:flex-row">
                    <p>
                        Showing {filteredSkills.length} of {skills.length} skills
                    </p>
                    <p>
                        Total Categories: {categories.length - 1}
                    </p>
                </div>

            </div>

            {/* Delete Confirmation Modal */}
            {selectedSkill && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">

                    <div className="w-full max-w-md rounded-2xl border bg-background p-6 shadow-2xl">

                        {/* Modal Header */}
                        <div className="mb-5 flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex size-11 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                                    <Trash2 size={21} />
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold">
                                        Delete Skill?
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        Confirmation required
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={() => setSelectedSkill(null)}
                                className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                                aria-label="Close modal"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Content */}
                        <p className="text-sm leading-6 text-muted-foreground">
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-foreground">
                                {selectedSkill.name}
                            </span>
                            ? This action cannot be undone.
                        </p>

                        {/* Modal Actions */}
                        <div className="mt-7 flex justify-end gap-3">

                            <button
                                onClick={() => setSelectedSkill(null)}
                                className="rounded-lg border px-5 py-2.5 text-sm font-medium transition hover:bg-muted"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => handleDelete(selectedSkill.id)}
                                className="rounded-lg bg-red-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-600"
                            >
                                Yes, Delete
                            </button>

                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}
