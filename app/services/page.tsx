import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ServicesHero } from "@/components/services-hero";
import { PricingSection } from "@/components/pricing-section";
import { FAQSection } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { BrandsSection } from "@/components/brands-section";

export const metadata: Metadata = {
  title: "Repair Services & Pricing | Tony's Mac Repair Store",
  description:
    "Complete list of Mac repair services including screen replacement, battery upgrades, data recovery, and more. Transparent pricing with free diagnostics.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <ServicesHero />
        <PricingSection />
        <FAQSection />
        <ContactSection />
        <BrandsSection />
      </main>
      <Footer />
    </>
  );
}
