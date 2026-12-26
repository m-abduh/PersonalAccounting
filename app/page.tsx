"use client";

import { MarketingHeader } from "@/components/MarketingHeader";
import {
  HeroSection,
  FeaturesSection,
  HowItWorksSection,
  InsightsSection,
  SecuritySection,
  PricingSection,
  FaqSection,
  FinalCtaSection,
  LandingFooter,
} from "@/components/marketing";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-900">
      <MarketingHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <InsightsSection />
        <SecuritySection />
        <PricingSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <LandingFooter />
    </div>
  );
}
