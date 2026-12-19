import "server-only";

import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import type { Skill } from "@/data/skills";
import type { EducationItem } from "@/data/education";
import type { ProjectType } from "@/types/projects";

type SkillCategory = { id: number; name: string; label: string };

function parseJson<T>(value: unknown, fallback: T): T {
    if (typeof value !== "string") return (value as T) ?? fallback;

    try {
        return JSON.parse(value) as T;
    } catch {
        return fallback;
    }
}

export async function getPortfolioData() {
    const cookieStore = await cookies();
    const db = createClient(cookieStore);

    const [personalResult, categoriesResult, skillsResult, projectsResult, educationResult] =
        await Promise.all([
            db.from("personal-info").select("*").eq("id", 1).maybeSingle(),
            db.from("skillCategories").select("id, name, label").order("id", { ascending: true }),
            db.from("skills").select("id, name, type, description, category_id, icon, learning").order("ordering", { ascending: true }),
            db.from("projects").select("*").order("created_at", { ascending: true }),
            db.from("education").select("*").order("sort_order", { ascending: true }),
        ]);

    const firstError = personalResult.error || categoriesResult.error || skillsResult.error || projectsResult.error || educationResult.error;
    if (firstError) {
        console.error("Portfolio data fetch failed:", firstError.message);
        throw new Error("Unable to load portfolio data. Please check the database connection and public read policies.");
    }

    const personal = personalResult.data;
    if (!personal) throw new Error("Portfolio personal information was not found.");

    const categories: SkillCategory[] = [
        { id: 0, name: "all", label: "All Skills" },
        ...(categoriesResult.data ?? []),
    ];

    const categoryNames = new Map((categoriesResult.data ?? []).map((category) => [category.id, category.name]));
    const skills: Skill[] = (skillsResult.data ?? []).map((skill) => ({
        id: String(skill.id),
        name: skill.name,
        type: skill.type || "",
        description: skill.description || "",
        category: categoryNames.get(skill.category_id) || "",
        icon: skill.icon,
        learning: Boolean(skill.learning),
    }));

    const projects: ProjectType[] = (projectsResult.data ?? []).map((project) => ({
        ...project,
        id: String(project.id),
        technologies: parseJson<string[]>(project.technologies, []),
        features: parseJson<string[]>(project.features, []),
    })) as ProjectType[];

    const education: EducationItem[] = (educationResult.data ?? []).map((item) => ({
        ...item,
        points: parseJson<string[]>(item.points, []),
        topic_groups: parseJson<EducationItem["topic_groups"]>(item.topic_groups, []),
    })) as EducationItem[];

    return {
        personal: {
            ...personal,
            aboutStory: parseJson(personal.aboutStory, []),
            quickInfo: parseJson(personal.quickInfo, []),
            socialLinks: parseJson(personal.socialLinks, []),
        },
        categories,
        skills,
        projects,
        education,
    };
}
