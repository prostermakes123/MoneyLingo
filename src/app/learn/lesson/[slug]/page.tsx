import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson-player";
import { MissingMoney } from "@/components/simulators/case";
import { CreditClimb } from "@/components/simulators/credit-climb";
import { DebtMonsters } from "@/components/simulators/debt-monsters";
import { StormSeason } from "@/components/simulators/storm-season";
import { TaxDesk } from "@/components/simulators/desk";
import { DontPanic } from "@/components/simulators/dont-panic";
import { MoveIn } from "@/components/simulators/move-in";
import { OpenMarket } from "@/components/simulators/open-market";
import { PaydaySimulation } from "@/components/simulators/payday";
import { TimeMachine } from "@/components/simulators/time-machine";
import { TwoLives } from "@/components/simulators/two-lives";
import { WeekSimulation } from "@/components/simulators/week";
import { path, stopContent, stops } from "@/content";

const simulations: Record<string, typeof WeekSimulation> = {
  "money-basics-simulation-1": WeekSimulation,
  "money-basics-simulation-2": PaydaySimulation,
  "saving-banking-simulation-2": MissingMoney,
  "tax-time-simulation-2": TaxDesk,
  "set-some-aside-simulation-2": TimeMachine,
  "borrow-smart-simulation-2": CreditClimb,
  "credit-debt-simulation-4": DebtMonsters,
  "protect-it-simulation-1": StormSeason,
  "after-graduation-simulation-1": TwoLives,
  "your-own-place-simulation-2": MoveIn,
  "grow-it-simulation-1": OpenMarket,
  "grow-it-simulation-2": DontPanic,
};

// Lessons that aren't written yet have no page.
export const dynamicParams = false;

export const generateStaticParams = () => stops.filter((stop) => stop.ready).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/learn/lesson/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: stops.find((stop) => stop.slug === slug)?.title };
}

export default async function LessonPage({ params }: PageProps<"/learn/lesson/[slug]">) {
  const { slug } = await params;
  const stop = stops.find((s) => s.slug === slug);
  if (stop?.simulation) {
    const Simulation = simulations[slug];
    return <Simulation key={slug} stop={stop} path={path} />;
  }
  const found = stopContent(slug);
  if (!stop || !found) notFound();
  return <LessonPlayer key={slug} stop={stop} path={path} {...found} />;
}
