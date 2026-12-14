import { cn } from "@/lib/utils";
import { ChevronLeft, EllipsisVertical, Mic, Smile, Users } from "lucide-react";
import { STACK, VIP_CHAT, type StackItem } from "./content";
import { useOffer } from "./offer-context";
import { PriceBox } from "./price-box";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

function VipPhone() {
  return (
    <figure className="mx-auto w-full max-w-72">
      <div className="overflow-hidden rounded-[2.25rem] border-[7px] border-night-deep bg-secondary shadow-xl ring-2 ring-muted-foreground">
        <div className="bg-[#075e54] px-3 pb-3 pt-2 text-white">
          <div className="mx-auto mb-2 h-4 w-20 rounded-full bg-night-deep" />
          <div className="flex items-center gap-2">
            <ChevronLeft size={18} />
            <Users className="size-8 rounded-full bg-white/20 p-1.5" />
            <div className="flex-1 text-sm">
              <strong>Grupo VIP</strong>
              <div className="text-xs">Parei a Caneta</div>
            </div>
            <EllipsisVertical size={18} />
          </div>
        </div>
        <div className="space-y-3 bg-[#efeae2] p-3 text-[15px] leading-snug text-night">
          {VIP_CHAT.map(({ name, text }, i) => (
            <div
              key={text}
              className={cn(
                "w-fit max-w-[90%] rounded-xl px-3 py-2 shadow-sm",
                name ? "rounded-tl-none bg-white" : "ml-auto rounded-tr-none bg-[#d9fdd3]",
              )}
            >
              {name && <strong className="block text-sm text-[#075e54]">{name}</strong>}
              {text}
              <span className="block text-right text-xs text-muted-foreground">09:1{i + 2}</span>
            </div>
          ))}
          <div aria-hidden="true" className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex flex-1 items-center gap-2 rounded-full bg-white p-2">
              <Smile size={18} />
              Mensagem
            </div>
            <Mic className="size-9 rounded-full bg-[#075e54] p-2 text-white" />
          </div>
          <div className="mx-auto h-1 w-20 rounded-full bg-night" />
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-muted-foreground">
        Conversa ilustrativa
      </figcaption>
    </figure>
  );
}

function StackCard({ item, showBadge }: { item: StackItem; showBadge: boolean }) {
  return (
    <article
      className={cn(
        "grid h-full grid-cols-1 items-center gap-5 rounded-3xl bg-card p-5 shadow-soft  sm:gap-6 sm:p-6",
        item.wide
          ? "sm:grid-cols-[18rem_minmax(0,1fr)] sm:gap-10"
          : "sm:grid-cols-[35%_minmax(0,1fr)]",
        item.highlight && "ring-2 ring-primary",
      )}
    >
      {item.chat ? (
        <VipPhone />
      ) : item.highlight ? (
        <img
          src={item.image}
          alt=""
          loading="lazy"
          width={970}
          height={1326}
          className="mx-auto h-auto w-full max-w-60 drop-shadow-xl"
        />
      ) : (
        <div aria-hidden="true" className="bonus-book">
          <img
            src={item.image}
            alt=""
            loading="lazy"
            width={506}
            height={506}
            className="h-[56%] w-full object-cover"
          />
          <div className="flex h-[44%] flex-col justify-center gap-[4cqw] pl-[11%] pr-[5%]">
            <span className="text-[6cqw] font-bold uppercase tracking-widest text-teal">
              {item.tag}
            </span>
            <span className="font-display text-[8.6cqw] font-bold leading-[1.08] tracking-tight text-white">
              {item.title}
            </span>
          </div>
        </div>
      )}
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
        <h3
          className={cn(
            "mt-3 font-bold leading-snug",
            item.wide ? "text-2xl lg:text-3xl" : "text-xl",
          )}
        >
          {item.title}
        </h3>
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
        {STACK.filter((item) => !expired || !item.launchBadge).map((item, index) => (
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
