import { Flag, Trophy } from "lucide-react";
import type { Metadata } from "next";
import { UnitIcon } from "@/components/unit-icon";
import { lessonNumber, units } from "@/content";

export const metadata: Metadata = {
  title: "Curriculum",
  description: "All six units and 120 lessons, from what money is to a plan for life after high school.",
};

export default function CurriculumPage() {
  return (
    <div className="wrap py-14 sm:py-20">
      <h1 className="text-4xl sm:text-5xl">Six units, 120 lessons</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Each lesson is planned to take 3 to 5 minutes: a short idea, a real-life example, something to try and a quick
        quiz. Lessons are still being written, starting with Unit 1.
      </p>

      <nav aria-label="Units" className="mt-8 flex flex-wrap gap-3">
        {units.map((unit, i) => (
          <a
            key={unit.slug}
            href={`#${unit.slug}`}
            className="rounded-xl border-2 border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy hover:bg-green-wash"
          >
            {i + 1}. {unit.title}
          </a>
        ))}
      </nav>

      {units.map((unit, i) => (
        <section key={unit.slug} id={unit.slug} aria-labelledby={`${unit.slug}-title`} className="mt-16">
          <div className="flex items-start gap-5">
            <UnitIcon unit={unit} />
            <div>
              <h2 id={`${unit.slug}-title`} className="text-2xl sm:text-3xl">
                Unit {i + 1}: {unit.title}
              </h2>
              <p className="mt-2 text-muted">{unit.summary}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {unit.sections.map((section, s) => (
              <div key={section.title} className="border-l-[6px] pl-5" style={{ borderColor: unit.color }}>
                <h3 className="text-lg">{section.title}</h3>
                <ol className="mt-3">
                  {section.lessons.map((lesson) => (
                    <li key={lesson.slug} className="flex gap-3 py-1.5">
                      <span className="w-8 shrink-0 text-right font-bold tabular-nums text-muted">
                        {lessonNumber(lesson.slug)}
                      </span>
                      <span>{lesson.title}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-2 flex items-center gap-3 font-semibold text-navy">
                  <span className="flex w-8 justify-end">
                    {s < 3 ? <Flag aria-hidden className="size-5" /> : <Trophy aria-hidden className="size-5" />}
                  </span>
                  {s < 3 ? `Checkpoint ${s + 1}` : "Finish the challenge to master the unit"}
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
