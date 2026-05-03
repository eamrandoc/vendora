import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>
          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6 text-muted-foreground">
            <p>Last updated: May 20, 2024</p>
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">1. Agreement to Terms</h2>
              <p>By accessing our website, you agree to be bound by these terms and conditions, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>
            </section>
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">2. Use License</h2>
              <p>Permission is granted to temporarily download one copy of the materials (information or software) on Vendora's website for personal, non-commercial transitory viewing only.</p>
            </section>
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">3. Disclaimer</h2>
              <p>The materials on Vendora's website are provided on an 'as is' basis. Vendora makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
