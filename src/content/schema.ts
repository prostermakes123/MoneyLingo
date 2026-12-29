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

export const lessonContentSchema = z.object({
  minutes: z.number().int().min(3).max(5),
  objectives: z.array(text).min(1),
  explanation: z.array(text).min(1),
  vocabulary: z.array(z.object({ term: text, meaning: text })).min(1),
  example: z.object({ title: text, body: text }),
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
export type Lesson = z.infer<typeof lessonSchema>;
export type Unit = z.infer<typeof unitSchema>;
