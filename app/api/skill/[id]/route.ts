
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";

type RouteContext = {
    params: Promise<{ id: string }>;
};

// GET SINGLE SKILL
export async function GET(
    _req: Request,
    { params }: RouteContext
) {
    try {
        const { id } = await params;
        const skillId = Number(id);

        if (!Number.isInteger(skillId) || skillId <= 0) {
            return Response.json({
                status: false,
                message: "Invalid skill ID!",
            }, { status: 400 });
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const { data, error } = await db
            .from("skills")
            .select(`
                id,
                name,
                type,
                description,
                category_id,
                icon,
                learning,
                ordering
            `)
            .eq("id", skillId)
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            return Response.json({
                status: false,
                message: "Skill not found!",
            }, { status: 404 });
        }

        return Response.json({
            status: true,
            data,
        });

    } catch (error) {
        console.error("Get Skill Error:", error);

        return Response.json({
            status: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong!",
        }, { status: 500 });
    }
}


// UPDATE SKILL
export async function PATCH(
    req: Request,
    { params }: RouteContext
) {
    try {
        const { id } = await params;
        const skillId = Number(id);

        if (!Number.isInteger(skillId) || skillId <= 0) {
            return Response.json({
                status: false,
                message: "Invalid skill ID!",
            }, { status: 400 });
        }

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
        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof icon !== "string" ||
            !icon.trim() ||
            !category ||
            typeof category !== "object"
        ) {
            return Response.json({
                status: false,
                message: "Required fields are missing!",
            }, { status: 400 });
        }

        // Check whether skill exists
        const { data: existingSkill, error: skillCheckError } =
            await db
                .from("skills")
                .select("id")
                .eq("id", skillId)
                .maybeSingle();

        if (skillCheckError) throw skillCheckError;

        if (!existingSkill) {
            return Response.json({
                status: false,
                message: "Skill not found!",
            }, { status: 404 });
        }

        // Validate sort order
        if (
            !Number.isInteger(sortOrder) ||
            sortOrder < 0
        ) {
            return Response.json({
                status: false,
                message: "Invalid display order!",
            }, { status: 400 });
        }

        let categoryId: number;

        // Handle new category
        if (category.isNew) {
            if (
                typeof category.name !== "string" ||
                !category.name.trim()
            ) {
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
                const { data: newCategory, error: insertError } =
                    await db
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
            categoryId = Number(category.id);

            if (
                !Number.isInteger(categoryId) ||
                categoryId <= 0
            ) {
                return Response.json({
                    status: false,
                    message: "Invalid category!",
                }, { status: 400 });
            }

            // Verify category exists
            const { data: selectedCategory, error } = await db
                .from("skillCategories")
                .select("id")
                .eq("id", categoryId)
                .maybeSingle();

            if (error) throw error;

            if (!selectedCategory) {
                return Response.json({
                    status: false,
                    message: "Category not found!",
                }, { status: 404 });
            }
        }

        // Update skill
        const { data, error: updateError } = await db
            .from("skills")
            .update({
                name: name.trim(),
                type: type?.trim() || null,
                description: description?.trim() || null,
                category_id: categoryId,
                ordering: sortOrder,
                icon: icon.trim(),
                learning: Boolean(learning),
            })
            .eq("id", skillId)
            .select()
            .single();

        if (updateError) throw updateError;

        return Response.json({
            status: true,
            message: "Skill updated successfully!",
            data,
        });

    } catch (error) {
        console.error("Update Skill Error:", error);

        return Response.json({
            status: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong!",
        }, { status: 500 });
    }
}
