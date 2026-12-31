"use client";

import { useEffect, useRef, useState } from "react";
import { GameEnd, type GameProps } from "@/components/game-end";
import { Slider } from "@/components/slider";
import type { Activity } from "@/content/schema";
import { dollars } from "@/lib/finance";
import { dialLines, dialMiss } from "@/lib/games";

const formats = {
  dollars,
  cents: (value: number) => `${value < 0 ? "−" : ""}$${Math.abs(value).toFixed(2)}`,
  percent: (value: number) => `${value}%`,
  hours: (value: number) => `${value} ${value === 1 ? "hour" : "hours"}`,
};

/** Move the sliders until the numbers hit each round's goal. The settings carry over between rounds. */
export function DialGame({ activity, ...end }: GameProps & { activity: Extract<Activity, { kind: "dial" }> }) {
  const { sliders, lines, rounds, ending } = activity;
  const [values, setValues] = useState(() => sliders.map((slider) => slider.start));
  const [round, setRound] = useState(0);
  const [checks, setChecks] = useState(0);
  const [checked, setChecked] = useState(false);
  const [clean, setClean] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (round > 0) heading.current?.focus();
  }, [round]);

  if (round === rounds.length) {
    return (
      <GameEnd {...end} title={`${clean} of ${rounds.length} on the first check`}>
        <p className="text-lg">{ending}</p>
      </GameEnd>
    );
  }

  const miss = dialMiss(activity, round, values);
  const solved = checked && !miss;
  const totals = dialLines(activity, values);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (solved) {
          setRound(round + 1);
          setChecks(0);
          setChecked(false);
          return;
        }
        if (!miss && checks === 0) setClean(clean + 1);
        setChecks(checks + 1);
        setChecked(true);
      }}
    >
      <div className="p-5 sm:p-8">
        <p className="text-sm font-semibold text-muted">Goal {round + 1} of {rounds.length}</p>
        <h3 ref={heading} tabIndex={-1} className="mt-1 text-xl font-semibold tracking-normal outline-none">{rounds[round].text}</h3>
        <div className="mt-6 grid gap-4">
          {sliders.map(({ name, unit, max, step }, i) => (
            <Slider
              key={name}
              label={name}
              value={values[i]}
              max={max}
              step={step}
              format={formats[unit]}
              onChange={(value) => {
                setValues(values.with(i, value));
                setChecked(false);
              }}
            />
          ))}
        </div>
        <dl className="mt-6 rounded-xl bg-ground px-4 py-2">
          {lines.map(({ name, unit }, i) => (
            <div
              key={name}
              className={`flex justify-between gap-4 py-1.5 ${i === lines.length - 1 ? "mt-1 border-t-2 border-line text-lg font-bold text-navy" : ""}`}
            >
              <dt>{name}</dt>
              <dd className="whitespace-nowrap tabular-nums">{formats[unit](totals[i])}</dd>
            </div>
          ))}
        </dl>
        <div role="status" className="mt-5 min-h-20">
          {checked && (
            <p key={checks} className={`feedback ${solved ? "text-green-ink" : "text-coral-ink"}`}>
              <strong>{solved ? "You hit it." : "Not yet."}</strong> {miss ?? rounds[round].why}
            </p>
          )}
        </div>
        <button type="submit" className="btn btn-primary mt-3 w-full">
          {!solved ? "Check" : round + 1 < rounds.length ? "Next goal" : "See how you did"}
        </button>
      </div>
    </form>
  );
}
