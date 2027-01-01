import type { Choice } from "@/content/desk";
import { type Morning, mornings, SPARE } from "@/content/open-market";
import { dollars } from "./finance";
import { type Goal, goalState } from "./week";

type Ask = Morning["ask"]["goal"];

export type Market = {
  morning: number;
  step: "news" | "called" | "price" | "ask" | "done";
  /** Where the slider is. */
  price: number;
  /** Mornings you called the wrong way, and mornings you opened at the wrong price. */
  calls: number;
  prices: number;
  missed: Ask[];
  note: { right: boolean; text: string } | null;
  over: boolean;
};

export const newMarket = (): Market => ({ morning: 0, step: "news", price: mornings[0].last, calls: 0, prices: 0, missed: [], note: null, over: false });

/** What buyers want and sellers offer at a price. Only the smaller of the two can trade. */
export function ordersAt({ buyers, sellers }: Pick<Morning, "buyers" | "sellers">, price: number) {
  const wanted = buyers.reduce((sum, { limit, shares }) => sum + (limit >= price ? shares : 0), 0);
  const offered = sellers.reduce((sum, { limit, shares }) => sum + (limit <= price ? shares : 0), 0);
  return { wanted, offered, trades: Math.min(wanted, offered) };
}

/** The price where the most changes hands. */
export function openingPrice(morning: Morning) {
  let best = morning.min;
  for (let price = morning.min; price <= morning.max; price += morning.step) {
    if (ordersAt(morning, price).trades > ordersAt(morning, best).trades) best = price;
  }
  return best;
}

export function callIt(market: Market, way: Morning["opens"]): Market {
  if (market.step !== "news") return market;
  const { opens, why } = mornings[market.morning];
  const right = way === opens;
  return { ...market, step: "called", calls: market.calls + (right ? 0 : 1), note: { right, text: `It should open ${opens}. ${why}` } };
}

export const seeOrders = (market: Market): Market => (market.step === "called" ? { ...market, step: "price", note: null } : market);

export const setPrice = (market: Market, price: number): Market => (market.step === "price" ? { ...market, price } : market);

/** Opens at the slider's price. If that's not the best one, it's explained, and the market opens where it should. */
export function ringBell(market: Market): Market {
  if (market.step !== "price") return market;
  const morning = mornings[market.morning];
  const { unit } = morning;
  const best = openingPrice(morning);
  const right = market.price === best;
  const { wanted, offered, trades } = ordersAt(morning, market.price);
  const most = ordersAt(morning, best).trades;
  const text = right
    ? `At ${dollars(best)}, buyers want ${wanted} and sellers offer ${offered}. All ${most} ${unit} trade.`
    : `At ${dollars(market.price)}, buyers want ${wanted} and sellers offer ${offered}, so ${trades ? `only ${trades}` : "no"} ${unit} trade. A ${market.price > best ? "lower" : "higher"} price brings in more ${market.price > best ? "buyers" : "sellers"}. At ${dollars(best)}, ${most} trade.`;
  return { ...market, step: "ask", price: best, prices: market.prices + (right ? 0 : 1), note: { right, text } };
}

export function answer(market: Market, choice: Choice): Market {
  if (market.step !== "ask") return market;
  const { goal } = mornings[market.morning].ask;
  return { ...market, step: "done", missed: choice.best ? market.missed : [...market.missed, goal], note: { right: !!choice.best, text: choice.why } };
}

export function nextMorning(market: Market): Market {
  if (market.step !== "done") return market;
  const morning = market.morning + 1;
  if (morning === mornings.length) return { ...market, over: true };
  return { ...market, morning, step: "news", price: mornings[morning].last, note: null };
}

export function marketGoals({ calls, prices, missed, over }: Market): Goal[] {
  const upTo = (wrong: number) => (wrong > SPARE ? "missed" : goalState(over, over));
  const asked = (goal: Ask) => (missed.includes(goal) ? "missed" : goalState(over, over));
  const enough = `at least ${mornings.length - SPARE} of ${mornings.length} mornings`;
  return [
    {
      text: `Call which way the price will move on ${enough}`,
      lesson: "what-makes-stock-prices-change",
      missed: "Ask how the news compares with what people already expected, and whether it brings in more buyers or more sellers.",
      state: upTo(calls),
    },
    {
      text: `Open at the price that trades the most on ${enough}`,
      lesson: "what-makes-stock-prices-change",
      missed: "If buyers want more than sellers offer, the price is too low. If sellers offer more, it's too high. Stop where they balance.",
      state: upTo(prices),
    },
    {
      text: "Explain what happened to a customer's order",
      lesson: "what-is-a-stock-exchange",
      missed: "A market order trades right away at the best price. A limit order waits for its price or better.",
      state: asked("order"),
    },
    {
      text: "Work out a dividend yield",
      lesson: "what-is-a-stock",
      missed: "Dividend yield is the yearly dividend divided by the price of a share.",
      state: asked("stock"),
    },
    {
      text: "Tell a bond owner what she'll get back",
      lesson: "what-is-a-bond",
      missed: "A bond is a loan. If the borrower doesn't default, you get interest, and your money back at maturity.",
      state: asked("bond"),
    },
    {
      text: "Give good advice about money that's needed soon",
      lesson: "saving-vs-investing",
      missed: "Money you'll need within about five years usually belongs in savings, because prices can drop right before you need it.",
      state: asked("saving"),
    },
  ];
}
