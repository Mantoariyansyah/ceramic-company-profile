import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface CompanyStat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  icon: LucideIcon;
}

export interface WhyUsPoint {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export type ServiceCategory =
  "pemasangan" | "perbaikan" | "bongkar" | "nat" | "waterproofing";

export interface Service {
  id: string;
  slug: string;
  category: ServiceCategory;
  title: string;
  shortDescription: string;
  description: string;
  icon: LucideIcon;
  image: string;
  features: string[];
  priceStartFrom?: string;
  faqs?: { question: string; answer: string }[];
}

export interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export type PortfolioCategory =
  "rumah-tinggal" | "apartemen" | "komersial" | "kantor" | "outdoor";

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: PortfolioCategory;
  location: string;
  year: number;
  beforeImage: string;
  afterImage: string;
  description: string;
  serviceSlug: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  publishedAt: string;
  readingTimeMinutes: number;
  category: string;
  tags: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactFormValues {
  name: string;
  phone: string;
  email: string;
  serviceType: string;
  city: string;
  message: string;
}
