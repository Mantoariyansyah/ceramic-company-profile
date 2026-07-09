"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { PortfolioItem } from "@/types";
import { PORTFOLIO_CATEGORIES } from "@/data/portfolio";

interface PortfolioCardProps {
  item: PortfolioItem;
}

export function PortfolioCard({ item }: PortfolioCardProps) {
  const [showAfter, setShowAfter] = useState(true);
  const categoryLabel =
    PORTFOLIO_CATEGORIES.find((c) => c.value === item.category)?.label ?? item.category;

  return (
    <div className="group overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[var(--shadow-elegant)] transition-shadow hover:shadow-[var(--shadow-elegant-lg)]">
      <div
        className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100"
        onMouseEnter={() => setShowAfter(false)}
        onMouseLeave={() => setShowAfter(true)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.beforeImage}
          alt={`Kondisi sebelum pengerjaan ${item.title}`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.afterImage}
          alt={`Hasil setelah pengerjaan ${item.title}`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            showAfter ? "opacity-100" : "opacity-0"
          }`}
        />
        <span className="absolute top-3 left-3 rounded-full bg-neutral-950/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          {showAfter ? "Sesudah" : "Sebelum"}
        </span>
        <span className="absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-neutral-700">
          Hover untuk lihat sebelum
        </span>
      </div>
      <div className="p-5">
        <Badge variant="default">{categoryLabel}</Badge>
        <h3 className="font-display mt-3 text-base font-semibold text-neutral-900">
          {item.title}
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-neutral-500">
          <MapPin className="h-3.5 w-3.5" />
          {item.location} &middot; {item.year}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-neutral-500">
          {item.description}
        </p>
      </div>
    </div>
  );
}
