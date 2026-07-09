import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionContainer } from "@/components/common/section-container";
import { SectionTitle } from "@/components/common/section-title";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";
import { Button } from "@/components/ui/button";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";

export function PortfolioPreviewSection() {
  const previewItems = PORTFOLIO_ITEMS.slice(0, 6);

  return (
    <SectionContainer id="portfolio">
      <SectionTitle
        eyebrow="Portfolio"
        title="Hasil Kerja yang Bisa Anda Lihat Langsung"
        description="Sebagian proyek pemasangan, perbaikan, dan waterproofing yang telah kami kerjakan."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {previewItems.map((item) => (
          <PortfolioCard key={item.id} item={item} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Button asChild variant="outline" size="lg">
          <Link href="/portfolio">
            Lihat Semua Portfolio
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </SectionContainer>
  );
}
