"use client";

import Link from "next/link";
import { useState } from "react";
import { Penny } from "@/components/penny";
import { QuestionCard } from "@/components/question-card";
import { sampleQuestions } from "@/content/samples";

export function TryQuestions() {
  const [queue, setQueue] = useState(sampleQuestions);
  const [turn, setTurn] = useState(0);
  const total = sampleQuestions.length;
  const done = total - queue.length;

  return (
    <div className="rounded-3xl border-2 border-line bg-white">
      <div className="px-5 pt-5 sm:px-8 sm:pt-7">
        <div
          role="progressbar"
          aria-label="Questions answered correctly"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done}
          className="h-4 overflow-hidden rounded-full bg-[#dfe7e1]"
        >
          <div
            className="h-full rounded-full bg-green transition-[width] duration-300"
            style={{ width: `${(done / total) * 100}%` }}
          />
        </div>
      </div>
      {queue.length > 0 ? (
        <QuestionCard
          key={turn}
          question={queue[0]}
          autoFocus={turn > 0}
          onContinue={(correct) => {
            // A missed question goes to the back and returns until it's answered correctly.
            setQueue(([first, ...rest]) => (correct ? rest : [...rest, first]));
            setTurn(turn + 1);
          }}
        />
      ) : (
        <div role="status" className="flex flex-col items-center p-8 text-center">
          <Penny className="size-28" />
          <h3 ref={(el) => el?.focus({ preventScroll: true })} tabIndex={-1} className="mt-4 text-2xl outline-none">You got all {total}</h3>
          <p className="mt-2 max-w-sm text-muted">
            Every lesson works like this: a short idea, then questions that tell you why.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/curriculum" className="btn btn-primary">See all 120 lessons</Link>
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => {
                setQueue(sampleQuestions);
                setTurn(turn + 1);
              }}
            >
              Go again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
