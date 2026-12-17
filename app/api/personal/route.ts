
/* eslint-disable @typescript-eslint/no-explicit-any */

import { uploadToCloudinary } from "@/lib/upload-to-cloudinary";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

// ==========================================
// HELPERS
// ==========================================

function safeDeepParse(value: any) {
    let parsed = value;

    while (typeof parsed === "string") {
        try {
            parsed = JSON.parse(parsed);
        } catch {
            break;
        }
    }

    return parsed;
}

async function getImageUrl(
    input: FormDataEntryValue | null,
    previousUrl: string | null
): Promise<string | null> {
    // New image upload
    if (input instanceof File && input.size > 0) {
        const result = await uploadToCloudinary(input);

        if (typeof result === "string") {
            return result;
        }

        if (result && typeof result === "object") {
            return (
                (result as { secure_url?: string; url?: string }).secure_url ||
                (result as { secure_url?: string; url?: string }).url ||
                null
            );
        }

        throw new Error("Image upload failed");
    }

    // Existing image URL
    if (typeof input === "string") {
        const value = input.trim();

        if (value && value !== "null") {
            return value;
        }
    }

    // Keep previous image if no new image is provided
    return previousUrl;
}

// ==========================================
// GET PERSONAL INFORMATION
// ==========================================

export async function GET() {
    const cookieStore = await cookies();
    const db = createClient(cookieStore);

    try {
        const { data, error } = await db
            .from("personal-info")
            .select("*")
            .eq("id", 1);

        if (error) {
            throw new Error(error.message);
        }

        const formattedData = data?.map((item) => ({
            ...item,
            aboutStory: safeDeepParse(item.aboutStory),
            quickInfo: safeDeepParse(item.quickInfo),
            socialLinks: safeDeepParse(item.socialLinks),
        }));

        return NextResponse.json({
            status: true,
            info: formattedData ?? [],
        });

    } catch (error: any) {
        return NextResponse.json(
            {
                status: false,
                error: error?.message || "Something went wrong",
            },
            { status: 500 }
        );
    }
}

// ==========================================
// UPDATE PERSONAL INFORMATION
// ==========================================

export async function POST(req: NextRequest) {
    const cookieStore = await cookies();
    const db = createClient(cookieStore);

    try {
        const formData = await req.formData();

        // Get existing information
        const { data: existingInfo, error: fetchError } = await db
            .from("personal-info")
            .select("profileImage, lightProfileImage")
            .eq("id", 1)
            .maybeSingle();

        if (fetchError) {
            throw new Error(fetchError.message);
        }

        // Upload both images independently
        const [profileImage, lightProfileImage] = await Promise.all([
            getImageUrl(
                formData.get("profileImage"),
                existingInfo?.profileImage ?? null
            ),
            getImageUrl(
                formData.get("lightProfileImage"),
                existingInfo?.lightProfileImage ?? null
            ),
        ]);

        const payload = {
            id: 1,

            // Profile Images
            profileImage,
            lightProfileImage,

            // Basic Information
            greeting: formData.get("greeting"),
            title: formData.get("title"),
            description: formData.get("description"),
            currentlyLearning: formData.get("currentlyLearning"),
            focus: formData.get("focus"),

            // About
            learningPhilosophy: formData.get("learningPhilosophy"),
            aboutStory: JSON.parse(
                formData.get("aboutStory") as string
            ),

            // Quick Information
            quickInfo: JSON.parse(
                formData.get("quickInfo") as string
            ),

            // Career
            careerRole: formData.get("careerRole"),
            careerDescription: formData.get("careerDescription"),

            // Social Links
            socialLinks: JSON.parse(
                formData.get("socialLinks") as string
            ),

            // Contact
            email: formData.get("email"),
            phoneDisplay: formData.get("phoneDisplay"),
            phoneLink: formData.get("phoneLink"),
            whatsappLink: formData.get("whatsappLink"),
            whatsappMessage: formData.get("whatsappMessage"),
        };

        const { data, error } = await db
            .from("personal-info")
            .upsert(payload, { onConflict: "id" })
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return NextResponse.json({
            status: true,
            message: "Personal information updated successfully!",
            info: data,
        });

    } catch (error: any) {
        return NextResponse.json(
            {
                status: false,
                error: error?.message || "Failed to update personal information",
            },
            { status: 500 }
        );
    }
}
