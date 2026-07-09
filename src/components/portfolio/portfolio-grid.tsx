"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioFilter } from "@/components/portfolio/portfolio-filter";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";
import type { PortfolioCategory, PortfolioItem } from "@/types";

export function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | "semua">(
    "semua"
  );

  const filteredItems = useMemo(() => {
    if (activeCategory === "semua") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  return (
    <div>
      <PortfolioFilter active={activeCategory} onChange={setActiveCategory} />

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <PortfolioCard item={item} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredItems.length === 0 && (
        <p className="mt-10 text-center text-sm text-neutral-500">
          Belum ada portfolio untuk kategori ini.
        </p>
      )}
    </div>
  );
}
