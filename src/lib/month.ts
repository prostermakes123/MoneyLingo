import { events, type MonthEvent, payday } from "@/content/month-events";
import { dollars } from "./finance";

type Bill = { day: number; name: string; amount: number; surprise?: boolean };

/** The day each event happens. The first is always payday. */
export const days = [1, 4, 8, 11, 14, 18, 21, 25, 28];
const LAST_DAY = 30;

const bills: Bill[] = [
  { day: 3, name: "Rent", amount: 650 },
  { day: 7, name: "Groceries", amount: 70 },
  { day: 10, name: "Phone", amount: 45 },
  { day: 13, name: "Groceries", amount: 70 },
  { day: 16, name: "Car insurance", amount: 130 },
  { day: 20, name: "Groceries", amount: 70 },
  { day: 23, name: "Utilities", amount: 90 },
  { day: 27, name: "Groceries", amount: 70 },
];

export type Game = {
  deck: MonthEvent[];
  turn: number;
  cash: number;
  savings: number;
  card: number;
  fun: number;
  bills: Bill[];
  /** What happened after the last choice, before the next event. */
  news: string[];
};

export function startMonth(random = Math.random): Game {
  const deck = [...events];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return { deck: [payday, ...deck.slice(0, days.length - 1)], turn: 0, cash: 1600, savings: 200, card: 0, fun: 3, bills, news: [] };
}

/** Takes from checking, then savings, then the credit card, and says so when checking isn't enough. */
function pay(game: Game, amount: number): string {
  const cash = Math.min(game.cash, amount);
  const savings = Math.min(game.savings, amount - cash);
  const card = amount - cash - savings;
  game.cash -= cash;
  game.savings -= savings;
  game.card += card;
  return [savings && ` ${dollars(savings)} came from savings.`, card && ` ${dollars(card)} went on your credit card.`]
    .filter(Boolean)
    .join("");
}

/** Applies a choice, then every bill due before the next event. */
export function choose(game: Game, index: number): Game {
  const choice = game.deck[game.turn].choices[index];
  const day = days[game.turn];
  const until = days[game.turn + 1] ?? LAST_DAY + 1;
  const next = { ...game, turn: game.turn + 1, news: [] as string[] };

  const cash = choice.cash ?? 0;
  const moved = Math.min(choice.toSavings ?? 0, next.cash);
  next.cash -= moved;
  next.savings += moved;
  next.card += choice.card ?? 0;
  next.fun = Math.min(10, Math.max(0, next.fun + (choice.fun ?? 0)));
  if (cash > 0) next.cash += cash;
  const short = cash < 0 ? pay(next, -cash) : "";
  if (short) next.news.push(`Checking didn't cover that.${short}`);
  if (choice.later) next.bills = [...next.bills, { ...choice.later, day: Math.min(LAST_DAY, day + 9), surprise: true }];

  for (const bill of next.bills.filter((b) => b.day < until).sort((a, b) => a.day - b.day))
    next.news.push(`Day ${bill.day}: ${bill.name}, ${dollars(bill.amount)}.${pay(next, bill.amount)}`);
  next.bills = next.bills.filter((b) => b.day >= until);
  return next;
}

export const goals = (game: Game) => [
  { text: "Pay for everything without owing on a card", met: game.card === 0 },
  { text: "End with at least $300 in checking and savings", met: game.cash + game.savings >= 300 },
  { text: "Have some fun: at least 5 out of 10", met: game.fun >= 5 },
];
