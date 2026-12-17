import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: Number(process.env.SMTP_PORT) === 465,

    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export async function sendPasswordResetEmail(
    email: string,
    url: string
) {
    await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: email,
        subject: "Reset Your Portfolio Password",

        text: `Reset your password using this link: ${url}`,

        html: `
            <div style="font-family:Arial;padding:30px">
                <h2>Reset Your Password</h2>

                <p>
                    You requested to reset your
                    Portfolio Admin password.
                </p>

                <a
                    href="${url}"
                    style="
                        display:inline-block;
                        padding:12px 24px;
                        background:#F2CD8C;
                        color:#0C0C0C;
                        text-decoration:none;
                        border-radius:8px;
                    "
                >
                    Reset Password
                </a>

                <p>
                    If you did not request this,
                    you can ignore this email.
                </p>
            </div>
        `,
    });
}