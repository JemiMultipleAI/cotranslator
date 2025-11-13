"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { OutputFormatsSection } from "@/components/sections/OutputFormatsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { Section } from "@/components/common/Section";
import {
  features,
  heroHighlights,
  howItWorks,
  outputFormats,
  plans,
  planSections,
  testimonials,
  faqs,
} from "@/data/content";
import { ArrowUp } from "lucide-react";

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection highlights={heroHighlights} />
        <Section className="py-16 md:py-20">
          <FeaturesSection features={features} />
        </Section>
        <HowItWorksSection items={howItWorks} />
        <Section className="py-16 md:py-20 bg-white">
          <OutputFormatsSection formats={outputFormats} />
        </Section>
        <Section className="py-16 md:py-24 bg-gray-50">
          <PricingSection plans={plans} sections={planSections} />
        </Section>
        <Section className="py-16 md:py-20">
          <TestimonialsSection testimonials={testimonials} />
        </Section>
        <Section className="py-16 md:py-20 bg-gray-50">
          <FAQSection items={faqs} />
        </Section>
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  );
}

function BackToTopButton() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-8 right-6 z-40 rounded-full bg-[#5798ff] text-white shadow-lg hover:bg-[#4b88e8] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5798ff] transition-all"
      aria-label="Back to top"
    >
      <ArrowUp className="m-4 h-5 w-5" />
    </button>
  );
}