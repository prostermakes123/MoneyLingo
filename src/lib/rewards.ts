import type { PathUnit, Stop } from "@/content";
import { type Progress, stopsIn } from "./progress";

/** 10 for a lesson, 20 for a simulation or checkpoint, and 5 more for a perfect first try. */
export const stopXp = (stop: Stop, score: number) => (stop.number === null ? 20 : 10) + (score === 100 ? 5 : 0);

export const totalXp = (stops: Stop[], progress: Progress) =>
  stops.reduce((sum, stop) => sum + (stop.slug in progress ? stopXp(stop, progress[stop.slug]) : 0), 0);

export const allDone = (stops: Stop[], progress: Progress) => stops.every((stop) => stop.slug in progress);

const unitBadges: Record<string, string> = {
  "get-paid": "First Paycheck",
  "bank-it": "Statement Detective",
  "make-it-last": "Budget Builder",
  "tax-time": "Tax Smart",
  "set-some-aside": "Savings Starter",
  "the-economy-around-you": "Economy Watcher",
  "borrow-smart": "Credit Expert",
  "after-graduation": "Path Planner",
  "your-own-place": "Key Holder",
  "protect-it": "Well Covered",
  "grow-it": "Investing Explorer",
  "build-your-own": "Own Boss",
};

/** Every badge is earned by finishing a set of stops. */
export function getBadges(path: PathUnit[]) {
  const stops = path.flatMap(stopsIn);
  return [
    { name: "First Lesson", how: "Finish your first lesson", color: "#FFC233", icon: "star" as const, needs: [stops[0]] },
    ...path.flatMap((unit) =>
      unitBadges[unit.slug]
        ? [{ name: unitBadges[unit.slug], how: `Finish ${unit.title}`, color: unit.color, icon: unit.icon, needs: stopsIn(unit) }]
        : [],
    ),
    { name: "Financially Fluent", how: "Finish every unit", color: "#FFC233", icon: "graduation-cap" as const, needs: stops },
  ];
}
