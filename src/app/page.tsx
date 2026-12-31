import { BrandSection } from "@/components/home/brand-section";
import { FamilySection } from "@/components/home/family-section";
import { FeaturesSection } from "@/components/home/features-section";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { ProblemSection } from "@/components/home/problem-section";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <ProblemSection />
        <FeaturesSection />
        <FamilySection />
        <HowItWorks />
        <BrandSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
