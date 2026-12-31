"use client";

import { useEffect, useRef, useState } from "react";
import { GameEnd, type GameProps } from "@/components/game-end";
import type { Activity } from "@/content/schema";

/** Build a timeline by picking what comes next. `items` are stored in the right order and shown alphabetically. */
export function OrderGame({ activity, ...end }: GameProps & { activity: Extract<Activity, { kind: "order" }> }) {
  const { items, first, next, ending } = activity;
  const [placed, setPlaced] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [clean, setClean] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);

  // The item just picked leaves the list, so focus has to move with the game.
  useEffect(() => {
    if (placed > 0) heading.current?.focus();
  }, [placed]);

  const timeline = (
    <ol className="grid gap-2">
      {items.slice(0, placed).map((item) => (
        <li key={item.text} className="feedback rounded-xl border-l-4 border-green bg-ground px-4 py-3">
          <strong className="block text-navy">{item.text}</strong>
          <span className="block text-sm font-semibold text-green-ink">{item.when}</span>
          <span className="block text-sm">{item.why}</span>
        </li>
      ))}
    </ol>
  );

  if (placed === items.length) {
    return (
      <GameEnd {...end} title={`${clean} of ${items.length} on the first try`}>
        {timeline}
        <p className="mt-6 text-lg">{ending}</p>
      </GameEnd>
    );
  }

  const last = items.find((item) => item.text === wrong.at(-1));

  return (
    <div className="p-5 sm:p-8">
      {timeline}
      <h3 ref={heading} tabIndex={-1} className={`text-xl outline-none ${placed > 0 ? "mt-6" : ""}`}>
        {placed === 0 ? first : next}
      </h3>
      <div className="mt-4 grid gap-3">
        {items
          .slice(placed)
          .sort((a, b) => a.text.localeCompare(b.text))
          .map((item) => (
            <button
              key={item.text}
              type="button"
              aria-disabled={wrong.includes(item.text)}
              data-result={wrong.includes(item.text) ? "wrong" : undefined}
              onClick={() => {
                if (wrong.includes(item.text)) return;
                if (item !== items[placed]) return setWrong([...wrong, item.text]);
                if (wrong.length === 0) setClean(clean + 1);
                setWrong([]);
                setPlaced(placed + 1);
              }}
              className="choice text-left"
            >
              {item.text}
            </button>
          ))}
      </div>
      <div role="status" className="mt-4 min-h-14">
        {last && (
          <p key={last.text} className="feedback text-coral-ink">
            <strong>Not yet.</strong> {last.hint}
          </p>
        )}
      </div>
    </div>
  );
}
