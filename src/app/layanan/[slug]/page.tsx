import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { SectionContainer } from "@/components/common/section-container";
import { SectionTitle } from "@/components/common/section-title";
import { ServiceDetail } from "@/components/services/service-detail";
import { ServiceCard } from "@/components/services/service-card";
import { CtaSection } from "@/components/common/cta-section";
import { Badge } from "@/components/ui/badge";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { buildMetadata } from "@/lib/metadata";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.title,
    description: service.shortDescription,
    path: `/layanan/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: "CeramicPro Indonesia",
    },
    areaServed: "Jabodetabek",
    description: service.description,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="bg-tile-grid-dark bg-neutral-950">
        <SectionContainer className="py-14 md:py-16" as="div">
          <nav aria-label="Breadcrumb" className="text-xs text-neutral-400">
            <Link href="/layanan" className="hover:text-primary-300">
              Layanan
            </Link>
            <span className="mx-2">/</span>
            <span className="text-neutral-200">{service.title}</span>
          </nav>
          <Badge variant="solid" className="mt-5">
            {service.priceStartFrom}
          </Badge>
          <h1 className="font-display mt-4 max-w-2xl text-3xl font-bold text-balance text-white sm:text-4xl">
            {service.title}
          </h1>
          <p className="mt-3 max-w-xl text-balance text-neutral-300">
            {service.shortDescription}
          </p>
        </SectionContainer>
      </section>

      <SectionContainer>
        <ServiceDetail service={service} />
      </SectionContainer>

      <SectionContainer className="bg-neutral-50">
        <SectionTitle
          eyebrow="Layanan Terkait"
          title="Kebutuhan Lain yang Mungkin Anda Perlukan"
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {relatedServices.map((related) => (
            <ServiceCard key={related.id} service={related} />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link
            href="/layanan"
            className="text-primary-700 hover:text-primary-800 inline-flex items-center gap-1.5 text-sm font-semibold"
          >
            Lihat semua layanan
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SectionContainer>

      <CtaSection
        title={`Butuh Layanan ${service.title}?`}
        description="Konsultasikan kebutuhan Anda sekarang, tim kami siap membantu survei dan estimasi biaya."
      />
    </>
  );
}
