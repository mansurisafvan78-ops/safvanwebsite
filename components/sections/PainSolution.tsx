import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { painPoints } from "@/data/content";

export function PainSolution() {
  return (
    <>
      <Section
        id="problems"
        eyebrow="The Problem"
        title="Most portfolio sites look fine, but they leave buyers unsure."
        description="When the story is unclear, visitors hesitate. They scan, compare, and leave before they understand why you are the right choice."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {painPoints.map((point) => (
            <Card key={point}>
              <AlertCircle className="mb-5 text-primary" size={28} />
              <p className="text-xl leading-8 text-secondary/86">{point}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="solution"
        eyebrow="The Solution"
        title="A premium website that makes your value obvious and your next step easy."
        description="Safvan combines persuasive structure, refined UI, and clean Next.js development so visitors see proof, understand the offer, and know exactly how to move forward."
        className="pt-0"
      >
        <div className="surface grid gap-8 rounded-lg p-6 md:grid-cols-3 md:p-8">
          {[
            "Clarify the message so your strongest value lands fast.",
            "Design trust signals that make expertise feel immediate.",
            "Build a fast, responsive page that guides visitors to action.",
          ].map((item) => (
            <div key={item} className="flex gap-4">
              <CheckCircle2 className="mt-1 shrink-0 text-primary" size={24} />
              <p className="text-lg leading-8 text-secondary/82">{item}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
