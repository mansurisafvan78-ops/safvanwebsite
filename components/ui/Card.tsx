import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "surface rounded-lg p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/45",
        className,
      )}
    >
      {children}
    </div>
  );
}
