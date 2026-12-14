import { Brain, Compass, Dumbbell, PersonStanding, type LucideIcon } from "lucide-react";
import { IMAGES, PRODUCT_NAME, WEEKS, type Week, type WeekIcon } from "./content";
import { Reveal } from "./reveal";
import { Section } from "./section";

const ICONS: Record<WeekIcon, LucideIcon> = {
  body: PersonStanding,
  brain: Brain,
  muscle: Dumbbell,
  compass: Compass,
};

function WeekCard({ week }: { week: Week }) {
  const Icon = ICONS[week.icon];

  return (
    <article className="relative h-full overflow-hidden rounded-3xl bg-card p-6 shadow-soft sm:p-7">
      {week.image ? (
        <img
          src={week.image}
          alt="Ilustração 3D dos músculos do corpo humano"
          loading="lazy"
          width={1920}
          height={1080}
          className="-mx-6 -mt-6 mb-5 h-40 w-[calc(100%+3rem)] max-w-none object-cover object-[60%_25%] sm:-mx-7 sm:-mt-7 sm:w-[calc(100%+3.5rem)]"
        />
      ) : null}
      <div className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-night text-teal">
          <Icon className="size-6" aria-hidden />
        </span>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
          Semana {week.number}
        </p>
      </div>
      <h3 className="mt-4 text-xl font-bold leading-snug">{week.title}</h3>
      <p className="mt-2 text-base leading-relaxed text-muted-foreground">{week.text}</p>
    </article>
  );
}

export function Presentation() {
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <Reveal className="flex justify-center">
          <img
            src={IMAGES.capa}
            alt={`Capa do livro ${PRODUCT_NAME}`}
            loading="lazy"
            width={909}
            height={1287}
            className="h-auto w-[70%] max-w-xs rounded-2xl shadow-teal-glow lg:w-full lg:max-w-sm"
          />
        </Reveal>
        <Reveal className="min-w-0 text-center lg:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Apresentando</p>
          <h2 className="mt-4 text-[1.9rem] font-extrabold leading-tight sm:text-5xl">
            {PRODUCT_NAME}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Um guia de 30 dias, direto ao ponto. Cada dia tem uma explicação curta, uma ilustração e
            uma tarefa com caixinha para marcar.{" "}
            <strong className="text-foreground">
              Você não precisa ler um livro inteiro: só fazer o passo de hoje.
            </strong>
          </p>
        </Reveal>
      </div>

      <ol className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        {WEEKS.map((week, index) => (
          <li key={week.number}>
            <Reveal delay={(index % 2) * 0.08} className="h-full">
              <WeekCard week={week} />
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
