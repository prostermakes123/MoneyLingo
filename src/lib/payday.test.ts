import { expect, test } from "vitest";
import { stops } from "@/content";
import { type JarId, payWeeks } from "@/content/payday";
import {
  answerEvent,
  answerLoan,
  askAboutSlip,
  newPayday,
  nextWeek,
  type Payday,
  paydayGoals,
  paySlip,
  pickWork,
  setJar,
  startWeek,
  takePay,
  total,
} from "./payday";

type Plan = { offers: number[]; ask: boolean; loan: boolean; jars: [JarId, number][][]; events: number[] };
const good: Plan = {
  offers: [1, 2],
  ask: true,
  loan: false,
  // What each jar holds after each payday, with the last one taking the rest.
  jars: [
    [["food", 50], ["fun", 60], ["bills", 115], ["savings", Infinity]],
    [["food", 50], ["bills", 205], ["fun", 0], ["savings", Infinity]],
    [["food", 50], ["bills", 210], ["fun", 15], ["savings", Infinity]],
    [["food", 50], ["bills", 300], ["fun", 10], ["savings", Infinity]],
  ],
  events: [0, 1, 0, 0, 1],
};

function live({ offers, ask, loan, jars, events }: Plan) {
  const [picks, answers] = [[...offers], [...events]];
  let month = newPayday();
  while (!month.over) {
    const week = payWeeks[month.week];
    if (month.step === "work") month = pickWork(month, week.offers![picks.shift()!]);
    if (ask) month = askAboutSlip(month);
    month = takePay(month);
    if (month.step === "loan") month = answerLoan(month, loan);
    for (const [jar, amount] of jars[month.week]) month = setJar(month, jar, amount);
    expect(month.loose, `week ${month.week + 1}`).toBe(0);
    month = startWeek(month);
    while (month.step === "event") month = answerEvent(month, week.events[month.event].choices[answers.shift()!]);
    month = nextWeek(month);
  }
  return month;
}
const missed = (month: Payday) => paydayGoals(month).flatMap(({ state, lesson }) => (state === "done" ? [] : [lesson]));

test("a planned month meets every goal", () => {
  const month = live(good);
  expect(missed(month)).toEqual([]);
  expect(month).toMatchObject({ takeHome: 910, needs: 580, wants: 85, jars: { bills: 0, food: 0, fun: 0, savings: 245 } });
});

test("each mistake misses the goal of the lesson it comes from", () => {
  expect(missed(live({ ...good, loan: true }))).toContain("different-ways-people-earn-money");
  expect(missed(live({ ...good, offers: [0, 2] }))).toContain("understanding-salary-vs-hourly-pay");
  expect(missed(live({ ...good, ask: false }))).toContain("understanding-your-pay-stub");
  // The theme park, with nothing in the Fun jar.
  expect(missed(live({ ...good, events: [0, 0, 0, 0, 1] }))).toContain("when-the-job-market-moves");
  const noSaving = good.jars.map((week) => [...week.slice(0, 3), ["savings", 0], ["food", Infinity]] as [JarId, number][]);
  expect(missed(live({ ...good, jars: noSaving }))).toContain("understanding-your-pay-stub");
});

test("pay slips add up to the cent, and only the second one is short", () => {
  let month = pickWork(newPayday(), payWeeks[0].offers![1]);
  expect(paySlip(month)).toMatchObject({ hours: 24, gross: 360, net: 325 });
  expect(paySlip(askAboutSlip(month))).toEqual(paySlip(month));
  month = { ...month, week: 1, extraHours: 0 };
  expect(paySlip(month).hours).toBe(12);
  expect(paySlip(askAboutSlip(month)).hours).toBe(16);
  for (const week of [0, 1, 2, 3])
    for (const skippedShift of [true, false]) {
      const { gross, payroll, tax, net } = paySlip({ ...month, week, skippedShift });
      expect(tax).toBeGreaterThan(0);
      expect(payroll + tax + net).toBeCloseTo(gross);
    }
});

test("playing at random rarely passes, and no money appears or goes missing", () => {
  let seed = 1;
  const random = (n: number) => Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n);
  let wins = 0;
  for (let game = 0; game < 500; game++) {
    const jars = good.jars.map(() => {
      const order = (["bills", "food", "fun", "savings"] as JarId[]).sort(() => random(3) - 1);
      return order.map((jar, i): [JarId, number] => [jar, i === 3 ? Infinity : random(40) * 5]);
    });
    const month = live({ offers: [random(3), random(3)], ask: !random(2), loan: !random(2), jars, events: [3, 2, 2, 2, 2].map(random) });
    expect(Math.min(...Object.values(month.jars))).toBeGreaterThanOrEqual(0);
    expect(total(month) + month.needs + month.wants).toBe(month.takeHome);
    if (missed(month).length === 0) wins++;
  }
  expect(wins).toBeLessThan(25);
});

test("every goal points at a lesson to review", () => {
  for (const { lesson } of paydayGoals(newPayday())) expect(stops.map((stop) => stop.slug)).toContain(lesson);
});
