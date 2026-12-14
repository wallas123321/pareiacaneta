import { ShieldCheck } from "lucide-react";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Guarantee() {
  return (
    <Section tone="dark">
      <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-14">
        <Reveal className="flex justify-center">
          <div
            className="shadow-gold-glow flex size-48 flex-col items-center justify-center rounded-full border-4 border-dashed border-gold bg-night-deep text-center sm:size-56"
            role="img"
            aria-label="Selo: 7 dias de garantia"
          >
            <ShieldCheck className="size-7 text-gold" aria-hidden />
            <span className="text-gold-shine font-display text-7xl font-extrabold leading-none sm:text-8xl">
              7
            </span>
            <span className="font-display text-xs font-extrabold uppercase tracking-[0.18em] text-gold">
              dias de garantia
            </span>
          </div>
        </Reveal>
        <Reveal className="min-w-0 text-center md:text-left" delay={0.1}>
          <h2 className="text-[1.9rem] font-extrabold leading-tight sm:text-4xl">
            7 dias de garantia
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Leia, comece o Dia 1, veja o material por dentro. Se em até 7 dias você achar que não é
            para você, é só pedir o reembolso dentro da própria Eduzz. Você recebe 100% do valor de
            volta, sem perguntas.{" "}
            <strong className="text-foreground">O risco é todo nosso.</strong>
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
