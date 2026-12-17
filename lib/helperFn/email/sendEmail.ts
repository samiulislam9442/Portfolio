"use server"
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

type Props = {
    from: string; // ভিজিটরের ইমেইল (যেমন: hafsakhatun0009@gmail.com)
    to?: string;
    subject: string;
    message: string;
    name: string;
};

export default async function sendEmail({
    from,
    name,
    to = process.env.SMTP_FROM as string,
    subject,
    message,
}: Props) {
    try {
        const info = await transporter.sendMail({
            from: `"${name}" <${from}>`,
            to: to,
            replyTo: from,
            subject: subject,
            html: `
        <p><strong>Sender Name:</strong> ${name}</p>
        <p><strong>Sender Email:</strong> ${from}</p>
        <hr />
        <p>${message}</p>
      `,
        });

        return { status: true, info };
    } catch (err) {
        console.error("Verification failed:", err);
        return { status: false, error: err };
    }
}
