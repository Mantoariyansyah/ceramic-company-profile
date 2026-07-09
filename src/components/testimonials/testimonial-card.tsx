import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/types";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-[var(--shadow-elegant)]">
      <Quote className="text-primary-200 h-7 w-7" aria-hidden="true" />
      <div className="mt-3 flex items-center gap-1 text-amber-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < testimonial.rating ? "fill-current" : "fill-none text-neutral-200"}`}
          />
        ))}
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-neutral-600">
        &ldquo;{testimonial.content}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3 border-t border-neutral-100 pt-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="h-10 w-10 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-neutral-900">{testimonial.name}</p>
          <p className="text-xs text-neutral-500">
            {testimonial.role}
            {testimonial.company ? ` · ${testimonial.company}` : ""}
          </p>
        </div>
      </div>
    </div>
  );
}
