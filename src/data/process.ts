import { ClipboardCheck, FileSpreadsheet, HardHat, ShieldCheck } from "lucide-react";
import type { ProcessStep } from "@/types";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "step-1",
    step: 1,
    title: "Konsultasi & Survei Lokasi",
    description:
      "Tim kami menghubungi Anda untuk memahami kebutuhan, lalu melakukan survei lokasi untuk mengukur luas area dan kondisi lantai/dinding.",
    icon: ClipboardCheck,
  },
  {
    id: "step-2",
    step: 2,
    title: "Estimasi Biaya & Material",
    description:
      "Kami menyusun rincian volume material dan biaya jasa secara transparan, termasuk pilihan jenis keramik dan pola pemasangan.",
    icon: FileSpreadsheet,
  },
  {
    id: "step-3",
    step: 3,
    title: "Pengerjaan oleh Tim Bersertifikat",
    description:
      "Pekerjaan dilaksanakan oleh tukang berpengalaman dengan pengukuran waterpass laser dan pemantauan progres harian.",
    icon: HardHat,
  },
  {
    id: "step-4",
    step: 4,
    title: "Quality Check & Garansi",
    description:
      "Hasil akhir diperiksa bersama klien sebelum serah terima, dilengkapi kartu garansi resmi hingga 2 tahun.",
    icon: ShieldCheck,
  },
];
