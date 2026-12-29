import { expect, test } from "vitest";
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

test("the path adds three checkpoints per unit, with unique slugs", () => {
  expect(stops).toHaveLength(138);
  expect(new Set(stops.map((s) => s.slug)).size).toBe(138);
  expect(stops[5].title).toBe("Checkpoint 1");
});

test("every ready stop has content, and question ids are unique", () => {
  const ids = stops.flatMap((stop) => {
    const found = stopContent(stop.slug);
    expect(!!found, stop.slug).toBe(stop.ready);
    const link = found?.content?.simulator;
    if (link) expect(simulators.map((s) => s.slug)).toContain(link);
    return found?.questions.map((q) => q.id) ?? [];
  });
  expect(new Set(ids).size).toBe(ids.length);
});

test("sample questions are valid", () => {
  for (const q of sampleQuestions) expect(() => questionSchema.parse(q)).not.toThrow();
});
