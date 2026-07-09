import type { Metadata } from "next";
import { SectionContainer } from "@/components/common/section-container";
import { SectionTitle } from "@/components/common/section-title";
import { ServiceCard } from "@/components/services/service-card";
import { CtaSection } from "@/components/common/cta-section";
import { SERVICES } from "@/data/services";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Layanan Pemasangan & Perbaikan Keramik",
  description:
    "Layanan lengkap CeramicPro: pemasangan keramik, perbaikan keramik, bongkar keramik, nat keramik, dan waterproofing untuk rumah, kontraktor, dan developer.",
  path: "/layanan",
});

export default function LayananPage() {
  return (
    <>
      <section className="bg-tile-grid-dark bg-neutral-950">
        <SectionContainer className="py-16 md:py-20" as="div">
          <SectionTitle
            eyebrow="Layanan Kami"
            title="Solusi Lengkap untuk Setiap Kebutuhan Keramik"
            description="Mulai dari pemasangan baru, perbaikan, bongkar, nat, hingga waterproofing — dikerjakan tim bersertifikat dengan standar presisi yang sama di setiap proyek."
            tone="dark"
          />
        </SectionContainer>
      </section>

      <SectionContainer>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </SectionContainer>

      <CtaSection />
    </>
  );
}
