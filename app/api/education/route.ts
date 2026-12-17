/* eslint-disable @typescript-eslint/no-explicit-any */

import { EducationItem } from "@/data/education";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        // Supabase Client
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        // Get Request Body
        const formData: EducationItem = await req.json();

        // Prepare Database Data
        const uploadAbaleData = {
            title: formData.title,
            sort_order: formData.sort_order,
            period: formData.period,
            status: formData.status,
            icon: formData.icon,
            points: JSON.stringify(formData.points),
            topic_groups: JSON.stringify(formData.topic_groups),
        };

        // Insert Into Database
        const { data, error } = await db
            .from("education")
            .insert(uploadAbaleData)
            .select();

        // Handle Database Error
        if (error) {
            console.error("Education Insert Error:", error);

            return NextResponse.json(
                {
                    status: false,
                    message: "Failed to create education",
                    error: error.message,
                },
                { status: 500 }
            );
        }

        // Success Response
        return NextResponse.json(
            {
                status: true,
                message: "Education created successfully",
                data,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Education API Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Internal server error",
                error: error instanceof Error
                    ? error.message
                    : "Something went wrong",
            },
            { status: 500 }
        );
    }
}




export async function GET() {
    try {
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const { data, error } = await db
            .from("education")
            .select("*")
            .order("sort_order", { ascending: true });

        if (error) {
            console.error("Education Fetch Error:", error);

            return NextResponse.json(
                {
                    status: false,
                    message: "Failed to fetch education data",
                    error: error.message,
                },
                { status: 500 }
            );
        }

        // Parse JSON Data
        const parsedData = data.map((item) => ({
            ...item,
            points: JSON.parse(item.points),
            topic_groups: JSON.parse(item.topic_groups),
        }));

        return NextResponse.json(
            {
                status: true,
                message: "Education data fetched successfully",
                data: parsedData,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Education GET API Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Internal server error",
                error: error instanceof Error
                    ? error.message
                    : "Something went wrong",
            },
            { status: 500 }
        );
    }
}

export async function DELETE(req: NextRequest) {
    const cookieStore = await cookies();
    const db = createClient(cookieStore);

    try {
        const { id } = await req.json();

        if (!id) {
            return NextResponse.json(
                { status: false, error: "ID is required" },
                { status: 400 }
            );
        }

        const { data, error } = await db
            .from("education")
            .delete()
            .eq("id", id)
            .select()
            .maybeSingle();

        if (error) {
            return NextResponse.json(
                { status: false, error: error.message },
                { status: 400 }
            );
        }

        return NextResponse.json({
            status: true,
            data: data,
        });
    } catch (error: any) {
        return NextResponse.json(
            { status: false, error: error?.message || "Something went wrong" },
            { status: 500 }
        );
    }
}


