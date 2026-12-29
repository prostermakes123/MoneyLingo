import { Flag } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Coin } from "@/components/coin";
import { path, stops } from "@/content";

export const metadata: Metadata = {
  title: "Curriculum",
  description: "All six units and 120 lessons, from what money is to a plan for life after high school.",
};

const ready = stops.filter((stop) => stop.ready && stop.number).length;

export default function CurriculumPage() {
  return (
    <div className="wrap py-14 sm:py-20">
      <h1 className="text-4xl sm:text-5xl">Six units, 120 lessons</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Each lesson is planned to take 3 to 5 minutes: a short idea, a real-life example, something to try and a quick
        quiz. {ready} of 120 lessons are ready so far, starting with Unit 1.
      </p>

      <nav aria-label="Units" className="mt-8 flex flex-wrap gap-3">
        {path.map((unit, i) => (
          <a
            key={unit.slug}
            href={`#${unit.slug}`}
            className="rounded-xl border-2 border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy hover:bg-green-wash"
          >
            {i + 1}. {unit.title}
          </a>
        ))}
      </nav>

      {path.map((unit, i) => (
        <section key={unit.slug} id={unit.slug} aria-labelledby={`${unit.slug}-title`} className="mt-16">
          <div className="flex items-start gap-5">
            <Coin color={unit.color} icon={unit.icon} />
            <div>
              <h2 id={`${unit.slug}-title`} className="text-2xl sm:text-3xl">
                Unit {i + 1}: {unit.title}
              </h2>
              <p className="mt-2 text-muted">{unit.summary}</p>
              <p className="mt-3">
                <Link href={`/learn/unit/${unit.slug}`} className="link">Open the Unit {i + 1} path</Link>
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {unit.sections.map((section) => (
              <div key={section.title} className="border-l-[6px] pl-5" style={{ borderColor: unit.color }}>
                <h3 className="text-lg">{section.title}</h3>
                <ol className="mt-3">
                  {section.stops.map((stop) => (
                    <li key={stop.slug} className={`flex gap-3 py-1.5 ${stop.number ? "" : "font-semibold text-navy"}`}>
                      <span className="flex w-8 shrink-0 items-center justify-end font-bold tabular-nums text-muted">
                        {stop.number ?? <Flag aria-hidden className="size-5 text-navy" />}
                      </span>
                      <span>{stop.title}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
