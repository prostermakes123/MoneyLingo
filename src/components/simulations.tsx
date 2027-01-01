"use client";

import dynamic from "next/dynamic";
import type { PathUnit, Stop } from "@/content";

// Each game loads only on its own page. Next.js splits them up only when a client file imports them.
const MissingMoney = dynamic(() => import("./simulators/case").then((file) => file.MissingMoney));
const CreditClimb = dynamic(() => import("./simulators/credit-climb").then((file) => file.CreditClimb));
const DebtMonsters = dynamic(() => import("./simulators/debt-monsters").then((file) => file.DebtMonsters));
const StormSeason = dynamic(() => import("./simulators/storm-season").then((file) => file.StormSeason));
const TaxDesk = dynamic(() => import("./simulators/desk").then((file) => file.TaxDesk));
const DontPanic = dynamic(() => import("./simulators/dont-panic").then((file) => file.DontPanic));
const MoveIn = dynamic(() => import("./simulators/move-in").then((file) => file.MoveIn));
const OpenMarket = dynamic(() => import("./simulators/open-market").then((file) => file.OpenMarket));
const PaydaySimulation = dynamic(() => import("./simulators/payday").then((file) => file.PaydaySimulation));
const TimeMachine = dynamic(() => import("./simulators/time-machine").then((file) => file.TimeMachine));
const TwoLives = dynamic(() => import("./simulators/two-lives").then((file) => file.TwoLives));
const WeekSimulation = dynamic(() => import("./simulators/week").then((file) => file.WeekSimulation));
const BudgetSimulator = dynamic(() => import("./simulators/budget").then((file) => file.BudgetSimulator));
const CollegeSimulator = dynamic(() => import("./simulators/college").then((file) => file.CollegeSimulator));
const CompoundSimulator = dynamic(() => import("./simulators/compound").then((file) => file.CompoundSimulator));
const MonthGame = dynamic(() => import("./simulators/month").then((file) => file.MonthGame));
const PortfolioSimulator = dynamic(() => import("./simulators/portfolio").then((file) => file.PortfolioSimulator));
const TownGame = dynamic(() => import("./simulators/town").then((file) => file.TownGame));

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

const views = {
  town: TownGame,
  "survive-the-month": MonthGame,
  budget: BudgetSimulator,
  "compound-interest": CompoundSimulator,
  portfolio: PortfolioSimulator,
  "college-cost": CollegeSimulator,
};

export function Simulation(props: { stop: Stop; path: PathUnit[] }) {
  const Game = simulations[props.stop.slug];
  return <Game {...props} />;
}

export function Simulator({ slug }: { slug: keyof typeof views }) {
  const View = views[slug];
  return <View />;
}
