import type { LessonContent, Question, Unit } from "./schema";
import { getPaid } from "./units/get-paid";
import { bankIt } from "./units/bank-it";
import { makeItLast } from "./units/make-it-last";
import { taxTime } from "./units/tax-time";
import { setSomeAside } from "./units/set-some-aside";
import { theEconomyAroundYou } from "./units/the-economy-around-you";
import { borrowSmart } from "./units/borrow-smart";
import { afterGraduation } from "./units/after-graduation";
import { yourOwnPlace } from "./units/your-own-place";
import { protectIt } from "./units/protect-it";
import { growIt } from "./units/grow-it";
import { buildYourOwn } from "./units/build-your-own";

/** Order here, and inside each unit, is the order students see. */
export const units = [
  getPaid,
  bankIt,
  makeItLast,
  taxTime,
  setSomeAside,
  theEconomyAroundYou,
  borrowSmart,
  afterGraduation,
  yourOwnPlace,
  protectIt,
  growIt,
  buildYourOwn,
];

/** A lesson, simulation or checkpoint on the path, without its text so pages stay light. Only lessons have a number. */
export type Stop = { slug: string; title: string; ready: boolean; number: number | null; simulation?: boolean };

let count = 0;

const checkpointSlug = (unit: Unit, i: number) => unit.sections[i].checkpointSlug ?? `${unit.slug}-checkpoint-${i + 1}`;

export const path = units.map((unit) => ({
  slug: unit.slug,
  title: unit.title,
  summary: unit.summary,
  color: unit.color,
  icon: unit.icon,
  sections: unit.sections.map((section, i) => {
    const stops: Stop[] = section.lessons.map((lesson) => ({
      slug: lesson.slug,
      title: lesson.title,
      ready: !!lesson.content,
      number: ++count,
    }));
    if (section.simulation) {
      // It comes last, or just before the unit challenge.
      const at = section.checkpoint ? stops.length : stops.length - 1;
      stops.splice(at, 0, { ...section.simulation, ready: true, number: null, simulation: true });
    }
    if (section.checkpoint) stops.push({ slug: checkpointSlug(unit, i), title: `Checkpoint ${i + 1}`, ready: true, number: null });
    return { title: section.title, stops };
  }),
}));

export type PathUnit = (typeof path)[number];

export const stops = path.flatMap((unit) => unit.sections.flatMap((section) => section.stops));

/** What a stop teaches or asks. Checkpoints have questions only. */
export function stopContent(slug: string): { content?: LessonContent; questions: Question[] } | undefined {
  for (const unit of units) {
    for (const [i, section] of unit.sections.entries()) {
      const content = section.lessons.find((lesson) => lesson.slug === slug)?.content;
      if (content) return { content, questions: content.questions };
      if (section.checkpoint && slug === checkpointSlug(unit, i)) return { questions: section.checkpoint };
    }
  }
}
