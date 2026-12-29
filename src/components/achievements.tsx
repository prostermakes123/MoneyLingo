"use client";

import Link from "next/link";
import { Coin } from "@/components/coin";
import { ProgressBar } from "@/components/progress-bar";
import { Stats } from "@/components/stats";
import type { PathUnit } from "@/content";
import { stopsIn, useProgress } from "@/lib/progress";
import { allDone, getBadges } from "@/lib/rewards";

export function Achievements({ path }: { path: PathUnit[] }) {
  const progress = useProgress();
  if (!progress) return <p className="min-h-dvh py-10 text-muted">Loading your achievements…</p>;

  const stops = path.flatMap(stopsIn);
  const lessons = stops.filter((stop) => stop.number !== null);
  const lessonsDone = lessons.filter((stop) => stop.slug in progress).length;

  return (
    <>
      <div className="card mt-8 p-5 sm:p-7">
        <Stats stops={stops} progress={progress} />
        <h2 className="mt-6 text-xl">Whole course</h2>
        <p className="mb-2 mt-1 text-muted">{lessonsDone} of {lessons.length} lessons finished</p>
        <ProgressBar label="Course progress" value={lessonsDone} max={lessons.length} />
        <p className="mt-5">
          <Link href="/learn" className="btn btn-primary">{lessonsDone ? "Keep learning" : "Start learning"}</Link>
        </p>
      </div>

      <h2 className="mt-12 text-2xl">Badges</h2>
      <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {getBadges(path).map((badge) => {
          const earned = allDone(badge.needs, progress);
          return (
            <li key={badge.name} className="flex items-center gap-4">
              <Coin color={badge.color} icon={badge.icon} locked={!earned} />
              <span>
                <span className="block font-bold text-navy">{badge.name}</span>
                <span className="block text-sm text-muted">
                  {earned ? "Earned" : badge.how}
                  {!badge.needs.every((stop) => stop.ready) && " (more lessons coming soon)"}
                </span>
              </span>
            </li>
          );
        })}
      </ul>

      <h2 className="mt-12 text-2xl">Units</h2>
      <ul className="mt-5 space-y-6">
        {path.map((unit) => {
          const all = stopsIn(unit);
          const done = all.filter((stop) => stop.slug in progress).length;
          return (
            <li key={unit.slug}>
              <div className="mb-2 flex flex-wrap justify-between gap-x-4">
                <Link href={`/learn/unit/${unit.slug}`} className="link">{unit.title}</Link>
                <span className="text-sm text-muted">
                  {done === all.length ? "Mastered" : `${done} of ${all.length} stops`}
                </span>
              </div>
              <ProgressBar label={`${unit.title} progress`} value={done} max={all.length} />
            </li>
          );
        })}
      </ul>
    </>
  );
}
