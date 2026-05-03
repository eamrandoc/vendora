'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Loader2, User, Key, Mail, Save } from "lucide-react";

export default function ProfilePage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
    if (session?.user) {
      setName(session.user.name || '');
      setEmail(session.user.email || '');
    }
  }, [status, session, router]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/user/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, currentPassword, newPassword }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Profile updated successfully");
        setCurrentPassword('');
        setNewPassword('');
        // Update session
        update({ name, email });
      } else {
        toast.error(data.message || "Update failed");
      }
    } catch (error) {
      toast.error("An error occurred during update");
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

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-4 mb-12">
               <div className="w-16 h-16 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary border border-primary/20">
                  <User className="w-8 h-8" />
               </div>
               <div>
                  <h1 className="text-4xl font-bold tracking-tight">Account Settings</h1>
                  <p className="text-muted-foreground">Manage your profile and security preferences</p>
               </div>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-8">
               <Card className="border-border rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/5">
                  <CardHeader className="bg-muted/30 border-b">
                     <CardTitle className="flex items-center gap-2">
                        <Mail className="w-5 h-5 text-primary" />
                        Basic Information
                     </CardTitle>
                     <CardDescription>Update your personal details</CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                     <div className="grid gap-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input 
                           id="name" 
                           value={name} 
                           onChange={(e) => setName(e.target.value)} 
                           className="rounded-xl h-12"
                        />
                     </div>
                     <div className="grid gap-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input 
                           id="email" 
                           type="email"
                           value={email} 
                           onChange={(e) => setEmail(e.target.value)} 
                           className="rounded-xl h-12"
                        />
                     </div>
                  </CardContent>
               </Card>

               <Card className="border-border rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/5">
                  <CardHeader className="bg-muted/30 border-b">
                     <CardTitle className="flex items-center gap-2">
                        <Key className="w-5 h-5 text-primary" />
                        Security
                     </CardTitle>
                     <CardDescription>Change your password to stay secure</CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                     <div className="grid gap-2">
                        <Label htmlFor="currentPassword">Current Password</Label>
                        <Input 
                           id="currentPassword" 
                           type="password"
                           placeholder="Required for any changes"
                           value={currentPassword} 
                           onChange={(e) => setCurrentPassword(e.target.value)} 
                           className="rounded-xl h-12"
                        />
                     </div>
                     <div className="grid gap-2">
                        <Label htmlFor="newPassword">New Password (Optional)</Label>
                        <Input 
                           id="newPassword" 
                           type="password"
                           placeholder="Leave blank to keep current"
                           value={newPassword} 
                           onChange={(e) => setNewPassword(e.target.value)} 
                           className="rounded-xl h-12"
                        />
                     </div>
                  </CardContent>
               </Card>

               <Button className="w-full h-16 rounded-[2rem] text-xl font-bold shadow-xl shadow-primary/20" disabled={isLoading}>
                  {isLoading ? (
                     <Loader2 className="w-6 h-6 animate-spin mr-2" />
                  ) : (
                     <Save className="w-6 h-6 mr-2" />
                  )}
                  Save All Changes
               </Button>
            </form>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
