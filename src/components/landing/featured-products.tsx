'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { motion } from "framer-motion";
import Link from "next/link";
import { Star, ShoppingCart, Eye } from "lucide-react";
import { useDispatch } from "react-redux";
import { addItem } from "@/lib/store/cartSlice";
import { toast } from "sonner";

const featuredItems = [
  { id: '1', title: 'Sonic Wireless Headphones', price: 299, category: 'Electronics', rating: 4.8, image: '🎧' },
  { id: '2', title: 'Minimalist Leather Watch', price: 189, category: 'Accessories', rating: 4.9, image: '⌚' },
  { id: '3', title: 'Organic Cotton Tee', price: 45, category: 'Fashion', rating: 4.7, image: '👕' },
  { id: '4', title: 'Smart Coffee Maker', price: 599, category: 'Home', rating: 4.9, image: '☕' },
  { id: '5', title: 'Ergonomic Desk Chair', price: 450, category: 'Office', rating: 4.6, image: '💺' },
  { id: '6', title: 'Ultra-slim Laptop Pro', price: 1299, category: 'Electronics', rating: 5.0, image: '💻' },
];

export default function FeaturedProducts() {
  const dispatch = useDispatch();

  const handleAddToCart = (item: any) => {
    dispatch(addItem(item));
    toast.success(`${item.title} added to cart`);
  };

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Trending Now</h2>
          <p className="text-muted-foreground">
            Our most popular products this week. High quality, great value, and loved by our community.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group h-full"
            >
              <Card className="h-full border-border bg-card overflow-hidden rounded-3xl transition-all group-hover:border-primary/30 group-hover:shadow-2xl group-hover:shadow-primary/5">
                <div className="aspect-square bg-muted flex items-center justify-center text-8xl relative overflow-hidden">
                  <span className="transition-transform duration-500 group-hover:scale-110">{item.image}</span>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 gap-3">
                    <Link href={`/items/${item.id}`}>
                      <Button variant="secondary" size="icon" className="rounded-full">
                        <Eye className="w-5 h-5" />
                      </Button>
                    </Link>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-medium text-primary uppercase tracking-wider">{(item.category as any)?.name || item.category}</span>
                    <div className="flex items-center text-xs text-yellow-500">
                      <Star className="w-3 h-3 fill-current mr-1" />
                      {item.rating}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-2xl font-bold text-foreground">${item.price}</p>
                </CardContent>
                <CardFooter className="px-6 pb-6 pt-0">
                  <Button 
                    className="w-full rounded-2xl h-12" 
                    onClick={() => handleAddToCart(item)}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/items">
            <Button variant="outline" size="lg" className="rounded-full px-12">
              Browse All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
