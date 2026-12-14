import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { LINK_CHECKOUT } from "@/config";
import { useOffer } from "./offer-context";

export const HERO_ID = "hero";

export function MobileCta() {
  const { price } = useOffer();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(HERO_ID);
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry ? !entry.isIntersecting : false);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "dark fixed inset-x-0 bottom-0 z-50 border-t border-border bg-night-deep/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
      aria-hidden={!visible}
    >
      <a
        href={LINK_CHECKOUT}
        target="_blank"
        rel="noopener"
        tabIndex={visible ? 0 : -1}
        className="flex min-h-14 w-full items-center justify-center rounded-2xl bg-cta-teal px-4 font-display text-base font-extrabold text-night-deep"
      >
        Quero o plano · {price}
      </a>
    </div>
  );
}
