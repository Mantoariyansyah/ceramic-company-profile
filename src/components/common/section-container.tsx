import { cn } from "@/lib/utils";

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: "section" | "div";
  id?: string;
}

export function SectionContainer({
  children,
  className,
  as: Comp = "section",
  id,
}: SectionContainerProps) {
  return (
    <Comp id={id} className={cn("py-16 md:py-24", className)}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">{children}</div>
    </Comp>
  );
}
