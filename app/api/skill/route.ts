
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";


export async function POST(req: Request) {
    try {
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const formData = await req.json();

        const {
            name,
            type,
            description,
            category,
            icon,
            learning,
            sortOrder,
        } = formData;

        // Validate required fields
        if (!name?.trim() || !icon?.trim() || !category) {
            return Response.json({
                status: false,
                message: "Required fields are missing!",
            }, { status: 400 });
        }

        let categoryId: number;

        // Handle new category
        if (category.isNew) {
            if (!category.name?.trim()) {
                return Response.json({
                    status: false,
                    message: "Category name is required!",
                }, { status: 400 });
            }

            const categoryName = category.name
                .trim()
                .toLowerCase()
                .replace(/\s+/g, "-");

            const { data: existingCategory, error } = await db
                .from("skillCategories")
                .select("id")
                .eq("name", categoryName)
                .maybeSingle();

            if (error) throw error;

            if (existingCategory) {
                categoryId = existingCategory.id;
            } else {
                const { data: newCategory, error: insertError } = await db
                    .from("skillCategories")
                    .insert({
                        name: categoryName,
                        label: category.name.trim(),
                    })
                    .select("id")
                    .single();

                if (insertError) throw insertError;

                categoryId = newCategory.id;
            }
        } else {
            // Handle existing category
            categoryId = Number(category.id);

            if (!Number.isInteger(categoryId) || categoryId <= 0) {
                return Response.json({
                    status: false,
                    message: "Invalid category!",
                }, { status: 400 });
            }
        }

        // Insert skill
        const { data, error: skillError } = await db
            .from("skills")
            .insert({
                name: name.trim(),
                type: type || null,
                description: description || null,
                category_id: categoryId,
                ordering: sortOrder,
                icon,
                learning: Boolean(learning),
            })
            .select()
            .single();

        if (skillError) throw skillError;

        return Response.json({
            status: true,
            message: "Skill added successfully!",
            data,
        });

    } catch (error) {
        console.error("API Error:", error);

        return Response.json({
            status: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong!",
        }, { status: 500 });
    }
}


export async function GET() {
    try {
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        // Get categories
        const { data: categories, error: categoryError } = await db
            .from("skillCategories")
            .select("id, name, label")
            .order("id", { ascending: true });

        if (categoryError) throw categoryError;

        // Get skills
        const { data: skills, error: skillError } = await db
            .from("skills")
            .select(`
                id,
                name,
                type,
                description,
                category_id,
                icon,
                learning
            `)
            .order("ordering", { ascending: true });

        if (skillError) throw skillError;

        // Add category name to each skill
        const formattedSkills = skills.map((skill) => ({
            id: String(skill.id),
            name: skill.name,
            type: skill.type || "",
            description: skill.description || "",
            category:
                categories.find(
                    (category) => category.id === skill.category_id
                )?.name || "",
            icon: skill.icon,
            learning: skill.learning,
        }));

        return Response.json({
            status: true,
            data: {
                categories: [
                    {
                        id: 0,
                        name: "all",
                        label: "All Skills",
                    },
                    ...categories,
                ],
                skills: formattedSkills,
            },
        });

    } catch (error) {
        console.error("Get Skills Error:", error);

        return Response.json({
            status: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong!",
        }, { status: 500 });
    }
}
