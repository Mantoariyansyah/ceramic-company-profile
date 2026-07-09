import { SectionContainer } from "@/components/common/section-container";
import { StatCard } from "@/components/common/stat-card";
import { COMPANY_STATS } from "@/data/stats";

export function StatsSection() {
  return (
    <div className="bg-tile-grid-dark bg-neutral-950">
      <SectionContainer className="py-14 md:py-16" as="div">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {COMPANY_STATS.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <StatCard
                key={stat.id}
                label={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                icon={<Icon className="h-5 w-5" aria-hidden="true" />}
                index={index}
              />
            );
          })}
        </div>
      </SectionContainer>
    </div>
  );
}
