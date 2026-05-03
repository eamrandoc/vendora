'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { Laptop, Shirt, Home, Watch, Sparkles } from "lucide-react";

const categories = [
  { name: 'Electronics', icon: Laptop, count: '1,200+ Items', color: 'bg-blue-500/10 text-blue-500' },
  { name: 'Fashion', icon: Shirt, count: '3,500+ Items', color: 'bg-pink-500/10 text-pink-500' },
  { name: 'Home Living', icon: Home, count: '850+ Items', color: 'bg-green-500/10 text-green-500' },
  { name: 'Accessories', icon: Watch, count: '420+ Items', color: 'bg-purple-500/10 text-purple-500' },
  { name: 'New Arrivals', icon: Sparkles, count: '150+ Items', color: 'bg-yellow-500/10 text-yellow-500' },
];

export default function Categories() {
  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Browse by Category</h2>
            <p className="text-muted-foreground">
              Explore our wide range of products across multiple categories. Each item is handpicked for quality and style.
            </p>
          </div>
          <Link href="/items" className="text-primary font-medium hover:underline">
            View All Categories →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Link href={`/items?category=${cat.name.toLowerCase()}`}>
                <div className="bg-background border border-border p-8 rounded-3xl flex flex-col items-center text-center transition-all group-hover:shadow-xl group-hover:shadow-primary/5 group-hover:border-primary/20">
                  <div className={`p-4 rounded-2xl mb-6 ${cat.color}`}>
                    <cat.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{cat.name}</h3>
                  <p className="text-xs text-muted-foreground">{cat.count}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
