import { EXPIRED_TEXT, MiniCountdown } from "./countdown";
import { useOffer } from "./offer-context";

export function TopBar() {
  const { expired } = useOffer();

  return (
    <div className="sticky top-0 z-50 bg-urgency text-night-deep shadow-soft">
      <div className="mx-auto flex min-h-11 w-full max-w-6xl items-center justify-center gap-3 px-4 py-2 text-xs font-bold sm:text-sm">
        {expired ? (
          <p>{EXPIRED_TEXT}</p>
        ) : (
          <>
            <p className="min-w-0 sm:hidden">🔥 R$ 37 só até o fim do cronômetro</p>
            <p className="hidden min-w-0 sm:block">
              🔥 Preço de lançamento: R$ 37 só até o fim do cronômetro · Bônus extras só para os
              primeiros compradores
            </p>
            <MiniCountdown />
          </>
        )}
      </div>
    </div>
  );
}
