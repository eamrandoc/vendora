'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Download, Package, Clock, XCircle, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import jsPDF from 'jspdf';
import 'jspdf-autotable';

// Extend jsPDF type to include autoTable plugin
declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
  }
}

export default function MyOrdersPage() {
  const { status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
    if (status === 'authenticated') {
      fetchOrders();
    }
  }, [status, router]);

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders');
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      } else {
        toast.error("Failed to load orders");
      }
    } catch (error) {
      toast.error("An error occurred loading orders");
    } finally {
      setIsLoading(false);
    }
  };

  const generatePDF = (order: any) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(22);
    doc.setTextColor(40);
    doc.text("Vendora Invoice", 14, 22);
    
    doc.setFontSize(10);
    doc.text(`Order ID: ${order.id}`, 14, 32);
    doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`, 14, 38);
    doc.text(`Status: ${order.status}`, 14, 44);

    // Items Table
    const tableColumn = ["Item", "Quantity", "Price", "Total"];
    const tableRows = [];

    order.items.forEach((item: any) => {
      const itemData = [
        item.product.title,
        item.quantity,
        `$${item.price.toFixed(2)}`,
        `$${(item.price * item.quantity).toFixed(2)}`,
      ];
      tableRows.push(itemData);
    });

    doc.autoTable({
      startY: 55,
      head: [tableColumn],
      body: tableRows,
      theme: 'striped',
      headStyles: { fillColor: [41, 128, 185] },
    });

    // Total Amount
    const finalY = (doc as any).lastAutoTable.finalY || 55;
    doc.setFontSize(14);
    doc.text(`Total Amount: $${order.totalAmount.toFixed(2)}`, 14, finalY + 15);

    // Save PDF
    doc.save(`Invoice_${order.id}.pdf`);
    toast.success("Invoice downloaded successfully");
  };

  const getStatusConfig = (status: string) => {
    switch(status) {
      case 'PAID':
        return { icon: <CheckCircle className="w-4 h-4 mr-1" />, className: "bg-green-500/10 text-green-500 hover:bg-green-500/20" };
      case 'CANCELLED':
        return { icon: <XCircle className="w-4 h-4 mr-1" />, className: "bg-destructive/10 text-destructive hover:bg-destructive/20" };
      default:
        return { icon: <Clock className="w-4 h-4 mr-1" />, className: "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20" };
    }
  };

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-bold tracking-tight mb-2">My Orders</h1>
            <p className="text-muted-foreground mb-12">View and track your previous purchases</p>

            {orders.length === 0 ? (
              <Card className="border-border rounded-[2rem] text-center py-20">
                <CardContent>
                  <Package className="w-16 h-16 mx-auto mb-6 text-muted-foreground opacity-20" />
                  <h3 className="text-2xl font-bold mb-2">No orders found</h3>
                  <p className="text-muted-foreground mb-8">Looks like you haven't bought anything yet.</p>
                  <Button onClick={() => router.push('/items')} className="rounded-xl h-12 px-8">
                    Start Shopping
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => {
                  const statusConfig = getStatusConfig(order.status);
                  return (
                    <Card key={order.id} className="border-border rounded-[2rem] overflow-hidden shadow-md">
                      <CardHeader className="bg-muted/50 border-b pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <CardTitle className="text-xl flex items-center gap-3">
                            Order #{order.id.slice(-8).toUpperCase()}
                            <Badge variant="secondary" className={`px-3 py-1 ${statusConfig.className}`}>
                              {statusConfig.icon}
                              {order.status === 'PENDING' ? 'NOT PAID YET' : order.status}
                            </Badge>
                          </CardTitle>
                          <CardDescription className="mt-2">
                            Placed on {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                          </CardDescription>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">${order.totalAmount.toFixed(2)}</div>
                          <div className="text-muted-foreground text-sm">{order.items.length} items</div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-6">
                        <div className="space-y-4">
                          {order.items.map((item: any) => (
                            <div key={item.id} className="flex items-center gap-4">
                              <div className="w-16 h-16 bg-muted rounded-xl flex items-center justify-center text-2xl overflow-hidden shrink-0">
                                {item.product.image?.length > 4 ? (
                                  <img src={item.product.image} alt={item.product.title} className="w-full h-full object-cover" />
                                ) : (
                                  item.product.image || '📦'
                                )}
                              </div>
                              <div className="flex-grow">
                                <h4 className="font-semibold">{item.product.title}</h4>
                                <p className="text-muted-foreground text-sm">Qty: {item.quantity}</p>
                              </div>
                              <div className="font-bold">
                                ${(item.price * item.quantity).toFixed(2)}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                      <CardFooter className="bg-muted/30 border-t pt-6 flex justify-end">
                        {order.status === 'PAID' && (
                          <Button 
                            variant="outline" 
                            className="rounded-xl h-11 border-primary/20 hover:bg-primary/5 hover:text-primary"
                            onClick={() => generatePDF(order)}
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download Invoice PDF
                          </Button>
                        )}
                        {order.status === 'PENDING' && (
                          <Button 
                            className="rounded-xl h-11"
                            onClick={() => router.push('/cart')}
                          >
                            Pay Now
                          </Button>
                        )}
                      </CardFooter>
                    </Card>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
