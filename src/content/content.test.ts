import { expect, test } from "vitest";
import { dialMiss, playMonths } from "@/lib/games";
import { stopContent, stops, units } from ".";
import { sampleQuestions } from "./samples";
import { questionSchema, unitSchema } from "./schema";
import { simulators } from "./simulators";

const lessons = stops.filter((stop) => stop.number !== null);

test("the units come in the curriculum's order", () => {
  for (const unit of units) expect(() => unitSchema.parse(unit)).not.toThrow();
  expect(units.map((unit) => unit.sections.flatMap((s) => s.lessons).length)).toEqual([10, 8, 12, 7, 9, 7, 13, 6, 8, 10, 16, 6]);
  expect(lessons[0]).toMatchObject({ title: "Where Money Comes From", number: 1 });
  expect(lessons[9].title).toBe("Challenge: Your First Paycheck");
  expect(lessons[111]).toMatchObject({ title: "Capstone: One Year in Pennywood", number: 112 });
});

test("each simulation sits right after the lessons it uses, and slugs are unique", () => {
  expect(new Set(stops.map((s) => s.slug)).size).toBe(stops.length);
  const around = stops.flatMap((stop, i) => (stop.simulation ? [[stops[i - 1].title, stop.title, stops[i + 1].title]] : []));
  expect(around).toEqual([
    ["Is This Job Real?", "Payday", "Challenge: Your First Paycheck"],
    ["Read It Like a Detective", "The Missing $83", "Checkpoint 1"],
    ["Every Yes Is a No to Something", "First week on your own", "Checkpoint 1"],
    ["When Your Money Earns Money", "The Tax Desk", "Checkpoint 2"],
    ["Sharing Money With Someone", "Time Machine", "Challenge: Reach One Goal"],
    ["Who Else Looks at Your Credit?", "Credit Climb", "Checkpoint 2"],
    ["When Debt Gets Too Big", "Debt Monsters", "Challenge: Borrow, Wait or Walk Away"],
    ["Will It Pay Off?", "Two Lives", "Checkpoint 1"],
    ["When a Purchase Goes Wrong", "Move-In Day", "Checkpoint 2"],
    ["Your Stuff, Your Landlord's Building", "Storm Season", "Checkpoint 1"],
    ["Lend to a Company or a Government", "Open the Market", "Checkpoint 1"],
    ["Your Brain on a Bad Market Day", "Don't Panic", "Checkpoint 2"],
  ]);
});

test("stops that moved keep the slugs that saved progress is stored under", () => {
  const slugs = stops.map((stop) => stop.slug);
  for (const slug of [
    "different-ways-people-earn-money",
    "understanding-salary-vs-hourly-pay",
    "comparing-job-benefits",
    "what-is-a-w-4-form",
    "understanding-your-pay-stub",
    "what-is-payroll-tax",
    "the-first-paycheck-challenge",
    "money-basics-simulation-1",
    "money-basics-simulation-2",
    "saving-banking-simulation-2",
    "tax-time-simulation-2",
    "set-some-aside-simulation-2",
    "borrow-smart-simulation-2",
    "credit-debt-simulation-4",
    "protect-it-simulation-1",
    "after-graduation-simulation-1",
    "your-own-place-simulation-2",
    "grow-it-simulation-1",
    "grow-it-simulation-2",
    "needs-vs-wants",
    "understanding-bank-statements",
    "what-does-filing-taxes-mean",
    "how-credit-cards-work",
    "your-financial-future-capstone",
  ])
    expect(slugs).toContain(slug);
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
  return content ? [content.opening, content.warmUp, content.activity].filter((game) => !!game) : [];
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
