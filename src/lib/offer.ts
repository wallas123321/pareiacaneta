import { FIM_LANCAMENTO } from "@/config";

export const PRECO_CHEIO = "R$ 80,00";
export const PRECO_LANCAMENTO = "R$ 37";

export interface OfferState {
  /** true quando a data de fim do lançamento já passou */
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** preço que deve ser exibido agora */
  price: string;
}

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export function getOfferState(nowMs: number, endIso: string = FIM_LANCAMENTO): OfferState {
  const remaining = new Date(endIso).getTime() - nowMs;

  if (!(remaining > 0)) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0, price: PRECO_CHEIO };
  }

  return {
    expired: false,
    days: Math.floor(remaining / DAY),
    hours: Math.floor((remaining % DAY) / HOUR),
    minutes: Math.floor((remaining % HOUR) / MINUTE),
    seconds: Math.floor((remaining % MINUTE) / SECOND),
    price: PRECO_LANCAMENTO,
  };
}

export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}
