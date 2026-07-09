import { MapPin } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";

/**
 * Placeholder Google Maps — frontend only.
 * Saat backend/API key tersedia, ganti src di bawah ini dengan
 * Google Maps Embed API resmi:
 * https://www.google.com/maps/embed/v1/place?key=API_KEY&q=QUERY
 */
export function MapPlaceholder() {
  const encodedQuery = encodeURIComponent(CONTACT_INFO.mapEmbedQuery);

  return (
    <div className="relative overflow-hidden rounded-xl border border-neutral-200 shadow-[var(--shadow-elegant)]">
      <iframe
        title="Lokasi CeramicPro Indonesia"
        src={`https://maps.google.com/maps?q=${encodedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
        className="h-80 w-full grayscale-[15%] sm:h-96"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-white/95 px-3.5 py-2.5 shadow-[var(--shadow-elegant)]">
        <MapPin className="text-primary-600 h-4 w-4" />
        <span className="text-xs font-medium text-neutral-700">
          {CONTACT_INFO.address}
        </span>
      </div>
    </div>
  );
}
