import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionContainer } from "@/components/common/section-container";
import { SectionTitle } from "@/components/common/section-title";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { Button } from "@/components/ui/button";
import { TESTIMONIALS } from "@/data/testimonials";

export function TestimonialsSection() {
  const previewTestimonials = TESTIMONIALS.slice(0, 3);

  return (
    <SectionContainer id="testimoni" className="bg-neutral-50">
      <SectionTitle
        eyebrow="Testimoni"
        title="Dipercaya Pemilik Rumah hingga Developer"
        description="Pengalaman nyata klien yang telah menggunakan layanan kami."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {previewTestimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Button asChild variant="outline" size="lg">
          <Link href="/testimoni">
            Lihat Semua Testimoni
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </SectionContainer>
  );
}
