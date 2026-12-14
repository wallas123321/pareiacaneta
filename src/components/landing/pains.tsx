import { UserRound } from "lucide-react";
import { PAINS } from "./content";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

export function Pains() {
  return (
    <Section>
      <SectionHeading title="Você se reconhece em alguma dessas frases?" />

      <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PAINS.map((pain, index) => (
          <li key={pain}>
            <Reveal delay={(index % 3) * 0.08} className="flex h-full items-start gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                <UserRound className="size-5" aria-hidden />
              </span>
              <blockquote className="relative min-w-0 flex-1 rounded-3xl rounded-tl-md bg-card p-5 text-base leading-relaxed text-card-foreground shadow-soft">
                “{pain}”
              </blockquote>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mx-auto mt-10 max-w-2xl text-center">
        <p className="text-xs text-muted-foreground">
          Frases que se repetem nos comentários de vídeos sobre canetas emagrecedoras.
        </p>
        <p className="mt-6 font-display text-xl font-bold leading-snug sm:text-2xl">
          Se você se viu em pelo menos uma,{" "}
          <span className="text-brand">este plano foi feito para você.</span>
        </p>
      </Reveal>
    </Section>
  );
}
