import { DURACAO_LANCAMENTO_MS } from "@/config";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getOfferState, offerDeadline, type OfferState } from "@/lib/offer";

export interface OfferView extends OfferState {
  /** false no primeiro render (servidor); os dígitos só aparecem depois */
  live: boolean;
}

const OfferContext = createContext<OfferView | null>(null);

export function OfferProvider({ children }: { children: ReactNode }) {
  const [now, setNow] = useState(() => Date.now());
  const [end, setEnd] = useState<number | null>(null);

  useEffect(() => {
    setEnd(offerDeadline(Date.now()));
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const value = useMemo<OfferView>(
    () => ({ ...getOfferState(now, end ?? now + DURACAO_LANCAMENTO_MS), live: end !== null }),
    [now, end],
  );

  return <OfferContext.Provider value={value}>{children}</OfferContext.Provider>;
}

export function useOffer(): OfferView {
  const value = useContext(OfferContext);
  if (!value) throw new Error("useOffer must be used inside <OfferProvider>");
  return value;
}
