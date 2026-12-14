import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export interface SectionProps extends ComponentProps<"section"> {
  tone?: "light" | "dark";
}

export function Section({ tone = "light", className, children, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden px-5 py-16 sm:px-8 sm:py-24",
        tone === "dark" ? "dark bg-night-radial text-foreground" : "bg-background text-foreground",
        className,
      )}
      {...props}
    >
      <div className="relative mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function SectionHeading({ eyebrow, title, children, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("mx-auto max-w-3xl text-center", className)}>
      {eyebrow ? (
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-brand">{eyebrow}</p>
      ) : null}
      <h2 className="text-[1.7rem] font-extrabold leading-tight sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {children ? (
        <div className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {children}
        </div>
      ) : null}
    </Reveal>
  );
}
