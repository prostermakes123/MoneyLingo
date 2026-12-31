"use client";

import { useState } from "react";
import { GameEnd, type GameProps } from "@/components/game-end";
import type { Activity } from "@/content/schema";
import { dollars } from "@/lib/finance";

/** Fill a cart without going over. Every need has to fit before any want. */
export function CartGame({ activity, ...end }: GameProps & { activity: Extract<Activity, { kind: "cart" }> }) {
  const { budget, items, ending } = activity;
  const [cart, setCart] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [paid, setPaid] = useState(false);
  const left = items.reduce((sum, item) => sum - (cart.includes(item.name) ? item.price : 0), budget);
  const missing = items.filter((item) => item.without && !cart.includes(item.name));

  if (paid) {
    const skipped = items.filter((item) => !cart.includes(item.name));
    return (
      <GameEnd {...end} title="Every need is covered" note={left > 0 ? `You still have ${dollars(left)}.` : "You used every dollar."}>
        <h4 className="font-bold text-navy">What you gave up for now</h4>
        <ul className="mt-2 list-disc pl-5">
          {skipped.map((item) => (
            <li key={item.name}>{item.name}, {dollars(item.price)}</li>
          ))}
        </ul>
        <p className="mt-6 text-lg">{ending}</p>
      </GameEnd>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (missing.length === 0) setPaid(true);
        else setChecked(true);
      }}
    >
      <fieldset className="grid gap-3 p-5 sm:grid-cols-2 sm:p-8">
        <legend className="sr-only">{activity.prompt}</legend>
        {items.map((item) => (
          <label key={item.name} className="choice justify-between gap-4">
            <input
              type="checkbox"
              className="sr-only"
              checked={cart.includes(item.name)}
              onChange={(e) => {
                setCart(e.target.checked ? [...cart, item.name] : cart.filter((name) => name !== item.name));
                setChecked(false);
              }}
            />
            {item.name}
            <span className="font-bold text-navy">{dollars(item.price)}</span>
          </label>
        ))}
      </fieldset>
      <div className="sticky bottom-0 rounded-b-[1.35rem] border-t-2 border-line bg-white p-5 sm:px-8">
        <div role="status" className="mb-4">
          <p className={`text-lg font-bold ${left < 0 ? "text-coral-ink" : "text-navy"}`}>
            {left < 0 ? `${dollars(-left)} over. Take something out.` : `${dollars(left)} left`}
          </p>
          {checked && missing.length > 0 && (
            <p className="feedback mt-1 text-coral-ink">
              <strong>A need is missing.</strong> {missing[0].without}
            </p>
          )}
        </div>
        <button type="submit" disabled={left < 0 || cart.length === 0} className="btn btn-primary w-full">Check out</button>
      </div>
    </form>
  );
}
