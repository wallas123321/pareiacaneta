import { useRef, useState } from "react";
import { ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { INSIDE_PAGES, type InsidePage } from "./content";
import { PageLightbox } from "./page-lightbox";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

/** Folhas "espalhadas na mesa" no desktop: rotação e altura por posição. */
const SCATTER = [
  "md:-rotate-6 md:mt-6",
  "md:rotate-3",
  "md:-rotate-2 md:mt-10",
  "md:rotate-5 md:mt-3",
] as const;

interface SheetProps {
  page: InsidePage;
  onOpen: () => void;
}

function Sheet({ page, onOpen }: SheetProps) {
  return (
    <figure>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Ampliar página: ${page.caption}`}
        className="group/sheet relative block w-full cursor-zoom-in rounded-md focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-ring"
      >
        <img
          src={page.src}
          alt={page.alt}
          loading="lazy"
          draggable={false}
          width={909}
          height={1287}
          className="shadow-paper h-auto w-full rounded-md"
        />
        <span className="absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-full bg-night text-teal shadow-soft transition-transform group-hover/sheet:scale-110">
          <ZoomIn className="size-5" aria-hidden />
        </span>
      </button>
      <figcaption className="mt-4 text-center md:hidden text-sm font-semibold leading-snug text-foreground">
        {page.caption}
      </figcaption>
    </figure>
  );
}

export function Inside() {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  // Página ativa = a folha mais próxima do centro do carrossel.
  const onScroll = () => {
    const list = listRef.current;
    if (!list) return;
    const center = list.getBoundingClientRect().left + list.clientWidth / 2;
    const distances = Array.from(list.children).map((item) => {
      const rect = item.getBoundingClientRect();
      return Math.abs(rect.left + rect.width / 2 - center);
    });
    setActive(distances.indexOf(Math.min(...distances)));
  };

  const goTo = (index: number) => {
    listRef.current?.children[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <Section tone="dark">
      <SectionHeading eyebrow="Sem surpresas" title="Veja por dentro">
        <p>
          <span className="md:hidden">Arraste para o lado e toque para ampliar.</span>
          <span className="hidden md:inline">Clique em uma página para ampliar.</span>
        </p>
      </SectionHeading>

      <Reveal className="mt-10">
        <ul
          ref={listRef}
          onScroll={onScroll}
          aria-label="Páginas do material"
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 pt-2 sm:-mx-8 sm:px-8 md:mx-0 md:justify-center md:gap-0 md:overflow-visible md:px-0 md:pb-10 md:pt-6"
        >
          {INSIDE_PAGES.map((page, index) => (
            <li
              key={page.src}
              className={cn(
                "relative w-[72%] max-w-72 shrink-0 snap-center transition-[rotate,translate] duration-300 ease-out md:w-[27%] md:-ml-[3%] md:first:ml-0 md:hover:z-10 md:hover:-translate-y-4 md:hover:rotate-0",
                SCATTER[index % SCATTER.length],
              )}
            >
              <Sheet page={page} onOpen={() => setOpen(index)} />
            </li>
          ))}
        </ul>

        {/* No desktop as folhas se sobrepõem, então as legendas ficam numa linha própria. */}
        <ol aria-hidden className="mx-auto hidden max-w-5xl grid-cols-4 gap-6 md:grid">
          {INSIDE_PAGES.map((page, index) => (
            <li key={page.src} className="text-center text-sm font-semibold leading-snug text-foreground">
              <span className="mb-2 block font-display text-xs font-extrabold tracking-widest text-brand">
                0{index + 1}
              </span>
              {page.caption}
            </li>
          ))}
        </ol>

        <div className="flex justify-center md:hidden" role="group" aria-label="Escolher página">
          {INSIDE_PAGES.map((page, index) => (
            <button
              key={page.src}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ir para a página ${index + 1}: ${page.caption}`}
              aria-current={index === active}
              className="flex size-8 items-center justify-center focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  index === active ? "w-6 bg-primary" : "w-2.5 bg-muted-foreground/40",
                )}
              />
            </button>
          ))}
        </div>
      </Reveal>

      <PageLightbox pages={INSIDE_PAGES} index={open} onIndexChange={setOpen} />
    </Section>
  );
}
