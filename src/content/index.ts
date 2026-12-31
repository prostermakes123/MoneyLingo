import type { LessonContent, Question } from "./schema";
import { unit1 } from "./units/unit-1";
import { unit2 } from "./units/unit-2";
import { unit3 } from "./units/unit-3";
import { unit4 } from "./units/unit-4";
import { unit5 } from "./units/unit-5";
import { unit6 } from "./units/unit-6";

/** Order here, and inside each unit, is the order students see. */
export const units = [unit1, unit2, unit3, unit4, unit5, unit6];

/** A lesson, simulation or checkpoint on the path, without its text so pages stay light. Only lessons have a number. */
export type Stop = { slug: string; title: string; ready: boolean; number: number | null; simulation?: boolean };

let count = 0;

export const path = units.map(({ slug, title, summary, color, icon, sections }) => ({
  slug,
  title,
  summary,
  color,
  icon,
  sections: sections.map((section, i) => {
    const stops: Stop[] = section.lessons.map((lesson) => ({
      slug: lesson.slug,
      title: lesson.title,
      ready: !!lesson.content,
      number: ++count,
    }));
    if (section.simulation) {
      // It comes last, or just before the unit challenge.
      const at = i < 3 ? stops.length : stops.length - 1;
      stops.splice(at, 0, { slug: `${slug}-simulation-${i + 1}`, title: section.simulation, ready: true, number: null, simulation: true });
    }
    // The fourth section ends in the unit challenge, which is its last lesson.
    if (i < 3) {
      stops.push({
        slug: `${slug}-checkpoint-${i + 1}`,
        title: `Checkpoint ${i + 1}`,
        ready: !!section.checkpoint,
        number: null,
      });
    }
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
      if (section.checkpoint && slug === `${unit.slug}-checkpoint-${i + 1}`) return { questions: section.checkpoint };
    }
  }
}
