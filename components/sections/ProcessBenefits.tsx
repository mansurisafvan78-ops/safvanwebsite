import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { benefits, process } from "@/data/content";

export function ProcessBenefits() {
  return (
    <>
      <Section
        id="process"
        eyebrow="How It Works"
        title="A simple workflow that keeps the project focused and moving."
      >
        <div className="grid gap-4 lg:grid-cols-4">
          {process.map((step, index) => (
            <Card key={step.title}>
              <div className="mb-6 flex items-center justify-between">
                <step.icon className="text-primary" size={28} />
                <span className="text-sm uppercase tracking-[0.14em] text-muted">
                  0{index + 1}
                </span>
              </div>
              <h3 className="text-2xl font-semibold text-secondary">{step.title}</h3>
              <p className="mt-4 text-base leading-7 text-muted">{step.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="benefits"
        eyebrow="Client Benefits"
        title="What changes when your portfolio finally works like a sales asset."
        className="pt-0"
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <Card key={benefit.title}>
              <benefit.icon className="mb-6 text-primary" size={30} />
              <h3 className="text-2xl font-semibold text-secondary">{benefit.title}</h3>
              <p className="mt-4 text-base leading-7 text-muted">{benefit.description}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
