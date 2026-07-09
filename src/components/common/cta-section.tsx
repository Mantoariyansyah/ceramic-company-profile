import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "@/components/common/section-container";
import { CONTACT_INFO, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/constants";
import { formatPhoneForWhatsApp } from "@/lib/utils";

interface CtaSectionProps {
  title?: string;
  description?: string;
}

export function CtaSection({
  title = "Siap Wujudkan Lantai & Dinding Impian Anda?",
  description = "Konsultasikan kebutuhan pemasangan, perbaikan, atau waterproofing keramik Anda sekarang. Survei dan estimasi awal gratis.",
}: CtaSectionProps) {
  const waHref = `https://wa.me/${formatPhoneForWhatsApp(CONTACT_INFO.whatsapp)}?text=${encodeURIComponent(
    WHATSAPP_DEFAULT_MESSAGE
  )}`;

  return (
    <SectionContainer className="py-14 md:py-16">
      <div className="bg-primary-700 bg-tile-grid-dark relative overflow-hidden rounded-2xl px-6 py-14 text-center sm:px-14">
        <div className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-balance text-white sm:text-3xl md:text-4xl">
            {title}
          </h2>
          <p className="text-primary-50/90 mx-auto mt-4 max-w-xl text-balance">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="whatsapp">
              <a href={waHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                Chat via WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/hubungi-kami">
                Isi Form Kontak
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
