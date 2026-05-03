import { Truck, ShieldCheck, RefreshCcw, Headset } from "lucide-react";

const values = [
  {
    title: "Global Shipping",
    desc: "Fast and reliable shipping to over 50 countries worldwide with real-time tracking.",
    icon: Truck,
  },
  {
    title: "Secure Payments",
    desc: "100% secure payment processing with encrypted transactions and buyer protection.",
    icon: ShieldCheck,
  },
  {
    title: "Easy Returns",
    desc: "Not satisfied? Return your items within 30 days for a full refund, no questions asked.",
    icon: RefreshCcw,
  },
  {
    title: "24/7 Support",
    desc: "Our dedicated support team is available around the clock to help you with any issues.",
    icon: Headset,
  },
];

export default function Values() {
  return (
    <section className="py-24 bg-primary text-primary-foreground overflow-hidden relative">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full -ml-48 -mb-48 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {values.map((v) => (
            <div key={v.title} className="flex flex-col items-center md:items-start text-center md:text-left group">
              <div className="bg-white/10 p-4 rounded-2xl mb-6 transition-transform group-hover:scale-110">
                <v.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">{v.title}</h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
