import { PAINS } from "./content";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

export function Pains() {
  return (
    <Section>
      <SectionHeading title="Como o guia pode ajudar depois da caneta?" />

      <p className="mt-4 text-center text-sm text-muted-foreground">
        Os relatos e perfis são fictícios. Os retratos foram gerados por IA.
      </p>
      <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PAINS.map((pain, index) => (
          <li key={pain.name}>
            <Reveal
              delay={(index % 3) * 0.08}
              className="h-full rounded-3xl bg-card p-6 text-card-foreground shadow-soft"
            >
              <div className="flex items-center gap-4">
                <img
                  src={pain.photo}
                  alt=""
                  width={56}
                  height={56}
                  loading="lazy"
                  className="size-14 shrink-0 rounded-full"
                />
                <div>
                  <p className="font-display text-lg font-bold">{pain.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {pain.age} anos · {pain.city}
                  </p>
                </div>
              </div>
              <blockquote className="mt-4 leading-relaxed">“{pain.quote}”</blockquote>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mx-auto mt-10 max-w-2xl text-center">
        <p className="mt-6 font-display text-xl font-bold leading-snug sm:text-2xl">
          Se você se reconheceu em alguma dessas histórias,{" "}
          <span className="text-brand">este plano foi feito para você.</span>
        </p>
      </Reveal>
    </Section>
  );
}
