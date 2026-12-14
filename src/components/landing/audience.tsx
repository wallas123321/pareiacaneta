import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { FOR_WHOM, NOT_FOR_WHOM } from "./content";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

interface ColumnProps {
  title: string;
  items: readonly string[];
  positive: boolean;
}

function Column({ title, items, positive }: ColumnProps) {
  const Icon = positive ? Check : X;

  return (
    <div
      className={cn(
        "h-full rounded-3xl border-t-4 bg-card p-6 shadow-soft sm:p-8",
        positive ? "border-t-primary" : "border-t-coral",
      )}
    >
      <h3 className="text-2xl font-extrabold">{title}</h3>
      <ul className="mt-6 flex flex-col gap-4">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-base leading-relaxed">
            <span
              className={cn(
                "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-night-deep",
                positive ? "bg-primary" : "bg-coral",
              )}
            >
              <Icon className="size-4" strokeWidth={3} aria-hidden />
            </span>
            <span className="min-w-0">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Audience() {
  return (
    <Section className="pt-0 sm:pt-0">
      <SectionHeading title="Para quem é (e para quem não é)" />
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Reveal className="h-full">
          <Column title="É para" items={FOR_WHOM} positive />
        </Reveal>
        <Reveal className="h-full" delay={0.1}>
          <Column title="Não é para" items={NOT_FOR_WHOM} positive={false} />
        </Reveal>
      </div>
    </Section>
  );
}
