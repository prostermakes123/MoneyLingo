import { expect, test } from "vitest";
import { stops } from "@/content";
import { BUDGET, care, events, policies, SAVINGS } from "@/content/storm-season";
import { billAt, careWords, getCare, newYear, nextEvent, planFor, premiums, send, startYear, type Year, yearGoals, yourShare } from "./storm-season";

const smart: Year["cover"] = { liability: 0, health: 0, car: 0, renters: 0 };

/** Plays a year, sending bills to the right place except the first `wrong` ones. */
function play(cover: Year["cover"], { luck = 0, wrong = 0, er = false } = {}) {
  let year = startYear({ ...newYear(() => luck), cover });
  while (!year.over) {
    const bill = billAt(year);
    if (!bill) year = getCare(year, care.choices[er ? 0 : 1]);
    else {
      const covered = bill.covers && planFor(year, bill.covers) ? bill.covers : null;
      year = send(year, wrong-- > 0 ? "life" : covered);
    }
    year = nextEvent(year);
  }
  return year;
}
const missed = (year: Year) => yearGoals(year).flatMap(({ state, lesson }) => (state === "done" ? [] : [lesson]));

test("your share follows the deductible, the percent and the yearly maximum", () => {
  // Lin, in the deductibles lesson.
  expect(yourShare({ name: "", premium: 0, deductible: 500, share: 20 }, 3_000)).toBe(1_000);
  expect(yourShare(policies.health.plans[0], 28_000)).toBe(2_000);
  expect(yourShare(policies.health.plans[0], 28_000, 40)).toBe(1_960);
  expect(yourShare(policies.car.plans[0], 380)).toBe(380);
  expect(yourShare(policies.liability.plans[0], 24_000)).toBe(0);
});

test("the money adds up over the year", () => {
  const year = play(smart);
  // Screen, own car, dent, all care for the year, and belongings.
  expect(year.yours).toBe(120 + 500 + 380 + 2_000 + 250);
  expect(year.savings).toBe(SAVINGS + 12 * (BUDGET - premiums({ cover: smart })) - year.yours);
});

test("good coverage gets through every version of the year, with either car deductible", () => {
  for (const luck of [0, 0.99])
    for (const car of [0, 1]) expect(missed(play({ ...smart, car }, { luck }))).toEqual([]);
});

test("each mistake misses the goal of the lesson it comes from", () => {
  for (const luck of [0, 0.99]) {
    expect(missed(play({ ...smart, health: 1 }, { luck }))).toEqual(["premiums-deductibles-and-copays"]);
    expect(missed(play({ ...smart, car: undefined }, { luck }))).toEqual(["premiums-deductibles-and-copays"]);
    expect(missed(play({ ...smart, phone: 0, life: 0 }, { luck }))).toEqual(["premiums-deductibles-and-copays"]);
    expect(missed(play({ ...smart, liability: undefined }, { luck }))).toContain("why-do-people-need-insurance");
    expect(missed(play({ ...smart, renters: undefined }, { luck }))).toContain("homeowners-and-renters-insurance");
    expect(missed(play({}, { luck }))).toHaveLength(3);
  }
  expect(missed(play(smart, { wrong: 1 }))).toEqual([]);
  expect(missed(play(smart, { wrong: 2 }))).toEqual(["auto-insurance-basics"]);
  expect(missed(play(smart, { er: true }))).toContain("health-insurance-basics");
});

test("a bill can't be paid twice, and coverage can't change once the year starts", () => {
  const year = startYear({ ...newYear(() => 0), cover: smart });
  const paid = send(year, null);
  expect(send(paid, null)).toBe(paid);
  expect(startYear(year)).toBe(year);
  expect(nextEvent(year)).toBe(year);
  expect(getCare(year, care.choices[0])).toBe(year);
});

test("only care the plan helped with counts toward its maximum", () => {
  const paid = (choice: number, cover: Year["cover"]) => getCare({ ...newYear(() => 0), cover, at: events.indexOf(care) }, care.choices[choice]).carePaid;
  expect([0, 1, 2].map((choice) => paid(choice, smart))).toEqual([350, 40, 0]);
  expect([0, 1, 2].map((choice) => paid(choice, {}))).toEqual([0, 0, 0]);
});

test("the words fit the coverage and the mistake", () => {
  for (const choice of care.choices) {
    const { text, why } = careWords(newYear(), choice);
    expect(text + why).not.toMatch(/your plan/);
  }
  const year = startYear({ ...newYear(() => 0), cover: smart });
  expect(send(year, "health").note!.text).toMatch(/^That policy covers doctors, hospitals and medicine\. A small loss/);
  expect(send({ ...year, at: 1 }, null).note!.text).toMatch(/^You have coverage for this\. Liability/);
  const debt = (cover: Year["cover"]) => yearGoals(play(cover)).find(({ lesson }) => lesson === "premiums-deductibles-and-copays")!.missed;
  expect(debt({ ...smart, phone: 0, life: 0 })).toMatch(/^You spent \$408 on coverage you could do without/);
  expect(debt({ ...smart, health: 1 })).toMatch(/^Add up/);
});

test("seasons run in order, and every goal points at a lesson to review", () => {
  expect(events.map(({ season }) => season)).toEqual([...events.map(({ season }) => season)].sort());
  for (const { lesson } of yearGoals(newYear())) expect(stops.map((stop) => stop.slug)).toContain(lesson);
});
