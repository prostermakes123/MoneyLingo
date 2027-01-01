import { expect, test } from "vitest";
import { stops } from "@/content";
import { type CollegeId, colleges, LAST_AGE, type LenderId, lenders, type PaperId, papers, type ProgramId, programs } from "@/content/two-lives";
import { awards, clues, endStory, enroll, GRADUATES, hoursLeft, type Lives, livesGoals, lockGuess, need, netPrice, newLives, offered, passes, pickCollege, pickLender, pickPaper, pickProgram, race, sendPapers, setAge, setBorrow, setGuess, signLoan } from "./two-lives";

const keys = <T extends string>(record: Record<T, unknown>) => Object.keys(record) as T[];
type Plan = { papers: PaperId[]; college: CollegeId; program: ProgramId; extra: number; lender: LenderId; off: number };
const good: Plan = { papers: ["fafsa", "nurses", "guild", "volunteer"], college: "clair", program: "community", extra: 0, lender: "federal", off: 0 };

function toGuess(change: Partial<Plan> = {}) {
  const plan = { ...good, ...change };
  let lives = sendPapers(plan.papers.reduce(pickPaper, newLives()));
  lives = enroll(pickProgram(pickCollege(lives, plan.college), plan.program));
  return signLoan(pickLender(setBorrow(lives, need(lives) + plan.extra), plan.lender));
}
/** Works the guess out from the clues on the screen, then adds `off`. */
function play(change: Partial<Plan> = {}) {
  const lives = toGuess(change);
  const { gap, gain } = clues(race(lives));
  const guess = (gain > 0 ? Math.min(LAST_AGE, Math.round(GRADUATES + gap / gain)) : LAST_AGE) + (change.off ?? 0);
  return endStory(setAge(lockGuess(setGuess(lives, guess)), LAST_AGE));
}
const missed = (lives: Lives) => livesGoals(lives).flatMap(({ state }, i) => (state === "done" ? [] : [i]));

test("the best offers are the ones that look worst or plainest", () => {
  expect(keys(colleges).map(netPrice)).toEqual([21_000, 31_000, 16_000]);
  expect(hoursLeft(good)).toBe(0);
  expect(awards(good)).toBe(3_500);
  expect(need(good)).toBe(25_500);
});

test("a careful run meets every goal: Jude is ahead at first, and Nora catches up around 30", () => {
  const lives = play();
  expect(lives.over).toBe(true);
  expect(missed(lives)).toEqual([]);
  const rows = race(lives);
  expect(rows).toHaveLength(LAST_AGE - 18 + 1);
  expect(rows[4].jude).toBeGreaterThan(20_000);
  expect(rows[4].nora).toBeLessThan(-25_500);
  expect(passes(rows)).toBeGreaterThanOrEqual(28);
  expect(passes(rows)).toBeLessThanOrEqual(32);
});

test("each mistake misses its own goal", () => {
  expect(missed(play({ papers: ["nurses", "guild", "volunteer"] }))).toEqual([0]);
  expect(missed(play({ papers: ["fafsa", "sweepstakes", "nurses"] }))).toEqual([1]);
  expect(missed(play({ papers: ["fafsa", "nurses", "guild", "guaranteed"] }))).toEqual([1]);
  for (const college of ["riverton", "lakeside"] as const) expect(missed(play({ college }))).toEqual([2]);
  for (const program of ["fast", "evergreen"] as const) expect(missed(play({ program }))).toEqual([3]);
  expect(missed(play({ extra: 500 }))).toEqual([4]);
  expect(missed(play({ lender: "private" }))).toEqual([4]);
  expect(missed(play({ off: 4 }))).toEqual([5]);
});

test("the clues on the screen are enough to guess well, whatever happened before", () => {
  for (const paper of [good.papers, [] as PaperId[]])
    for (const college of keys(colleges))
      for (const program of keys(programs))
        for (const lender of keys(lenders))
          for (const extra of [0, offered(good) - need(good)]) expect(missed(play({ papers: paper, college, program, lender, extra })), `${college} ${program} ${lender} ${extra}`).not.toContain(5);
});

test("steps can't be skipped, and a loan has to cover the bill", () => {
  const fresh = newLives();
  for (const next of [enroll, signLoan, lockGuess, endStory]) expect(next(fresh)).toBe(fresh);
  const busy = keys(papers).reduce(pickPaper, fresh);
  expect(hoursLeft(busy)).toBeLessThan(0);
  expect(sendPapers(busy)).toBe(busy);
  const short = toGuess({ extra: -500 });
  expect(short.step).toBe("loan");
  expect(short.wrong).toEqual([]);
  expect(offered(short)).toBeGreaterThan(need(short));
  const watching = lockGuess(toGuess());
  expect(endStory(watching)).toBe(watching);
});

test("the guess isn't given away early, and every goal points at a lesson to review", () => {
  const wrong = lockGuess(setGuess(toGuess(), LAST_AGE));
  expect(livesGoals(wrong)[5].state).toBe("open");
  for (const { lesson } of livesGoals(wrong)) expect(stops.map((stop) => stop.slug)).toContain(lesson);
});
