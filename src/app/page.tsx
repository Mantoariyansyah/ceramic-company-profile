import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero-section";
import { StatsSection } from "@/components/home/stats-section";
import { WhyUsSection } from "@/components/home/why-us-section";
import { ServicesSection } from "@/components/home/services-section";
import { ProcessSection } from "@/components/home/process-section";
import { PortfolioPreviewSection } from "@/components/home/portfolio-preview-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { FaqSection } from "@/components/home/faq-section";
import { CtaSection } from "@/components/common/cta-section";
import { GroutDivider } from "@/components/common/grout-divider";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "CeramicPro Indonesia | Jasa Pemasangan & Perbaikan Keramik Profesional",
  description:
    "Jasa pemasangan, perbaikan, bongkar, nat, dan waterproofing keramik untuk rumah tinggal, kontraktor, developer, dan perusahaan properti. Bergaransi hingga 2 tahun.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <WhyUsSection />
      <GroutDivider />
      <ServicesSection />
      <ProcessSection />
      <GroutDivider />
      <PortfolioPreviewSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
