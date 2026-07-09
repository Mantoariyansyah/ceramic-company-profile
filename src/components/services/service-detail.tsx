import { Check } from "lucide-react";
import type { Service } from "@/types";

export function ServiceDetail({ service }: { service: Service }) {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
      <div className="overflow-hidden rounded-2xl border border-neutral-200 shadow-[var(--shadow-elegant)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={service.image}
          alt={`Contoh hasil pekerjaan ${service.title}`}
          className="aspect-[4/3] w-full object-cover"
        />
      </div>

      <div>
        <p className="text-base leading-relaxed text-neutral-600">
          {service.description}
        </p>

        <ul className="mt-6 space-y-3">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-neutral-700">
              <span className="bg-primary-50 text-primary-600 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                <Check className="h-3.5 w-3.5" />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        {service.priceStartFrom && (
          <div className="border-primary-100 bg-primary-50 mt-7 inline-flex flex-col rounded-xl border px-5 py-4">
            <span className="text-primary-600 text-xs font-semibold tracking-wide uppercase">
              Estimasi Harga
            </span>
            <span className="text-primary-800 mt-1 font-mono text-xl font-bold">
              {service.priceStartFrom}
            </span>
            <span className="text-primary-700/80 mt-1 text-xs">
              Harga final tergantung hasil survei lokasi
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
