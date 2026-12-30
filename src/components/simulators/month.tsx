"use client";

import { Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Penny } from "@/components/penny";
import { ProgressBar } from "@/components/progress-bar";
import { dollars } from "@/lib/finance";
import { choose, days, type Game, goals, startMonth } from "@/lib/month";

/** One month of pretend money. The deck is shuffled on click, so the server never renders a random game. */
export function MonthGame() {
  const [game, setGame] = useState<Game | null>(null);
  const [outcome, setOutcome] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  // Each step replaces the last, so focus has to follow for keyboards and screen readers.
  useEffect(() => {
    if (game) heading.current?.focus();
  }, [game, outcome]);

  const start = () => {
    setOutcome(null);
    setGame(startMonth());
  };

  if (!game) {
    return (
      <div className="card mt-8 flex max-w-3xl flex-col items-center p-6 text-center sm:p-10">
        <Penny className="size-28" />
        <h2 className="mt-5 text-2xl">Make it to the next payday</h2>
        <p className="mt-3 text-lg">You have $1,600 for the month and $200 in savings. Try to do all three:</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-left">
          {goals(startMonth()).map(({ text }) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        <button type="button" onClick={start} className="btn btn-primary mt-8">Start the month</button>
      </div>
    );
  }

  const event = game.deck[game.turn];
  const results = goals(game);
  const won = results.every((goal) => goal.met);
  const day = days[game.turn] ?? 30;
  const expected = game.bills.filter((bill) => !bill.surprise);

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="card p-5 sm:p-8">
        {outcome !== null ? (
          <>
            <h2 ref={heading} tabIndex={-1} className="text-2xl outline-none">What happens</h2>
            <p className="mt-4 text-lg">{outcome}</p>
            {game.news.length > 0 && (
              <>
                <h3 className="mt-6 text-lg">Then the bills come in</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {game.news.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </>
            )}
            <button type="button" onClick={() => setOutcome(null)} className="btn btn-primary mt-8 w-full">
              {event ? "Continue" : "See how you did"}
            </button>
          </>
        ) : event ? (
          <>
            <p className="font-semibold text-muted">Day {day}</p>
            <h2 ref={heading} tabIndex={-1} className="mt-1 text-2xl outline-none sm:text-3xl">{event.title}</h2>
            <p className="mt-3 text-lg">{event.text}</p>
            <div className="mt-6 grid gap-3">
              {event.choices.map((choice, i) => (
                <button
                  key={choice.text}
                  type="button"
                  onClick={() => {
                    setGame(choose(game, i));
                    setOutcome(choice.outcome);
                  }}
                  className="choice text-left"
                >
                  {choice.text}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center text-center">
            <Penny mood={won ? "happy" : "thinking"} className="size-28" />
            <h2 ref={heading} tabIndex={-1} className="mt-5 text-2xl outline-none sm:text-3xl">
              {won ? "You survived the month" : "Payday again, but it was close"}
            </h2>
            <ul className="mt-6 grid gap-3 text-left">
              {results.map(({ text, met }) => (
                <li key={text} className={`flex gap-3 font-semibold ${met ? "text-green-ink" : "text-coral-ink"}`}>
                  {met ? <Check aria-label="Done:" className="size-6 shrink-0" /> : <X aria-label="Missed:" className="size-6 shrink-0" />}
                  {text}
                </li>
              ))}
            </ul>
            <p className="mt-6">
              {game.card > 0
                ? `You owe ${dollars(game.card)} on the card. If you don't pay it all next month, you'll owe interest too.`
                : won
                  ? "Your bills are paid, you have a cushion, and you enjoyed it. The surprises change every time."
                  : results[2].met
                    ? "You owe nothing, but the next surprise could be hard to cover. Which choice would you change?"
                    : "Your money is in good shape. A plan with no fun is hard to stick to, so look for the cheap kind."}
            </p>
            <button type="button" onClick={start} className="btn btn-primary mt-8">Play another month</button>
          </div>
        )}
      </div>

      <div className="card p-5 sm:p-7 lg:sticky lg:top-24">
        <ProgressBar label="Days of the month" value={day} max={30} />
        <dl className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-1">
          {[
            ["Checking", dollars(game.cash)],
            ["Savings", dollars(game.savings)],
            ["Owed on card", dollars(game.card)],
            ["Fun", `${game.fun} out of 10`],
          ].map(([name, value]) => (
            <div key={name}>
              <dt className="text-sm text-muted">{name}</dt>
              <dd className={`text-xl font-extrabold ${name === "Owed on card" && game.card > 0 ? "text-coral-ink" : "text-navy"}`}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
        {expected.length > 0 && (
          <>
            <h3 className="mt-6 text-lg">Bills still to come</h3>
            <ul className="mt-2 space-y-1">
              {expected.map((bill) => (
                <li key={bill.day} className="flex justify-between gap-4">
                  <span>Day {bill.day}: {bill.name}</span>
                  <span className="font-semibold text-navy">{dollars(bill.amount)}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
