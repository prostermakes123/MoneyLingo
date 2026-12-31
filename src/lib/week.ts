import {
  BUS_DAY,
  CHARGER_DAY,
  DAYS,
  MOLDY_DAY,
  pay as wages,
  prices,
  SAVE_GOAL,
  SHIFT_DAYS,
  SINK_DAY,
  SNEAKER_DAY,
  START_CASH,
  type WeekEventId,
  weekEvents,
  type WeekPlaceId,
} from "@/content/week";
import { dollars } from "./finance";
import type { Option } from "./town";

export type Week = {
  day: number;
  cash: number;
  savings: number;
  /** Dinners at home. */
  food: number;
  bus: boolean;
  charger: boolean;
  fun: boolean;
  /** Dollars earned. Lemons don't count until someone pays for them. */
  earned: number;
  mowed: boolean;
  lemons: boolean;
  leaking: boolean;
  /** A dinner or a repair there was no money for. */
  unpaid: boolean;
  busy: boolean;
  at: WeekPlaceId;
  event: WeekEventId | null;
  news: string[];
  paid: { businesses: number; city: number };
  over: boolean;
};

export const newWeek = (): Week => ({
  day: 1,
  cash: START_CASH,
  savings: 0,
  food: 1,
  bus: false,
  charger: false,
  fun: false,
  earned: 0,
  mowed: false,
  lemons: false,
  leaking: false,
  unpaid: false,
  busy: false,
  at: "grocery",
  event: null,
  news: ["Your cousin is away, and the apartment is yours for a week. There's one dinner in the fridge."],
  paid: { businesses: 0, city: 0 },
  over: false,
});

/** Money you can't put off spending. It comes from savings when your cash runs out. */
function mustPay(week: Week, amount: number): string {
  const cash = Math.min(week.cash, amount);
  const savings = Math.min(week.savings, amount - cash);
  week.cash -= cash;
  week.savings -= savings;
  week.paid.businesses += cash + savings;
  if (cash + savings < amount) {
    week.unpaid = true;
    return " You couldn't cover it all.";
  }
  return savings ? ` ${dollars(savings)} came out of your savings.` : "";
}

export function nextDay(before: Week): Week {
  if (before.event || before.over) return before;
  const week = structuredClone(before);
  week.news = [];
  if (week.food > 0) week.food -= 1;
  else week.news.push(`There was nothing at home for dinner, so you got takeout for ${dollars(prices.takeout)}.${mustPay(week, prices.takeout)}`);
  if (week.day === BUS_DAY && !week.bus) week.news.push("You have no bus pass, so you missed class.");
  if (week.day === CHARGER_DAY && !week.charger) week.news.push("Your phone died, and you had no charger to do your homework with.");
  week.busy = false;
  if (week.day === DAYS) {
    week.over = true;
    return week;
  }
  week.day += 1;
  if (week.day === DAYS && week.leaking) {
    week.leaking = false;
    week.news.push(`The bucket spilled overnight. Cleaning up and fixing the sink cost ${dollars(prices.flood)}.${mustPay(week, prices.flood)}`);
  }
  if (week.day === MOLDY_DAY && week.lemons) {
    week.lemons = false;
    week.news.push("Your lemons went moldy. Nobody wants them now.");
  }
  if (week.day === SINK_DAY) week.event = "sink";
  if (week.day === SNEAKER_DAY) week.event = "sneakers";
  return week;
}

export type WeekChoice = (typeof weekEvents)[WeekEventId]["choices"][number];
const costs: Partial<Record<WeekChoice["id"], number>> = { fix: prices.washer, buy: prices.sneakers };
export const cantChoose = (week: Week, { id }: WeekChoice) => (costs[id] ?? 0) > week.cash;

export function answerEvent(before: Week, { id, outcome }: WeekChoice): Week {
  const week = structuredClone(before);
  week.event = null;
  week.news = [outcome];
  week.cash -= costs[id] ?? 0;
  week.paid.businesses += costs[id] ?? 0;
  if (id === "bucket") week.leaking = true;
  if (id === "buy") week.fun = true;
  return week;
}

/** What you can do at a place today, and the week you'd have afterwards. */
export function optionsAt(week: Week, place: WeekPlaceId): Option<Week>[] {
  const outing = (
    text: string,
    note: string,
    change: (next: Week) => string,
    { price = 0, city = false, blocked = "" }: { price?: number; city?: boolean; blocked?: string | false } = {},
  ): Option<Week> => {
    const next = structuredClone(week);
    next.busy = true;
    next.at = place;
    next.cash -= price;
    next.paid[city ? "city" : "businesses"] += price;
    next.news = [change(next)];
    const reason =
      blocked ||
      (week.busy && "You've already been out today.") ||
      (price > week.cash && `You need ${dollars(price)}, and you have ${dollars(week.cash)}.`);
    return { text, note, blocked: reason || undefined, next };
  };
  const earn = (next: Week, amount: number) => {
    next.cash += amount;
    next.earned += amount;
  };
  // Lemons are only worth something to someone who wants lemons.
  const lemons = (no: string) => (week.lemons ? [outing("Pay with your lemons", "", () => "", { blocked: no })] : []);

  switch (place) {
    case "ortiz": {
      const blocked = week.mowed && "You've mowed his lawn, and it won't need it again this week.";
      return [
        outing(`Mow his lawn for ${dollars(wages.lawn)}`, "It takes the afternoon. He pays you in cash.", (next) => {
          next.mowed = true;
          earn(next, wages.lawn);
          return `You earned ${dollars(wages.lawn)}. You can spend it anywhere in town.`;
        }, { blocked }),
        outing("Mow his lawn for a big box of lemons", "“They're worth $30,” he says.", (next) => {
          next.mowed = true;
          next.lemons = true;
          return "You're the owner of 60 lemons. Now you need someone who wants them.";
        }, { blocked }),
      ];
    }
    case "transit":
      return [
        outing(`Weekly bus pass, ${dollars(prices.bus)}`, "It gets you to class and back. Class starts Wednesday.", (next) => {
          next.bus = true;
          return "You have your bus pass. The city runs the buses, so that money went to the government.";
        }, {
          price: prices.bus,
          city: true,
          blocked: (week.bus && "You have your pass.") || (week.day > BUS_DAY && "It's too late. You already missed class."),
        }),
        ...lemons("The clerk has no use for lemons. The office takes money."),
      ];
    case "bank":
      return [20, 40].map((amount) =>
        outing(`Put ${dollars(amount)} in savings`, "It's set aside for later, and it will still be there next month.", (next) => {
          next.cash -= amount;
          next.savings += amount;
          return `You have ${dollars(next.savings)} in savings.`;
        }, { blocked: amount > week.cash && `You have ${dollars(week.cash)} on you.` }),
      );
    case "grocery": {
      const bag = (text: string, dinners: number, price: number) =>
        outing(`${text}, ${dollars(price)}`, `Food for ${dinners} days. That's ${dollars(price / dinners)} a day.`, (next) => {
          next.food += dinners;
          return `You have ${next.food} days of dinners at home.`;
        }, { price });
      return [bag("Small bag", 3, prices.smallBag), bag("Big shop", 7, prices.bigShop), ...lemons("The store buys its lemons by the truckload. It takes money.")];
    }
    case "cafe":
      return [
        outing(`Work a shift, earn ${dollars(wages.shift)}`, "That's what you take home.", (next) => {
          earn(next, wages.shift);
          return `You earned ${dollars(wages.shift)}. What customers spent at the café became your pay.`;
        }, { blocked: !SHIFT_DAYS.includes(week.day) && "No shifts today. They need help on Tuesday, Thursday and Saturday." }),
      ];
    case "thrift":
      return [
        outing(`Phone charger, ${dollars(prices.charger)}`, "Yours broke, and your homework is on your phone. It's due Friday night.", (next) => {
          next.charger = true;
          return "Your phone is charging again.";
        }, {
          price: prices.charger,
          blocked: (week.charger && "You have one.") || (week.day > CHARGER_DAY && "It's too late. The homework was due Friday."),
        }),
        outing(`Board game, ${dollars(prices.game)}`, "Fun for a rainy evening.", (next) => {
          next.fun = true;
          return "You stayed up way too late playing it.";
        }, { price: prices.game }),
        ...lemons("“Cute, but no,” says the owner. The shop takes money."),
      ];
    case "park":
      return [
        outing("Play basketball with friends, free", "Fun doesn't have to cost anything.", (next) => {
          next.fun = true;
          return "You lost by two and had a great time.";
        }),
        ...(week.lemons
          ? [
              outing(`Sell your lemons, earn ${dollars(wages.lemons)}`, "It takes all afternoon to find people who want some.", (next) => {
                next.lemons = false;
                earn(next, wages.lemons);
                return `You got ${dollars(wages.lemons)} for all of them. Being paid in money would have been easier.`;
              }),
            ]
          : []),
      ];
    case "cinema":
      return [
        outing(`See a movie, ${dollars(prices.movie)}`, "The new one everyone's talking about.", (next) => {
          next.fun = true;
          return "The ending got you.";
        }, { price: prices.movie }),
        ...lemons("You can't buy a ticket with lemons."),
      ];
    case "library":
      return [
        outing("Go to the free film night", "Taxes pay for the library, so it's free for everyone.", (next) => {
          next.fun = true;
          return "Popcorn, a big screen and no ticket price.";
        }),
      ];
  }
}

export type Goal = { text: string; lesson: string; missed: string; state: "done" | "open" | "missed" };

export const goalState = (done: boolean, over: boolean) => (done ? "done" : over ? "missed" : "open");

/** Each goal comes from one lesson. A goal that can't be met any more says so before the week is over. */
export const weekGoals = (week: Week): Goal[] => {
  const { day, over, bus, charger, unpaid } = week;
  const lost = unpaid || (!bus && (over || day > BUS_DAY)) || (!charger && (over || day > CHARGER_DAY));
  return [
    {
      text: "Cover every need: dinner every day, a bus pass by Wednesday and a charger by Friday",
      lesson: "needs-vs-wants",
      missed: "A need went uncovered. Needs with a deadline come first, and wants come after.",
      state: lost ? "missed" : goalState(over, over),
    },
    {
      text: "Do at least one thing just for fun",
      lesson: "needs-vs-wants",
      missed: "Wants aren't bad. Once needs are covered, there's room for one, and some cost nothing.",
      state: goalState(week.fun, over),
    },
    {
      text: `Have ${dollars(SAVE_GOAL)} in savings on Sunday night`,
      lesson: "short-term-vs-long-term-goals",
      missed: "Money holds its value, so what you set aside this week can be spent later. Put some away before it goes to something else.",
      state: over || week.savings < SAVE_GOAL ? goalState(week.savings >= SAVE_GOAL, over) : "open",
    },
    {
      text: "Earn some money you can spend anywhere in town",
      lesson: "opportunity-cost-what-are-you-giving-up",
      missed: "The hours you spent earning lemons were hours you could have been paid for. Lemons only work if the other person wants lemons, and money works everywhere.",
      state: goalState(week.earned > 0, over),
    },
  ];
};
