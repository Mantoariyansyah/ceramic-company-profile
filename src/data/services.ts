import { Droplets, Grid3x3, Hammer, PaintBucket, Wrench } from "lucide-react";
import type { Service } from "@/types";

export const SERVICES: Service[] = [
  {
    id: "svc-pemasangan",
    slug: "pemasangan-keramik",
    category: "pemasangan",
    title: "Pemasangan Keramik",
    shortDescription:
      "Pemasangan keramik lantai & dinding baru dengan presisi waterpass laser untuk hasil rata dan rapi.",
    description:
      "Layanan pemasangan keramik baru untuk lantai, dinding, kamar mandi, dapur, hingga area outdoor. Kami menangani seluruh jenis keramik: granit, homogeneous tile, keramik motif kayu, hingga mozaik, dengan pengukuran waterpass laser agar permukaan benar-benar rata dan siar antar ubin presisi.",
    icon: Grid3x3,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    features: [
      "Survei & pengukuran area gratis",
      "Waterpass laser untuk kerataan lantai",
      "Pemasangan granit, homogeneous tile, dan mozaik",
      "Pola pemasangan custom (herringbone, diagonal, dll)",
      "Garansi retak & lepas hingga 2 tahun",
    ],
    priceStartFrom: "Rp 85.000/m² (jasa saja)",
  },
  {
    id: "svc-perbaikan",
    slug: "perbaikan-keramik",
    category: "perbaikan",
    title: "Perbaikan Keramik",
    shortDescription:
      "Perbaikan keramik retak, pecah, kopong (hollow), atau melendung tanpa membongkar seluruh area.",
    description:
      "Menangani keramik pecah, retak rambut, kopong (hollow) yang berbunyi saat diinjak, hingga keramik melendung (popping) akibat pemuaian. Kami memperbaiki secara titik (spot repair) sehingga tidak perlu membongkar seluruh ruangan.",
    icon: Wrench,
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop",
    features: [
      "Deteksi area kopong dengan uji ketuk",
      "Penggantian ubin pecah/retak per titik",
      "Penanganan keramik melendung (popping)",
      "Penyesuaian warna nat dengan area sekitar",
      "Pengerjaan cepat, minim gangguan aktivitas",
    ],
    priceStartFrom: "Rp 50.000/titik",
  },
  {
    id: "svc-bongkar",
    slug: "bongkar-keramik",
    category: "bongkar",
    title: "Bongkar Keramik",
    shortDescription:
      "Pembongkaran keramik lama secara rapi sebelum pemasangan ulang, minim debu dan kerusakan struktur.",
    description:
      "Pembongkaran keramik lantai maupun dinding lama sebagai persiapan renovasi. Menggunakan teknik dan alat yang meminimalkan getaran berlebih ke struktur bangunan serta pengelolaan debu dan puing agar area kerja tetap terkendali.",
    icon: Hammer,
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop",
    features: [
      "Pembongkaran lantai & dinding keramik lama",
      "Pengelolaan debu dengan proteksi area sekitar",
      "Pembuangan puing terkoordinasi",
      "Pengecekan kondisi lantai dasar (screed)",
      "Siap lanjut ke tahap pemasangan ulang",
    ],
    priceStartFrom: "Rp 25.000/m²",
  },
  {
    id: "svc-nat",
    slug: "nat-keramik",
    category: "nat",
    title: "Nat Keramik",
    shortDescription:
      "Pengisian ulang nat (grouting) yang rapi, rapat, dan tahan jamur untuk tampilan keramik yang lebih presisi.",
    description:
      "Pengisian ulang atau perbaikan nat (grouting) keramik yang sudah rapuh, berjamur, atau berubah warna. Menggunakan material nat epoxy maupun semen nat berkualitas dengan hasil akhir rapat air dan tahan terhadap jamur.",
    icon: PaintBucket,
    image:
      "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?q=80&w=1200&auto=format&fit=crop",
    features: [
      "Pengerukan nat lama yang rapuh/berjamur",
      "Pengisian nat semen maupun epoxy",
      "Pilihan warna nat sesuai tema ruangan",
      "Hasil rapat air, tahan jamur & noda",
      "Cocok untuk kamar mandi & area basah",
    ],
    priceStartFrom: "Rp 15.000/m (linear)",
  },
  {
    id: "svc-waterproofing",
    slug: "waterproofing",
    category: "waterproofing",
    title: "Waterproofing",
    shortDescription:
      "Lapisan anti bocor untuk kamar mandi, dak beton, dan area basah sebelum atau sesudah pemasangan keramik.",
    description:
      "Aplikasi lapisan waterproofing coating maupun membrane pada kamar mandi, dak beton, talang, dan area basah lainnya untuk mencegah rembesan dan kebocoran sebelum keramik dipasang di atasnya.",
    icon: Droplets,
    image:
      "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=1200&auto=format&fit=crop",
    features: [
      "Waterproofing coating & membrane",
      "Aplikasi kamar mandi, dak, dan talang",
      "Uji rendam sebelum keramik dipasang",
      "Garansi anti bocor hingga 3 tahun",
      "Bisa dikombinasikan dengan pemasangan keramik",
    ],
    priceStartFrom: "Rp 65.000/m²",
  },
];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}
