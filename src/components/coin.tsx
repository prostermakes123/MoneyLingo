import {
  BriefcaseBusiness,
  Compass,
  CreditCard,
  Globe,
  GraduationCap,
  House,
  Landmark,
  Lock,
  PiggyBank,
  ReceiptText,
  Shield,
  Star,
  TrendingUp,
  Wallet,
} from "lucide-react";

const icons = {
  wallet: Wallet,
  landmark: Landmark,
  "credit-card": CreditCard,
  "trending-up": TrendingUp,
  receipt: ReceiptText,
  compass: Compass,
  briefcase: BriefcaseBusiness,
  "piggy-bank": PiggyBank,
  globe: Globe,
  house: House,
  shield: Shield,
  star: Star,
  "graduation-cap": GraduationCap,
};

/** A unit or badge as a coin: its colour with a darker lower edge, like the stops on the path. */
export function Coin({ color, icon, locked = false }: { color: string; icon: keyof typeof icons; locked?: boolean }) {
  const Icon = locked ? Lock : icons[icon];
  return (
    <span
      className={`grid size-14 shrink-0 place-items-center rounded-full ${locked ? "text-muted" : "text-navy"}`}
      style={
        locked
          ? { background: "#dfe7e1", boxShadow: "0 5px 0 #b9c7bd" }
          : { background: color, boxShadow: `0 5px 0 color-mix(in srgb, ${color} 70%, #142a43)` }
      }
    >
      <Icon aria-hidden className="size-7" />
    </span>
  );
}
