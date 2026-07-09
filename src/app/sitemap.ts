import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { SERVICES } from "@/data/services";
import { BLOG_POSTS } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_CONFIG.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_CONFIG.url}/tentang-kami`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_CONFIG.url}/layanan`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_CONFIG.url}/portfolio`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_CONFIG.url}/testimoni`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_CONFIG.url}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_CONFIG.url}/hubungi-kami`, changeFrequency: "yearly", priority: 0.8 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${SITE_CONFIG.url}/layanan/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_CONFIG.url}/blog/${post.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
    lastModified: post.publishedAt,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
