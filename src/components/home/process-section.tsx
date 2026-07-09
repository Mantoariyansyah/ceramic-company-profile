"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/common/section-container";
import { SectionTitle } from "@/components/common/section-title";
import { PROCESS_STEPS } from "@/data/process";

export function ProcessSection() {
  return (
    <SectionContainer id="cara-kerja">
      <SectionTitle
        eyebrow="Cara Kerja"
        title="Proses yang Jelas, dari Survei hingga Garansi"
        description="Empat tahap kerja yang konsisten kami terapkan di setiap proyek, besar maupun kecil."
      />

      <div className="relative mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div
          className="absolute top-6 right-0 left-0 hidden h-px bg-neutral-200 lg:block"
          aria-hidden="true"
        />
        {PROCESS_STEPS.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="relative flex flex-col items-start"
            >
              <div className="bg-primary-600 relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-white shadow-[var(--shadow-elegant)]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="text-primary-600 mt-4 font-mono text-xs font-bold">
                LANGKAH {String(step.step).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-1.5 text-base font-semibold text-neutral-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                {step.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </SectionContainer>
  );
}
