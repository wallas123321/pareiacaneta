import { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { PRODUCT_NAME, PURCHASE_NOTIFICATION_DEMO } from "@/components/landing/content";

const namesMasc = [
  "José",
  "João",
  "Carlos",
  "Paulo",
  "Pedro",
  "Lucas",
  "Marcos",
  "Gabriel",
  "Rafael",
  "Daniel",
  "Bruno",
  "Eduardo",
  "Felipe",
  "Rodrigo",
  "Mateus",
  "André",
  "Fernando",
  "Leonardo",
  "Gustavo",
  "Guilherme",
  "Tiago",
  "Ricardo",
  "Diego",
  "Vitor",
  "Matheus",
  "Thiago",
  "Adriano",
  "Renato",
  "Vinícius",
] as const;

const namesFem = [
  "Maria",
  "Ana",
  "Juliana",
  "Fernanda",
  "Patrícia",
  "Aline",
  "Camila",
  "Amanda",
  "Bruna",
  "Jéssica",
  "Letícia",
  "Júlia",
  "Luciana",
  "Vanessa",
  "Mariana",
  "Gabriela",
  "Larissa",
  "Beatriz",
  "Luana",
  "Renata",
  "Carolina",
  "Bianca",
  "Daniela",
  "Rafaela",
  "Carla",
  "Isabela",
  "Natália",
] as const;

const lastNames = [
  "Silva",
  "Santos",
  "Oliveira",
  "Souza",
  "Lima",
  "Pereira",
  "Costa",
  "Almeida",
  "Ferreira",
  "Rodrigues",
  "Martins",
  "Carvalho",
  "Araújo",
  "Ribeiro",
  "Gomes",
] as const;

const cities = [
  "São Paulo, SP",
  "Rio de Janeiro, RJ",
  "Belo Horizonte, MG",
  "Curitiba, PR",
  "Porto Alegre, RS",
  "Salvador, BA",
  "Fortaleza, CE",
  "Recife, PE",
  "Brasília, DF",
  "Manaus, AM",
  "Goiânia, GO",
  "Campinas, SP",
  "Florianópolis, SC",
  "Vitória, ES",
  "Natal, RN",
  "João Pessoa, PB",
  "Belém, PA",
  "São Luís, MA",
  "Maceió, AL",
  "Teresina, PI",
] as const;

interface PurchaseNotification {
  id: number;
  fullName: string;
  city: string;
  timeAgo: string;
}

const pickRandom = <T,>(items: readonly T[]): T =>
  items[Math.floor(Math.random() * items.length)]!;

const buildNotification = (id: number): PurchaseNotification => {
  const isMale = Math.random() > 0.5;
  const first = pickRandom(isMale ? namesMasc : namesFem);
  const last = pickRandom(lastNames);
  const minutes = Math.floor(Math.random() * 9) + 1;

  return {
    id,
    fullName: `${first} ${last.charAt(0)}.`,
    city: pickRandom(cities),
    timeAgo: `há ${minutes} min`,
  };
};

const PurchaseNotifications = () => {
  const [current, setCurrent] = useState<PurchaseNotification | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let showTimer: number | undefined;
    let hideTimer: number | undefined;
    let cancelled = false;

    const cycle = (initialDelay: number) => {
      showTimer = window.setTimeout(() => {
        if (cancelled) return;
        setCurrent(buildNotification(Date.now()));
        setVisible(true);
        hideTimer = window.setTimeout(() => {
          if (cancelled) return;
          setVisible(false);
          const nextDelay = (Math.floor(Math.random() * 16) + 5) * 1000;
          cycle(nextDelay);
        }, 6000);
      }, initialDelay);
    };

    cycle(6000);

    return () => {
      cancelled = true;
      if (showTimer) window.clearTimeout(showTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-[calc(6.25rem+env(safe-area-inset-bottom))] left-4 z-[100] w-[calc(100vw-2rem)] max-w-[340px] transition-all duration-500 motion-reduce:transition-none sm:w-auto md:bottom-4 ${
        visible && current
          ? "translate-x-0 opacity-100"
          : "pointer-events-none -translate-x-[120%] opacity-0"
      }`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      aria-hidden={!visible}
    >
      <div className="relative overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-soft">
        <div className="flex items-center justify-between gap-2 border-b border-border bg-muted px-3 py-1.5">
          <div className="flex min-w-0 items-center gap-1.5">
            <img
              src={PURCHASE_NOTIFICATION_DEMO.icon}
              alt=""
              className="h-4 w-4 shrink-0 rounded-sm"
            />
            <span className="shrink-0 text-[11px] font-semibold">
              {PURCHASE_NOTIFICATION_DEMO.platformName}
            </span>
            <span className="truncate text-[10px] text-muted-foreground">
              • {PURCHASE_NOTIFICATION_DEMO.statusLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="shrink-0 rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={PURCHASE_NOTIFICATION_DEMO.closeLabel}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="p-3">
          <p className="text-sm leading-tight">
            <span className="font-semibold">{current?.fullName ?? ""}</span>{" "}
            <span className="text-muted-foreground">comprou {PRODUCT_NAME}</span>
          </p>
          <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
            <CheckCircle2 className="h-3 w-3 shrink-0 text-brand" />
            <span className="truncate">
              {current?.city ?? ""} · {current?.timeAgo ?? ""}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PurchaseNotifications;
