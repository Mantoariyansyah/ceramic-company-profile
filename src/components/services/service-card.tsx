import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/types";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: Service;
  className?: string;
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <Link
      href={`/layanan/${service.slug}`}
      className={cn(
        "group flex flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-[var(--shadow-elegant)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant-lg)]",
        className
      )}
    >
      <div className="bg-primary-50 text-primary-600 group-hover:bg-primary-600 flex h-12 w-12 items-center justify-center rounded-lg transition-colors group-hover:text-white">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="font-display mt-5 text-lg font-semibold text-neutral-900">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-500">
        {service.shortDescription}
      </p>
      <span className="text-primary-700 mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
        Selengkapnya
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
