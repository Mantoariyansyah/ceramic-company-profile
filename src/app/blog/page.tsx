import type { Metadata } from "next";
import { SectionContainer } from "@/components/common/section-container";
import { SectionTitle } from "@/components/common/section-title";
import { BlogGrid } from "@/components/blog/blog-grid";
import { CtaSection } from "@/components/common/cta-section";
import { BLOG_POSTS } from "@/data/blog";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Blog & Tips Seputar Keramik",
  description:
    "Artikel dan panduan seputar pemasangan, perawatan, dan perbaikan keramik, waterproofing, hingga tips memilih vendor untuk kontraktor dan developer.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <section className="bg-tile-grid-dark bg-neutral-950">
        <SectionContainer className="py-16 md:py-20" as="div">
          <SectionTitle
            eyebrow="Blog"
            title="Panduan & Tips Seputar Keramik"
            description="Artikel yang membantu Anda memahami material, perawatan, dan proses pengerjaan keramik."
            tone="dark"
          />
        </SectionContainer>
      </section>

      <SectionContainer>
        <BlogGrid posts={BLOG_POSTS} />
      </SectionContainer>

      <CtaSection />
    </>
  );
}
