"use client";

import { useEffect, useRef, useState } from "react";
import { GameEnd, type GameProps } from "@/components/game-end";
import type { Activity } from "@/content/schema";
import { dollars } from "@/lib/finance";
import { playMonths } from "@/lib/games";

/** One choice a month. The money, and any new bill, carries into the next month. */
export function MonthsGame({ activity, ...end }: GameProps & { activity: Extract<Activity, { kind: "months" }> }) {
  const { months, stuck, ending } = activity;
  const [turn, setTurn] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (turn > 0) heading.current?.focus();
  }, [turn]);

  const now = playMonths(activity, picks);
  const before = playMonths(activity, picks.slice(0, turn));
  const picked = picks.at(turn);
  const short = now.left < 0;

  if (turn === months.length || before.left < 0) {
    return (
      <GameEnd
        {...end}
        title={short ? `${now.rows[now.rows.length - 1].name} left you ${dollars(-now.left)} short` : "Every bill got paid"}
        note={
          short
            ? "Play again and try a different plan."
            : `You have ${dollars(now.left)} left${now.owed ? `, but you owe ${dollars(now.owed)}` : ""}.`
        }
      >
        <ol className="grid gap-2">
          {now.rows.map(({ name, income, left }) => (
            <li key={name} className="flex justify-between gap-4 rounded-xl bg-ground px-4 py-3">
              <span>
                <strong className="block text-navy">{name}</strong>
                <span className="text-sm text-muted">Made {dollars(income)}</span>
              </span>
              <span className={`font-bold ${left < 0 ? "text-coral-ink" : "text-navy"}`}>
                {left < 0 ? `${dollars(-left)} short` : `${dollars(left)} left`}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-lg">{short ? stuck : ending}</p>
      </GameEnd>
    );
  }

  const { name, text, income, choices } = months[turn];

  return (
    <div className="p-5 sm:p-8">
      <p className="text-sm font-semibold text-muted">Month {turn + 1} of {months.length}</p>
      <h3 ref={heading} tabIndex={-1} className="mt-1 text-xl outline-none">{name}: you made {dollars(income)}</h3>
      <p className="mt-2 text-lg">{text}</p>
      <dl className="mt-5 grid grid-cols-2 gap-3">
        {[
          { label: "Money on hand", value: before.left + income },
          { label: "Bills due this month", value: before.due },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-xl bg-ground px-4 py-3">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="text-2xl font-extrabold text-navy">{dollars(value)}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 grid gap-3">
        {choices.map((choice, i) => (
          <button
            key={choice.text}
            type="button"
            // Not `disabled`: that would drop keyboard focus from the button just pressed.
            aria-disabled={picked !== undefined}
            aria-pressed={picked === i}
            onClick={() => picked === undefined && setPicks([...picks, i])}
            className="choice text-left"
          >
            {choice.text}
          </button>
        ))}
      </div>
      <div role="status" className="mt-5 min-h-20">
        {picked !== undefined && (
          <div className="feedback">
            <p>{choices[picked].outcome}</p>
            <p className={`mt-2 font-bold ${short ? "text-coral-ink" : "text-navy"}`}>
              {short
                ? `You're ${dollars(-now.left)} short on this month's ${dollars(now.due)} of bills.`
                : `${dollars(now.due)} of bills paid. You have ${dollars(now.left)} left.`}
            </p>
          </div>
        )}
      </div>
      <button type="button" disabled={picked === undefined} onClick={() => setTurn(turn + 1)} className="btn btn-primary mt-3 w-full">
        {short || turn + 1 === months.length ? "See how it ended" : "Next month"}
      </button>
    </div>
  );
}
