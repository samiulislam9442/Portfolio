/* eslint-disable @typescript-eslint/no-explicit-any */

import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

type RouteContext = {
    params: Promise<{ id: string }>;
};

// Safely parse JSON data
function parseJson(value: unknown) {
    if (Array.isArray(value)) return value;

    if (typeof value === "string") {
        try {
            return JSON.parse(value);
        } catch {
            return [];
        }
    }

    return [];
}

// GET SINGLE EDUCATION
export async function GET(
    _req: NextRequest,
    { params }: RouteContext
) {
    try {
        const { id } = await params;
        const educationId = Number(id);

        if (!Number.isInteger(educationId) || educationId <= 0) {
            return NextResponse.json({
                status: false,
                message: "Invalid education ID!",
            }, { status: 400 });
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const { data, error } = await db
            .from("education")
            .select("*")
            .eq("id", educationId)
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            return NextResponse.json({
                status: false,
                message: "Education not found!",
            }, { status: 404 });
        }

        const formattedData = {
            ...data,
            points: parseJson(data.points),
            topic_groups: parseJson(data.topic_groups),
        };

        return NextResponse.json({
            status: true,
            message: "Education fetched successfully!",
            data: formattedData,
        });

    } catch (error) {
        console.error("Get Education Error:", error);

        return NextResponse.json({
            status: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong!",
        }, { status: 500 });
    }
}


// UPDATE EDUCATION
export async function PATCH(
    req: NextRequest,
    { params }: RouteContext
) {
    try {
        const { id } = await params;
        const educationId = Number(id);

        if (!Number.isInteger(educationId) || educationId <= 0) {
            return NextResponse.json({
                status: false,
                message: "Invalid education ID!",
            }, { status: 400 });
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const formData = await req.json();

        const {
            title,
            period,
            status,
            icon,
            sort_order,
            points,
            topic_groups,
        } = formData;

        // Basic validation
        if (
            typeof title !== "string" ||
            !title.trim() ||
            typeof period !== "string" ||
            !period.trim() ||
            typeof icon !== "string" ||
            !icon.trim() ||
            !["Ongoing", "Completed"].includes(status) ||
            !Number.isInteger(sort_order) ||
            sort_order < 0 ||
            !Array.isArray(points) ||
            !Array.isArray(topic_groups)
        ) {
            return NextResponse.json({
                status: false,
                message: "Invalid or missing education fields!",
            }, { status: 400 });
        }

        // Check existing education
        const { data: existingEducation, error: checkError } =
            await db
                .from("education")
                .select("id")
                .eq("id", educationId)
                .maybeSingle();

        if (checkError) throw checkError;

        if (!existingEducation) {
            return NextResponse.json({
                status: false,
                message: "Education not found!",
            }, { status: 404 });
        }

        // Validate points
        if (
            !points.every(
                (point: unknown) =>
                    typeof point === "string" && point.trim()
            )
        ) {
            return NextResponse.json({
                status: false,
                message: "Invalid education descriptions!",
            }, { status: 400 });
        }

        // Validate topic groups
        const validGroups = topic_groups.every((group: any) => {
            return (
                typeof group.title === "string" &&
                group.title.trim() &&
                Array.isArray(group.topics) &&
                group.topics.every((topic: any) =>
                    typeof topic.name === "string" &&
                    topic.name.trim() &&
                    typeof topic.status === "string"
                )
            );
        });

        if (!validGroups) {
            return NextResponse.json({
                status: false,
                message: "Invalid topic groups!",
            }, { status: 400 });
        }

        // Update Education
        const { data, error: updateError } = await db
            .from("education")
            .update({
                title: title.trim(),
                period: period.trim(),
                status,
                icon: icon.trim(),
                sort_order,
                points: JSON.stringify(
                    points.map((point: string) => point.trim())
                ),
                topic_groups: JSON.stringify(topic_groups),
            })
            .eq("id", educationId)
            .select()
            .single();

        if (updateError) throw updateError;

        return NextResponse.json({
            status: true,
            message: "Education updated successfully!",
            data,
        });

    } catch (error) {
        console.error("Update Education Error:", error);

        return NextResponse.json({
            status: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong!",
        }, { status: 500 });
    }
}
