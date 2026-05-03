'use client';

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-wider uppercase bg-muted rounded-full text-muted-foreground border border-border">
            The Future of Shopping is Here
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.1]">
            Experience Pure <br />
            <span className="text-primary italic">Retail Elegance</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover a curated collection of premium products designed to elevate your lifestyle. From high-end tech to timeless fashion, Vendora brings the world to your doorstep.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/items">
              <Button size="lg" className="rounded-full px-8 h-14 text-base font-medium group">
                Shop Collection
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base font-medium">
                Our Story
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Floating elements simulated */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-20 grid grid-cols-3 gap-4 max-w-4xl mx-auto pointer-events-none select-none"
        >
          <div className="aspect-[4/5] bg-muted rounded-2xl animate-bounce-slow overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80" alt="Watch" className="w-full h-full object-cover" />
          </div>
          <div className="aspect-[4/5] bg-muted rounded-2xl animate-bounce-slow delay-200 mt-12 overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" alt="Headphones" className="w-full h-full object-cover" />
          </div>
          <div className="aspect-[4/5] bg-muted rounded-2xl animate-bounce-slow delay-500 overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&q=80" alt="Perfume" className="w-full h-full object-cover" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
