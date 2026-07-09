import type { Metadata } from "next";
import { SectionContainer } from "@/components/common/section-container";
import { SectionTitle } from "@/components/common/section-title";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { CtaSection } from "@/components/common/cta-section";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio Proyek Keramik",
  description:
    "Lihat before & after hasil pemasangan, perbaikan, dan waterproofing keramik CeramicPro untuk rumah tinggal, apartemen, kantor, dan area komersial.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-tile-grid-dark bg-neutral-950">
        <SectionContainer className="py-16 md:py-20" as="div">
          <SectionTitle
            eyebrow="Portfolio"
            title="Bukti Nyata, Bukan Sekadar Janji"
            description="Jelajahi galeri before & after dari berbagai proyek yang telah kami selesaikan di berbagai kategori properti."
            tone="dark"
          />
        </SectionContainer>
      </section>

      <SectionContainer>
        <PortfolioGrid items={PORTFOLIO_ITEMS} />
      </SectionContainer>

      <CtaSection
        title="Ingin Hasil Serupa untuk Properti Anda?"
        description="Ceritakan kebutuhan Anda, tim kami akan bantu survei dan berikan estimasi biaya secara transparan."
      />
    </>
  );
}
