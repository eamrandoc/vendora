'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Loader2, Trash2, Eye, Edit, Plus, LayoutGrid, List } from "lucide-react";
import Link from 'next/link';

// Sample data - in a real app, this would come from the database
const sampleProducts = [
  { id: '1', title: 'Sonic Wireless Headphones', price: 299, category: 'Electronics', date: '2024-05-01' },
  { id: '2', title: 'Minimalist Leather Watch', price: 189, category: 'Accessories', date: '2024-05-02' },
  { id: '3', title: 'Organic Cotton Tee', price: 45, category: 'Fashion', date: '2024-05-03' },
];

export default function ManageItemsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
    
    if (status === 'authenticated') {
      fetchProducts();
    }
  }, [status, router]);

  const fetchProducts = async () => {
    setIsLoadingProducts(true);
    try {
      const response = await fetch('/api/products');
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (error) {
      toast.error("Failed to load products");
    } finally {
      setIsLoadingProducts(false);
    }
  };

  const handleDelete = async (id: string) => {
    setIsDeleting(id);
    try {
      const response = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (response.ok) {
        setProducts(products.filter(p => p.id !== id));
        toast.success("Product deleted successfully");
      } else {
        toast.error("Failed to delete product");
      }
    } catch (error) {
      toast.error("An error occurred during deletion");
    } finally {
      setIsDeleting(null);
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
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
               <div>
                  <h1 className="text-4xl font-bold tracking-tight mb-2">Manage Products</h1>
                  <p className="text-muted-foreground">Overview of all your listed items</p>
               </div>
               <Link href="/items/add">
                  <Button className="rounded-xl h-12 px-6">
                     <Plus className="w-4 h-4 mr-2" />
                     Add New Product
                  </Button>
               </Link>
            </div>

            <Card className="border-border rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/5">
              <CardHeader className="bg-muted/30 border-b">
                <div className="flex justify-between items-center">
                   <div>
                      <CardTitle>Inventory</CardTitle>
                      <CardDescription>Total {products.length} products found</CardDescription>
                   </div>
                   <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="rounded-lg"><LayoutGrid className="w-4 h-4" /></Button>
                      <Button variant="outline" size="icon" className="rounded-lg bg-background"><List className="w-4 h-4" /></Button>
                   </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-b">
                      <TableHead className="pl-6 py-4">Product</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Date Added</TableHead>
                      <TableHead className="text-right pr-6">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id} className="group transition-colors hover:bg-muted/30">
                        <TableCell className="pl-6 py-5 font-medium">{product.title}</TableCell>
                        <TableCell>
                           <span className="px-2 py-1 bg-muted rounded-md text-xs font-medium uppercase tracking-wider">
                              {product.category?.name || product.category}
                           </span>
                        </TableCell>
                        <TableCell className="font-bold">${product.price}</TableCell>
                        <TableCell className="text-muted-foreground text-sm">{product.date}</TableCell>
                        <TableCell className="text-right pr-6">
                          <div className="flex justify-end gap-2">
                            <Link href={`/items/${product.id}`}>
                              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-primary/10 hover:text-primary">
                                <Eye className="w-4 h-4" />
                              </Button>
                            </Link>
                            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-blue-500/10 hover:text-blue-500">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-9 w-9 rounded-lg hover:bg-destructive/10 hover:text-destructive"
                              onClick={() => handleDelete(product.id)}
                              disabled={isDeleting === product.id}
                            >
                              {isDeleting === product.id ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                              ) : (
                                <Trash2 className="w-4 h-4" />
                              )}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {products.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="h-40 text-center text-muted-foreground">
                          No products found. Start by adding one!
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
