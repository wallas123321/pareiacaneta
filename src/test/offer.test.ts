import { describe, expect, it } from "vitest";
import { getOfferState } from "@/lib/offer";
import { DURACAO_LANCAMENTO_MS, LINK_CHECKOUT } from "@/config";

const END = "2026-12-20T23:59:00-03:00";
const endMs = new Date(END).getTime();

describe("oferta de lançamento", () => {
  it("usa o prazo de 24 horas e o link de compra combinados", () => {
    expect(DURACAO_LANCAMENTO_MS).toBe(86_400_000);
    expect(LINK_CHECKOUT).toBe("https://sun.eduzz.com/D0R858Z69Y");
  });

  it("mostra R$ 37 e conta o tempo restante antes do fim", () => {
    const now = endMs - DURACAO_LANCAMENTO_MS;
    expect(getOfferState(now, endMs)).toEqual({
      expired: false,
      hours: 24,
      minutes: 0,
      seconds: 0,
      price: "R$ 37",
    });
  });

  it("não reinicia: o mesmo instante sempre dá o mesmo resultado", () => {
    const now = endMs - 90_000;
    expect(getOfferState(now, endMs)).toEqual(getOfferState(now, endMs));
    expect(getOfferState(now, endMs).minutes).toBe(1);
  });

  it("volta para R$ 80,00 quando a data passa", () => {
    for (const now of [endMs, endMs + 1, endMs + 86_400_000]) {
      const state = getOfferState(now, endMs);
      expect(state.expired).toBe(true);
      expect(state.price).toBe("R$ 80,00");
      expect(state.hours + state.minutes + state.seconds).toBe(0);
    }
  });
});
