import { Compass, CreditCard, Landmark, ReceiptText, TrendingUp, Wallet } from "lucide-react";
import type { Unit } from "@/content/schema";

const icons = {
  wallet: Wallet,
  landmark: Landmark,
  "credit-card": CreditCard,
  "trending-up": TrendingUp,
  receipt: ReceiptText,
  compass: Compass,
};

/** The unit's coin: its colour with a darker lower edge, like the stops on the path. */
export function UnitIcon({ unit }: { unit: Pick<Unit, "color" | "icon"> }) {
  const Icon = icons[unit.icon];
  return (
    <span
      className="grid size-14 shrink-0 place-items-center rounded-full text-navy"
      style={{ background: unit.color, boxShadow: `0 5px 0 color-mix(in srgb, ${unit.color} 70%, #142a43)` }}
    >
      <Icon aria-hidden className="size-7" />
    </span>
  );
}
