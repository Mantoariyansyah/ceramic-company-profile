"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

interface StatCardProps {
  label: string;
  value: number;
  suffix?: string;
  icon: React.ReactNode;
  index: number;
}

export function StatCard({ label, value, suffix, icon, index }: StatCardProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm"
    >
      <div className="bg-primary-500/20 text-primary-300 flex h-11 w-11 items-center justify-center rounded-lg">
        {icon}
      </div>
      <p
        ref={ref}
        className="font-mono text-3xl font-bold text-white tabular-nums sm:text-4xl"
      >
        {displayValue.toLocaleString("id-ID")}
        {suffix}
      </p>
      <p className="text-sm text-neutral-300">{label}</p>
    </motion.div>
  );
}
