import { afterEach, expect, test, vi } from "vitest";
import { path, stops } from "@/content";
import { sampleQuestions } from "@/content/samples";
import { nextStop, parseDays, parseProgress, saveScore, stopState, streak } from "./progress";
import { answer, percent, startQuiz } from "./quiz";
import { allDone, getBadges, totalXp } from "./rewards";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

test("lessons repeat missed questions but only score the first try", () => {
  let quiz = startQuiz(sampleQuestions);
  for (const correct of [false, true, true]) quiz = answer(quiz, correct, true);
  expect(quiz.queue).toEqual([sampleQuestions[0]]);
  quiz = answer(quiz, true, true);
  expect(quiz.queue).toHaveLength(0);
  expect(percent(quiz)).toBe(67);
});

test("checkpoints ask each question once", () => {
  let quiz = startQuiz(sampleQuestions);
  for (const correct of [false, true, true]) quiz = answer(quiz, correct, false);
  expect(quiz.queue).toHaveLength(0);
});

test("only the next stop unlocks, and unwritten ones say so", () => {
  expect(stopState(stops[0], stops, {})).toBe("current");
  expect(stopState(stops[1], stops, {})).toBe("locked");
  const five = Object.fromEntries(stops.slice(0, 5).map((s) => [s.slug, 100]));
  expect(nextStop(stops, five)).toBe(stops[5]);
  expect(stopState(stops[0], stops, five)).toBe("done");
  expect(stopState({ ...stops[5], ready: false }, stops, five)).toBe("soon");
  expect(nextStop(stops, Object.fromEntries(stops.map((s) => [s.slug, 0])))).toBeUndefined();
});

test("written stops are open in development, and locked in production unless the switch is on", () => {
  vi.stubEnv("NODE_ENV", "development");
  expect(stopState(stops[1], stops, {})).toBe("open");
  expect(stopState({ ...stops[1], ready: false }, stops, {})).toBe("locked");
  vi.stubEnv("NODE_ENV", "production");
  expect(stopState(stops[1], stops, {})).toBe("locked");
  vi.stubEnv("NEXT_PUBLIC_UNLOCK_ALL", "1");
  expect(stopState(stops[1], stops, {})).toBe("open");
});

test("bad saved data is ignored", () => {
  for (const raw of ["", "nope", "null", "[]", '{"a":"x"}', '{"a":500}']) expect(parseProgress(raw)).toEqual({});
  expect(parseProgress('{"a":80}')).toEqual({ a: 80 });
});

test("keeps the best score, and survives blocked storage", () => {
  const store = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => store.set(k, v),
  });
  expect(saveScore("a", 90)).toBe(true);
  expect(saveScore("a", 50)).toBe(true);
  expect(parseProgress(store.get("learning-progress")!)).toEqual({ a: 90 });

  vi.stubGlobal("localStorage", {
    getItem: () => null,
    setItem: () => {
      throw new Error("blocked");
    },
  });
  expect(saveScore("b", 70)).toBe(false);
});

test("a streak counts back from today, or from yesterday if today isn't done yet", () => {
  const now = new Date(2026, 2, 9, 0, 30); // The day after U.S. clocks change.
  expect(streak([], now)).toBe(0);
  expect(streak(["2026-03-09"], now)).toBe(1);
  expect(streak(["2026-03-07", "2026-03-08", "2026-03-09"], now)).toBe(3);
  expect(streak(["2026-03-07", "2026-03-08"], now)).toBe(2);
  expect(streak(["2026-03-06", "2026-03-07"], now)).toBe(0);
  expect(streak(["2026-03-06", "2026-03-08", "2026-03-09"], now)).toBe(2);
  expect(streak(["2025-12-31", "2026-01-01"], new Date(2026, 0, 1))).toBe(2);
  expect(parseDays('["2026-03-09", 5]')).toEqual([]);
});

test("XP rewards lessons, checkpoints and perfect first tries", () => {
  expect(totalXp(stops, {})).toBe(0);
  expect(totalXp(stops, { "needs-vs-wants": 75 })).toBe(10);
  expect(totalXp(stops, { "needs-vs-wants": 100, "make-it-last-checkpoint-1": 80, "not-a-lesson": 100 })).toBe(35);
});

test("badges are earned by finishing the stops they need", () => {
  const badges = getBadges(path);
  const earned = (count: number) => {
    const progress = Object.fromEntries(stops.slice(0, count).map((s) => [s.slug, 50]));
    return badges.filter((badge) => allDone(badge.needs, progress)).map((badge) => badge.name);
  };
  expect(badges).toHaveLength(14);
  expect(earned(0)).toEqual([]);
  expect(earned(1)).toEqual(["First Lesson"]);
  const first = path[0].sections.flatMap((section) => section.stops).length;
  expect(earned(first - 1)).toEqual(["First Lesson"]);
  expect(earned(first)).toEqual(["First Lesson", "First Paycheck"]);
  expect(earned(stops.length)).toHaveLength(14);
});
