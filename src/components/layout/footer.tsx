import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube, ArrowUpRight } from "lucide-react";

import { FOOTER_COMPANY_LINKS, FOOTER_SERVICE_LINKS } from "@/data/nav";
import { CONTACT_INFO, SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-gradient-to-b from-neutral-950 via-neutral-950 to-neutral-900 text-neutral-300">
      {/* Background ornament - subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      
      {/* Glow orbs - dekoratif */}
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary-500/10 blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-primary-400/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="group flex items-center gap-3">
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 p-0.5 shadow-lg shadow-primary-500/20 transition-shadow group-hover:shadow-primary-500/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-950">
                  <Image
                    src="/images/logokramik.png"
                    alt="CeramicPro Logo"
                    width={40}
                    height={40}
                    className="h-9 w-auto object-contain brightness-0 invert"
                  />
                </div>
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Ceramic<span className="bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">Pro</span>
              </span>
            </Link>
            
            <p className="max-w-xs text-sm leading-relaxed text-neutral-400">
              {SITE_CONFIG.description}
            </p>

            {/* Social Icons dengan efek glass + hover glow */}
            <div className="flex items-center gap-2 pt-1">
              {[
                { href: CONTACT_INFO.socials.instagram, icon: Instagram, label: "Instagram" },
                { href: CONTACT_INFO.socials.facebook, icon: Facebook, label: "Facebook" },
                { href: CONTACT_INFO.socials.youtube, icon: Youtube, label: "Youtube" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="group relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-neutral-400 transition-all duration-300 hover:scale-110 hover:bg-primary-500/20 hover:text-primary-400 hover:shadow-lg hover:shadow-primary-500/20"
                >
                  <social.icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-medium text-neutral-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Service Links */}
          <div>
            <h3 className="font-display text-xs font-semibold tracking-widest text-white/60 uppercase">
              Layanan
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-primary-300"
                  >
                    <span className="relative">
                      {item.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gradient-to-r from-primary-400 to-primary-300 transition-all duration-300 group-hover:w-full" />
                    </span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-display text-xs font-semibold tracking-widest text-white/60 uppercase">
              Perusahaan
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-primary-300"
                  >
                    <span className="relative">
                      {item.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gradient-to-r from-primary-400 to-primary-300 transition-all duration-300 group-hover:w-full" />
                    </span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-xs font-semibold tracking-widest text-white/60 uppercase">
              Kontak
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="group flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-primary-400 transition-colors group-hover:bg-primary-500/20 group-hover:text-primary-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="text-neutral-400 group-hover:text-neutral-300">{CONTACT_INFO.address}</span>
              </li>
              <li className="group flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-primary-400 transition-colors group-hover:bg-primary-500/20 group-hover:text-primary-300">
                  <Phone className="h-4 w-4" />
                </span>
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="text-neutral-400 transition-colors hover:text-primary-300"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="group flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-primary-400 transition-colors group-hover:bg-primary-500/20 group-hover:text-primary-300">
                  <Mail className="h-4 w-4" />
                </span>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-neutral-400 transition-colors hover:text-primary-300"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="mt-2 text-xs text-neutral-500/70">{CONTACT_INFO.operationalHours}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar - dengan gradien border dan efek premium */}
        <div className="relative mt-14">
          <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
          <div className="flex flex-col items-center justify-between gap-4 pt-7 text-xs text-neutral-500 sm:flex-row">
            <p>
              © {year} {SITE_CONFIG.name}. <span className="text-neutral-600">Seluruh hak cipta dilindungi.</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary-500/40" />
              Dibangun dengan presisi, seperti nat keramik terbaik
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary-500/40" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}