"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Section } from "@/components/layout/Section";
import { faqs } from "@/data/content";
import { cn } from "@/utils/cn";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Questions prospects usually ask before starting."
      description="Clear answers reduce friction, set expectations, and keep the path to contact simple."
    >
      <div className="mx-auto max-w-3xl divide-y divide-secondary/10 rounded-lg border border-secondary/10 bg-panel/70">
        {faqs.map((faq, index) => {
          const open = openIndex === index;

          return (
            <div key={faq.question}>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left text-xl font-semibold text-secondary transition hover:text-primary sm:px-7"
                aria-expanded={open}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setOpenIndex(open ? -1 : index)}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={cn("shrink-0 text-primary transition", open && "rotate-180")}
                  size={22}
                />
              </button>
              <div
                id={`faq-answer-${index}`}
                className={cn(
                  "grid transition-all duration-300",
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-6 text-base leading-8 text-muted sm:px-7">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
