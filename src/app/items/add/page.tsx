'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Loader2, PlusCircle, Package, ArrowLeft } from "lucide-react";
import Link from 'next/link';

export default function AddItemPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get('title'),
      categoryName: formData.get('category'),
      price: formData.get('price'),
      shortDesc: formData.get('shortDesc'),
      description: formData.get('description'),
      image: formData.get('image'),
    };

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success("Product added successfully!");
        router.push('/items/manage');
      } else {
        const error = await response.json();
        toast.error(error.message || "Failed to add product");
      }
    } catch (error) {
      toast.error("An error occurred while adding the product");
    } finally {
      setIsLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link href="/items/manage" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Management
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-4 mb-8">
               <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <PlusCircle className="w-6 h-6" />
               </div>
               <div>
                  <h1 className="text-3xl font-bold tracking-tight">Add New Product</h1>
                  <p className="text-muted-foreground">List a new item in the Vendora collection</p>
               </div>
            </div>

            <Card className="border-border rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/5">
              <CardHeader>
                <CardTitle>Product Details</CardTitle>
                <CardDescription>Fill in the information below to create a new listing.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="grid gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="title">Product Title</Label>
                    <Input id="title" name="title" placeholder="e.g. Premium Wireless Headphones" required className="rounded-xl h-12" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="category">Category</Label>
                      <Input id="category" name="category" placeholder="e.g. Electronics" required className="rounded-xl h-12" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="price">Price ($)</Label>
                      <Input id="price" name="price" type="number" placeholder="e.g. 299" required className="rounded-xl h-12" />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="shortDesc">Short Description</Label>
                    <Input id="shortDesc" name="shortDesc" placeholder="1-2 lines highlighting the product" required className="rounded-xl h-12" />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="description">Full Description</Label>
                    <Textarea id="description" name="description" placeholder="Provide detailed specifications and features..." required className="rounded-xl min-h-[150px] resize-none" />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="image">Image URL (Optional)</Label>
                    <Input id="image" name="image" placeholder="https://example.com/image.jpg" className="rounded-xl h-12" />
                  </div>

                  <div className="pt-4">
                    <Button type="submit" className="w-full h-14 rounded-2xl text-lg font-bold" disabled={isLoading}>
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Publishing...
                        </>
                      ) : (
                        <>
                          <Package className="mr-2 h-5 w-5" />
                          Add Product
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
