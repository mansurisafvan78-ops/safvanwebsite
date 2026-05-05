import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/utils/cn";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
} & ComponentPropsWithoutRef<"button">;

const variants = {
  primary:
    "bg-primary text-background shadow-[0_12px_38px_rgba(201,153,107,0.25)] hover:bg-[#d8aa7d]",
  secondary:
    "border border-secondary/15 bg-secondary/5 text-secondary hover:border-primary/60 hover:text-primary",
  ghost: "text-secondary/80 hover:text-primary",
};

export function Button({
  href,
  variant = "primary",
  children,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex h-12 items-center justify-center rounded-md px-6 text-sm font-semibold uppercase tracking-[0.12em] transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={props["aria-label"]}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
