import { cn } from "@/lib/utils";
import { STACK, type StackItem } from "./content";
import { useOffer } from "./offer-context";
import { PriceBox } from "./price-box";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

function StackCard({ item, showBadge }: { item: StackItem; showBadge: boolean }) {
  return (
    <article
      className={cn(
        "grid h-full grid-cols-1 items-center gap-5 rounded-3xl bg-card p-5 shadow-soft sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-6 sm:p-6",
        item.highlight && "ring-2 ring-primary",
      )}
    >
      <img
        src={item.image}
        alt={`Capa: ${item.title}`}
        loading="lazy"
        width={909}
        height={1287}
        className="mx-auto h-auto w-32 rounded-xl shadow-soft sm:w-full"
      />
      <div className="min-w-0 text-center sm:text-left">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
          <span className="rounded-full bg-night px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-teal">
            {item.tag}
          </span>
          {showBadge && item.launchBadge ? (
            <span className="rounded-full bg-coral px-3 py-1 text-[0.7rem] font-extrabold uppercase tracking-wider text-night-deep">
              {item.launchBadge}
            </span>
          ) : null}
        </div>
        <h3 className="mt-3 text-xl font-bold leading-snug">{item.title}</h3>
        <p className="mt-2 text-base leading-relaxed text-muted-foreground">{item.text}</p>
      </div>
    </article>
  );
}

export function Stack() {
  const { expired } = useOffer();

  return (
    <Section id="oferta">
      <SectionHeading eyebrow="A oferta completa" title="Tudo o que você recebe hoje" />

      <ul className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {STACK.map((item, index) => (
          <li key={item.title} className={cn(item.wide && "lg:col-span-2")}>
            <Reveal delay={(index % 2) * 0.06} className="h-full">
              <StackCard item={item} showBadge={!expired} />
            </Reveal>
          </li>
        ))}
      </ul>

      <PriceBox />
    </Section>
  );
}
