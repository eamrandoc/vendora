'use client';

import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/lib/store/store';
import { removeItem, updateQuantity, clearCart } from '@/lib/store/cartSlice';
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Loader2 } from "lucide-react";
import Link from 'next/link';
import { motion, AnimatePresence } from "framer-motion";
import { useState } from 'react';
import { toast } from 'sonner';

export default function CartPage() {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    // Stripe checkout integration will go here
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cartItems }),
      });
      
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message || "Checkout failed. Please try again.");
        return;
      }
      
      if (data.url) window.location.href = data.url;
    } catch (error) {
      toast.error("Checkout failed. Please try again.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-12 tracking-tight"
          >
            Your Shopping Bag
          </motion.h1>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <Card className="border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-6">
                        <div className="w-24 h-24 bg-muted rounded-2xl flex items-center justify-center text-4xl overflow-hidden shrink-0">
                          {item.image?.length > 4 ? (
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                          ) : (
                            item.image || '📦'
                          )}
                        </div>
                        <div className="flex-grow text-center sm:text-left">
                          <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                          <p className="text-muted-foreground text-sm mb-2">{(item.category as any)?.name || item.category}</p>
                          <p className="text-lg font-bold">${item.price}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center border rounded-xl p-1 bg-muted/30">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 rounded-lg"
                              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: Math.max(1, item.quantity - 1) }))}
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="w-8 text-center font-bold">{item.quantity}</span>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 rounded-lg"
                              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="text-destructive hover:bg-destructive/10 rounded-xl"
                            onClick={() => dispatch(removeItem(item.id))}
                          >
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>

              {cartItems.length === 0 && (
                <div className="text-center py-24 bg-muted/20 rounded-[3rem] border-2 border-dashed">
                  <ShoppingBag className="w-16 h-16 mx-auto mb-6 text-muted-foreground opacity-20" />
                  <h3 className="text-2xl font-bold mb-2">Your bag is empty</h3>
                  <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
                  <Link href="/items">
                    <Button className="rounded-2xl h-12 px-8">Start Shopping</Button>
                  </Link>
                </div>
              )}
            </div>

            <div className="lg:sticky lg:top-32 h-fit">
              <Card className="border-border rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/5">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-8">Order Summary</h3>
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span className="font-medium text-foreground">${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Shipping</span>
                      <span className="text-green-500 font-medium">Free</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Tax</span>
                      <span className="font-medium text-foreground">$0.00</span>
                    </div>
                    <div className="border-t pt-4 flex justify-between">
                      <span className="text-xl font-bold">Total</span>
                      <span className="text-xl font-bold">${total.toFixed(2)}</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full h-16 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20"
                    disabled={cartItems.length === 0 || isCheckingOut}
                    onClick={handleCheckout}
                  >
                    {isCheckingOut ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <>
                        Checkout
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>
                  <p className="text-center text-[10px] text-muted-foreground mt-6 uppercase tracking-widest font-bold">
                    Secure payment powered by Stripe
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
