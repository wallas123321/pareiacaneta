import { DISCLAIMER } from "./content";

export function Footer() {
  return (
    <footer className="dark bg-night-deep px-5 pb-28 pt-12 text-center sm:px-8 md:pb-12">
      <div className="mx-auto max-w-3xl">
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-foreground">
          Saúde &amp; Caneta <span className="text-brand">Emagrecedora</span>
        </p>
        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">{DISCLAIMER}</p>
        <p className="mt-6 text-xs text-muted-foreground">© 2026 · Todos os direitos reservados</p>
      </div>
    </footer>
  );
}
