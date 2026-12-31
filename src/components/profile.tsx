"use client";

import Link from "next/link";
import { useState } from "react";
import { Stats } from "@/components/stats";
import type { Stop } from "@/content";
import { resetProgress, useProgress } from "@/lib/progress";

export function Profile({ stops }: { stops: Stop[] }) {
  const progress = useProgress();
  const [erased, setErased] = useState(false);
  if (!progress) return <p className="min-h-dvh py-10 text-muted">Loading your progress…</p>;

  return (
    <>
      <div className="card mt-8 p-5 sm:p-7">
        <Stats stops={stops} progress={progress} />
        <p className="mt-5">
          You&apos;ve finished {stops.filter((stop) => stop.slug in progress).length} of {stops.length} stops.{" "}
          <Link href="/achievements" className="link">See your achievements</Link>
        </p>
      </div>
      <h2 className="mt-12 text-2xl">Your data</h2>
      <p className="mt-3">
        Your scores, the days you learned and your town are saved only in this browser. We don&apos;t ask for your
        name or send your progress anywhere. On a shared computer, anyone using this browser can see it.
      </p>
      <button
        type="button"
        className="btn btn-quiet mt-6"
        onClick={() => {
          if (!window.confirm("Erase all your progress, XP, badges, streak and your town? This can't be undone.")) return;
          resetProgress();
          setErased(true);
        }}
      >
        Erase my progress
      </button>
      <p role="status" className="mt-4 font-medium text-green-ink">
        {erased && "Your progress was erased."}
      </p>
    </>
  );
}
