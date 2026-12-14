import { useState } from "react";
import { PageLightbox } from "./page-lightbox";
import { ZoomIn, Brain, Compass, Dumbbell, PersonStanding, type LucideIcon } from "lucide-react";
import { INSIDE_PAGES, IMAGES, PRODUCT_NAME, WEEKS, type Week, type WeekIcon } from "./content";
import { Reveal } from "./reveal";
import { Section } from "./section";

const ICONS: Record<WeekIcon, LucideIcon> = {
  body: PersonStanding,
  brain: Brain,
  muscle: Dumbbell,
  compass: Compass,
};

function WeekCard({ week, onOpen }: { week: Week; onOpen: () => void }) {
  const Icon = ICONS[week.icon];

  return (
    <article className="relative h-full overflow-hidden rounded-3xl bg-card p-6 shadow-soft sm:p-7">
      <button
        type="button"
        onClick={onOpen}
        className="group mb-5 block w-full cursor-zoom-in rounded-xl border border-border bg-white p-2 hover:border-primary focus-visible:ring-2 focus-visible:ring-primary"
      >
        <img
          src={week.image}
          alt=""
          loading="lazy"
          className="aspect-[2.4] w-full object-contain"
        />
        <span className="flex items-center justify-center gap-2 pt-2 pb-1 text-sm font-semibold text-brand">
          <ZoomIn size={17} />
          Ver página completa<span className="sr-only"> da semana {week.number}</span>
        </span>
      </button>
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
  const [page, setPage] = useState<number | null>(null);
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <Reveal className="flex justify-center">
          <img
            src={IMAGES.heroBook}
            alt={`Capa do livro ${PRODUCT_NAME}`}
            loading="lazy"
            width={970}
            height={1326}
            className="h-auto w-[70%] max-w-xs drop-shadow-xl lg:w-full lg:max-w-sm"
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
              <WeekCard week={week} onOpen={() => setPage(index)} />
            </Reveal>
          </li>
        ))}
      </ol>
      <PageLightbox pages={INSIDE_PAGES} index={page} onIndexChange={setPage} />
    </Section>
  );
}
