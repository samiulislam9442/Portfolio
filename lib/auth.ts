import { betterAuth } from "better-auth";
import { PostgresDialect } from "kysely";

import { pool } from "./auth/db";
import { sendPasswordResetEmail } from "./auth/mailer";

export const auth = betterAuth({
    database: {
        dialect: new PostgresDialect({
            pool,
        }),

        type: "postgres",

        // Separate Portfolio Authentication Schema
        schemaName: "portfolio_auth",
    },

    baseURL: process.env.BETTER_AUTH_URL,

    secret: process.env.BETTER_AUTH_SECRET,

    trustedOrigins: [
        "http://localhost:3000",
        "https://portfolio-sigma-dun-f7kpokp1ad.vercel.app/",
        "https://portfolio-samiul-islam.vercel.app",
    ],

    emailAndPassword: {
        enabled: true,

        // Public registration disabled
        disableSignUp: true,

        minPasswordLength: 12,

        maxPasswordLength: 128,

        // Revoke sessions after password reset
        revokeSessionsOnPasswordReset: true,

        // Password reset email
        sendResetPassword: async ({ user, url }) => {
            await sendPasswordResetEmail(
                user.email,
                url
            );
        },
    },
});