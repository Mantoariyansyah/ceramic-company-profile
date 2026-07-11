"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image"; // tambahkan import
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react"; // hapus Grid3x3

import { Button } from "@/components/ui/button";
import { MAIN_NAV } from "@/data/nav";
import { CONTACT_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-500",
        isScrolled
          ? "border-b border-white/10 bg-white/80 shadow-lg backdrop-blur-xl supports-[backdrop-filter]:bg-white/70"
          : "border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-10"
      >
        {/* Logo dengan gambar */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 transition-transform hover:scale-[1.02]"
          aria-label="CeramicPro - Beranda"
        >
          <Image
            src="/images/logokramik.png"
            alt="CeramicPro Logo"
            width={40}
            height={40}
            className="h-14 w-auto object-contain"
            priority
          />
          <span className="font-display text-xl font-bold tracking-tight text-neutral-900">
            Ceramic<span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">Pro</span>
          </span>
        </Link>

        {/* Desktop Navigation - dengan underline sliding */}
        <ul className="hidden items-center gap-1 lg:flex">
          {MAIN_NAV.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href} className="relative">
                <Link
                  href={item.href}
                  className={cn(
                    "relative rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-300",
                    isActive
                      ? "text-primary-700"
                      : "text-neutral-600 hover:text-neutral-900"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-indicator"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-primary-500 to-primary-300"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  {!isActive && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 scale-x-0 rounded-full bg-neutral-300 transition-transform duration-300 group-hover:scale-x-100" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop Right - Tombol dengan efek glow */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${CONTACT_INFO.phoneRaw}`}
            className="group flex items-center gap-2 text-sm font-semibold text-neutral-700 transition-colors hover:text-primary-600"
          >
            <Phone className="h-4 w-4 transition-transform group-hover:scale-110 group-hover:text-primary-500" aria-hidden="true" />
            <span className="hidden xl:inline">{CONTACT_INFO.phone}</span>
          </a>
          <Button
            asChild
            className="relative overflow-hidden bg-gradient-to-r from-primary-600 to-primary-500 px-6 shadow-md shadow-primary-500/25 transition-all hover:scale-[1.02] hover:shadow-primary-500/40 active:scale-95"
          >
            <Link href="/hubungi-kami">
              <span className="relative z-10">Konsultasi Gratis</span>
              <span className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-neutral-700 transition-colors hover:bg-neutral-100/80 hover:text-primary-600 lg:hidden"
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isOpen}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="h-5 w-5" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="h-5 w-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </nav>

      {/* Mobile Menu - dengan glassmorphism dan animasi lebih halus */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: -8 }}
            animate={{ height: "auto", opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-white/90 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80 lg:hidden"
          >
            <div className="space-y-1 px-5 py-5">
              {MAIN_NAV.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                      pathname === item.href
                        ? "bg-gradient-to-r from-primary-50 to-primary-100/50 text-primary-700 shadow-sm"
                        : "text-neutral-700 hover:bg-neutral-100/80 hover:text-neutral-900"
                    )}
                  >
                    {item.label}
                    {pathname === item.href && (
                      <motion.span
                        layoutId="mobile-indicator"
                        className="ml-auto h-1.5 w-1.5 rounded-full bg-primary-500"
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="flex flex-col gap-3 border-t border-neutral-100/60 px-5 py-5">
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 rounded-xl bg-neutral-50/80 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-primary-50 hover:text-primary-600"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {CONTACT_INFO.phone}
              </a>
              <Button
                asChild
                className="w-full bg-gradient-to-r from-primary-600 to-primary-500 shadow-md shadow-primary-500/25 transition-all hover:scale-[1.02] hover:shadow-primary-500/40 active:scale-95"
              >
                <Link href="/hubungi-kami">Konsultasi Gratis</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}