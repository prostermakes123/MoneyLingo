import { FUEL, INFLATION, MOST_PUT_IN, type PlaceId, places, START_AGE, stretches } from "@/content/time-machine";
import { compound, dollars } from "./finance";
import { type Goal, goalState } from "./week";

export type Plan = { monthly: number; place: PlaceId };

export type StopResult = {
  age: number;
  /** Savings on arrival, before paying for anything. */
  saved: number;
  cost: number;
  met: boolean;
  /** What's left to keep growing. */
  left: number;
  /** Totals since the start. Fees come out of the interest, so it can go below zero. */
  putIn: number;
  interest: number;
};

export type Trip = {
  plans: Plan[];
  /** How many stops ahead of the start you are. */
  at: number;
  fuel: number;
  /** Futures you went back from. */
  past: StopResult[][];
  over: boolean;
};

export const newTrip = (): Trip => ({ plans: stretches.map(() => ({ monthly: 20, place: "jar" })), at: 0, fuel: FUEL, past: [], over: false });

export const ageAt = (at: number) => (at ? stretches[at - 1].to : START_AGE);

/** What something that costs `price` today will cost at an age. */
export const priceAt = (price: number, age: number) => Math.round(price * (1 + INFLATION / 100) ** (age - START_AGE));

function grow(start: number, { monthly, place }: Plan, years: number) {
  const { apy, fee } = places[place];
  const monthlyRate = ((1 + apy / 100) ** (1 / 12) - 1) * 100; // An APY already includes monthly compounding.
  const last = compound(start, monthly - fee, monthlyRate * 12, years)[years];
  return Math.max(0, Math.round(last.putIn + last.interest));
}

/** Every stop so far, worked out from the start. */
export function future({ plans, at }: Pick<Trip, "plans" | "at">): StopResult[] {
  let left = 0;
  let putIn = 0;
  let interest = 0;
  return stretches.slice(0, at).map(({ to: age, cost: today, rises }, i) => {
    const years = age - ageAt(i);
    const added = plans[i].monthly * 12 * years;
    const saved = grow(left, plans[i], years);
    const cost = rises ? priceAt(today, age) : today;
    const met = saved >= cost;
    putIn += added;
    interest += saved - left - added;
    // The surprise takes whatever is there. The car is only bought if there's enough, and nothing is spent at the last stop.
    if (i === 0) left = Math.max(0, saved - cost);
    else left = i === 1 && met ? saved - cost : saved;
    return { age, saved, cost, met, left, putIn, interest };
  });
}

export function setPlan(trip: Trip, change: Partial<Plan>): Trip {
  return { ...trip, plans: trip.plans.map((plan, i) => (i === trip.at ? { ...plan, ...change } : plan)) };
}

export const jump = (trip: Trip): Trip => (trip.at < stretches.length ? { ...trip, at: trip.at + 1 } : trip);

/** Goes back to an earlier stop. The plans stay as they were, ready to change. */
export const goBack = (trip: Trip, to: number): Trip =>
  trip.fuel && to < trip.at ? { ...trip, at: to, fuel: trip.fuel - 1, past: [...trip.past, future(trip)] } : trip;

export const goHome = (trip: Trip): Trip => (trip.at === stretches.length ? { ...trip, over: true } : trip);

export function tripGoals(trip: Trip): Goal[] {
  const stops = future(trip);
  const state = (i: number) => (stops[i] ? (stops[i].met ? "done" : "missed") : "open");
  const putIn = stops.at(-1)?.putIn ?? 0;
  return [
    {
      text: `Have ${dollars(stretches[0].cost)} saved for a surprise at ${stretches[0].to}`,
      lesson: "how-much-should-you-save",
      missed: "There wasn't enough of a cushion, so the rest went on a credit card. Divide the goal by the number of months to see what it takes.",
      state: state(0),
    },
    {
      text: `Make the down payment on a car at ${stretches[1].to}. It's ${dollars(stretches[1].cost)} today.`,
      lesson: "the-shrinking-dollar",
      missed: "Prices rise while you save, so a goal years away costs more by the time you get there.",
      state: state(1),
    },
    {
      text: `At ${stretches[2].to}, have enough to buy what ${dollars(stretches[2].cost)} buys today`,
      lesson: "understanding-apy",
      missed: "Look at what each account keeps after its fee. A monthly fee eats a small balance, and matters less on a big one.",
      state: state(2),
    },
    {
      text: `Do it all with ${dollars(MOST_PUT_IN)} or less of your own money`,
      lesson: "how-time-affects-your-savings",
      missed: "Money you put in early has more years to grow, so you need less of it. Try saving more in the first stretches and less in the last one.",
      state: putIn > MOST_PUT_IN ? "missed" : goalState(trip.at === stretches.length, trip.over),
    },
  ];
}
