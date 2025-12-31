import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { EstimatorForm } from "@/components/EstimatorForm";
import { FeatureGrid } from "@/components/FeatureGrid";
import { TestimonialMarquee } from "@/components/TestimonialMarquee";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <EstimatorForm />
        <FeatureGrid />
        <TestimonialMarquee />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
