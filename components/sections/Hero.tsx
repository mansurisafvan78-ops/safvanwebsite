import { ArrowDownRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { stats } from "@/data/content";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden py-16 sm:py-20 lg:py-28">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="fade-up">
          <p className="eyebrow mb-5">Premium Portfolio + Conversion Design</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] text-secondary sm:text-6xl lg:text-7xl">
            Safvan Mansuri builds digital experiences that look premium and convert clearly.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-muted">
            I design and develop fast, elegant websites for professionals and brands that need
            stronger positioning, better trust, and more qualified inquiries.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href="#projects">View My Work</Button>
            <Button href="#contact-form" variant="secondary">
              Contact Me
            </Button>
          </div>
          <div className="mt-9 grid gap-3 text-secondary/80 sm:grid-cols-3">
            {["Conversion-first copy", "Responsive Next.js builds", "SEO-ready structure"].map(
              (item) => (
                <div key={item} className="flex items-center gap-2 text-sm uppercase tracking-[0.1em]">
                  <CheckCircle2 size={17} className="text-primary" />
                  <span>{item}</span>
                </div>
              ),
            )}
          </div>
        </div>

        <div className="relative fade-up lg:justify-self-end" style={{ animationDelay: "120ms" }}>
          <div className="surface relative overflow-hidden rounded-lg p-6">
            <div className="absolute right-0 top-0 h-36 w-36 bg-primary/15 blur-3xl" />
            <div className="relative aspect-[4/5] rounded-md border border-secondary/10 bg-[linear-gradient(145deg,rgba(237,233,230,0.08),rgba(201,153,107,0.16)),radial-gradient(circle_at_20%_20%,rgba(201,153,107,0.42),transparent_18rem)] p-5">
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="rounded-md border border-secondary/15 px-3 py-2 text-sm uppercase tracking-[0.14em] text-secondary/80">
                    Available
                  </span>
                  <ArrowDownRight className="text-primary" size={26} />
                </div>
                <div>
                  <p className="text-8xl font-semibold leading-none text-secondary/95">SM</p>
                  <p className="mt-5 max-w-sm text-xl leading-8 text-secondary/72">
                    Strategy, interface design, and frontend engineering in one sharp delivery
                    system.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            {stats.slice(0, 4).map((stat) => (
              <div key={stat.label} className="rounded-lg border border-secondary/10 bg-secondary/[0.03] p-4">
                <p className="text-3xl font-semibold text-primary">{stat.value}</p>
                <p className="mt-1 text-sm uppercase tracking-[0.12em] text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
