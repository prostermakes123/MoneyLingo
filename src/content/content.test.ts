import { expect, test } from "vitest";
import { lessonNumber, lessons, units } from ".";
import { sampleQuestions } from "./samples";
import { questionSchema, unitSchema } from "./schema";

test("six units of 20 lessons, in the curriculum's order", () => {
  expect(units).toHaveLength(6);
  for (const unit of units) {
    expect(() => unitSchema.parse(unit)).not.toThrow();
    expect(unit.sections.flatMap((s) => s.lessons)).toHaveLength(20);
  }
  expect(lessons).toHaveLength(120);
  expect(lessons[0].title).toBe("What Is Money?");
  expect(lessons[59].title).toBe("The Borrowing Decision Challenge");
  expect(lessons[119].title).toBe("Your Financial Future Capstone");
});

test("slugs are unique and map to lesson numbers", () => {
  expect(new Set(lessons.map((l) => l.slug)).size).toBe(120);
  expect(new Set(units.map((u) => u.slug)).size).toBe(6);
  expect(lessonNumber("what-is-money")).toBe(1);
  expect(lessonNumber("your-financial-future-capstone")).toBe(120);
});

test("sample questions are valid", () => {
  for (const q of sampleQuestions) expect(() => questionSchema.parse(q)).not.toThrow();
});
