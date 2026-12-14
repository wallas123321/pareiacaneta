import { Check } from "lucide-react";
import { CTA_PLANO, CtaButton } from "./cta-button";
import { HERO_BULLETS, IMAGES } from "./content";
import { HERO_ID } from "./mobile-cta";
import { TrustRow } from "./trust-row";

export function Hero() {
  return (
    <section id={HERO_ID} className="dark relative overflow-hidden bg-night-radial px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-16">
      <img
        src={IMAGES.heroCorpo}
        alt=""
        aria-hidden
        fetchPriority="high"
        width={1920}
        height={1080}
        className="mask-hero pointer-events-none absolute inset-0 h-full w-full object-cover object-[60%_20%] opacity-40 lg:object-left-top lg:opacity-45"
      />

      <div className="relative mx-auto w-full max-w-6xl lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-x-14">
        <div className="min-w-0 text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">
          <p className="text-[0.7rem] font-bold uppercase leading-relaxed tracking-[0.2em] text-brand sm:text-sm">
            Parou ou vai parar o Mounjaro, Ozempic ou Wegovy?
          </p>
          <h1 className="mt-5 text-[2.05rem] font-extrabold leading-[1.1] sm:text-5xl lg:text-[3.6rem]">
            A caneta saiu. A fome voltou.{" "}
            <span className="text-gold-shine">E agora, o peso também vai voltar?</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-xl lg:mx-0">
            O plano de 30 dias, um passo simples por dia, para você atravessar a fase mais perigosa:
            os primeiros meses sem a caneta.
          </p>
        </div>

        <div className="my-10 flex justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:my-0">
          <div className="animate-float w-[56%] max-w-[14rem] sm:max-w-xs lg:w-full lg:max-w-sm">
            <img
              src={IMAGES.capa}
              alt="Capa do livro Parei a Caneta: e Agora? — o plano de 30 dias contra o efeito rebote"
              width={909}
              height={1287}
              className="book-tilt h-auto w-full rounded-r-xl rounded-l-sm"
            />
          </div>
        </div>

        <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:mt-8 lg:self-start">
          <ul className="mx-auto flex max-w-md flex-col gap-3 text-left lg:mx-0">
            {HERO_BULLETS.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 text-base font-medium sm:text-lg">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-4" strokeWidth={3} aria-hidden />
                </span>
                <span className="min-w-0">{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col items-center gap-4 text-center lg:items-start lg:text-left">
            <CtaButton label={CTA_PLANO} size="lg" />
            <p className="text-sm text-muted-foreground">
              Acesso imediato · PDF no celular · Garantia de 7 dias
            </p>
            <TrustRow className="lg:justify-start" />
          </div>
        </div>
      </div>
    </section>
  );
}
