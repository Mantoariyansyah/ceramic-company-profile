import { cn } from "@/lib/utils";

/**
 * Signature visual: garis nat (grout line) antar-ubin keramik.
 * Dipakai sebagai divider tipis di antara section untuk menegaskan
 * identitas bisnis (presisi & kerapian nat) tanpa jadi dekorasi berlebihan.
 */
export function GroutDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative mx-auto h-px w-full max-w-7xl px-5 sm:px-8 lg:px-10",
        className
      )}
    >
      <div className="grout-divider" aria-hidden="true" />
    </div>
  );
}
