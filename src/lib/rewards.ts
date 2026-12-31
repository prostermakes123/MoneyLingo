import type { PathUnit, Stop } from "@/content";
import { type Progress, stopsIn } from "./progress";

/** 10 for a lesson, 20 for a simulation or checkpoint, and 5 more for a perfect first try. */
export const stopXp = (stop: Stop, score: number) => (stop.number === null ? 20 : 10) + (score === 100 ? 5 : 0);

export const totalXp = (stops: Stop[], progress: Progress) =>
  stops.reduce((sum, stop) => sum + (stop.slug in progress ? stopXp(stop, progress[stop.slug]) : 0), 0);

export const allDone = (stops: Stop[], progress: Progress) => stops.every((stop) => stop.slug in progress);

const unitBadges: Record<string, string> = {
  "money-basics": "Budget Builder",
  "saving-banking": "Savings Starter",
  "credit-debt": "Credit Expert",
  investing: "Investing Explorer",
  "taxes-insurance": "Tax Smart",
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
    { name: "Financially Fluent", how: "Finish all six units", color: "#FFC233", icon: "graduation-cap" as const, needs: stops },
  ];
}
