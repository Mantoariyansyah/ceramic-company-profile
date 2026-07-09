"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CONTACT_INFO, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/constants";
import { formatPhoneForWhatsApp } from "@/lib/utils";

// Urutan kemunculan ubin pada grid 4x3 — meniru proses pemasangan
// sesungguhnya: dari satu sudut acuan, lalu menyebar rapi ke seluruh bidang.
const TILE_ORDER = [0, 1, 4, 5, 2, 3, 8, 9, 6, 7, 10, 11];

export function HeroSection() {
  const waHref = `https://wa.me/${formatPhoneForWhatsApp(CONTACT_INFO.whatsapp)}?text=${encodeURIComponent(
    WHATSAPP_DEFAULT_MESSAGE
  )}`;

  return (
    <section className="relative overflow-hidden bg-neutral-950">
      <div className="bg-tile-grid-dark absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="bg-primary-600/20 absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-primary-300 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold">
            <ShieldCheck className="h-3.5 w-3.5" />
            Bergaransi Resmi hingga 2 Tahun
          </div>

          <h1 className="font-display mt-6 text-4xl leading-[1.1] font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-[3.25rem]">
            Setiap Ubin, Terpasang <span className="text-primary-400">Presisi.</span>{" "}
            Setiap Nat, Rapi Sempurna.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-balance text-neutral-300 sm:text-lg">
            Melayani pemasangan, perbaikan, bongkar, nat, dan waterproofing keramik untuk
            rumah tinggal, kontraktor, developer, dan perusahaan properti — dikerjakan tim
            bersertifikat dengan waterpass laser.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href={waHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                Konsultasi via WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/portfolio">
                Lihat Portfolio
                <ArrowRight />
              </Link>
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-6 border-t border-white/10 pt-6">
            <div className="flex -space-x-3">
              {[
                "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=100&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop",
              ].map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt=""
                  className="h-9 w-9 rounded-full border-2 border-neutral-950 object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-xs text-neutral-400">
                Dipercaya 980+ klien di Jabodetabek
              </p>
            </div>
          </div>
        </motion.div>

        {/* Signature: grid ubin yang menyusun diri, merepresentasikan proses pemasangan */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mx-auto aspect-[4/3] w-full max-w-lg"
        >
          <div className="grid h-full grid-cols-4 grid-rows-3 gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-2.5 shadow-[var(--shadow-elegant-lg)]">
            {TILE_ORDER.map((originalIndex, order) => (
              <motion.div
                key={originalIndex}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 0.5 + order * 0.07,
                  ease: "easeOut",
                }}
                className={
                  originalIndex % 5 === 0
                    ? "bg-primary-600 rounded-lg"
                    : "rounded-lg bg-neutral-200"
                }
              />
            ))}
          </div>
          <div className="absolute -bottom-5 -left-5 rounded-xl border border-neutral-200 bg-white px-4 py-3 shadow-[var(--shadow-elegant-lg)]">
            <p className="text-primary-700 font-mono text-lg font-bold">±0.5mm</p>
            <p className="text-[11px] text-neutral-500">Toleransi kerataan</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
