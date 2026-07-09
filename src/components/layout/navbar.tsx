"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Grid3x3, Menu, Phone, X } from "lucide-react";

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
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        isScrolled
          ? "border-neutral-200 bg-white/90 shadow-sm backdrop-blur-md"
          : "border-transparent bg-white"
      )}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-10"
      >
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="CeramicPro - Beranda"
        >
          <span className="bg-primary-600 flex h-9 w-9 items-center justify-center rounded-lg text-white">
            <Grid3x3 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-neutral-900">
            Ceramic<span className="text-primary-600">Pro</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {MAIN_NAV.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary-50 text-primary-700"
                      : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${CONTACT_INFO.phoneRaw}`}
            className="hover:text-primary-700 flex items-center gap-2 text-sm font-semibold text-neutral-700"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {CONTACT_INFO.phone}
          </a>
          <Button asChild>
            <Link href="/hubungi-kami">Konsultasi Gratis</Link>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-neutral-700 hover:bg-neutral-100 lg:hidden"
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-neutral-200 bg-white lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block rounded-lg px-3.5 py-2.5 text-sm font-medium",
                      pathname === item.href
                        ? "bg-primary-50 text-primary-700"
                        : "text-neutral-700 hover:bg-neutral-100"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 border-t border-neutral-100 px-5 py-4">
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="flex items-center gap-2 text-sm font-semibold text-neutral-700"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {CONTACT_INFO.phone}
              </a>
              <Button asChild className="w-full">
                <Link href="/hubungi-kami">Konsultasi Gratis</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
