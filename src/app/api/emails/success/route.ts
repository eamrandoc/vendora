import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

// Ensure this handles the case where the key is missing in dev
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json({ message: "Unauthorized or missing email" }, { status: 401 });
    }

    const { sessionId } = await req.json();

    if (!sessionId) {
      return NextResponse.json({ message: "Session ID required" }, { status: 400 });
    }

    if (!resend) {
      console.warn("RESEND_API_KEY is not configured. Skipping email send.");
      return NextResponse.json({ message: "Email skipped (no API key)" }, { status: 200 });
    }

    // Send email using Resend
    const data = await resend.emails.send({
      from: "Vendora <onboarding@resend.dev>", // Replace with verified domain in production
      to: [session.user.email],
      subject: "Order Confirmation - Vendora",
      html: `
        <div style="font-family: sans-serif; max-w: 600px; margin: 0 auto;">
          <h2>Thank you for your purchase!</h2>
          <p>Hi ${session.user.name || 'Valued Customer'},</p>
          <p>We've received your order and are currently processing it.</p>
          <p>Order Reference: <strong>${sessionId}</strong></p>
          <br/>
          <p>Thanks for shopping with Vendora!</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error("Error sending success email:", error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
