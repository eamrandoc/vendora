import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Target, Heart } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32">
        <section className="py-24 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4" />
           <div className="container mx-auto px-4 relative z-10">
              <div className="max-w-3xl mx-auto text-center mb-24">
                 <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">Elevating the Art of <span className="text-primary">Shopping</span></h1>
                 <p className="text-xl text-muted-foreground leading-relaxed">
                    Vendora is more than just an e-commerce platform. We are a destination for those who value quality, aesthetics, and a seamless shopping experience.
                 </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
                 <div className="p-10 bg-muted/50 rounded-[2.5rem] flex flex-col gap-6 group hover:bg-primary hover:text-primary-foreground transition-all duration-500">
                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center group-hover:bg-primary-foreground group-hover:text-primary transition-colors">
                       <Zap className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold">Fast & Fluid</h3>
                    <p className="opacity-80">Built with the latest technology to ensure a lightning-fast experience across all devices.</p>
                 </div>
                 <div className="p-10 bg-muted/50 rounded-[2.5rem] flex flex-col gap-6 group hover:bg-primary hover:text-primary-foreground transition-all duration-500">
                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center group-hover:bg-primary-foreground group-hover:text-primary transition-colors">
                       <Target className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold">Curated Selection</h3>
                    <p className="opacity-80">We don't sell everything. We sell the best things, handpicked by our expert team.</p>
                 </div>
                 <div className="p-10 bg-muted/50 rounded-[2.5rem] flex flex-col gap-6 group hover:bg-primary hover:text-primary-foreground transition-all duration-500">
                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center group-hover:bg-primary-foreground group-hover:text-primary transition-colors">
                       <Heart className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold">User Centric</h3>
                    <p className="opacity-80">Every feature is designed with you in mind, making shopping intuitive and enjoyable.</p>
                 </div>
              </div>

              <div className="bg-primary text-primary-foreground rounded-[3rem] p-12 md:p-24 flex flex-col md:flex-row items-center gap-12">
                 <div className="flex-grow">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Mission</h2>
                    <p className="text-lg opacity-80 mb-8 max-w-xl">
                       Our mission is to bridge the gap between premium global brands and conscious consumers. We believe in quality over quantity and style that lasts.
                    </p>
                    <Link href="/items">
                       <Button size="lg" variant="secondary" className="rounded-full px-8 h-14 text-base font-medium group">
                          Explore Products
                          <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                       </Button>
                    </Link>
                 </div>
                 <div className="w-full md:w-1/3 aspect-square bg-white/10 rounded-[2rem] flex items-center justify-center text-[12rem] animate-pulse">
                    🚀
                 </div>
              </div>
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
