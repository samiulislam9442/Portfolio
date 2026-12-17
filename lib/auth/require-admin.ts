import { auth } from "@/lib/auth";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function requireAdmin() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/login");
    }

    if (
        !process.env.SUPER_ADMIN_USER_ID ||
        session.user.id !==
        process.env.SUPER_ADMIN_USER_ID
    ) {
        redirect("/unauthorized");
    }

    return session;
}