import { z } from "zod";

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const text = z.string().trim().min(1);

export const questionSchema = z
  .object({
    id: slug,
    prompt: text,
    // Every choice explains itself, so wrong answers teach too.
    choices: z.array(z.object({ text, why: text })).min(2).max(4),
    answer: z.number().int().nonnegative(),
  })
  .refine((q) => q.answer < q.choices.length, "answer must point at a choice");

export const activitySchema = z.discriminatedUnion("kind", [
  // Put each item in the right group. `bucket` is an index into `buckets`.
  z
    .object({
      kind: z.literal("sort"),
      prompt: text,
      buckets: z.array(text).min(2).max(3),
      items: z.array(z.object({ text, bucket: z.number().int().nonnegative(), why: text })).min(3),
    })
    .refine((a) => a.items.every((item) => item.bucket < a.buckets.length), "bucket must point at a group"),
  // Make a choice and see what happens. There's no single right answer.
  z.object({
    kind: z.literal("scenario"),
    prompt: text,
    choices: z.array(z.object({ text, outcome: text })).min(2).max(4),
  }),
  // Split all of the income across the categories, covering each one's minimum. Amounts move in $10 steps.
  z
    .object({
      kind: z.literal("allocate"),
      prompt: text,
      income: z.number().positive().multipleOf(10),
      categories: z
        .array(z.object({ name: text, min: z.number().nonnegative().multipleOf(10), why: text }))
        .min(3),
    })
    .refine((a) => a.categories.reduce((sum, c) => sum + c.min, 0) <= a.income, "minimums must fit the income"),
]);

export const lessonContentSchema = z.object({
  // Lessons take 3 to 5 minutes. Unit challenges can run longer.
  minutes: z.number().int().min(3).max(10),
  objectives: z.array(text).min(1),
  explanation: z.array(text).min(1),
  vocabulary: z.array(z.object({ term: text, meaning: text })).min(1),
  example: z.object({ title: text, body: text }),
  activity: activitySchema,
  // Slug of a simulator to offer when the lesson is finished.
  simulator: slug.optional(),
  questions: z.array(questionSchema).min(3),
});

export const lessonSchema = z.object({
  // Progress is saved against the slug: never change one after release.
  slug,
  title: text,
  // A lesson with no content yet is shown as "coming soon".
  content: lessonContentSchema.optional(),
});

export const sectionSchema = z.object({
  title: text,
  lessons: z.array(lessonSchema).length(5),
  // Sections 1-3 end in a checkpoint. Section 4 ends in the unit challenge.
  checkpoint: z.array(questionSchema).min(5).optional(),
});

export const unitSchema = z.object({
  slug,
  title: text,
  summary: text,
  color: z.string().regex(/^#[0-9A-F]{6}$/),
  icon: z.enum(["wallet", "landmark", "credit-card", "trending-up", "receipt", "compass"]),
  sections: z.array(sectionSchema).length(4),
});

export type Question = z.infer<typeof questionSchema>;
export type Activity = z.infer<typeof activitySchema>;
export type LessonContent = z.infer<typeof lessonContentSchema>;
export type Section = z.infer<typeof sectionSchema>;
export type Unit = z.infer<typeof unitSchema>;
