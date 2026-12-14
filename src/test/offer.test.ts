import { describe, expect, it } from "vitest";
import { getOfferState } from "@/lib/offer";
import { FIM_LANCAMENTO, LINK_CHECKOUT } from "@/config";

const END = "2026-12-20T23:59:00-03:00";
const endMs = new Date(END).getTime();

describe("oferta de lançamento", () => {
  it("usa a data fixa e o link de compra combinados", () => {
    expect(FIM_LANCAMENTO).toBe(END);
    expect(LINK_CHECKOUT).toBe("https://chk.eduzz.com/ponrtcz3");
  });

  it("mostra R$ 37 e conta o tempo restante antes do fim", () => {
    const now = endMs - (2 * 86_400_000 + 3 * 3_600_000 + 4 * 60_000 + 5_000);
    expect(getOfferState(now, END)).toEqual({
      expired: false,
      days: 2,
      hours: 3,
      minutes: 4,
      seconds: 5,
      price: "R$ 37",
    });
  });

  it("não reinicia: o mesmo instante sempre dá o mesmo resultado", () => {
    const now = endMs - 90_000;
    expect(getOfferState(now, END)).toEqual(getOfferState(now, END));
    expect(getOfferState(now, END).minutes).toBe(1);
  });

  it("volta para R$ 80,00 quando a data passa", () => {
    for (const now of [endMs, endMs + 1, endMs + 86_400_000]) {
      const state = getOfferState(now, END);
      expect(state.expired).toBe(true);
      expect(state.price).toBe("R$ 80,00");
      expect(state.days + state.hours + state.minutes + state.seconds).toBe(0);
    }
  });
});
