import { unit1 } from "./units/unit-1";
import { unit2 } from "./units/unit-2";
import { unit3 } from "./units/unit-3";
import { unit4 } from "./units/unit-4";
import { unit5 } from "./units/unit-5";
import { unit6 } from "./units/unit-6";

/** Order here, and inside each unit, is the order students see. */
export const units = [unit1, unit2, unit3, unit4, unit5, unit6];

export const lessons = units.flatMap((unit) => unit.sections.flatMap((section) => section.lessons));

const numbers = new Map(lessons.map((lesson, i) => [lesson.slug, i + 1]));

export const lessonNumber = (slug: string) => numbers.get(slug);
