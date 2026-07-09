import Link from "next/link";
import { Facebook, Grid3x3, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";

import { FOOTER_COMPANY_LINKS, FOOTER_SERVICE_LINKS } from "@/data/nav";
import { CONTACT_INFO, SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-tile-grid-dark border-t border-neutral-200 bg-neutral-950 text-neutral-300">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="bg-primary-600 flex h-9 w-9 items-center justify-center rounded-lg text-white">
                <Grid3x3 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-bold text-white">
                Ceramic<span className="text-primary-400">Pro</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-400">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={CONTACT_INFO.socials.instagram}
                aria-label="Instagram CeramicPro"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={CONTACT_INFO.socials.facebook}
                aria-label="Facebook CeramicPro"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={CONTACT_INFO.socials.youtube}
                aria-label="Youtube CeramicPro"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              Layanan
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-primary-300 text-sm text-neutral-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              Perusahaan
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-primary-300 text-sm text-neutral-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              Kontak
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="text-primary-400 mt-0.5 h-4 w-4 shrink-0" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="text-primary-400 h-4 w-4 shrink-0" />
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="hover:text-primary-300"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="text-primary-400 h-4 w-4 shrink-0" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-primary-300"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="pt-1 text-neutral-500">{CONTACT_INFO.operationalHours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>
            © {year} {SITE_CONFIG.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>Dibangun dengan presisi, seperti nat keramik terbaik.</p>
        </div>
      </div>
    </footer>
  );
}
