
import sendEmail from "@/lib/helperFn/email/sendEmail";
import z from "zod";

export async function POST(request: Request) {
    try {
        const formData = await request.json();

        const { name, from, subject, message } = formData;

        // Required field validation
        if (!name || !from || !subject || !message) {
            return Response.json(
                {
                    status: false,
                    message: "All fields are required!",
                },
                { status: 400 }
            );
        }

        // Email validation
        const emailSchema = z.string().email();

        if (!emailSchema.safeParse(from).success) {
            return Response.json(
                {
                    status: false,
                    message: "Invalid email address!",
                },
                { status: 400 }
            );
        }

        const sendEmailResponse = await sendEmail({
            name: name,
            subject: subject,
            message: message,
            from: from,
        });

        if (sendEmailResponse.status) {
            return Response.json({
                status: true,
                message: "Email sent successfully!",
            });
        }

        return Response.json(
            {
                status: false,
                message: "Something went wrong!",
            },
            { status: 500 }
        );

    } catch (error) {
        console.error("Email API Error:", error);

        return Response.json(
            {
                status: false,
                message: "Internal server error!",
            },
            { status: 500 }
        );
    }
}
