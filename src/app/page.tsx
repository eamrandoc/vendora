import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Hero from "@/components/landing/hero";
import Categories from "@/components/landing/categories";
import FeaturedProducts from "@/components/landing/featured-products";
import Values from "@/components/landing/values";
import Testimonials from "@/components/landing/testimonials";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Values />
      <Testimonials />
      <Footer />
    </main>
  );
}
