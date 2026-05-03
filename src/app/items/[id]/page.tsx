'use client';

import { use, useState, useEffect } from 'react';
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart, ArrowLeft, Truck, ShieldCheck, RefreshCcw, Loader2 } from "lucide-react";
import Link from 'next/link';
import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import { addItem } from "@/lib/store/cartSlice";
import { toast } from "sonner";

const allProducts = [
  { id: '1', title: 'Sonic Wireless Headphones', price: 299, category: 'Electronics', rating: 4.8, image: '🎧', fullDesc: 'Experience audio like never before with the Sonic Wireless Headphones. Featuring industry-leading noise cancellation, 40-hour battery life, and high-fidelity sound, these headphones are designed for the most demanding listeners. The ergonomic design ensures comfort for long listening sessions, while the intuitive touch controls make managing your music a breeze.' },
  { id: '2', title: 'Minimalist Leather Watch', price: 189, category: 'Accessories', rating: 4.9, image: '⌚', fullDesc: 'A timeless piece for the modern individual. Our Minimalist Leather Watch combines classic craftsmanship with contemporary design. The genuine Italian leather strap ages beautifully, while the sapphire crystal glass ensures durability and scratch resistance. Perfect for both formal occasions and everyday wear.' },
  { id: '3', title: 'Organic Cotton Tee', price: 45, category: 'Fashion', rating: 4.7, image: '👕', fullDesc: 'Comfort meets sustainability. This tee is made from 100% GOTS-certified organic cotton, providing a soft feel that is gentle on your skin and the environment. The pre-shrunk fabric maintains its shape wash after wash, and the classic fit makes it a versatile staple for any wardrobe.' },
  { id: '4', title: 'Smart Coffee Maker', price: 599, category: 'Home', rating: 4.9, image: '☕', fullDesc: 'Start your morning perfectly every time. The Vendora Smart Coffee Maker allows you to brew your favorite coffee from anywhere using your smartphone. With precision temperature control, customizable strength settings, and a sleek stainless steel finish, it is the ultimate addition to any modern kitchen.' },
  { id: '5', title: 'Ergonomic Desk Chair', price: 450, category: 'Office', rating: 4.6, image: '💺', fullDesc: 'Transform your workspace with ultimate comfort. Our Ergonomic Desk Chair is engineered to support your body throughout the workday. Featuring adjustable lumbar support, 4D armrests, and a breathable mesh back, it promotes better posture and reduces fatigue. Invest in your health and productivity.' },
  { id: '6', title: 'Ultra-slim Laptop Pro', price: 1299, category: 'Electronics', rating: 5.0, image: '💻', fullDesc: 'The ultimate tool for creators and professionals. The Ultra-slim Laptop Pro packs incredible power into a remarkably thin and light chassis. With the latest processor, a stunning Retina-grade display, and all-day battery life, you can tackle your most ambitious projects from anywhere.' },
];

export default function ItemDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const [product, setProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/products`);
        if (response.ok) {
          const data = await response.json();
          const found = data.find((p: any) => p.id === id);
          setProduct(found);
        }
      } catch (error) {
        toast.error("Failed to load product details");
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
            <Link href="/items">
              <Button>Back to Shop</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addItem({ ...product, quantity: 1 }));
    toast.success(`${product.title} added to cart`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4">
          <Link href="/items" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Collection
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Image Gallery */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-muted rounded-[3rem] aspect-square flex items-center justify-center text-[10rem] sticky top-32 overflow-hidden"
            >
              {product.image?.length > 4 ? (
                <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
              ) : (
                product.image || '📦'
              )}
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col"
            >
              <div className="mb-6">
                <Badge variant="secondary" className="mb-4 rounded-full px-4 py-1 uppercase tracking-widest text-[10px]">
                  {product.category?.name || product.category}
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">{product.title}</h1>
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating || 4.5) ? 'fill-current' : ''}`} />
                    ))}
                  </div>
                  <span className="text-sm font-medium">{product.rating || 4.5} / 5.0</span>
                </div>
                <p className="text-3xl font-bold mb-8">${product.price}</p>
                <p className="text-muted-foreground leading-relaxed text-lg mb-10">
                  {product.description || product.fullDesc}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button size="lg" className="flex-grow h-16 rounded-2xl text-lg font-bold" onClick={handleAddToCart}>
                  <ShoppingCart className="w-6 h-6 mr-3" />
                  Add to Cart
                </Button>
                <Button size="lg" variant="outline" className="h-16 rounded-2xl px-12 text-lg font-bold">
                  Buy Now
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 p-8 bg-muted/50 rounded-3xl">
                <div className="flex flex-col items-center text-center gap-2">
                  <Truck className="w-6 h-6 text-primary" />
                  <span className="text-[10px] font-bold uppercase">Free Delivery</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                  <span className="text-[10px] font-bold uppercase">Safe Payment</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <RefreshCcw className="w-6 h-6 text-primary" />
                  <span className="text-[10px] font-bold uppercase">30-Day Return</span>
                </div>
              </div>

              <div className="mt-12 border-t pt-12">
                <h3 className="text-xl font-bold mb-6">Key Specifications</h3>
                <div className="grid grid-cols-2 gap-y-4 text-sm">
                  <div className="text-muted-foreground">Material</div>
                  <div className="font-medium text-right">Premium Grade</div>
                  <div className="text-muted-foreground">Weight</div>
                  <div className="font-medium text-right">Lightweight</div>
                  <div className="text-muted-foreground">Dimensions</div>
                  <div className="font-medium text-right">Standard Fit</div>
                  <div className="text-muted-foreground">Warranty</div>
                  <div className="font-medium text-right">2 Years Global</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
