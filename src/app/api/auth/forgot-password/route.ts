import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ message: "Email is required" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      // Return 200 even if user doesn't exist to prevent email enumeration
      return NextResponse.json({ message: "If that email is in our system, we have sent a reset link." }, { status: 200 });
    }

    // Generate a secure reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour from now

    // Update user with reset token
    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetToken,
        resetTokenExpiry,
      },
    });

    const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${resetToken}`;

    // In a real app, send this via email (e.g., using Resend)
    // For this demonstration, we'll log it to the server console if no email provider is configured,
    // or try to send it if we have Resend set up.
    
    console.log(`\n\n--- PASSWORD RESET LINK FOR ${email} ---\n${resetUrl}\n---------------------------------------\n\n`);

    // Optionally try to send with Resend if available
    if (process.env.RESEND_API_KEY) {
       try {
           const { Resend } = await import("resend");
           const resend = new Resend(process.env.RESEND_API_KEY);
           await resend.emails.send({
             from: "Vendora Security <onboarding@resend.dev>",
             to: [email],
             subject: "Reset your Vendora Password",
             html: `<p>Click <a href="${resetUrl}">here</a> to reset your password. This link is valid for 1 hour.</p>`
           });
       } catch (e) {
           console.error("Failed to send reset email via Resend:", e);
       }
    }

    return NextResponse.json({ message: "Password reset link sent" }, { status: 200 });
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
