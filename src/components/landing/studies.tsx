import { Dumbbell, Scale, Utensils } from "lucide-react";
import { STUDIES } from "./content";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

const icons = [Utensils, Scale, Dumbbell];

export function Studies() {
  return (
    <Section tone="dark">
      <SectionHeading title="O que pode mudar quando você para de usar a caneta?" />
      <ul className="mt-9 grid gap-5 lg:grid-cols-3">
        {STUDIES.map(({ title, text, image }, index) => {
          const Icon = icons[index];
          return (
            <li key={title}>
              <Reveal delay={index * 0.1} className="glass h-full overflow-hidden rounded-3xl">
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  width={840}
                  height={420}
                  className="h-auto w-full"
                />
                <div className="p-6 sm:p-7">
                  <Icon aria-hidden className="mb-4 size-8 text-brand" />
                  <h3 className="text-2xl font-bold leading-tight text-gold">{title}</h3>
                  <p className="mt-3 text-lg leading-relaxed">{text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <p className="mx-auto mt-9 max-w-2xl text-center text-xl leading-relaxed">
        <strong className="text-brand">Sentir mais fome não é falta de força de vontade.</strong>{" "}
        Converse com seu médico sobre como cuidar do peso e da força nessa fase.
      </p>
      <p className="mt-5 text-center text-base text-muted-foreground">
        Estudos sobre o retorno do peso — SURMOUNT-4 e STEP 1.
      </p>
    </Section>
  );
}
