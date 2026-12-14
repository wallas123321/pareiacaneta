import { DURACAO_LANCAMENTO_MS } from "@/config";

export const PRECO_CHEIO = "R$ 80,00";
export const PRECO_LANCAMENTO = "R$ 37";

export interface OfferState {
  /** true quando a data de fim do lançamento já passou */
  expired: boolean;

  hours: number;
  minutes: number;
  seconds: number;
  /** preço que deve ser exibido agora */
  price: string;
}

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
export function offerDeadline(now: number): number {
  const key = "pareiacaneta:oferta24h";
  const end = now + DURACAO_LANCAMENTO_MS;
  try {
    const saved = Number(window.localStorage.getItem(key));
    if (Number.isSafeInteger(saved) && saved > 0 && saved <= end) return saved;
    window.localStorage.setItem(key, String(end));
  } catch {
    // Sem armazenamento local, o prazo vale durante esta visita.
  }
  return end;
}

export function getOfferState(nowMs: number, endMs: number): OfferState {
  const remaining = Math.ceil((endMs - nowMs) / SECOND) * SECOND;

  if (!(remaining > 0)) {
    return { expired: true, hours: 0, minutes: 0, seconds: 0, price: PRECO_CHEIO };
  }

  return {
    expired: false,

    hours: Math.floor(remaining / HOUR),
    minutes: Math.floor((remaining % HOUR) / MINUTE),
    seconds: Math.floor((remaining % MINUTE) / SECOND),
    price: PRECO_LANCAMENTO,
  };
}

export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}
