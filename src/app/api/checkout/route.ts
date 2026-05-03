import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

import prisma from "@/lib/db";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-01-27.acacia" as any,
});

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { items } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ message: "No items in cart" }, { status: 400 });
    }

    let totalAmount = 0;
    
    const line_items = items.map((item: any) => {
      totalAmount += item.price * item.quantity;
      return {
        price_data: {
          currency: "usd",
          product_data: {
            name: item.title,
            images: item.image && item.image.startsWith('http') ? [item.image] : [],
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      };
    });

    // Verify all products still exist in the database
    const productIds = items.map((item: any) => item.id);
    const existingProducts = await prisma.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true }
    });

    if (existingProducts.length !== productIds.length) {
      return NextResponse.json({ 
        message: "Some items in your cart are no longer available in the store. Please remove them and try again." 
      }, { status: 400 });
    }

    // Create a PENDING order in the database
    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        status: "PENDING",
        totalAmount,
        items: {
          create: items.map((item: any) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
    });

    // Bypass Stripe if using placeholder keys for local testing
    if (process.env.STRIPE_SECRET_KEY?.includes("placeholder")) {
      return NextResponse.json({ url: `${process.env.NEXTAUTH_URL}/checkout/success?session_id=dummy_session_${Date.now()}&order_id=${order.id}` });
    }

    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${process.env.NEXTAUTH_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}&order_id=${order.id}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/cart?cancel=true&order_id=${order.id}`,
      customer_email: session.user.email!,
      metadata: {
        userId: session.user.id,
        orderId: order.id,
      },
    });

    // Update the order with the stripe session ID
    await prisma.order.update({
      where: { id: order.id },
      data: { stripeSessionId: stripeSession.id },
    });

    return NextResponse.json({ url: stripeSession.url });
  } catch (error: any) {
    console.error("Stripe Checkout Error:", error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
