import type { ComponentProps } from "react";
import { CreditCard, Lock, QrCode } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { icon: Lock, label: "Compra segura" },
  { icon: CreditCard, label: "Cartão" },
  { icon: QrCode, label: "Pix" },
] as const;

export function TrustRow({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground",
        className,
      )}
      {...props}
    >
      {ITEMS.map(({ icon: Icon, label }) => (
        <li key={label} className="inline-flex items-center gap-1.5">
          <Icon className="size-4 text-brand" aria-hidden />
          {label}
        </li>
      ))}
    </ul>
  );
}
