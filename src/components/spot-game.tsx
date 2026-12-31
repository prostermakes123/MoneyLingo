"use client";

import { useEffect, useRef, useState } from "react";
import { GameEnd, type GameProps } from "@/components/game-end";
import type { Activity } from "@/content/schema";

/** Tap the right line on a pay stub, statement or message. Every line explains itself when tapped. */
export function SpotGame({ activity, ...end }: GameProps & { activity: Extract<Activity, { kind: "spot" }> }) {
  const { title, lines, finds, ending } = activity;
  const [turn, setTurn] = useState(0);
  const [tried, setTried] = useState<number[]>([]);
  const [clean, setClean] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (turn > 0) heading.current?.focus();
  }, [turn]);

  if (turn === finds.length) {
    return (
      <GameEnd {...end} title={`${clean} of ${finds.length} on the first try`}>
        <p className="text-lg">{ending}</p>
      </GameEnd>
    );
  }

  const { ask, line: target } = finds[turn];
  const solved = tried.includes(target);
  const last = tried.at(-1);

  return (
    <div className="p-5 sm:p-8">
      <p className="text-sm font-semibold text-muted">{turn + 1} of {finds.length}</p>
      <h3 ref={heading} tabIndex={-1} className="mt-1 text-xl font-semibold tracking-normal outline-none">{ask}</h3>
      <p id="spot-title" className="mt-6 font-bold text-navy">{title}</p>
      <ul aria-labelledby="spot-title" className="mt-2 grid gap-2">
        {lines.map(({ text, value }, i) => (
          <li key={text}>
            <button
              type="button"
              // Not `disabled`: that would drop keyboard focus from the button just pressed.
              aria-disabled={solved || tried.includes(i)}
              data-result={tried.includes(i) ? (i === target ? "right" : "wrong") : undefined}
              onClick={() => {
                if (solved || tried.includes(i)) return;
                if (i === target && tried.length === 0) setClean(clean + 1);
                setTried([...tried, i]);
              }}
              className="choice min-h-12 w-full justify-between gap-4 py-2 text-left"
            >
              {text}
              {value && <span className="wrap-anywhere text-right font-bold tabular-nums text-navy">{value}</span>}
            </button>
          </li>
        ))}
      </ul>
      <div role="status" className="mt-5 min-h-20">
        {last !== undefined && (
          <p key={tried.length} className={`feedback ${solved ? "text-green-ink" : "text-coral-ink"}`}>
            <strong>{solved ? "Right." : "Not this one."}</strong> {lines[last].about}
          </p>
        )}
      </div>
      <button
        type="button"
        disabled={!solved}
        onClick={() => {
          setTurn(turn + 1);
          setTried([]);
        }}
        className="btn btn-primary mt-3 w-full"
      >
        {turn + 1 < finds.length ? "Next" : "See how you did"}
      </button>
    </div>
  );
}
