import { expect, test } from "vitest";
import { stops } from "@/content";
import { type DebtId, debts, MONTHS, offers, PAY, surprises } from "@/content/debts";
import { answerOffer, type Battle, battleGoals, debtIds, endMonth, growth, hit, newBattle, payMinimums, totalOwed, undo } from "./debts";

type Plan = { order: DebtId[]; picks: number[]; keep?: number; minimums?: boolean };
const fastest: DebtId[] = ["payday", "card", "car", "dentist"];
const good: Plan = { order: fastest, picks: [1, 2] };

/** Pays the minimums, then puts everything above `keep` on the debts in order. */
function fight({ order, picks, keep = 150, minimums = true }: Plan) {
  const answers = [...picks];
  let battle = newBattle();
  while (!battle.over) {
    if (battle.deciding) battle = answerOffer(battle, offers[battle.month].choices[answers.shift()!]);
    if (minimums) battle = payMinimums(battle);
    for (const id of order) battle = hit(battle, id, battle.cash - (battle.month < 7 ? keep : 0));
    battle = endMonth(battle);
  }
  return battle;
}
const missed = (battle: Battle) => battleGoals(battle).flatMap(({ state, lesson }) => (state === "done" ? [] : [lesson]));

test("paying minimums, then the fastest-growing debt, meets every goal", () => {
  const battle = fight(good);
  expect(missed(battle)).toEqual([]);
});

test("the smallest debt first also works, but leaving the payday loan for last doesn't", () => {
  const smallest = fight({ ...good, order: ["dentist", "payday", "card", "car"] });
  expect(missed(smallest)).toEqual([]);
  expect(smallest.cost).toBeGreaterThan(fight(good).cost);
  expect(missed(fight({ ...good, order: ["dentist", "car", "card", "payday"] }))).toEqual(["how-credit-card-debt-builds"]);
});

test("each mistake misses the goal of the lesson it comes from", () => {
  expect(missed(fight({ ...good, minimums: false }))).toContain("minimum-payments-explained");
  expect(missed(fight({ ...good, picks: [0, 2] }))).toContain("understanding-apr");
  expect(missed(fight({ ...good, picks: [2, 2] }))).toContain("understanding-apr");
  expect(missed(fight({ ...good, picks: [1, 0] }))).toContain("identity-theft-and-credit-fraud");
  expect(missed(fight({ ...good, keep: 0 }))).toEqual(["the-borrowing-decision-challenge"]);
});

test("paying shrinks a debt and its growth, and can be taken back", () => {
  const start = newBattle();
  expect(growth(start, "payday")).toBe(90);
  const after = hit(start, "payday", 100);
  expect(after).toMatchObject({ cash: PAY - 100, owed: { payday: 200 } });
  expect(growth(after, "payday")).toBe(60);
  expect(undo(payMinimums(after))).toEqual(start);
  // Never more than you owe or have.
  expect(hit(start, "dentist", 999)).toMatchObject({ cash: PAY - 150, owed: { dentist: 0 } });
  expect(hit(start, "car", 999)).toMatchObject({ cash: 0, owed: { car: debts.car.owed - PAY } });
});

test("playing at random never passes, and no money appears or goes missing", () => {
  let seed = 1;
  const random = (n: number) => Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n);
  const borrowed = totalOwed(newBattle());
  for (let game = 0; game < 500; game++) {
    let battle = newBattle();
    let [spent, months] = [0, 0];
    while (!battle.over) {
      if (battle.deciding) {
        const choice = offers[battle.month].choices[random(3)];
        spent += choice.cost ?? 0;
        battle = answerOffer(battle, choice);
      }
      for (let i = random(8); i > 0; i--) battle = hit(battle, debtIds[random(4)], [25, 100, 999][random(3)]);
      expect(battle.cash).toBeGreaterThanOrEqual(0);
      spent += surprises[battle.month]?.cost ?? 0;
      battle = endMonth(battle);
      months++;
    }
    expect(months).toBeLessThanOrEqual(MONTHS);
    expect(battle.cash - totalOwed(battle)).toBe(months * PAY - spent - battle.cost - borrowed);
    expect(missed(battle)).not.toEqual([]);
  }
});

test("every goal points at a lesson to review", () => {
  for (const { lesson } of battleGoals(newBattle())) expect(stops.map((stop) => stop.slug)).toContain(lesson);
});
