import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { projects } from "@/data/content";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Case Studies"
      title="Project work shaped around clarity, credibility, and conversion."
      description="Selected examples of the kind of strategic, polished web experiences Safvan builds for modern brands and professionals."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.title} className="flex min-h-[310px] flex-col">
            <div className="mb-8 h-36 rounded-md border border-secondary/10 bg-[linear-gradient(135deg,rgba(201,153,107,0.18),rgba(237,233,230,0.04)),radial-gradient(circle_at_80%_20%,rgba(237,233,230,0.16),transparent_12rem)]" />
            <h3 className="text-2xl font-semibold text-secondary">{project.title}</h3>
            <p className="mt-4 flex-1 text-base leading-7 text-muted">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-md bg-primary/10 px-3 py-1 text-xs uppercase tracking-[0.12em] text-primary">
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href="#contact-form"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-primary transition hover:text-secondary"
              aria-label={`View project: ${project.title}`}
            >
              View Project <ArrowUpRight size={17} />
            </Link>
          </Card>
        ))}
      </div>
    </Section>
  );
}
