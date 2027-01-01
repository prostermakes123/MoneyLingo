"use client";

import { Check, Circle, type LucideIcon, X } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Penny } from "@/components/penny";
import { finishStop, type Reward, RewardPanel, StopLocked } from "@/components/stop-reward";
import type { PathUnit, Stop } from "@/content";
import { nextStop, saveToday, stopsIn, stopState, useProgress } from "@/lib/progress";
import type { Goal } from "@/lib/week";

const marks = {
  done: { icon: Check, label: "Done:", color: "text-green-ink" },
  open: { icon: Circle, label: "Not yet:", color: "text-muted" },
  missed: { icon: X, label: "Missed:", color: "text-coral-ink" },
};

export function Goals({ goals, review = false }: { goals: Goal[]; review?: boolean }) {
  return (
    <ul className="mt-3 grid gap-3">
      {goals.map(({ text, state, missed, lesson }) => {
        const { icon: Icon, label, color } = marks[state];
        return (
          <li key={text} className="flex gap-3">
            <Icon aria-label={label} className={`size-6 shrink-0 ${color}`} />
            <span>
              <span className={review ? `font-semibold ${color}` : ""}>{text}</span>
              {review && state === "missed" && (
                <span className="mt-1 block">
                  {missed} <Link href={`/learn/lesson/${lesson}`} className="link">Review the lesson</Link>
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Lines of a report, like a receipt. */
export function Lines({ rows }: { rows: [name: string, value: string][] }) {
  return (
    <dl className="mt-2 rounded-xl bg-ground px-4 py-3">
      {rows.map(([name, value]) => (
        <div key={name} className="flex justify-between gap-4 py-1">
          <dt>{name}</dt>
          <dd className="font-semibold whitespace-nowrap text-navy">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A list you mark things on. The icon says it's marked, so it isn't only the color. */
export function Marks({ rows, icon: Icon }: { rows: { key: string; on: boolean; mark: () => void; body: ReactNode; end?: string }[]; icon: LucideIcon }) {
  return (
    <ul className="mt-5 grid gap-3">
      {rows.map(({ key, on, mark, body, end }) => (
        <li key={key}>
          <button type="button" aria-pressed={on} onClick={mark} className="choice w-full gap-3 text-left">
            <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-lg border-2 ${on ? "border-navy bg-navy text-white" : "border-line"}`}>
              {on && <Icon className="size-4" />}
            </span>
            <span className="min-w-0 flex-1">{body}</span>
            {end && <strong className="text-navy">{end}</strong>}
          </button>
        </li>
      ))}
    </ul>
  );
}

/**
 * A simulation stop, which comes before a checkpoint or unit challenge: the goals, the game, then how it went.
 * Meeting every goal passes it. A reload starts the game again.
 */
export function Simulation<Game extends { over: boolean }>({
  stop,
  path,
  intro,
  by,
  span,
  fresh,
  goals,
  report,
  children,
}: {
  stop: Stop;
  path: PathUnit[];
  intro: string;
  /** When the goals have to be met. */
  by: string;
  span: "week" | "month" | "battle" | "case" | "day" | "trip" | "year" | "story" | "ride" | "climb";
  fresh: () => Game;
  goals: (game: Game) => Goal[];
  report: (game: Game) => ReactNode;
  children: (game: Game, move: (next: Game) => void, restart: () => void) => ReactNode;
}) {
  const progress = useProgress();
  const [game, setGame] = useState<Game | null>(null);
  const [tries, setTries] = useState(0);
  const [reward, setReward] = useState<Reward | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const over = !!game?.over;

  useEffect(() => {
    if (over) heading.current?.focus();
  }, [over]);

  if (!progress) return <p className="wrap min-h-dvh py-20 text-center text-muted">Loading…</p>;
  const stops = path.flatMap(stopsIn);
  const next = nextStop(stops, progress);
  if (stopState(stop, stops, progress) === "locked") return <StopLocked stop={stop} next={next} />;

  const passed = (after: Game) => goals(after).every(({ state }) => state === "done");

  const start = () => {
    setReward(null);
    setTries(tries + 1);
    setGame(fresh());
  };

  const move = (after: Game) => {
    setGame(after);
    if (!after.over) return;
    saveToday(); // A game that didn't work out is still a day of learning.
    if (passed(after)) setReward(finishStop(stop, path, progress, tries === 1 ? 100 : 80));
  };

  return (
    <div className="wrap py-6 sm:py-10">
      <Link href="/learn" className="link">Back to your path</Link>
      <h1 className="mt-4 text-3xl sm:text-4xl">{stop.title}</h1>
      {!game ? (
        <div className="card mt-6 max-w-3xl p-5 sm:p-8">
          <div className="flex items-center gap-5">
            <Penny className="size-20 shrink-0" />
            <p className="text-lg">{intro} Use what you learned in the lessons before this.</p>
          </div>
          <h2 className="mt-6 text-lg">To pass, by {by}</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            {goals(fresh()).map(({ text }) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          <p className="mt-5 text-muted">It takes about 5 minutes. If your plan falls apart, you can start again as often as you like.</p>
          <button type="button" onClick={start} className="btn btn-primary mt-6 w-full">Start the {span}</button>
        </div>
      ) : over ? (
        <div className="card mt-6 max-w-3xl p-5 sm:p-8">
          <div className="flex items-center gap-5">
            <Penny mood={passed(game) ? "happy" : "thinking"} className="size-20 shrink-0" />
            <h2 ref={heading} tabIndex={-1} className="text-2xl outline-none sm:text-3xl">
              {passed(game) ? ({ week: "You ran the whole week", month: "You ran the whole month", battle: "You won the battle", case: "Case closed", day: "You ran the whole day", trip: "You fixed the future", year: "You made it through the year", story: "You gave them both a strong start", ride: "You held on for the whole ride", climb: "You made the climb" }[span]) : "Not quite there yet"}
            </h2>
          </div>
          <div className="mt-6"><Goals goals={goals(game)} review /></div>
          {report(game)}
          {reward && <RewardPanel reward={reward} stops={stops} progress={progress} />}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {passed(game) && next?.ready && (
              <Link href={`/learn/lesson/${next.slug}`} className="btn btn-primary">Next: {next.title}</Link>
            )}
            <button type="button" onClick={start} className={`btn ${passed(game) ? "btn-quiet" : "btn-primary"}`}>
              {passed(game) ? "Play again" : `Try the ${span} again`}
            </button>
          </div>
        </div>
      ) : (
        <div key={tries} className="mt-6 grid items-start gap-6 lg:grid-cols-[3fr_2fr]">{children(game, move, start)}</div>
      )}
    </div>
  );
}
