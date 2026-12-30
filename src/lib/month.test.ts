import { expect, test } from "vitest";
import { events } from "@/content/month-events";
import { choose, type Game, goals, startMonth } from "./month";

const over = (game: Game) => game.turn === game.deck.length;
const wins = (game: Game) => goals(game).every((goal) => goal.met);

/** A repeatable stand-in for Math.random. */
const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const play = (game: Game, pick: (game: Game) => number): Game => (over(game) ? game : play(choose(game, pick(game)), pick));
const canWin = (game: Game): boolean =>
  over(game) ? wins(game) : game.deck[game.turn].choices.some((_, i) => canWin(choose(game, i)));

const by = (value: (choice: (typeof events)[number]["choices"][number]) => number) => (game: Game) => {
  const scores = game.deck[game.turn].choices.map(value);
  return scores.indexOf(Math.max(...scores));
};

test("money only moves where the rules say", () => {
  const start = startMonth(seeded(1));
  const next = choose(start, 0);
  expect([next.cash, next.savings, next.card]).toEqual([1600 - 150 - 650, 350, 0]);
  expect(start).toMatchObject({ cash: 1600, savings: 200, turn: 0 });
});

test("a bill checking can't cover comes from savings, then the card", () => {
  const next = choose({ ...startMonth(seeded(1)), cash: 100, savings: 200 }, 2);
  expect([next.cash, next.savings, next.card]).toEqual([0, 0, 350]);
});

test("every month can be won, but not by always spending or never having fun", () => {
  let spender = 0;
  let saver = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const start = startMonth(seeded(seed * 7919));
    expect(canWin(start), `seed ${seed}`).toBe(true);
    if (wins(play(start, by((c) => (c.fun ?? 0) * 1000 - (c.cash ?? 0) + (c.card ?? 0))))) spender++;
    if (wins(play(start, by((c) => (c.cash ?? 0) - (c.card ?? 0) - (c.later?.amount ?? 0))))) saver++;
  }
  expect(spender).toBeLessThan(20);
  expect(saver).toBeLessThan(20);
});

test("every postponed problem still comes due within the month", () => {
  for (const event of events)
    for (const [i, choice] of event.choices.entries())
      if (choice.later) {
        const game = { ...startMonth(seeded(3)), turn: 8 };
        game.deck = [...game.deck.slice(0, 8), event];
        expect(choose(game, i).news.join()).toContain(choice.later.name);
      }
});
