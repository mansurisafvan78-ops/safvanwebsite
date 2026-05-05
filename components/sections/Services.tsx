import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { services } from "@/data/content";

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services + Skills"
      title="Everything needed to turn a first impression into a serious inquiry."
      description="A practical mix of product thinking, high-end design, and production-ready frontend development."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.title}>
            <service.icon className="mb-6 text-primary" size={30} aria-hidden="true" />
            <h3 className="text-2xl font-semibold text-secondary">{service.title}</h3>
            <p className="mt-4 text-base leading-7 text-muted">{service.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
