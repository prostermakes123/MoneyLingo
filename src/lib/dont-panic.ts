import { type Act, COURSE, EMERGENCY, type FundId, funds, HOME, MONTHLY, prices, type RideChoice, rideStops, SAVED, SHIFTS } from "@/content/dont-panic";
import { type Goal, goalState } from "./week";

/** The most that's safe to ride with. */
export const SPARE_CASH = SAVED - EMERGENCY - COURSE;
export const END = prices.length - 1;
const HALF = MONTHLY * 6;
/** When someone who sold or stopped feels safe enough to get back on. */
const SAFE = 12;
const HOME_DAY = 25;

type Mark = "spread" | "fee" | "money" | "stay" | "chase" | "need";

export type Ride = {
  step: "fund" | "money" | "ride";
  fund: FundId | null;
  start: number;
  /** Half-years since the ride began. */
  t: number;
  /** One for each stop so far. */
  acts: Act[];
  wrong: Mark[];
  note: { right: boolean; text: string } | null;
  over: boolean;
};

export const newRide = (): Ride => ({ step: "fund", fund: null, start: 4_000, t: 0, acts: [], wrong: [], note: null, over: false });

/** Petra rides the whole market with the same money, and sells at the bottom of the crash. */
const petra: Act[] = ["keep", "keep", "sell", "emergency", "keep", "setAside"];

export type Row = { value: number; putIn: number; off: boolean };

/** Replays a ride from its choices, with what it's worth after every half-year. */
export function replay({ fund, start, acts }: Pick<Ride, "fund" | "start" | "acts">, until: number): Row[] {
  const { up, down, fee } = funds[fund ?? "market"];
  let riding = start;
  let cash = 0;
  let putIn = start;
  /** When cash goes back on the ride. Until then, new money stays in cash too. */
  let backAt = 0;
  let off = false;
  /** Half-years when the monthly money goes to a lender, or there isn't any. */
  let busy = 0;
  let homePaid = false;
  const rows: Row[] = [];

  const take = (amount: number) => {
    const fromCash = Math.min(cash, amount);
    cash -= fromCash;
    riding = Math.max(0, riding - (amount - fromCash));
  };
  const sell = (back: number) => {
    cash += riding;
    riding = 0;
    off = true;
    backAt = back;
  };
  const board = () => {
    riding += cash;
    cash = 0;
    off = false;
    backAt = 0;
  };
  const does: Record<Act, (t: number) => void> = {
    keep: () => {},
    emergency: () => {},
    borrow: () => {
      riding += 3_000;
      busy = 8;
    },
    sell: (t) => sell(t < 5 ? 5 : SAFE),
    pause: () => (backAt = SAFE),
    wait: () => (backAt = HOME_DAY),
    back: board,
    sellSome: () => take(SHIFTS),
    payday: () => (busy += 4),
    chase: () => (riding *= 0.4),
    leave: () => {},
    setAside: () => {
      take(HOME);
      homePaid = true;
    },
    sellAll: () => sell(28),
  };

  for (let t = 0; t <= until; t++) {
    if (t) {
      const change = prices[t] / prices[t - 1] - 1;
      riding *= 1 + change * (change > 0 ? up : down) - fee / 200;
      if (busy) busy--;
      else {
        putIn += HALF;
        if (backAt) cash += HALF;
        else riding += HALF;
      }
      if (t === HOME_DAY && !homePaid) take(HOME);
      if (t === backAt) board();
    }
    const stop = rideStops.findIndex(({ at }) => at === t);
    const act = acts[stop];
    if (act) {
      does[act](t);
      if (rideStops[stop].from === "Your boss") busy++;
    }
    rows.push({ value: riding + cash, putIn, off });
  }
  return rows;
}

export const petraRows = (ride: Pick<Ride, "start">, until: number) => replay({ fund: "market", start: ride.start, acts: petra }, until);

export const pickFund = (ride: Ride, fund: FundId): Ride => {
  if (ride.step !== "fund") return ride;
  const { narrow, fee, why } = funds[fund];
  const wrong: Mark[] = narrow ? ["spread"] : fee > 0.1 ? ["fee"] : [];
  return { ...ride, step: "money", fund, wrong, note: { right: !wrong.length, text: why } };
};

export const setStart = (ride: Ride, start: number): Ride => (ride.step === "money" ? { ...ride, start } : ride);

export const canUseEmergency = ({ start }: Pick<Ride, "start">) => SAVED - COURSE - start >= SHIFTS;

export function buckleUp(ride: Ride): Ride {
  if (ride.step !== "money") return ride;
  const right = ride.start <= SPARE_CASH;
  const text = right
    ? "Your safety net and your course money stay on the ground, so a drop can't ruin your plans."
    : canUseEmergency(ride)
      ? "That's more than you can spare. Part of your safety net is on the ride now, and it could drop right when you need it."
      : "That's more than you can spare. Most of your safety net is on the ride now, so it won't be there when you need it.";
  return { ...ride, step: "ride", wrong: right ? ride.wrong : [...ride.wrong, "money"], note: { right, text } };
}

/** The stop you're at, or null while the ride is moving or finished. */
export function stopNow({ step, t, acts }: Pick<Ride, "step" | "t" | "acts">) {
  const stop = rideStops[acts.length];
  return step === "ride" && stop?.at === t ? stop : null;
}

export const isMoving = (ride: Ride) => ride.step === "ride" && ride.t < END && !stopNow(ride);

export const tick = (ride: Ride): Ride => (isMoving(ride) ? { ...ride, t: ride.t + 1 } : ride);

export function choicesNow(ride: Ride): RideChoice[] {
  const stop = stopNow(ride);
  if (!stop) return [];
  return stop.off && replay(ride, ride.t)[ride.t].off ? stop.off : stop.choices;
}

export function choose(ride: Ride, act: Act): Ride {
  const choice = choicesNow(ride).find((option) => option.act === act);
  if (!choice || (act === "emergency" && !canUseEmergency(ride))) return ride;
  const { miss, why } = choice;
  return { ...ride, acts: [...ride.acts, act], wrong: miss ? [...ride.wrong, miss] : ride.wrong, note: { right: !miss, text: why } };
}

export const getOff = (ride: Ride): Ride => (ride.step === "ride" && ride.t === END ? { ...ride, over: true } : ride);

export function rideGoals({ step, wrong, over }: Ride): Goal[] {
  const state = (mark: Mark, settled = false) => (wrong.includes(mark) ? "missed" : goalState(over || settled, over));
  return [
    {
      text: "Pick a seat that's spread across many kinds of companies",
      lesson: "what-is-diversification",
      missed: "Look at what it holds, not its name. One company or one industry can fall all at once.",
      state: state("spread", step !== "fund"),
    },
    {
      text: "Pay a fee of 0.1% a year or less",
      lesson: "small-fees-big-bites",
      missed: "A fee comes out every year, whether you win or lose. Compare expense ratios before you buy.",
      state: state("fee", step !== "fund"),
    },
    {
      text: "Ride only with money you won't need soon",
      lesson: "risk-vs-potential-return",
      missed: "Take out your emergency savings and anything you'll spend soon. Only the rest can wait out a drop.",
      state: state("money", step === "ride"),
    },
    {
      text: "Stick to your plan, up and down",
      lesson: "what-is-market-volatility",
      missed: "Selling or stopping when you're scared means missing the climb back. Write the plan while you're calm, and then follow it.",
      state: state("stay"),
    },
    {
      text: "Don't borrow, and don't chase a hot stock",
      lesson: "what-is-an-index-fund",
      missed: "It's very hard to know the next winner, and card or payday interest grows faster than most investments.",
      state: state("chase"),
    },
    {
      text: "Get money off the ride before you need it",
      lesson: "saving-vs-investing",
      missed: "Move money you'll need within a few years to savings. Leave the rest to grow.",
      state: state("need"),
    },
  ];
}
