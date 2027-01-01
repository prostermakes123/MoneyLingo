import { expect, test } from "vitest";
import { stops } from "@/content";
import { mornings } from "@/content/open-market";
import { answer, callIt, type Market, marketGoals, newMarket, nextMorning, openingPrice, ordersAt, ringBell, seeOrders, setPrice } from "./open-market";

/** Runs all four mornings, getting wrong only what `slips` says to. */
function play({ calls = 0, prices = 0, ask = -1 } = {}) {
  let market = newMarket();
  mornings.forEach((morning, i) => {
    const { opens, last, ask: question } = morning;
    market = seeOrders(callIt(market, calls-- > 0 ? (opens === "higher" ? "lower" : "higher") : opens));
    market = ringBell(setPrice(market, prices-- > 0 ? last : openingPrice(morning)));
    market = answer(market, question.choices.find((choice) => !!choice.best === (i !== ask))!);
    market = nextMorning(market);
  });
  return market;
}
const missed = (market: Market) => marketGoals(market).flatMap(({ state, text }) => (state === "done" ? [] : [text]));

test("each morning has one best price, where buyers and sellers balance, and it moves the way the news says", () => {
  expect(mornings.map(openingPrice)).toEqual([54, 36, 920, 29]);
  for (const morning of mornings) {
    const best = openingPrice(morning);
    const { wanted, offered, trades } = ordersAt(morning, best);
    expect(wanted).toBe(offered);
    expect(best > morning.last ? "higher" : "lower").toBe(morning.opens);
    for (let price = morning.min; price <= morning.max; price += morning.step) {
      if (price !== best) expect(ordersAt(morning, price).trades).toBeLessThan(trades);
    }
    expect(morning.ask.choices.filter((choice) => choice.best)).toHaveLength(1);
  }
});

test("a good week passes, even with one wrong call and one wrong price", () => {
  expect(play().over).toBe(true);
  expect(missed(play())).toEqual([]);
  expect(missed(play({ calls: 1, prices: 1 }))).toEqual([]);
});

test("each mistake misses its own goal", () => {
  const goals = marketGoals(newMarket()).map(({ text }) => text);
  expect(missed(play({ calls: 2 }))).toEqual([goals[0]]);
  expect(missed(play({ prices: 2 }))).toEqual([goals[1]]);
  mornings.forEach((_, i) => expect(missed(play({ ask: i }))).toEqual([goals[i + 2]]));
});

test("a wrong price says which way to go, and the market opens at the right one", () => {
  const low = ringBell(setPrice(seeOrders(callIt(newMarket(), "higher")), 50));
  expect(low.price).toBe(54);
  expect(low.note!.text).toMatch(/only 20 shares trade\. A higher price brings in more sellers/);
  expect(ringBell(setPrice(seeOrders(callIt(newMarket(), "higher")), 57)).note!.text).toMatch(/A lower price brings in more buyers/);
});

test("steps can't be skipped", () => {
  const market = newMarket();
  expect(seeOrders(market)).toBe(market);
  expect(setPrice(market, 54)).toBe(market);
  expect(ringBell(market)).toBe(market);
  expect(answer(market, mornings[0].ask.choices[0])).toBe(market);
  expect(nextMorning(market)).toBe(market);
});

test("every goal points at a lesson to review", () => {
  for (const { lesson } of marketGoals(newMarket())) expect(stops.map((stop) => stop.slug)).toContain(lesson);
});
