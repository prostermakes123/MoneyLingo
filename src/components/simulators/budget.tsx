"use client";

import { useState } from "react";
import { ProgressBar } from "@/components/progress-bar";
import { Slider } from "@/components/slider";
import { budgetLines, budgetResult, dollars } from "@/lib/finance";

export function BudgetSimulator() {
  const [income, setIncome] = useState(2400);
  const [amounts, setAmounts] = useState<number[]>(() => budgetLines.map(() => 0));
  const { left, notes, shares } = budgetResult(income, amounts);

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
      <div className="card grid gap-5 p-5 sm:p-7">
        <Slider label="Monthly income" value={income} onChange={setIncome} min={1000} max={6000} step={100} />
        <hr className="border-t-2 border-line" />
        {budgetLines.map((line, i) => (
          <Slider
            key={line}
            label={line}
            value={amounts[i]}
            onChange={(value) => setAmounts(amounts.with(i, value))}
            max={3000}
            step={10}
          />
        ))}
      </div>
      <div className="card p-5 sm:p-7 lg:sticky lg:top-24">
        <p role="status" className={`text-3xl font-extrabold ${left < 0 ? "text-coral-ink" : "text-navy"}`}>
          {left < 0 ? `${dollars(-left)} over` : `${dollars(left)} left`}
        </p>
        <h2 className="mt-6 text-xl">What this leads to</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <h2 className="mt-8 text-xl">Next to 50/30/20</h2>
        <div className="mt-4 grid gap-4">
          {shares.map(({ name, percent, guide }) => (
            <div key={name}>
              <p className="mb-1 flex justify-between gap-4">
                <span className="font-semibold">{name}</span>
                <span className="text-muted">
                  <strong className="text-navy">{percent}%</strong> of pay (guide {guide}%)
                </span>
              </p>
              <ProgressBar label={`${name}, percent of pay`} value={Math.min(percent, 100)} max={100} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
