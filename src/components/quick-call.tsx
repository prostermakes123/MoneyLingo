"use client";

import { BriefcaseBusiness, Flame, HandCoins, PiggyBank, Scale, ShieldCheck, Sparkles, TrendingUp, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GameEnd, type GameProps } from "@/components/game-end";
import { Penny } from "@/components/penny";
import type { Activity } from "@/content/schema";
import { dollars } from "@/lib/finance";

const icons = { pay: HandCoins, compare: Scale, save: PiggyBank, need: ShieldCheck, want: Sparkles, employer: BriefcaseBusiness, self: UserRound, invest: TrendingUp };

/** One moment at a time: make the call and build a streak. With a wallet, the right call also moves the money. */
export function QuickCall({
  activity,
  ...end
}: GameProps & { activity: Extract<Activity, { kind: "quick-call" }> }) {
  const { wallet, jobs, moments, ending } = activity;
  const [turn, setTurn] = useState(0);
  const [tried, setTried] = useState<number[]>([]);
  const [score, setScore] = useState({ firstTry: 0, streak: 0, best: 0 });
  const heading = useRef<HTMLHeadingElement>(null);

  // The lesson player focuses the first step. After that, focus follows each new moment.
  useEffect(() => {
    if (turn > 0) heading.current?.focus();
  }, [turn]);

  const moment = moments.at(turn);
  const solved = !!moment && tried.includes(moment.job);
  const done = moments.slice(0, turn + (solved ? 1 : 0));
  const moved = (icon: keyof typeof icons) =>
    done.reduce((sum, m) => sum + (jobs[m.job].icon === icon ? (m.amount ?? 0) : 0), 0);
  const paid = moved("pay");
  const saved = moved("save");

  const call = (job: number) => {
    if (!moment || solved || tried.includes(job)) return;
    setTried([...tried, job]);
    if (job !== moment.job) setScore({ ...score, streak: 0 });
    else if (tried.length === 0) {
      const streak = score.streak + 1;
      setScore({ firstTry: score.firstTry + 1, streak, best: Math.max(score.best, streak) });
    }
  };

  const money = wallet && (
    <dl className="grid grid-cols-2 gap-3">
      {[
        { name: `${wallet.person}'s wallet`, value: wallet.amount - paid - saved },
        { name: "Savings jar", value: saved },
      ].map(({ name, value }) => (
        <div key={name} className="rounded-xl bg-ground px-4 py-3">
          <dt className="text-sm text-muted">{name}</dt>
          <dd key={value} className="feedback text-2xl font-extrabold text-navy">{dollars(value)}</dd>
        </div>
      ))}
    </dl>
  );

  if (!moment) {
    return (
      <GameEnd {...end} title={`${score.firstTry} of ${moments.length} on the first try`} note={`Best streak: ${score.best}`}>
        <p className="text-lg">{ending}</p>
        {wallet && (
          <ul className="mt-4 grid gap-3">
            {jobs.map(({ name, icon, term }) => {
              const Icon = icons[icon];
              return (
                <li key={name} className="flex items-center gap-4 rounded-xl bg-ground px-4 py-3">
                  <Icon aria-hidden className="size-7 shrink-0 text-green-ink" />
                  <span>
                    <strong className="block text-navy">
                      {icon === "pay" && `Paid ${dollars(paid)}`}
                      {icon === "save" && `Saved ${dollars(saved)}`}
                      {icon === "compare" && "Compared prices without spending a dollar"}
                    </strong>
                    <span className="text-sm text-muted">{term}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </GameEnd>
    );
  }

  const wrong = tried.length > 0 && !solved;

  return (
    <div className="p-5 sm:p-8">
      <div className="flex min-h-7 items-center justify-between text-sm font-semibold text-muted">
        <span>{moment.day && `${moment.day}, `}{turn + 1} of {moments.length}</span>
        {score.streak > 1 && (
          <span key={score.streak} className="feedback flex items-center gap-1 text-coral-ink">
            <Flame aria-hidden className="size-5" /> {score.streak} in a row
          </span>
        )}
      </div>
      <div className="mt-3 flex min-h-28 items-center gap-4">
        <Penny mood={wrong ? "thinking" : "happy"} className="size-16 shrink-0 sm:size-20" />
        <h3 ref={heading} tabIndex={-1} className="text-xl font-semibold tracking-normal outline-none">{moment.text}</h3>
      </div>
      {money && <div className="mt-5">{money}</div>}
      <div className={`mt-5 grid gap-2 sm:gap-3 ${jobs.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
        {jobs.map(({ name, icon }, i) => {
          const Icon = icons[icon];
          const used = solved || tried.includes(i);
          return (
            <button
              key={name}
              type="button"
              // Not `disabled`: that would drop keyboard focus from the button just pressed.
              aria-disabled={used}
              onClick={() => call(i)}
              data-result={tried.includes(i) ? (i === moment.job ? "right" : "wrong") : undefined}
              className="choice flex-col justify-center gap-1 px-1 py-4 text-center text-sm font-bold sm:text-base"
            >
              <Icon aria-hidden className="size-7" />
              {name}
            </button>
          );
        })}
      </div>
      <div role="status" className="mt-5 min-h-20">
        {tried.length > 0 && (
          <p key={tried.length} className={`feedback ${solved ? "text-green-ink" : "text-coral-ink"}`}>
            <strong>{solved ? "Right." : "Not this one."}</strong> {solved ? moment.why : jobs[tried[tried.length - 1]].hint}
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
        {turn + 1 < moments.length ? "Next" : "See how you did"}
      </button>
    </div>
  );
}
