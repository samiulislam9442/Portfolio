
/* eslint-disable @typescript-eslint/no-explicit-any */

import { uploadToCloudinary } from "@/lib/upload-to-cloudinary";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

type RouteContext = {
    params: Promise<{ id: string }>;
};

// GET SINGLE PROJECT
export async function GET(
    _req: NextRequest,
    { params }: RouteContext
) {
    try {
        const { id } = await params;
        const projectId = Number(id);

        if (!Number.isInteger(projectId) || projectId <= 0) {
            return NextResponse.json({
                success: false,
                message: "Invalid project ID",
            }, { status: 400 });
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const { data, error } = await db
            .from("projects")
            .select("*")
            .eq("id", projectId)
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            return NextResponse.json({
                success: false,
                message: "Project not found",
            }, { status: 404 });
        }

        // Normalize JSON string or array values
        const parseList = (value: any) => {
            if (Array.isArray(value)) return value;

            if (typeof value === "string") {
                try {
                    const parsed = JSON.parse(value);
                    return Array.isArray(parsed) ? parsed : [];
                } catch {
                    return [];
                }
            }

            return [];
        };

        return NextResponse.json({
            success: true,
            data: {
                ...data,
                technologies: parseList(data.technologies),
                features: parseList(data.features),
            },
        });

    } catch (error) {
        console.error("Get Project Error:", error);

        return NextResponse.json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong",
        }, { status: 500 });
    }
}


// UPDATE PROJECT
export async function PATCH(
    req: NextRequest,
    { params }: RouteContext
) {
    try {
        const { id } = await params;
        const projectId = Number(id);

        if (!Number.isInteger(projectId) || projectId <= 0) {
            return NextResponse.json({
                success: false,
                message: "Invalid project ID",
            }, { status: 400 });
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const formData = await req.formData();

        const title = formData.get("title");
        const description = formData.get("description");
        const image = formData.get("image");

        const technologies = formData.get("technologies");
        const features = formData.get("features");

        const status = formData.get("status");
        const liveUrl = formData.get("liveUrl");
        const githubUrl = formData.get("githubUrl");

        // Validate required fields
        if (
            typeof title !== "string" ||
            title.trim().length < 3 ||
            typeof description !== "string" ||
            description.trim().length < 10 ||
            typeof technologies !== "string" ||
            typeof features !== "string" ||
            !["Completed", "In Progress"].includes(String(status))
        ) {
            return NextResponse.json({
                success: false,
                message: "Invalid or missing project fields",
            }, { status: 400 });
        }

        let parsedTechnologies: string[];
        let parsedFeatures: string[];

        try {
            parsedTechnologies = JSON.parse(technologies);
            parsedFeatures = JSON.parse(features);
        } catch {
            return NextResponse.json({
                success: false,
                message: "Invalid technologies or features data",
            }, { status: 400 });
        }

        if (
            !Array.isArray(parsedTechnologies) ||
            !Array.isArray(parsedFeatures) ||
            parsedTechnologies.length === 0 ||
            parsedFeatures.length === 0 ||
            !parsedTechnologies.every(
                (item) => typeof item === "string" && item.trim()
            ) ||
            !parsedFeatures.every(
                (item) => typeof item === "string" && item.trim()
            )
        ) {
            return NextResponse.json({
                success: false,
                message: "Technologies and features cannot be empty",
            }, { status: 400 });
        }

        // Check existing project
        const { data: existingProject, error: fetchError } = await db
            .from("projects")
            .select("id, image")
            .eq("id", projectId)
            .maybeSingle();

        if (fetchError) throw fetchError;

        if (!existingProject) {
            return NextResponse.json({
                success: false,
                message: "Project not found",
            }, { status: 404 });
        }

        // Keep previous image unless a new one is selected
        let imageUrl = existingProject.image;

        if (image instanceof File && image.size > 0) {
            const allowedTypes = [
                "image/jpeg",
                "image/png",
                "image/webp",
            ];

            if (!allowedTypes.includes(image.type)) {
                return NextResponse.json({
                    success: false,
                    message: "Only JPG, PNG, or WEBP images are allowed",
                }, { status: 400 });
            }

            if (image.size > 5 * 1024 * 1024) {
                return NextResponse.json({
                    success: false,
                    message: "Image must be under 5MB",
                }, { status: 400 });
            }

            const uploadedImage: any = await uploadToCloudinary(image);

            imageUrl = uploadedImage.url;
        }

        // Update project
        const { data, error: updateError } = await db
            .from("projects")
            .update({
                title: title.trim(),
                description: description.trim(),
                image: imageUrl,
                technologies: JSON.stringify(
                    parsedTechnologies.map((item) => item.trim())
                ),
                features: JSON.stringify(
                    parsedFeatures.map((item) => item.trim())
                ),
                status,
                liveUrl: typeof liveUrl === "string" ? liveUrl.trim() : "",
                githubUrl: typeof githubUrl === "string" ? githubUrl.trim() : "",
            })
            .eq("id", projectId)
            .select()
            .single();

        if (updateError) throw updateError;

        return NextResponse.json({
            success: true,
            message: "Project updated successfully",
            data,
        });

    } catch (error) {
        console.error("Update Project Error:", error);

        return NextResponse.json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong",
        }, { status: 500 });
    }
}
