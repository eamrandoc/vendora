import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { orderId } = await req.json();

    if (!orderId) {
      return NextResponse.json({ message: "Order ID required" }, { status: 400 });
    }

    const order = await prisma.order.findUnique({
      where: { id: orderId },
    });

    if (!order || order.userId !== session.user.id) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    if (order.status !== "PENDING") {
      return NextResponse.json({ message: "Order already confirmed or cancelled" }, { status: 400 });
    }

    // Update order status to PAID
    // In a real app, you would verify the Stripe session here to ensure payment was actually successful
    await prisma.order.update({
      where: { id: orderId },
      data: { status: "PAID" },
    });

    return NextResponse.json({ success: true, message: "Order confirmed" });
  } catch (error: any) {
    console.error("Order confirm error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
