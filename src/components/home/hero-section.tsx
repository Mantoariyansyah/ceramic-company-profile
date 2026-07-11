"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CONTACT_INFO, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/constants";
import { formatPhoneForWhatsApp } from "@/lib/utils";

// Urutan kemunculan ubin — proses pemasangan bertahap
const TILE_ORDER = [0, 1, 4, 5, 2, 3, 8, 9, 6, 7, 10, 11];

// Gambar ubin asli (ganti dengan koleksi tile Anda)
const TILE_IMAGES = [
  "https://images.unsplash.com/photo-1618220179428-22790b461013?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1618220179428-22790b461013?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1618220179428-22790b461013?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1618220179428-22790b461013?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop",
];

export function HeroSection() {
  const waHref = `https://wa.me/${formatPhoneForWhatsApp(CONTACT_INFO.whatsapp)}?text=${encodeURIComponent(
    WHATSAPP_DEFAULT_MESSAGE
  )}`;

  return (
    <section className="relative overflow-hidden bg-neutral-950">
      {/* Background halus dengan tekstur tile */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&q=80')] bg-cover bg-center opacity-5 blur-sm" />
      <div className="bg-tile-grid-dark absolute inset-0 opacity-40" aria-hidden="true" />
      
      {/* Efek glow redup */}
      <div
        className="bg-primary-600/15 absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
        {/* KONTEN KIRI — ukuran lebih kecil */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold text-primary-300 backdrop-blur-sm">
            <ShieldCheck className="h-3 w-3" />
            Bergaransi Resmi 2 Tahun
          </div>

          {/* Judul lebih kecil */}
          <h1 className="font-display mt-4 text-3xl leading-[1.15] font-bold tracking-tight text-balance text-white sm:text-4xl lg:text-[2.6rem]">
            Setiap Ubin, Terpasang <span className="text-primary-400">Presisi.</span>{" "}
            Setiap Nat, Rapi Sempurna.
          </h1>

          {/* Deskripsi ringkas */}
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-balance text-neutral-300 sm:text-base">
            Pemasangan, perbaikan, bongkar, nat, dan waterproofing keramik untuk rumah,
            kontraktor, developer & properti — tim bersertifikat dengan waterpass laser.
          </p>

          {/* Tombol ukuran sedang */}
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Button asChild size="default" className="text-sm shadow-lg shadow-primary-500/20">
              <a href={waHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                Konsultasi via WhatsApp
              </a>
            </Button>
            <Button asChild size="default" variant="secondary" className="text-sm">
              <Link href="/portfolio">
                Lihat Portfolio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Social proof lebih padat */}
          <div className="mt-7 flex items-center gap-4 border-t border-white/10 pt-5">
            <div className="flex -space-x-2.5">
              {[
                "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=100&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop",
              ].map((src) => (
                <Image
                  key={src}
                  src={src}
                  alt=""
                  width={28}
                  height={28}
                  className="rounded-full border-2 border-neutral-950 object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" />
                ))}
              </div>
              <p className="mt-0.5 text-[10px] text-neutral-400">
                Dipercaya 980+ klien di Jabodetabek
              </p>
            </div>
          </div>
        </motion.div>

        {/* GRID UBIN DENGAN GAMBAR ASLI — ukuran lebih kecil */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="relative mx-auto aspect-[4/3] w-full max-w-sm"
        >
          <div className="grid h-full grid-cols-4 grid-rows-3 gap-1.5 rounded-xl border border-white/10 bg-white/5 p-1.5 backdrop-blur-sm shadow-2xl">
            {TILE_ORDER.map((originalIndex, order) => (
              <motion.div
                key={originalIndex}
                initial={{ opacity: 0, scale: 0.7, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.2 + order * 0.05,
                  ease: "easeOut",
                }}
                className="relative overflow-hidden rounded-md shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <Image
                  src={TILE_IMAGES[originalIndex % TILE_IMAGES.length]}
                  alt={`Tile ${order + 1}`}
                  width={160}
                  height={160}
                  className="h-full w-full object-cover"
                />
                {/* Efek glossy halus saat hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                {/* Garis nat tipis */}
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-md" />
              </motion.div>
            ))}
          </div>

          {/* Badge toleransi — lebih kecil */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.4 }}
            className="absolute -bottom-3 -left-3 rounded-xl border border-white/20 bg-white/90 px-3 py-2 shadow-xl backdrop-blur-md"
          >
            <div className="flex items-center gap-2.5">
              <div className="relative h-9 w-9 overflow-hidden rounded-lg shadow-sm">
                <Image
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop"
                  alt="Tile sample"
                  width={36}
                  height={36}
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-mono text-sm font-bold text-primary-700">±0.5mm</p>
                <p className="text-[10px] text-neutral-500">Toleransi kerataan</p>
              </div>
            </div>
          </motion.div>

          {/* Badge "Real Tile" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.35 }}
            className="absolute -top-2 -right-2 rounded-full bg-primary-500 px-2.5 py-1 text-[9px] font-bold text-white shadow-lg shadow-primary-500/30"
          >
            Real Tile
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}