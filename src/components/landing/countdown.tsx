import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { pad2 } from "@/lib/offer";
import { useOffer, type OfferView } from "./offer-context";

export const EXPIRED_TEXT = "O preço de lançamento terminou";

function units(offer: OfferView) {
  return [
    { label: "dias", value: offer.days },
    { label: "horas", value: offer.hours },
    { label: "min", value: offer.minutes },
    { label: "seg", value: offer.seconds },
  ];
}

export interface CountdownProps extends ComponentProps<"div"> {
  caption?: string;
}

export function Countdown({ caption, className, ...props }: CountdownProps) {
  const offer = useOffer();

  if (offer.expired) {
    return (
      <p className={cn("font-display text-lg font-bold text-coral", className)} role="status">
        {EXPIRED_TEXT}
      </p>
    );
  }

  return (
    <div className={cn("flex flex-col items-center gap-3", className)} {...props}>
      {caption ? (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {caption}
        </p>
      ) : null}
      <div className="flex items-start gap-2 sm:gap-3" role="timer" aria-label="Tempo restante do preço de lançamento">
        {units(offer).map((unit) => (
          <div key={unit.label} className="flex flex-col items-center gap-1.5">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-card font-display text-2xl font-extrabold tabular-nums text-foreground sm:h-[4.5rem] sm:w-[4.5rem] sm:text-3xl">
              {offer.live ? pad2(unit.value) : "--"}
            </span>
            <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-muted-foreground">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MiniCountdown({ className, ...props }: ComponentProps<"span">) {
  const offer = useOffer();
  if (offer.expired) return null;

  const text = offer.live
    ? `${offer.days}d ${pad2(offer.hours)}:${pad2(offer.minutes)}:${pad2(offer.seconds)}`
    : "--d --:--:--";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full bg-night px-3 py-1 font-display text-xs font-bold tabular-nums text-gold sm:text-sm",
        className,
      )}
      role="timer"
      aria-label="Tempo restante do preço de lançamento"
      {...props}
    >
      {text}
    </span>
  );
}
