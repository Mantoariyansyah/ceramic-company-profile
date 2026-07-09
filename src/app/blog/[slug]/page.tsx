import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock } from "lucide-react";

import { SectionContainer } from "@/components/common/section-container";
import { BlogCard } from "@/components/blog/blog-card";
import { CtaSection } from "@/components/common/cta-section";
import { Badge } from "@/components/ui/badge";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { buildMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/constants";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
  });
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name },
    datePublished: post.publishedAt,
    mainEntityOfPage: `${SITE_CONFIG.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article>
        <section className="bg-tile-grid-dark bg-neutral-950">
          <SectionContainer className="py-14 md:py-16" as="div">
            <nav aria-label="Breadcrumb" className="text-xs text-neutral-400">
              <Link href="/blog" className="hover:text-primary-300">
                Blog
              </Link>
              <span className="mx-2">/</span>
              <span className="text-neutral-200">{post.category}</span>
            </nav>
            <Badge variant="solid" className="mt-5">
              {post.category}
            </Badge>
            <h1 className="font-display mt-4 max-w-2xl text-3xl font-bold text-balance text-white sm:text-4xl">
              {post.title}
            </h1>
            <div className="mt-4 flex items-center gap-4 text-sm text-neutral-400">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" />
                {formattedDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.readingTimeMinutes} menit baca
              </span>
              <span>Oleh {post.author}</span>
            </div>
          </SectionContainer>
        </section>

        <SectionContainer>
          <div className="mx-auto max-w-3xl">
            <div className="overflow-hidden rounded-2xl border border-neutral-200 shadow-[var(--shadow-elegant)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.coverImage}
                alt={post.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="prose prose-neutral mt-8 max-w-none text-base leading-relaxed text-neutral-700">
              <p>{post.content}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>
        </SectionContainer>
      </article>

      <SectionContainer className="bg-neutral-50">
        <h2 className="font-display text-center text-2xl font-bold text-neutral-900">
          Artikel Terkait
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {relatedPosts.map((related) => (
            <BlogCard key={related.id} post={related} />
          ))}
        </div>
      </SectionContainer>

      <CtaSection />
    </>
  );
}
