import { expect, test } from "vitest";
import { stops } from "@/content";
import { type LineId, pitches, report, SPARE, TOP_LEDGE } from "@/content/credit-climb";
import { checkReport, type Climb, climbGoals, finish, flag, grab, height, ledgeFor, newClimb, payCard, pitchNow, reportLines, setPay } from "./credit-climb";

const best = (id: string) => pitches.find((pitch) => pitch.id === id)!.holds.findIndex(({ miss }) => !miss);
function play({ pay = SPARE, flags = ["late", "phone"] as LineId[], swap = {} as Record<string, number> } = {}) {
  let climb = newClimb();
  for (let pitch = pitchNow(climb); pitch; pitch = pitchNow(climb)) {
    const next: Climb = pitch.id === "card" ? payCard(setPay(climb, pay)) : pitch.id === "report" ? checkReport(flags.reduce(flag, climb)) : grab(climb, swap[pitch.id] ?? best(pitch.id));
    expect(next.at).toBe(climb.at + 1);
    climb = next;
  }
  return finish(climb);
}
const missed = (climb: Climb) => climbGoals(climb).flatMap(({ state }, i) => (state === "done" ? [] : [i]));

test("the safe route meets every goal and reaches the top ledge", () => {
  for (const pay of [SPARE, 240]) {
    const climb = play({ pay });
    expect(climb.over).toBe(true);
    expect(missed(climb)).toEqual([]);
    expect(climb.score).toBeGreaterThanOrEqual(TOP_LEDGE);
  }
  expect(play().score).toBe(738);
});

test("every bad hold misses one goal, and ends lower than the safe route", () => {
  for (const { id, holds } of pitches)
    holds.forEach((hold, i) => {
      if (!hold.miss) return;
      const climb = play({ swap: { [id]: i } });
      expect(climb.note).not.toBeNull();
      expect(climb.score, hold.name).toBeLessThan(play().score!);
      // A true late payment is on the report too, and leaving it alone is right.
      expect(missed(climb), hold.name).toHaveLength(1);
    });
});

test("sliding the payment moves you, and 30% is too much", () => {
  let climb = grab(newClimb(), best("first"));
  expect(height(climb)).toBe(614);
  climb = setPay(climb, 9_999);
  expect(climb.pay).toBe(SPARE);
  expect(height(climb)).toBe(668);
  expect(missed(play({ pay: 230 }))).toEqual([1]);
});

test("only real mistakes come off the report", () => {
  expect(missed(play({ flags: ["late"] }))).toEqual([3]);
  expect(play({ flags: ["late"] }).score).toBe(play().score! - 35);
  expect(play({ flags: ["address"] }).score).toBe(play().score! - 70);
  expect(missed(play({ flags: ["late", "phone", "card"] }))).toEqual([3]);
  const late = play({ swap: { due: 1 }, flags: ["late", "phone", "missed"] });
  expect(missed(late)).toEqual([2, 3]);
  expect(reportLines(late)).toContain("missed");
  expect(reportLines(play())).not.toContain("missed");
  // You have to mark something first.
  let climb = newClimb();
  while (pitchNow(climb)!.id !== "report") climb = pitchNow(climb)!.id === "card" ? payCard(climb) : grab(climb, best(pitchNow(climb)!.id));
  expect(checkReport(climb)).toBe(climb);
});

test("the worst route stays on the scale", () => {
  const worst = Object.fromEntries(pitches.filter(({ holds }) => holds.length).map(({ id, holds }) => [id, holds.findIndex(({ move }) => move === Math.min(...holds.map((hold) => hold.move)))]));
  const climb = play({ pay: 0, flags: ["card"], swap: { ...worst, fix: 0 } });
  expect(climb.score).toBeGreaterThanOrEqual(300);
  expect(missed(climb)).toEqual([0, 1, 2, 3, 4, 5]);
  expect([738, 650, 400].map((score) => ledgeFor(score).rate)).toEqual([7, 12, 19]);
});

test("moves that don't belong to this pitch do nothing, and goals point to real lessons", () => {
  const start = newClimb();
  for (const next of [payCard(start), setPay(start, 50), flag(start, "late"), checkReport(start), finish(start), grab(start, 5)]) expect(next).toBe(start);
  for (const { lesson } of climbGoals(start)) expect(stops.some(({ slug }) => slug === lesson), lesson).toBe(true);
  expect(Object.values(report).filter(({ wrong }) => wrong)).toHaveLength(2);
});
