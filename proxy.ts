import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/auth";

export async function proxy(request: NextRequest) {
    const session = await auth.api.getSession({
        headers: request.headers,
    });

    const { pathname } = request.nextUrl;

    // ১. যদি লগইন করা থাকে এবং সে /login পেজে যেতে চায়
    if (pathname === "/login") {
        if (session) {
            return NextResponse.redirect(
                new URL("/dashboard", request.url)
            );
        }
        return NextResponse.next();
    }

    // ২. /dashboard রুটের জন্য: লগইন করা না থাকলে /login-এ পাঠাবে
    if (!session) {
        return NextResponse.redirect(
            new URL("/login", request.url)
        );
    }

    // ৩. Super Admin না হলে /unauthorized-এ পাঠাবে
    if (
        session.user.id !==
        process.env.SUPER_ADMIN_USER_ID
    ) {
        return NextResponse.redirect(
            new URL("/unauthorized", request.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/login"],
};
