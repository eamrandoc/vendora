'use client';

import { useState, useMemo, useEffect } from 'react';
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Search, SlidersHorizontal, ShoppingCart, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch } from "react-redux";
import { addItem } from "@/lib/store/cartSlice";
import { toast } from "sonner";
import Link from 'next/link';

const allProducts = [
  { id: '1', title: 'Sonic Wireless Headphones', price: 299, category: 'Electronics', rating: 4.8, image: '🎧', desc: 'Premium noise-canceling headphones for immersive audio.' },
  { id: '2', title: 'Minimalist Leather Watch', price: 189, category: 'Accessories', rating: 4.9, image: '⌚', desc: 'Elegant timekeeper with Italian leather strap.' },
  { id: '3', title: 'Organic Cotton Tee', price: 45, category: 'Fashion', rating: 4.7, image: '👕', desc: 'Sustainable comfort for everyday wear.' },
  { id: '4', title: 'Smart Coffee Maker', price: 599, category: 'Home', rating: 4.9, image: '☕', desc: 'Brew the perfect cup with smartphone control.' },
  { id: '5', title: 'Ergonomic Desk Chair', price: 450, category: 'Office', rating: 4.6, image: '💺', desc: 'Work comfortably with adaptive lumbar support.' },
  { id: '6', title: 'Ultra-slim Laptop Pro', price: 1299, category: 'Electronics', rating: 5.0, image: '💻', desc: 'Power meets portability in this sleek machine.' },
  { id: '7', title: 'Smart Fitness Tracker', price: 120, category: 'Accessories', rating: 4.5, image: '⌚', desc: 'Monitor your health and activities 24/7.' },
  { id: '8', title: 'Designer Sunglasses', price: 250, category: 'Fashion', rating: 4.8, image: '🕶️', desc: 'Protect your eyes with style and flair.' },
  { id: '9', title: 'Portable Bluetooth Speaker', price: 89, category: 'Electronics', rating: 4.6, image: '🔊', desc: 'Crystal clear sound wherever you go.' },
];

export default function ItemsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState([0, 2000]);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/products');
        if (response.ok) {
          const data = await response.json();
          setProducts(data);
        }
      } catch (error) {
        toast.error("Failed to load products");
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
      const categoryName = product.category?.name || product.category || '';
      const matchesCategory = categoryFilter === 'all' || categoryName.toLowerCase() === categoryFilter.toLowerCase();
      const matchesPrice = product.price >= priceFilter[0] && product.price <= priceFilter[1];
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [products, searchQuery, categoryFilter, priceFilter]);

  const handleAddToCart = (product: any) => {
    dispatch(addItem(product));
    toast.success(`${product.title} added to cart`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2">Our Collection</h1>
              <p className="text-muted-foreground">Found {filteredProducts.length} products matching your criteria</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search products..." 
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" className="sm:w-auto">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-12">
            {/* Filters Sidebar */}
            <aside className="hidden lg:flex flex-col gap-8">
              <div>
                <h3 className="font-semibold mb-4">Category</h3>
                <Select value={categoryFilter} onValueChange={(val) => setCategoryFilter(val || 'all')}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="electronics">Electronics</SelectItem>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="accessories">Accessories</SelectItem>
                    <SelectItem value="home">Home</SelectItem>
                    <SelectItem value="office">Office</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold">Price Range</h3>
                  <span className="text-xs text-muted-foreground">${priceFilter[0]} - ${priceFilter[1]}</span>
                </div>
                <Slider
                  defaultValue={[0, 2000]}
                  max={2000}
                  step={10}
                  value={priceFilter}
                  onValueChange={(val) => setPriceFilter(Array.isArray(val) ? val : [val])}
                  className="mt-6"
                />
              </div>

              <div className="pt-6 border-t">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start text-muted-foreground hover:text-primary"
                  onClick={() => {
                    setSearchQuery('');
                    setCategoryFilter('all');
                    setPriceFilter([0, 2000]);
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="h-full"
                  >
                    <Card className="h-full group overflow-hidden border-border rounded-3xl transition-all hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5">
                      <div className="aspect-[4/3] bg-muted flex items-center justify-center text-7xl relative">
                        {product.image?.length > 4 ? (
                          <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <span className="group-hover:scale-110 transition-transform duration-500">{product.image || '📦'}</span>
                        )}
                        <div className="absolute top-4 right-4">
                           <div className="bg-background/80 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-yellow-500 border border-border">
                              <Star className="w-3 h-3 fill-current" />
                              {product.rating}
                           </div>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2 block">{product.category?.name || product.category}</span>
                        <h3 className="text-xl font-bold mb-2 truncate group-hover:text-primary transition-colors">{product.title}</h3>
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{product.desc}</p>
                        <p className="text-2xl font-bold">${product.price}</p>
                      </CardContent>
                      <CardFooter className="px-6 pb-6 pt-0 gap-2">
                        <Button 
                          className="flex-grow rounded-xl h-11"
                          onClick={() => handleAddToCart(product)}
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Add to Cart
                        </Button>
                        <Link href={`/items/${product.id}`}>
                          <Button variant="outline" size="icon" className="rounded-xl h-11 w-11">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {filteredProducts.length === 0 && (
                <div className="col-span-full py-20 text-center">
                  <p className="text-xl text-muted-foreground">No products found matching your search.</p>
                  <Button variant="link" onClick={() => {
                    setSearchQuery('');
                    setCategoryFilter('all');
                    setPriceFilter([0, 2000]);
                  }}>Clear all filters</Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Eye({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  );
}
