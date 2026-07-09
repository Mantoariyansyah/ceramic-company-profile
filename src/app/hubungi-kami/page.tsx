import type { Metadata } from "next";
import { SectionContainer } from "@/components/common/section-container";
import { SectionTitle } from "@/components/common/section-title";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactInfo } from "@/components/contact/contact-info";
import { MapPlaceholder } from "@/components/contact/map-placeholder";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Hubungi Kami",
  description:
    "Hubungi CeramicPro Indonesia untuk konsultasi dan estimasi biaya jasa pemasangan, perbaikan, atau waterproofing keramik. Survei lokasi gratis.",
  path: "/hubungi-kami",
});

export default function HubungiKamiPage() {
  return (
    <>
      <section className="bg-tile-grid-dark bg-neutral-950">
        <SectionContainer className="py-16 md:py-20" as="div">
          <SectionTitle
            eyebrow="Hubungi Kami"
            title="Mari Diskusikan Kebutuhan Proyek Anda"
            description="Isi form di bawah atau hubungi kami langsung via telepon/WhatsApp. Tim kami siap membantu survei dan estimasi biaya secara gratis."
            tone="dark"
          />
        </SectionContainer>
      </section>

      <SectionContainer>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-[var(--shadow-elegant)] sm:p-8 lg:col-span-3">
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Form Konsultasi
            </h2>
            <p className="mt-1.5 text-sm text-neutral-500">
              Lengkapi form berikut, tim kami akan menghubungi Anda kembali.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="lg:col-span-2">
            <ContactInfo />
          </div>
        </div>

        <div className="mt-8">
          <MapPlaceholder />
        </div>
      </SectionContainer>
    </>
  );
}
