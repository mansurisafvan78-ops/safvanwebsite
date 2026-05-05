import { Section } from "@/components/layout/Section";
import { stats, trustSignals } from "@/data/content";

export function SocialProof() {
  return (
    <Section id="proof" className="py-12 sm:py-16" headerClassName="sr-only" title="Social proof">
      <div className="surface rounded-lg p-6 md:p-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="border-b border-secondary/10 pb-5 lg:border-b-0 lg:border-r lg:pb-0 last:border-0">
              <p className="text-4xl font-semibold text-primary">{stat.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.14em] text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3 border-t border-secondary/10 pt-6">
          {trustSignals.map((signal) => (
            <span
              key={signal}
              className="rounded-md border border-secondary/10 bg-secondary/[0.03] px-4 py-2 text-sm uppercase tracking-[0.14em] text-secondary/72"
            >
              {signal}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
