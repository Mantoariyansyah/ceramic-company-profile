import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  keywords,
}: BuildMetadataOptions): Metadata {
  const url = `${SITE_CONFIG.url}${path}`;
  const ogImage = image ?? SITE_CONFIG.ogImage;

  return {
    title,
    description,
    keywords: keywords ?? [...SITE_CONFIG.keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
