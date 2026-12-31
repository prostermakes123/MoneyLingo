import { expect, test } from "vitest";
import { dialMiss, playMonths } from "@/lib/games";
import { stopContent, stops, units } from ".";
import { sampleQuestions } from "./samples";
import { questionSchema, unitSchema } from "./schema";
import { simulators } from "./simulators";

const lessons = stops.filter((stop) => stop.number !== null);

test("six units of 20 lessons, in the curriculum's order", () => {
  expect(units).toHaveLength(6);
  for (const unit of units) {
    expect(() => unitSchema.parse(unit)).not.toThrow();
    expect(unit.sections.flatMap((s) => s.lessons)).toHaveLength(20);
  }
  expect(lessons).toHaveLength(120);
  expect(lessons[0]).toMatchObject({ title: "What Is Money?", number: 1 });
  expect(lessons[59].title).toBe("The Borrowing Decision Challenge");
  expect(lessons[119]).toMatchObject({ title: "Your Financial Future Capstone", number: 120 });
});

test("the path adds three checkpoints per unit and four simulations so far, with unique slugs", () => {
  expect(stops).toHaveLength(142);
  expect(new Set(stops.map((s) => s.slug)).size).toBe(142);
  expect(stops[5]).toMatchObject({ title: "First week on your own", simulation: true });
  expect(stops[6].title).toBe("Checkpoint 1");
  expect(stops[12]).toMatchObject({ title: "Payday", simulation: true });
  const theft = stops.findIndex((stop) => stop.title === "The Missing $83");
  expect(stops[theft - 1].number).toBe(30);
  expect(stops[theft + 1].slug).toBe("saving-banking-checkpoint-2");
  const debt = stops.findIndex((stop) => stop.title === "Debt Monsters");
  expect(stops[debt - 1].number).toBe(59);
  expect(stops[debt + 1].number).toBe(60);
});

test("every ready stop has content, and question ids are unique", () => {
  const ids = stops.flatMap((stop) => {
    const found = stopContent(stop.slug);
    expect(!!found || !!stop.simulation, stop.slug).toBe(stop.ready);
    const link = found?.content?.simulator;
    if (link) expect(simulators.map((s) => s.slug)).toContain(link);
    return found?.questions.map((q) => q.id) ?? [];
  });
  expect(new Set(ids).size).toBe(ids.length);
});

test("sample questions are valid", () => {
  for (const q of sampleQuestions) expect(() => questionSchema.parse(q)).not.toThrow();
});

const activities = lessons.flatMap((stop) => {
  const content = stopContent(stop.slug)?.content;
  return content ? [content.activity, ...(content.warmUp ? [content.warmUp] : [])] : [];
});

test("a trading game can always be finished, whatever you trade first", () => {
  for (const game of activities)
    if (game.kind === "trade") {
      const canFinish = (held: string, left: typeof game.traders): boolean => {
        if (held === game.goal) return true;
        const open = left.filter((trader) => trader.wants === held);
        return open.length > 0 && open.every((t) => canFinish(t.has, left.filter((other) => other !== t)));
      };
      expect(canFinish(game.start, game.traders), game.prompt).toBe(true);
    }
});

test("a money trip can reach all four parts of the economy in time", () => {
  for (const game of activities)
    if (game.kind === "flow") {
      const reaches = (path: typeof game.places): boolean =>
        new Set(path.map((place) => place.role)).size === 4 ||
        (path.length < game.stops &&
          path[path.length - 1].choices.some(({ to }) => {
            const next = game.places.find((place) => place.name === to);
            return !!next && reaches([...path, next]);
          }));
      expect(reaches([game.places[0]]), game.prompt).toBe(true);
    }
});

test("an ordering game isn't already in order when it's shown alphabetically", () => {
  for (const game of activities)
    if (game.kind === "order") {
      const names = game.items.map((item) => item.text);
      expect(names.toSorted((a, b) => a.localeCompare(b))).not.toEqual(names);
    }
});

test("a months game can be won without borrowing, and can be lost", () => {
  for (const game of activities)
    if (game.kind === "months") {
      const plays = game.months
        .reduce<number[][]>((all, month) => all.flatMap((p) => month.choices.map((_, i) => [...p, i])), [[]])
        .map((picks) => playMonths(game, picks));
      expect(plays.some((p) => p.left >= 0 && p.owed === 0), game.prompt).toBe(true);
      expect(plays.some((p) => p.left < 0), game.prompt).toBe(true);
    }
});

test("every dial goal can be hit, and none starts out solved", () => {
  for (const game of activities)
    if (game.kind === "dial") {
      const settings = game.sliders.reduce<number[][]>(
        (all, { max, step }) =>
          all.flatMap((v) => Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => [...v, i * step])),
        [[]],
      );
      const start = game.sliders.map((slider) => slider.start);
      for (const [i, round] of game.rounds.entries()) {
        expect(settings.some((v) => !dialMiss(game, i, v)), round.text).toBe(true);
        expect(dialMiss(game, i, start), round.text).toBeDefined();
      }
    }
});
