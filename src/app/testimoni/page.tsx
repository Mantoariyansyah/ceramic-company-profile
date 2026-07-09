import type { Metadata } from "next";
import { Star } from "lucide-react";

import { SectionContainer } from "@/components/common/section-container";
import { SectionTitle } from "@/components/common/section-title";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { CtaSection } from "@/components/common/cta-section";
import { TESTIMONIALS } from "@/data/testimonials";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Testimoni Klien",
  description:
    "Testimoni pemilik rumah, kontraktor, dan developer yang telah menggunakan jasa pemasangan dan perbaikan keramik CeramicPro.",
  path: "/testimoni",
});

export default function TestimoniPage() {
  const averageRating =
    TESTIMONIALS.reduce((sum, t) => sum + t.rating, 0) / TESTIMONIALS.length;

  return (
    <>
      <section className="bg-tile-grid-dark bg-neutral-950">
        <SectionContainer className="py-16 md:py-20" as="div">
          <SectionTitle
            eyebrow="Testimoni"
            title="Apa Kata Klien Kami"
            description="Kepuasan klien adalah indikator utama kualitas pekerjaan kami."
            tone="dark"
          />
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${i < Math.round(averageRating) ? "fill-current" : "fill-none text-neutral-600"}`}
                />
              ))}
            </div>
            <span className="font-mono text-lg font-bold text-white">
              {averageRating.toFixed(1)}/5
            </span>
            <span className="text-sm text-neutral-400">
              dari {TESTIMONIALS.length} ulasan klien
            </span>
          </div>
        </SectionContainer>
      </section>

      <SectionContainer>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </SectionContainer>

      <CtaSection />
    </>
  );
}
