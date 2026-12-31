import { expect, test } from "vitest";
import { stops } from "@/content";
import { ACTUAL, advice, type AmountId, amounts, type ClueId, EXPECTED, MISSING, START, statement, type SuspectId, suspects, THIEF } from "@/content/case";
import {
  accuse,
  answerAdvice,
  type Case,
  caseGoals,
  checkLines,
  checkSuspects,
  checkTotal,
  cluesAt,
  lineIds,
  newCase,
  pickedTotal,
  pinLine,
  pinProof,
  suspectIds,
  togglePick,
} from "./case";

type Plan = {
  lines: (id: (typeof lineIds)[number]) => ClueId | null;
  picks: AmountId[];
  proof: (id: SuspectId) => ClueId;
  accused: SuspectId;
  hold: number;
  act: number;
};
const amountIds = Object.keys(amounts) as AmountId[];
const best = (step: "hold" | "act") => advice[step].choices.findIndex((choice) => choice.best);
const good: Plan = {
  lines: (id) => statement[id].clue,
  picks: amountIds.filter((id) => amounts[id].missed),
  proof: (id) => suspects[id].clues[0],
  accused: THIEF,
  hold: best("hold"),
  act: best("act"),
};

function solve(plan: Plan) {
  let file = newCase();
  for (const id of lineIds) file = pinLine(file, id, plan.lines(id));
  file = checkLines(file);
  for (const id of plan.picks) file = togglePick(file, id);
  file = checkTotal(file);
  for (const id of suspectIds) file = pinProof(file, id, plan.proof(id));
  file = checkSuspects(accuse(file, plan.accused));
  file = answerAdvice(file, advice.hold.choices[plan.hold]);
  return answerAdvice(file, advice.act.choices[plan.act]);
}
const missed = (file: Case) => caseGoals(file).flatMap(({ state, lesson }) => (state === "done" ? [] : [lesson]));

test("the statement and Ravi's math both add up, and differ by the missing money", () => {
  const sum = (list: number[]) => list.reduce((total, amount) => total + amount, 0);
  expect(START + sum(lineIds.map((id) => statement[id].amount))).toBe(ACTUAL);
  const counted = sum(amountIds.filter((id) => !amounts[id].missed).map((id) => amounts[id].amount));
  expect(START + statement.wages.amount - counted).toBe(EXPECTED);
  expect(sum(good.picks.map((id) => amounts[id].amount))).toBe(MISSING);
});

test("a careful detective meets every goal", () => {
  const file = solve(good);
  expect(file.over).toBe(true);
  expect(missed(file)).toEqual([]);
});

test("each mistake misses the goal of the lesson it comes from", () => {
  expect(missed(solve({ ...good, lines: (id) => (id === "mbq" ? null : statement[id].clue) }))).toEqual(["understanding-bank-statements"]);
  // This also adds up to $83, but Ravi had counted the cash and the burgers.
  expect(missed(solve({ ...good, picks: ["cash", "machine", "app", "burgers"] }))).toEqual(["what-is-an-atm"]);
  expect(missed(solve({ ...good, accused: "dana" }))).toEqual(["what-is-a-bank-routing-number"]);
  expect(missed(solve({ ...good, proof: (id) => (id === "kai" ? "pizza" : suspects[id].clues[0]) }))).toEqual(["what-is-a-bank-routing-number"]);
  expect(missed(solve({ ...good, hold: 0 }))).toEqual(["how-debit-card-transactions-work"]);
  expect(missed(solve({ ...good, act: 0 }))).toEqual(["how-debit-card-transactions-work"]);
});

test("a step can't be finished early", () => {
  const file = newCase();
  expect(checkLines(file)).toBe(file);
  const adding = togglePick({ ...file, step: "total" }, "cash");
  expect(checkTotal(adding)).toBe(adding);
  expect(pickedTotal(togglePick(adding, "cash"))).toBe(0);
  const naming = accuse({ ...file, step: "suspects" }, THIEF);
  expect(checkSuspects(naming)).toBe(naming);
});

test("every clue needed for a step is on the board by then", () => {
  for (const id of lineIds) if (statement[id].clue) expect(cluesAt(newCase())).toContain(statement[id].clue);
  for (const id of suspectIds) expect(cluesAt({ ...newCase(), step: "suspects" })).toEqual(expect.arrayContaining(suspects[id].clues));
});

test("every goal points at a lesson to review", () => {
  for (const { lesson } of caseGoals(newCase())) expect(stops.map((stop) => stop.slug)).toContain(lesson);
});
