"use client";

import { useState } from "react";
import { Slider } from "@/components/slider";
import type { Activity } from "@/content/schema";
import { dollars } from "@/lib/finance";

type Props<Kind extends Activity["kind"]> = {
  activity: Extract<Activity, { kind: Kind }>;
  onContinue: () => void;
};

export function SortActivity({ activity, onContinue }: Props<"sort">) {
  const [picks, setPicks] = useState<(number | null)[]>(() => activity.items.map(() => null));
  const [checked, setChecked] = useState<boolean[]>(() => activity.items.map(() => false));
  const right = activity.items.map((item, i) => checked[i] && picks[i] === item.bucket);
  const finished = right.every(Boolean);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (finished) onContinue();
        else setChecked(activity.items.map(() => true));
      }}
    >
      <ol className="divide-y-2 divide-line">
        {activity.items.map((item, i) => (
          <li key={item.text} className="p-5 sm:px-8">
            <fieldset>
              <legend className="font-semibold">{item.text}</legend>
              <div className="mt-3 flex flex-wrap gap-3">
                {activity.buckets.map((bucket, b) => (
                  <label
                    key={bucket}
                    className="choice min-h-12 px-4 py-2"
                    data-result={checked[i] && picks[i] === b ? (right[i] ? "right" : "wrong") : undefined}
                  >
                    <input
                      type="radio"
                      name={`item-${i}`}
                      className="sr-only"
                      checked={picks[i] === b}
                      onChange={() => {
                        setPicks(picks.with(i, b));
                        setChecked(checked.with(i, false));
                      }}
                    />
                    {bucket}
                  </label>
                ))}
              </div>
            </fieldset>
            <div role="status">
              {checked[i] && (
                <p className={`feedback mt-3 ${right[i] ? "text-green-ink" : "text-coral-ink"}`}>
                  <strong>{right[i] ? "Right." : "Not this one."}</strong> {item.why}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
      <div className="border-t-2 border-line p-5 sm:px-8">
        <button type="submit" disabled={picks.includes(null)} className="btn btn-primary w-full">
          {finished ? "Continue" : "Check answers"}
        </button>
      </div>
    </form>
  );
}

export function ScenarioActivity({ activity, onContinue }: Props<"scenario">) {
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onContinue();
      }}
    >
      <fieldset className="p-5 sm:p-8">
        <legend className="sr-only">{activity.prompt}</legend>
        <div className="grid gap-3">
          {activity.choices.map((choice, i) => (
            <label key={choice.text} className="choice">
              <input
                type="radio"
                name="scenario"
                className="sr-only"
                checked={picked === i}
                onChange={() => setPicked(i)}
              />
              {choice.text}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="border-t-2 border-line p-5 sm:px-8">
        <div role="status">
          {picked !== null && (
            <div key={picked} className="feedback mb-5">
              <p className="font-bold">What happens</p>
              <p>{activity.choices[picked].outcome}</p>
              <p className="mt-2 text-sm text-muted">There&apos;s no single right answer. Try another to compare.</p>
            </div>
          )}
        </div>
        <button type="submit" disabled={picked === null} className="btn btn-primary w-full">Continue</button>
      </div>
    </form>
  );
}

export function AllocateActivity({ activity, onContinue }: Props<"allocate">) {
  const { income, categories } = activity;
  const [amounts, setAmounts] = useState(() => categories.map(() => 0));
  const [checked, setChecked] = useState(false);
  const left = income - amounts.reduce((sum, amount) => sum + amount, 0);
  const short = categories.filter((category, i) => amounts[i] < category.min);
  const finished = checked && short.length === 0;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (finished) onContinue();
        else setChecked(true);
      }}
    >
      <div className="grid gap-5 p-5 sm:p-8">
        {categories.map((category, i) => (
          <Slider
            key={category.name}
            label={category.name}
            hint={category.why}
            warn={checked && short.includes(category)}
            value={amounts[i]}
            max={income}
            step={10}
            onChange={(value) => {
              setAmounts(amounts.with(i, value));
              setChecked(false);
            }}
          />
        ))}
      </div>
      <div className="sticky bottom-0 rounded-b-[1.35rem] border-t-2 border-line bg-white p-5 sm:px-8">
        <div role="status" className="mb-4">
          <p className={`text-lg font-bold ${left < 0 ? "text-coral-ink" : "text-navy"}`}>
            {left > 0 && `${dollars(left)} left to assign`}
            {left === 0 && "Every dollar has a job"}
            {left < 0 && `${dollars(-left)} over your income`}
          </p>
          {checked && (
            <p className={`feedback mt-1 ${finished ? "text-green-ink" : "text-coral-ink"}`}>
              {finished
                ? "This budget works. Your bills are covered and you're saving."
                : `Too low: ${short.map((category) => category.name.toLowerCase()).join(", ")}.`}
            </p>
          )}
        </div>
        <button type="submit" disabled={left !== 0} className="btn btn-primary w-full">
          {finished ? "Continue" : "Check budget"}
        </button>
      </div>
    </form>
  );
}
