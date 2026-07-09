import { SectionContainer } from "@/components/common/section-container";
import { SectionTitle } from "@/components/common/section-title";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { GENERAL_FAQS } from "@/data/faq";

export function FaqSection() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GENERAL_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <SectionContainer id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SectionTitle
        eyebrow="FAQ"
        title="Pertanyaan yang Sering Diajukan"
        description="Belum menemukan jawaban yang Anda cari? Hubungi tim kami langsung."
      />
      <div className="mx-auto mt-10 max-w-3xl rounded-xl border border-neutral-200 bg-white px-6 shadow-[var(--shadow-elegant)]">
        <FaqAccordion faqs={GENERAL_FAQS} />
      </div>
    </SectionContainer>
  );
}
