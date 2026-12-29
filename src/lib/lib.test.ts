import { afterEach, expect, test, vi } from "vitest";
import { stops } from "@/content";
import { sampleQuestions } from "@/content/samples";
import { nextStop, parseProgress, saveScore, stopState } from "./progress";
import { answer, percent, startQuiz } from "./quiz";

afterEach(() => vi.unstubAllGlobals());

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
  expect(nextStop(stops, five)?.title).toBe("Checkpoint 1");
  expect(stopState(stops[0], stops, five)).toBe("done");
  expect(stopState({ ...stops[5], ready: false }, stops, five)).toBe("soon");
  expect(nextStop(stops, Object.fromEntries(stops.map((s) => [s.slug, 0])))).toBeUndefined();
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
