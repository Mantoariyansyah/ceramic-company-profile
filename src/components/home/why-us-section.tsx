"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/common/section-container";
import { SectionTitle } from "@/components/common/section-title";
import { WHY_US_POINTS } from "@/data/why-us";

export function WhyUsSection() {
  return (
    <SectionContainer id="mengapa-kami">
      <SectionTitle
        eyebrow="Mengapa Memilih Kami"
        title="Detail Kecil yang Membuat Hasil Berbeda"
        description="Bukan sekadar memasang keramik — kami menjaga standar kerja di setiap tahap, dari pengukuran hingga serah terima."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {WHY_US_POINTS.map((point, index) => {
          const Icon = point.icon;
          return (
            <motion.div
              key={point.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="group rounded-xl border border-neutral-200 bg-white p-6 shadow-[var(--shadow-elegant)] transition-shadow hover:shadow-[var(--shadow-elegant-lg)]"
            >
              <div className="bg-primary-50 text-primary-600 group-hover:bg-primary-600 flex h-11 w-11 items-center justify-center rounded-lg transition-colors group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-4 text-lg font-semibold text-neutral-900">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                {point.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </SectionContainer>
  );
}
