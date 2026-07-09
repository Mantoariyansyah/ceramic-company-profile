import { HandCoins, Ruler, ShieldCheck, Timer, Users2, Wrench } from "lucide-react";
import type { WhyUsPoint } from "@/types";

export const WHY_US_POINTS: WhyUsPoint[] = [
  {
    id: "why-precision",
    title: "Presisi Waterpass Laser",
    description:
      "Setiap bidang keramik diukur kerataannya dengan waterpass laser, bukan perkiraan mata, sehingga hasil akhir benar-benar rata.",
    icon: Ruler,
  },
  {
    id: "why-warranty",
    title: "Garansi hingga 2 Tahun",
    description:
      "Setiap pekerjaan pemasangan dilindungi garansi resmi untuk masalah retak, lepas, dan nat pecah.",
    icon: ShieldCheck,
  },
  {
    id: "why-team",
    title: "Tim Bersertifikat & Berpengalaman",
    description:
      "Tukang kami melalui proses seleksi dan tergabung dalam Asosiasi Tukang Keramik Indonesia (ATKI).",
    icon: Users2,
  },
  {
    id: "why-transparent-price",
    title: "Estimasi Biaya Transparan",
    description:
      "Rincian volume material dan biaya jasa dijelaskan sebelum pekerjaan dimulai, tanpa biaya tersembunyi.",
    icon: HandCoins,
  },
  {
    id: "why-fast",
    title: "Pengerjaan Tepat Waktu",
    description:
      "Jadwal kerja disusun di awal dan dipantau harian agar proyek selesai sesuai target waktu.",
    icon: Timer,
  },
  {
    id: "why-tools",
    title: "Peralatan & Material Standar Proyek",
    description:
      "Menggunakan wet cutter, spacer presisi, dan material perekat sesuai standar proyek developer.",
    icon: Wrench,
  },
];
