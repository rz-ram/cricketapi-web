import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import CodeShowcase from "@/components/CodeShowcase";
import Endpoints from "@/components/Endpoints";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#05091a] text-slate-100">
      <Navbar />
      <Hero />
      <Features />
      <CodeShowcase />
      <Endpoints />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
