import { ShieldCheck } from "lucide-react";
import { PRECO_CHEIO, PRECO_LANCAMENTO } from "@/lib/offer";
import { SCARCITY_TEXT } from "./content";
import { Countdown } from "./countdown";
import { CTA_DESCONTO, CtaButton } from "./cta-button";
import { useOffer } from "./offer-context";
import { Reveal } from "./reveal";
import { TrustRow } from "./trust-row";

function Price() {
  const { expired } = useOffer();

  if (expired) {
    return (
      <>
        <p className="text-lg text-muted-foreground">Tudo isso por</p>
        <p className="text-gold-shine mt-1 font-display text-6xl font-extrabold leading-none sm:text-7xl">
          {PRECO_CHEIO}
        </p>
      </>
    );
  }

  return (
    <>
      <p className="inline-flex rounded-full bg-gold px-4 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-wider text-night-deep sm:text-xs">
        Preço de lançamento — 54% OFF
      </p>
      <p className="mt-5 text-lg text-muted-foreground">
        Tudo isso, de <s className="font-semibold text-coral">{PRECO_CHEIO}</s> por apenas
      </p>
      <p className="text-gold-shine mt-1 font-display text-[5.5rem] font-extrabold leading-none sm:text-9xl">
        {PRECO_LANCAMENTO}
      </p>
    </>
  );
}

export function PriceBox() {
  const { expired } = useOffer();

  return (
    <Reveal className="dark mx-auto mt-12 w-full max-w-2xl">
      <div className="bg-night-radial shadow-gold-glow rounded-[2rem] px-5 py-10 text-center text-foreground sm:px-10 sm:py-12">
        <Price />
        <p className="mt-2 text-sm font-medium text-muted-foreground">ou 12x no cartão</p>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed">
          Menos do que uma refeição fora de casa — e muito menos do que uma caixa da caneta.
        </p>

        <Countdown className="mt-8" caption="O preço de lançamento termina em" />

        {expired ? null : (
          <p className="mx-auto mt-6 max-w-md rounded-2xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm leading-relaxed">
            {SCARCITY_TEXT}
          </p>
        )}

        <CtaButton label={CTA_DESCONTO} tone="gold" size="xl" className="mt-8" />

        <TrustRow className="mt-6" />
        <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <ShieldCheck className="size-4 text-brand" aria-hidden />
          Garantia incondicional de 7 dias
        </p>
      </div>
    </Reveal>
  );
}
