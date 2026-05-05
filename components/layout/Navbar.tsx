"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems } from "@/data/content";
import { cn } from "@/utils/cn";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = navItems.map((item) => item.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActive(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-secondary/10 bg-background/78 backdrop-blur-xl">
      <nav
        className="section-shell flex h-20 items-center justify-between"
        aria-label="Primary navigation"
      >
        <Link href="#home" className="group flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-md bg-primary text-base font-bold text-background transition group-hover:scale-105">
            SM
          </span>
          <span className="text-lg font-semibold uppercase tracking-[0.16em] text-secondary">
            Safvan
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium uppercase tracking-[0.14em] text-secondary/70 transition hover:text-primary",
                active === item.href && "text-primary",
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Button href="#contact-form" className="h-11 px-5">
            Hire Me
          </Button>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-md border border-secondary/15 text-secondary md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-secondary/10 bg-background md:hidden">
          <div className="section-shell flex flex-col gap-3 py-5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-3 text-base font-medium uppercase tracking-[0.14em] text-secondary/80 transition hover:bg-secondary/5 hover:text-primary"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button href="#contact-form" className="mt-2 w-full" onClick={() => setOpen(false)}>
              Hire Me
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
