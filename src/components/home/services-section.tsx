import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionContainer } from "@/components/common/section-container";
import { SectionTitle } from "@/components/common/section-title";
import { ServiceCard } from "@/components/services/service-card";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/data/services";

export function ServicesSection() {
  return (
    <SectionContainer id="layanan" className="bg-neutral-50">
      <SectionTitle
        eyebrow="Layanan Unggulan"
        title="Solusi Lengkap Kebutuhan Keramik Anda"
        description="Dari pemasangan baru hingga perawatan lanjutan — satu mitra untuk seluruh kebutuhan keramik properti Anda."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Button asChild variant="outline" size="lg">
          <Link href="/layanan">
            Lihat Semua Layanan
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </SectionContainer>
  );
}
