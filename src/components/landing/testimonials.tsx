'use client';

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Fashion Designer",
    quote: "Vendora has completely changed how I shop for high-end accessories. The quality is always top-notch and the delivery is incredibly fast.",
    avatar: "SJ",
  },
  {
    name: "Michael Chen",
    role: "Tech Enthusiast",
    quote: "I've bought several tech items from here and I'm always impressed by the curated selection. No filler, just great products that work.",
    avatar: "MC",
  },
  {
    name: "Elena Rodriguez",
    role: "Interior Stylist",
    quote: "The Home Living collection is a dream. Unique pieces that you won't find anywhere else. Customer service is also excellent.",
    avatar: "ER",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">What Our Clients Say</h2>
          <p className="text-muted-foreground">
            Join thousands of happy customers who trust Vendora for their premium shopping needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-background border border-border p-8 rounded-3xl relative"
            >
              <Quote className="absolute top-8 right-8 w-8 h-8 text-primary/10" />
              <p className="text-lg italic mb-8 relative z-10">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="font-bold">{t.name}</h4>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
