"use client";

import { Check, House, Landmark, PiggyBank, Store } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GameEnd, type GameProps } from "@/components/game-end";
import type { Activity } from "@/content/schema";

const roles = {
  household: { name: "Household", icon: House },
  business: { name: "Business", icon: Store },
  bank: { name: "Bank", icon: PiggyBank },
  government: { name: "Government", icon: Landmark },
};

/** Choose where one bill goes next, and try to reach all four parts of the economy. The first place is the start. */
export function FlowGame({ activity, ...end }: GameProps & { activity: Extract<Activity, { kind: "flow" }> }) {
  const { places, stops, stopped, ending } = activity;
  const [path, setPath] = useState([places[0]]);
  const [kept, setKept] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (path.length > 1) heading.current?.focus();
  }, [path]);

  const reached = new Set(path.map((place) => place.role));
  const place = path[path.length - 1];

  const chips = (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {Object.entries(roles).map(([role, { name, icon: Icon }]) => {
        const done = reached.has(role as keyof typeof roles);
        return (
          <li
            key={role}
            className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${done ? "bg-green-wash text-green-ink" : "bg-ground text-muted"}`}
          >
            {done ? <Check aria-label="Reached:" className="size-5 shrink-0" /> : <Icon aria-hidden className="size-5 shrink-0" />}
            {name}
          </li>
        );
      })}
    </ul>
  );

  const trail = (
    <ol className="grid gap-2">
      {path.map(({ name, role }, i) => (
        <li key={i} className="flex justify-between gap-4 rounded-xl bg-ground px-4 py-2">
          <strong className="text-navy">{i + 1}. {name}</strong>
          <span className="text-muted">{roles[role].name}</span>
        </li>
      ))}
    </ol>
  );

  if (kept || path.length === stops) {
    return (
      <GameEnd
        {...end}
        title={reached.size === 4 ? "You reached all four" : `You reached ${reached.size} of 4`}
        note={reached.size === 4 ? undefined : "Play again and try a different route."}
      >
        {chips}
        <div className="mt-4">{trail}</div>
        <p className="mt-6 text-lg">{kept ? stopped : ending}</p>
      </GameEnd>
    );
  }

  return (
    <div className="p-5 sm:p-8">
      <p className="text-muted">Reach all four within {stops} stops.</p>
      <div className="mt-3">{chips}</div>
      <p className="mt-6 text-sm font-semibold text-muted">Stop {path.length} of {stops}</p>
      <h3 ref={heading} tabIndex={-1} className="mt-1 text-xl outline-none">{place.name}</h3>
      <p className="mt-2 text-lg">{place.text}</p>
      <div className="mt-5 grid gap-3">
        {place.choices.map(({ text, to }) => (
          <button
            key={text}
            type="button"
            onClick={() => {
              const next = places.find((p) => p.name === to);
              if (next) setPath([...path, next]);
              else setKept(true);
            }}
            className="choice text-left"
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}
