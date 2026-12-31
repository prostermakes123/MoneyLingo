"use client";

import { Trophy } from "lucide-react";
import Link from "next/link";
import { Coin } from "@/components/coin";
import { ProgressBar } from "@/components/progress-bar";
import { SectionPath } from "@/components/section-path";
import { Stats } from "@/components/stats";
import type { PathUnit } from "@/content";
import { nextStop, stopsIn, stopState, useProgress } from "@/lib/progress";

/** A unit's path. With no `slug`, it shows the unit with the next lesson, or the last one finished if that isn't ready. */
export function UnitPath({ path, slug }: { path: PathUnit[]; slug?: string }) {
  const progress = useProgress();
  if (!progress) return <div className="city"><p className="wrap min-h-dvh py-20 text-center text-muted">Loading your path…</p></div>;

  const all = path.flatMap(stopsIn);
  const next = nextStop(all, progress);
  const here = next?.ready ? next : (all.findLast((stop) => stop.slug in progress) ?? all[0]);
  const index = path.findIndex((unit) => (slug ? unit.slug === slug : stopsIn(unit).includes(here)));
  const unit = path[index];
  const stops = stopsIn(unit);
  const done = stops.filter((stop) => stop.slug in progress).length;

  return (
    <div className="city">
      <div className="wrap max-w-2xl py-8 sm:py-12">
        <div className="card p-5 sm:p-7">
          <div className="flex items-center gap-5">
            <Coin color={unit.color} icon={unit.icon} />
            <div>
              <p className="text-sm font-semibold text-muted">Unit {index + 1} of {path.length}</p>
              <h1 className="text-2xl sm:text-3xl">{unit.title}</h1>
            </div>
          </div>
          <div className="mt-6">
            <Stats stops={all} progress={progress} />
          </div>
          <div className="mt-5">
            <ProgressBar label="Unit progress" value={done} max={stops.length} />
          </div>
          <p className="mt-2 flex items-center gap-2 text-sm font-medium">
            {done === stops.length ? (
              <>
                <Trophy aria-hidden className="size-5" /> Unit mastered
              </>
            ) : (
              `${done} of ${stops.length} stops finished`
            )}
          </p>
          {next?.ready ? (
            <Link href={`/learn/lesson/${next.slug}`} className="btn btn-primary mt-5 w-full">
              {next === all[0] ? "Start" : "Continue"}: {next.title}
            </Link>
          ) : (
            <p className="mt-5 rounded-2xl bg-green-wash p-4 font-medium">
              {next
                ? "You've finished every lesson that's ready. More are on the way, and you can replay any finished stop."
                : "You've finished the whole course. You can replay any stop below."}
            </p>
          )}
        </div>

        <div className="mt-10">
          {unit.sections.map((section, i) => (
            <SectionPath key={section.title} unit={unit} section={i} stateOf={(stop) => stopState(stop, all, progress)} />
          ))}
        </div>

        <nav aria-label="Other units" className="mt-14 flex flex-wrap justify-center gap-4">
          {index > 0 && (
            <Link href={`/learn/unit/${path[index - 1].slug}`} className="btn btn-quiet">Unit {index}</Link>
          )}
          <Link href="/curriculum" className="btn btn-quiet">All units</Link>
          {index < path.length - 1 && (
            <Link href={`/learn/unit/${path[index + 1].slug}`} className="btn btn-quiet">Unit {index + 2}</Link>
          )}
        </nav>
      </div>
    </div>
  );
}
