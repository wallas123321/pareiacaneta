import { STUDIES } from "./content";
import { CountUp } from "./count-up";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

export function Studies() {
  return (
    <Section tone="dark">
      <SectionHeading
        eyebrow="Ciência, não achismo"
        title="O que os estudos mostram (e quase ninguém conta)"
      />

      <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {STUDIES.map((stat, index) => (
          <li key={stat.text}>
            <Reveal delay={index * 0.1} className="glass h-full rounded-3xl p-7 text-center">
              <CountUp
                value={stat.value}
                suffix={stat.suffix}
                className="text-gold-shine block font-display text-7xl font-extrabold tabular-nums sm:text-8xl"
              />
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">{stat.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mx-auto mt-12 max-w-3xl text-center">
        <p className="text-lg leading-relaxed sm:text-xl">
          <strong className="text-brand">Não é falta de força de vontade.</strong> Quando a caneta
          sai, o volume da fome volta. A diferença entre quem recupera tudo e quem mantém o
          resultado é ter um plano para essa fase.
        </p>
      </Reveal>
    </Section>
  );
}
