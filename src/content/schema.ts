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
  // One moment at a time: name the job, or the group, it belongs to. `job` is an index into `jobs`.
  // With a `wallet`, a right call also moves that person's money.
  z
    .object({
      kind: z.literal("quick-call"),
      prompt: text,
      wallet: z.object({ person: text, amount: z.number().positive() }).optional(),
      // `hint` is shown when this job is the wrong call, so it can't give the answer away.
      jobs: z
        .array(
          z.object({
            name: text,
            icon: z.enum(["pay", "compare", "save", "need", "want", "employer", "self", "invest"]),
            term: text.optional(),
            hint: text,
          }),
        )
        .min(2)
        .max(3),
      moments: z
        .array(
          z.object({
            day: text.optional(),
            text,
            job: z.number().int().nonnegative(),
            amount: z.number().nonnegative().optional(),
            why: text,
          }),
        )
        .min(3),
      ending: text,
    })
    .refine((a) => a.moments.every((m) => m.job < a.jobs.length), "job must point at a job")
    .refine(
      (a) => !a.wallet || a.moments.every((m) => (a.jobs[m.job]?.icon === "compare") === !m.amount),
      "comparing moves no money, and paying and saving always do",
    )
    .refine(
      (a) => !a.wallet || a.moments.reduce((sum, m) => sum + (m.amount ?? 0), 0) <= a.wallet.amount,
      "the wallet can't go below zero",
    ),
  // Swap from `start` to `goal`. Each trader swaps once, and says `no` to anything they don't want.
  z.object({
    kind: z.literal("trade"),
    prompt: text,
    start: text,
    goal: text,
    traders: z.array(z.object({ name: text, has: text, wants: text, no: text })).min(2),
    ending: text,
  }),
  // Pick what comes next. `items` are in the right order, and `hint` is for picking one too early.
  z.object({
    kind: z.literal("order"),
    prompt: text,
    first: text,
    next: text,
    items: z.array(z.object({ text, when: text, why: text, hint: text })).min(3),
    ending: text,
  }),
  // Follow one bill from place to place, starting at the first. A choice with no `to` keeps it, which ends the trip.
  z
    .object({
      kind: z.literal("flow"),
      prompt: text,
      stops: z.number().int().min(4),
      places: z
        .array(
          z.object({
            name: text,
            role: z.enum(["household", "business", "bank", "government"]),
            text,
            choices: z.array(z.object({ text, to: text.optional() })).min(2),
          }),
        )
        .min(4),
      stopped: text,
      ending: text,
    })
    .refine(
      (a) => a.places.every((p) => p.choices.every((c) => !c.to || a.places.some((q) => q.name === c.to))),
      "every choice must lead to a place",
    ),
  // Fill a cart: all the needs have to fit, but everything together can't. A need says what happens `without` it.
  z
    .object({
      kind: z.literal("cart"),
      prompt: text,
      budget: z.number().positive(),
      items: z
        .array(z.object({ name: text, price: z.number().positive(), without: text.optional() }))
        .min(4),
      ending: text,
    })
    .refine((a) => a.items.reduce((sum, i) => sum + (i.without ? i.price : 0), 0) <= a.budget, "the needs must fit")
    .refine((a) => a.items.reduce((sum, i) => sum + i.price, 0) > a.budget, "something has to be left out"),
  // One choice a month, with `bills` due every month. `now` changes the money on hand, `monthly` adds a bill
  // from this month on, and `owe` is borrowed money that still has to be paid back.
  z.object({
    kind: z.literal("months"),
    prompt: text,
    bills: z.number().positive(),
    months: z
      .array(
        z.object({
          name: text,
          text,
          income: z.number().nonnegative(),
          choices: z
            .array(
              z.object({
                text,
                now: z.number().optional(),
                monthly: z.number().positive().optional(),
                owe: z.number().positive().optional(),
                outcome: text,
              }),
            )
            .min(2),
        }),
      )
      .min(2),
    stuck: text,
    ending: text,
  }),
  // Move sliders until the numbers hit each round's goals. A line is `base` plus `per[i]` for each step of slider i,
  // and the last line is the total. A goal is `on` a slider or line, and says what's wrong when it's missed.
  z
    .object({
      kind: z.literal("dial"),
      prompt: text,
      sliders: z
        .array(
          z.object({
            name: text,
            unit: z.enum(["dollars", "hours"]),
            max: z.number().positive(),
            step: z.number().positive(),
            start: z.number().nonnegative(),
          }),
        )
        .min(1),
      lines: z
        .array(
          z.object({
            name: text,
            unit: z.enum(["dollars", "cents", "percent"]),
            base: z.number().optional(),
            per: z.array(z.number()),
          }),
        )
        .min(1),
      rounds: z
        .array(
          z.object({
            text,
            goals: z
              .array(
                z.object({
                  on: text,
                  min: z.object({ at: z.number(), no: text }).optional(),
                  max: z.object({ at: z.number(), no: text }).optional(),
                }),
              )
              .min(1),
            why: text,
          }),
        )
        .min(1),
      ending: text,
    })
    .refine((a) => a.lines.every((line) => line.per.length === a.sliders.length), "every line needs a number per slider")
    .refine(
      (a) => a.rounds.every((r) => r.goals.every((g) => [...a.sliders, ...a.lines].some(({ name }) => name === g.on))),
      "a goal must be on a slider or a line",
    ),
  // Tap the right line on a document. `line` is an index into `lines`, and `about` explains a line, right or wrong.
  z
    .object({
      kind: z.literal("spot"),
      prompt: text,
      title: text,
      lines: z.array(z.object({ text, value: text.optional(), about: text })).min(3),
      finds: z.array(z.object({ ask: text, line: z.number().int().nonnegative() })).min(1),
      ending: text,
    })
    .refine((a) => a.finds.every((find) => find.line < a.lines.length), "line must point at a line"),
]);

export const lessonContentSchema = z.object({
  // Lessons take 3 to 5 minutes. Unit challenges can run longer.
  minutes: z.number().int().min(3).max(10),
  objectives: z.array(text).min(1),
  // An optional situation to react to before anything is explained.
  opening: activitySchema.optional(),
  explanation: z.array(text).min(1),
  vocabulary: z.array(z.object({ term: text, meaning: text })).min(1),
  // An optional first game, played before the example.
  warmUp: activitySchema.optional(),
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
  lessons: z.array(lessonSchema).min(1),
  // A playable simulation of the section's lessons, which comes before the checkpoint or unit challenge.
  simulation: z.object({ slug, title: text }).optional(),
  // A section without a checkpoint ends in the unit challenge.
  checkpoint: z.array(questionSchema).min(5).optional(),
  // For a checkpoint that has moved, so scores saved under its old slug still count.
  checkpointSlug: slug.optional(),
});

export const unitSchema = z.object({
  slug,
  title: text,
  summary: text,
  color: z.string().regex(/^#[0-9A-F]{6}$/),
  icon: z.enum(["wallet", "landmark", "credit-card", "trending-up", "receipt", "compass", "briefcase", "piggy-bank", "globe", "graduation-cap", "house", "shield"]),
  sections: z.array(sectionSchema).min(1),
});

export type Question = z.infer<typeof questionSchema>;
export type Activity = z.infer<typeof activitySchema>;
export type LessonContent = z.infer<typeof lessonContentSchema>;
export type Section = z.infer<typeof sectionSchema>;
export type Unit = z.infer<typeof unitSchema>;
