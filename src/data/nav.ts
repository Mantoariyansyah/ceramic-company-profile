import type { NavItem } from "@/types";

export const MAIN_NAV: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Layanan", href: "/layanan" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Testimoni", href: "/testimoni" },
  { label: "Blog", href: "/blog" },
];

export const FOOTER_SERVICE_LINKS: NavItem[] = [
  { label: "Pemasangan Keramik", href: "/layanan/pemasangan-keramik" },
  { label: "Perbaikan Keramik", href: "/layanan/perbaikan-keramik" },
  { label: "Bongkar Keramik", href: "/layanan/bongkar-keramik" },
  { label: "Nat Keramik", href: "/layanan/nat-keramik" },
  { label: "Waterproofing", href: "/layanan/waterproofing" },
];

export const FOOTER_COMPANY_LINKS: NavItem[] = [
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Testimoni", href: "/testimoni" },
  { label: "Blog", href: "/blog" },
  { label: "Hubungi Kami", href: "/hubungi-kami" },
];
