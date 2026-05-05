import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/sections/ContactForm";

export function FinalCTA() {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="section-shell">
        <div className="surface overflow-hidden rounded-lg p-7 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:items-start">
            <div>
              <p className="eyebrow mb-4">Limited Build Slots</p>
              <h2 className="max-w-3xl text-4xl font-semibold leading-tight text-secondary sm:text-5xl">
                Ready to turn your portfolio into a high-converting first impression?
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
                Let us shape the message, design the experience, and build a fast website that
                makes the next conversation easier to win.
              </p>
              <p className="mt-5 text-base leading-7 text-secondary/72">
                Form submissions are delivered directly to safvanmansuri64@gmail.com.
              </p>
              <div className="mt-7">
                <Button href="#projects" variant="secondary">
                  See Work <ArrowUpRight size={17} />
                </Button>
              </div>
            </div>
            <div
              id="contact-form"
              className="scroll-mt-28 rounded-lg border border-secondary/10 bg-background/45 p-5 sm:p-6"
            >
              <h3 className="mb-5 text-2xl font-semibold text-secondary">Start a Project</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
