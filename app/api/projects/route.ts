/* eslint-disable @typescript-eslint/no-explicit-any */

import { uploadToCloudinary } from "@/lib/upload-to-cloudinary";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";




export async function POST(req: NextRequest) {

    const cookieStore = await cookies();
    const db = createClient(cookieStore);

    try {
        const formData = await req.formData();

        const title = formData.get("title") as string;
        const description = formData.get("description") as string;
        const image = formData.get("image");

        const technologies = formData.get("technologies");

        const features = formData.get("features");

        const status = formData.get("status") as string;
        const liveUrl = formData.get("liveUrl") as string;
        const githubUrl = formData.get("githubUrl") as string;

        if (!(image instanceof File)) {
            throw new Error("Image is required");
        }

        const uploadimage: any = await uploadToCloudinary(image);


        const uploadableData = {
            title,
            description,
            image: uploadimage.url,
            technologies,
            features,
            status,
            liveUrl,
            githubUrl,
        }


        const { error } = await db.from("projects")
            .insert(uploadableData)
            .select()
            .maybeSingle();

        if (error) {
            throw new Error(error.message)
        }

        return NextResponse.json({
            success: true,
            message: "Project data received successfully",
        });

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}

export async function GET() {

    const cookieStore = await cookies();
    const db = createClient(cookieStore);

    try {
        const { data, error } = await db
            .from("projects")
            .select("*")
            .order("created_at", { ascending: true });

        if (error) {
            throw new Error(error.message);
        }

        return NextResponse.json(
            {
                success: true,
                message: "Projects fetched successfully",
                data,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message:
                    error instanceof Error
                        ? error.message
                        : "Something went wrong",
            },
            { status: 500 }
        );
    }
}