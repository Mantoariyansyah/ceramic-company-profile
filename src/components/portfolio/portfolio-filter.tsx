"use client";

import { cn } from "@/lib/utils";
import { PORTFOLIO_CATEGORIES } from "@/data/portfolio";
import type { PortfolioCategory } from "@/types";

interface PortfolioFilterProps {
  active: PortfolioCategory | "semua";
  onChange: (value: PortfolioCategory | "semua") => void;
}

export function PortfolioFilter({ active, onChange }: PortfolioFilterProps) {
  return (
    <div
      className="flex flex-wrap justify-center gap-2"
      role="tablist"
      aria-label="Filter kategori portfolio"
    >
      {PORTFOLIO_CATEGORIES.map((category) => {
        const isActive = active === category.value;
        return (
          <button
            key={category.value}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(category.value)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              isActive
                ? "border-primary-600 bg-primary-600 text-white"
                : "hover:border-primary-300 hover:text-primary-700 border-neutral-200 bg-white text-neutral-600"
            )}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
