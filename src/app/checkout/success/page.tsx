'use client';

import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { clearCart } from '@/lib/store/cartSlice';
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, ShoppingBag } from "lucide-react";
import Link from 'next/link';
import { motion } from "framer-motion";
import { useSearchParams } from 'next/navigation';

import { Suspense } from 'react';

function CheckoutSuccessContent() {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const orderId = searchParams.get('order_id');
  const [emailSent, setEmailSent] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  useEffect(() => {
    // Clear the cart on success
    dispatch(clearCart());

    // Confirm order
    if (orderId && !orderConfirmed) {
      confirmOrder(orderId);
    }

    // Send success email
    if (sessionId && !emailSent) {
      sendSuccessEmail(sessionId);
    }
  }, [dispatch, sessionId, orderId, emailSent, orderConfirmed]);

  const confirmOrder = async (oid: string) => {
    try {
      await fetch('/api/orders/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: oid }),
      });
      setOrderConfirmed(true);
    } catch (error) {
      console.error("Failed to confirm order:", error);
    }
  };

  const sendSuccessEmail = async (sid: string) => {
    try {
      await fetch('/api/emails/success', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: sid }),
      });
      setEmailSent(true);
    } catch (error) {
      console.error("Failed to send success email:", error);
    }
  };


  return (
    <div className="container mx-auto px-4 text-center max-w-2xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle className="w-12 h-12" />
        </div>
        <h1 className="text-5xl font-bold mb-4 tracking-tighter">Order Confirmed!</h1>
        <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
          Thank you for your purchase. We've sent a confirmation email to your inbox. 
          Your order is being processed and will be shipped soon.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/items">
            <Button variant="outline" className="h-14 px-8 rounded-2xl text-lg font-bold w-full sm:w-auto">
              <ShoppingBag className="w-5 h-5 mr-2" />
              Continue Shopping
            </Button>
          </Link>
          <Link href="/">
            <Button className="h-14 px-8 rounded-2xl text-lg font-bold w-full sm:w-auto shadow-xl shadow-primary/20">
              Back to Home
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow flex items-center justify-center pt-32 pb-24">
        <Suspense fallback={<div>Loading...</div>}>
          <CheckoutSuccessContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
