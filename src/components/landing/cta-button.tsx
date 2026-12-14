import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { LINK_CHECKOUT } from "@/config";
import { useOffer } from "./offer-context";

const ctaVariants = cva(
  "group inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-center font-display font-extrabold uppercase leading-tight tracking-wide text-night-deep transition-[filter] hover:brightness-105 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-ring/60 animate-cta-pulse",
  {
    variants: {
      tone: { teal: "bg-cta-teal", gold: "bg-cta-gold" },
      size: {
        md: "text-sm sm:w-auto sm:px-8 sm:text-base",
        lg: "min-h-16 text-base sm:w-auto sm:px-10 sm:text-lg",
        xl: "min-h-[4.5rem] text-base sm:text-xl",
      },
    },
    defaultVariants: { tone: "teal", size: "lg" },
  },
);

export const CTA_PLANO = "QUERO MEU PLANO DE 30 DIAS";
export const CTA_SEM_ENGORDAR = "QUERO PARAR SEM ENGORDAR DE NOVO";
export const CTA_DESCONTO = "GARANTIR COM DESCONTO DE LANÇAMENTO";

export interface CtaButtonProps
  extends Omit<ComponentProps<"a">, "href" | "target" | "rel" | "children">,
    VariantProps<typeof ctaVariants> {
  label: string;
}

export function CtaButton({ label, tone, size, className, ...props }: CtaButtonProps) {
  const { expired } = useOffer();
  // Depois do lançamento não existe mais desconto para prometer.
  const text = expired && label === CTA_DESCONTO ? CTA_PLANO : label;

  return (
    <a
      href={LINK_CHECKOUT}
      target="_blank"
      rel="noopener"
      className={cn(ctaVariants({ tone, size }), className)}
      {...props}
    >
      <span>{text}</span>
      <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
    </a>
  );
}
