import { TrendingDown, TrendingUp } from "lucide-react";
import { Countdown } from "./countdown";
import { CTA_SEM_ENGORDAR, CtaButton } from "./cta-button";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

export function Closing() {
  return (
    <Section tone="dark" className="bg-night-radial-b">
      <SectionHeading title="Daqui a 30 dias você vai estar em um de dois lugares." />

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Reveal className="h-full">
          <div className="glass h-full rounded-3xl border-coral/50 p-6 sm:p-8">
            <p className="inline-flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-widest text-coral">
              <TrendingDown className="size-5" aria-hidden />
              Sem plano
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              A fome comandando, a balança subindo devagar, a sensação de ter jogado dinheiro fora.
            </p>
          </div>
        </Reveal>
        <Reveal className="h-full" delay={0.1}>
          <div className="glass shadow-teal-glow h-full rounded-3xl border-teal/60 p-6 sm:p-8">
            <p className="inline-flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-widest text-brand">
              <TrendingUp className="size-5" aria-hidden />
              Com o plano
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              Sabendo diferenciar fome de vontade, com o prato certo, mais forte e com a sua faixa
              segura definida.
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-14 flex max-w-2xl flex-col items-center text-center">
        <p className="font-display text-2xl font-extrabold leading-snug sm:text-4xl">
          A caneta te deu o resultado.{" "}
          <span className="text-gold-shine">Agora é você que mantém.</span>
        </p>
        <Countdown className="mt-9" caption="O preço de lançamento termina em" />
        <CtaButton label={CTA_SEM_ENGORDAR} size="xl" className="mt-8 sm:w-auto sm:px-12" />
        <p className="mt-4 text-sm text-muted-foreground">
          Acesso imediato · PDF no celular · Garantia de 7 dias
        </p>
      </Reveal>
    </Section>
  );
}
