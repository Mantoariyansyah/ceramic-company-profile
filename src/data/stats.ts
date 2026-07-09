import { Building2, CalendarCheck, Ruler, Users } from "lucide-react";
import type { CompanyStat } from "@/types";

export const COMPANY_STATS: CompanyStat[] = [
  {
    id: "stat-experience",
    label: "Tahun Pengalaman",
    value: 11,
    suffix: "+",
    icon: CalendarCheck,
  },
  {
    id: "stat-projects",
    label: "Proyek Selesai",
    value: 1240,
    suffix: "+",
    icon: Building2,
  },
  {
    id: "stat-area",
    label: "Meter Persegi Terpasang",
    value: 86000,
    suffix: "+ m²",
    icon: Ruler,
  },
  {
    id: "stat-clients",
    label: "Klien Puas",
    value: 980,
    suffix: "+",
    icon: Users,
  },
];
