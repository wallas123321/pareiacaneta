import type { KeyboardEvent } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { DialogOverlay, DialogPortal } from "@/components/ui/dialog";
import type { InsidePage } from "./content";

export interface PageLightboxProps {
  pages: readonly InsidePage[];
  /** índice da página aberta; null = fechado */
  index: number | null;
  onIndexChange: (index: number | null) => void;
}

const NAV_BUTTON =
  "flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground backdrop-blur-md transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

export function PageLightbox({ pages, index, onIndexChange }: PageLightboxProps) {
  const page = index === null ? undefined : pages[index];
  const step = (delta: number) => {
    if (index === null) return;
    onIndexChange((index + delta + pages.length) % pages.length);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  return (
    <DialogPrimitive.Root
      open={page !== undefined}
      onOpenChange={(open) => {
        if (!open) onIndexChange(null);
      }}
    >
      <DialogPortal>
        <DialogOverlay className="bg-night-deep/90 backdrop-blur-sm" />
        <DialogPrimitive.Content
          onKeyDown={onKeyDown}
          aria-describedby={undefined}
          className="dark fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 focus-visible:outline-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
        >
          <DialogPrimitive.Close className={`${NAV_BUTTON} absolute right-4 top-4`} aria-label="Fechar">
            <X className="size-6" aria-hidden />
          </DialogPrimitive.Close>

          {page ? (
            <img
              key={page.src}
              src={page.src}
              alt={page.alt}
              width={909}
              height={1287}
              className="h-auto max-h-[calc(100dvh-11rem)] w-auto max-w-full rounded-lg shadow-soft"
            />
          ) : null}

          <div className="flex w-full max-w-xl items-center justify-between gap-3">
            <button type="button" className={NAV_BUTTON} onClick={() => step(-1)} aria-label="Página anterior">
              <ChevronLeft className="size-6" aria-hidden />
            </button>
            <DialogPrimitive.Title className="min-w-0 text-center font-display text-sm font-bold text-foreground sm:text-base">
              {page?.caption}
            </DialogPrimitive.Title>
            <button type="button" className={NAV_BUTTON} onClick={() => step(1)} aria-label="Próxima página">
              <ChevronRight className="size-6" aria-hidden />
            </button>
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </DialogPrimitive.Root>
  );
}
