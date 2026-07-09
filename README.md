# CeramicPro Indonesia — Landing Page + Company Profile

Landing page & company profile untuk jasa pemasangan dan perbaikan keramik, dibangun dengan Next.js 15 (App Router), React 19, TypeScript, dan Tailwind CSS v4.

**Status:** Frontend only — tanpa backend, database, autentikasi, atau API. Seluruh data bersumber dari file dummy di `src/data/` sehingga mudah diganti dengan pemanggilan API sungguhan nantinya.

---

## 🚀 Menjalankan Project

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Build produksi:

```bash
npm run build
npm run start
```

Lint & format:

```bash
npm run lint
npm run format
```

> **Catatan:** Saat `next build` dijalankan, Next.js akan mengunduh font Google (Space Grotesk, Inter, JetBrains Mono) sekali di awal — pastikan koneksi internet tersedia.

---

## 🧱 Tech Stack

| Kategori         | Teknologi                                  |
| ---------------- | ------------------------------------------- |
| Framework        | Next.js 15 (App Router)                     |
| UI Library       | React 19                                    |
| Bahasa           | TypeScript                                  |
| Styling          | Tailwind CSS v4 (CSS-first config)          |
| Komponen UI      | shadcn/ui (Radix UI primitives)             |
| Ikon             | lucide-react                                |
| Animasi          | Framer Motion                               |
| Form             | React Hook Form + Zod                       |
| Linting/Format   | ESLint (flat config) + Prettier             |

---

## 📁 Struktur Project

```
src/
├── app/                     # Routing (App Router) — hanya orkestrasi halaman
│   ├── layout.tsx           # Root layout: font, metadata global, JSON-LD
│   ├── page.tsx             # Home
│   ├── globals.css          # Design tokens Tailwind v4 (@theme)
│   ├── sitemap.ts           # Sitemap dinamis
│   ├── robots.ts            # robots.txt dinamis
│   ├── not-found.tsx        # Halaman 404 kustom
│   ├── tentang-kami/
│   ├── layanan/             # index + [slug] (SSG per layanan)
│   ├── portfolio/
│   ├── testimoni/
│   ├── blog/                # index + [slug] (SSG per artikel)
│   └── hubungi-kami/
├── components/
│   ├── ui/                  # Primitif shadcn/ui (Button, Card, Input, dll)
│   ├── layout/               # Navbar, Footer, WhatsAppFloatButton
│   ├── common/               # SectionTitle, SectionContainer, StatCard, CtaSection, GroutDivider
│   ├── home/                 # Section-section khusus Home
│   ├── services/             # ServiceCard, ServiceDetail
│   ├── portfolio/            # PortfolioCard, PortfolioGrid, PortfolioFilter
│   ├── testimonials/         # TestimonialCard
│   ├── blog/                 # BlogCard, BlogGrid
│   ├── contact/              # ContactForm, ContactInfo, MapPlaceholder
│   └── faq/                  # FaqAccordion
├── data/                     # ⭐ SEMUA data dummy (mudah diganti API/backend)
├── lib/                      # utils, constants, metadata helper, validasi Zod
├── types/                    # Tipe data terpusat
└── hooks/                    # Custom hooks (use-media-query)
```

Arsitektur mengikuti pendekatan **feature-based** dengan elemen **atomic design**: `ui/` sebagai atom, `common/` sebagai molekul reusable lintas halaman, dan folder per-fitur (`home/`, `services/`, dst) sebagai organisme yang spesifik ke konteksnya.

---

## 🔌 Menghubungkan ke Backend Nanti

Karena seluruh data berada di `src/data/*.ts` dengan tipe eksplisit di `src/types/index.ts`, migrasi ke backend/CMS sungguhan cukup dilakukan dengan:

1. Mengganti isi fungsi di `src/data/*.ts` menjadi pemanggilan `fetch`/ORM ke API, sambil mempertahankan bentuk (shape) data yang sama.
2. Untuk form kontak (`src/components/contact/contact-form.tsx`), ganti fungsi `onSubmit` (saat ini hanya `console.log` + delay dummy) dengan pemanggilan API endpoint sungguhan.
3. Untuk peta di halaman Hubungi Kami (`src/components/contact/map-placeholder.tsx`), ganti query embed dengan Google Maps Embed API + API key resmi.
4. Halaman `layanan/[slug]` dan `blog/[slug]` sudah menggunakan `generateStaticParams` — cukup sesuaikan sumber datanya agar tetap bisa di-*prerender* (SSG) atau diubah ke ISR/SSR sesuai kebutuhan.

---

## 🎨 Sistem Desain

- **Warna**: Primary Emerald `#059669`, Secondary White, Accent Gray (`neutral-*`). Didefinisikan sebagai CSS variables di `@theme` (`globals.css`), bukan hardcode di komponen.
- **Tipografi**: `Space Grotesk` (heading/display), `Inter` (body), `JetBrains Mono` (angka statistik & harga — kesan presisi ukuran).
- **Signature visual**: motif *garis nat (grout line)* dan grid ubin (`bg-tile-grid`, `.grout-divider`) dipakai sebagai divider antar-section dan tekstur latar, serta animasi "ubin menyusun diri" di Hero — terhubung langsung ke identitas bisnis pemasangan keramik.
- Rounded modern (`rounded-lg`/`rounded-xl`), shadow elegan (`--shadow-elegant`, `--shadow-elegant-lg`), border halus (`border-neutral-200`).

---

## ✅ SEO & Performa

- Metadata per halaman via helper `buildMetadata()` (title, description, canonical, Open Graph, Twitter Card).
- `sitemap.ts` & `robots.ts` dinamis (termasuk seluruh slug layanan & artikel blog).
- Structured data (JSON-LD): `HomeAndConstructionBusiness` (global), `FAQPage` (Home), `Service` (detail layanan), `Article` (detail blog).
- Semantic HTML (`header`, `main`, `footer`, `article`, `nav`, heading hierarchy).
- Static Site Generation (SSG) untuk seluruh halaman termasuk halaman dinamis `[slug]`, sehingga First Load JS tetap kecil dan Core Web Vitals terjaga.
- Mobile-first responsive di seluruh breakpoint.

---

## 📌 Catatan Pengembangan

- Semua teks, harga, dan data pada UI berasal dari `src/data/`, **bukan hardcode** di dalam komponen.
- Form kontak divalidasi dengan Zod (`src/lib/validations/contact-schema.ts`) + React Hook Form, namun submit masih dummy (frontend-only) sesuai instruksi.
- Tombol WhatsApp mengambil nomor dari `src/lib/constants.ts` sehingga cukup diganti di satu tempat.
