import type { PortfolioCategory, PortfolioItem } from "@/types";

export const PORTFOLIO_CATEGORIES: {
  value: PortfolioCategory | "semua";
  label: string;
}[] = [
  { value: "semua", label: "Semua" },
  { value: "rumah-tinggal", label: "Rumah Tinggal" },
  { value: "apartemen", label: "Apartemen" },
  { value: "komersial", label: "Komersial" },
  { value: "kantor", label: "Kantor" },
  { value: "outdoor", label: "Outdoor" },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "pf-1",
    slug: "renovasi-lantai-ruang-tamu-depok",
    title: "Renovasi Lantai Ruang Tamu",
    category: "rumah-tinggal",
    location: "Depok, Jawa Barat",
    year: 2025,
    beforeImage:
      "https://images.unsplash.com/photo-1560184897-ae75f418493e?q=80&w=1200&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop",
    description:
      "Penggantian keramik lantai lama dengan granit ukuran 60x60 pola nat tipis untuk kesan modern minimalis.",
    serviceSlug: "pemasangan-keramik",
  },
  {
    id: "pf-2",
    slug: "kamar-mandi-waterproofing-bekasi",
    title: "Waterproofing & Keramik Kamar Mandi",
    category: "rumah-tinggal",
    location: "Bekasi, Jawa Barat",
    year: 2024,
    beforeImage:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=1200&auto=format&fit=crop",
    description:
      "Aplikasi waterproofing membrane sebelum pemasangan keramik dinding & lantai kamar mandi anti bocor.",
    serviceSlug: "waterproofing",
  },
  {
    id: "pf-3",
    slug: "lobi-apartemen-tangerang",
    title: "Lantai Lobi Apartemen",
    category: "apartemen",
    location: "Tangerang, Banten",
    year: 2024,
    beforeImage:
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=1200&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200&auto=format&fit=crop",
    description:
      "Pemasangan homogeneous tile 80x80 polished untuk area lobi dengan lalu lintas tinggi, bekerja sama dengan pengembang.",
    serviceSlug: "pemasangan-keramik",
  },
  {
    id: "pf-4",
    slug: "perbaikan-keramik-kopong-ruko-jakarta",
    title: "Perbaikan Keramik Kopong Ruko",
    category: "komersial",
    location: "Jakarta Selatan",
    year: 2025,
    beforeImage:
      "https://images.unsplash.com/photo-1618221469555-7f3ad97540d6?q=80&w=1200&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1600566752229-450a63e3b7cf?q=80&w=1200&auto=format&fit=crop",
    description:
      "Perbaikan titik keramik kopong dan pecah di area ruko tanpa mengganggu jam operasional toko.",
    serviceSlug: "perbaikan-keramik",
  },
  {
    id: "pf-5",
    slug: "nat-epoxy-dapur-kantor-bsd",
    title: "Nat Epoxy Pantry Kantor",
    category: "kantor",
    location: "BSD City, Tangerang Selatan",
    year: 2024,
    beforeImage:
      "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?q=80&w=1200&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1200&auto=format&fit=crop",
    description:
      "Penggantian nat semen dengan nat epoxy tahan noda dan bakteri untuk area pantry kantor.",
    serviceSlug: "nat-keramik",
  },
  {
    id: "pf-6",
    slug: "carport-outdoor-tile-bogor",
    title: "Pemasangan Keramik Carport Outdoor",
    category: "outdoor",
    location: "Bogor, Jawa Barat",
    year: 2023,
    beforeImage:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=1200&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1600566752734-2a0cd66d0dd1?q=80&w=1200&auto=format&fit=crop",
    description:
      "Pemasangan keramik tekstur anti-slip untuk carport dengan kemiringan drainase yang presisi.",
    serviceSlug: "pemasangan-keramik",
  },
  {
    id: "pf-7",
    slug: "bongkar-pasang-lantai-rumah-cibubur",
    title: "Bongkar & Pasang Ulang Lantai Rumah",
    category: "rumah-tinggal",
    location: "Cibubur, Jakarta Timur",
    year: 2023,
    beforeImage:
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1200&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop",
    description:
      "Pembongkaran keramik lama yang bergelombang, dilanjutkan pemasangan ulang dengan koreksi kerataan screed.",
    serviceSlug: "bongkar-keramik",
  },
  {
    id: "pf-8",
    slug: "food-court-mall-tangerang",
    title: "Lantai Food Court Mall",
    category: "komersial",
    location: "Tangerang, Banten",
    year: 2022,
    beforeImage:
      "https://images.unsplash.com/photo-1555529771-7888783a18d3?q=80&w=1200&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?q=80&w=1200&auto=format&fit=crop",
    description:
      "Pemasangan keramik anti-slip berskala besar untuk area food court dengan koordinasi tim developer.",
    serviceSlug: "pemasangan-keramik",
  },
];

export function getPortfolioBySlug(slug: string) {
  return PORTFOLIO_ITEMS.find((item) => item.slug === slug);
}
