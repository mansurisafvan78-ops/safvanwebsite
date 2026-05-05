import { Quote } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { testimonials } from "@/data/content";

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title="A polished process clients can trust from strategy to launch."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.name}>
            <Quote className="mb-6 text-primary" size={28} />
            <blockquote className="text-xl leading-8 text-secondary/86">
              "{testimonial.quote}"
            </blockquote>
            <div className="mt-7 border-t border-secondary/10 pt-5">
              <p className="font-semibold text-secondary">{testimonial.name}</p>
              <p className="mt-1 text-sm uppercase tracking-[0.12em] text-muted">
                {testimonial.role}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
