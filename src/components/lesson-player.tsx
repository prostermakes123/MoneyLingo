"use client";

import { ArrowLeft, X } from "lucide-react";
import Link from "next/link";
import { Activity as Keep, type ReactNode, useEffect, useRef, useState } from "react";
import { AllocateActivity, ScenarioActivity, SortActivity } from "@/components/activity";
import { CartGame } from "@/components/cart-game";
import { Coin } from "@/components/coin";
import { DialGame } from "@/components/dial-game";
import { FlowGame } from "@/components/flow-game";
import { MonthsGame } from "@/components/months-game";
import { OrderGame } from "@/components/order-game";
import { Penny } from "@/components/penny";
import { ProgressBar } from "@/components/progress-bar";
import { QuestionCard } from "@/components/question-card";
import { QuickCall } from "@/components/quick-call";
import { SpotGame } from "@/components/spot-game";
import { Stats } from "@/components/stats";
import { TradeGame } from "@/components/trade-game";
import type { PathUnit, Stop } from "@/content";
import type { Activity, LessonContent, Question } from "@/content/schema";
import { nextStop, saveScore, saveToday, stopsIn, stopState, useProgress } from "@/lib/progress";
import { answer, PASS_PERCENT, percent, type Quiz, startQuiz } from "@/lib/quiz";
import { allDone, getBadges, stopXp } from "@/lib/rewards";

type Badge = ReturnType<typeof getBadges>[number];

/** Each step replaces the last, so keyboard and screen reader focus moves to the new heading. */
function StepHeading({ focus = true, children }: { focus?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focus) ref.current?.focus();
  }, [focus]);
  return (
    <h2 ref={ref} tabIndex={-1} className="text-2xl outline-none sm:text-3xl">
      {children}
    </h2>
  );
}

/** One activity or game. Playing again changes the key, so everything inside starts fresh. */
function ActivityStep({ activity, onContinue }: { activity: Activity; onContinue: () => void }) {
  const [round, setRound] = useState(0);
  const game = { onContinue, onReplay: () => setRound(round + 1) };
  return (
    <div key={round} className="card">
      <div className="p-5 pb-0 sm:p-8 sm:pb-0">
        <StepHeading>{activity.prompt}</StepHeading>
      </div>
      {activity.kind === "sort" && <SortActivity activity={activity} onContinue={onContinue} />}
      {activity.kind === "scenario" && <ScenarioActivity activity={activity} onContinue={onContinue} />}
      {activity.kind === "allocate" && <AllocateActivity activity={activity} onContinue={onContinue} />}
      {activity.kind === "quick-call" && <QuickCall activity={activity} {...game} />}
      {activity.kind === "trade" && <TradeGame activity={activity} {...game} />}
      {activity.kind === "order" && <OrderGame activity={activity} {...game} />}
      {activity.kind === "flow" && <FlowGame activity={activity} {...game} />}
      {activity.kind === "cart" && <CartGame activity={activity} {...game} />}
      {activity.kind === "months" && <MonthsGame activity={activity} {...game} />}
      {activity.kind === "dial" && <DialGame activity={activity} {...game} />}
      {activity.kind === "spot" && <SpotGame activity={activity} {...game} />}
    </div>
  );
}

/** A step you've reached stays mounted while hidden, so going back never loses a game or an answer. */
function Step({ at, step, furthest, children }: { at: number; step: number; furthest: number; children: ReactNode }) {
  return at <= furthest && <Keep mode={at === step ? "visible" : "hidden"}>{children}</Keep>;
}

/** Lessons go learn, an optional warm-up game, example, activity, quiz. Checkpoints have no `content` and are only the quiz. */
export function LessonPlayer({
  stop,
  path,
  content,
  questions,
}: {
  stop: Stop;
  path: PathUnit[];
  content?: LessonContent;
  questions: Question[];
}) {
  const progress = useProgress();
  const [step, setStep] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [quiz, setQuiz] = useState(() => startQuiz(questions));
  const [reward, setReward] = useState<{ saved: boolean; xp: number; mastered: boolean; badges: Badge[] } | null>(null);

  if (!progress) return <p className="wrap min-h-dvh py-20 text-center text-muted">Loading…</p>;

  const stops = path.flatMap(stopsIn);
  const next = nextStop(stops, progress);

  if (stopState(stop, stops, progress) === "locked") {
    return (
      <div className="wrap flex flex-col items-center py-20 text-center">
        <Penny mood="thinking" className="size-28" />
        <h1 className="mt-6 text-3xl">{stop.title} is still locked</h1>
        <p className="mt-3 text-lg text-muted">Finish “{next?.title}” first, then carry on down the path.</p>
        <Link href="/learn" className="btn btn-primary mt-8">Go to your path</Link>
      </div>
    );
  }

  const steps = content ? ["learn", ...(content.warmUp ? ["warm-up"] : []), "example", "activity"] : [];
  const intro = steps.length;
  const answered = quiz.total - quiz.queue.length;
  const finished = quiz.queue.length === 0;
  const passed = !!content || percent(quiz) >= PASS_PERCENT;
  const at = (name: string) => ({ at: steps.indexOf(name), step, furthest });
  const advance = () => {
    setStep(step + 1);
    setFurthest(Math.max(furthest, step + 1));
  };

  const finish = (result: Quiz) => {
    saveToday(); // A failed checkpoint is still a day of learning.
    const score = percent(result);
    if (!content && score < PASS_PERCENT) return;
    const before = progress[stop.slug];
    const after = { ...progress, [stop.slug]: Math.max(score, before ?? 0) };
    const unit = path.find((u) => stopsIn(u).some((s) => s.slug === stop.slug));
    const isNew = (needs: Stop[]) => !allDone(needs, progress) && allDone(needs, after);
    setReward({
      saved: saveScore(stop.slug, score),
      xp: stopXp(stop, after[stop.slug]) - (before === undefined ? 0 : stopXp(stop, before)),
      mastered: !!unit && isNew(stopsIn(unit)),
      badges: getBadges(path).filter((badge) => isNew(badge.needs)),
    });
  };

  const restart = () => {
    setStep(0);
    setQuiz(startQuiz(questions));
  };

  return (
    <div className="wrap max-w-3xl py-6 sm:py-10">
      <div className="flex items-center gap-4">
        <Link href="/learn" aria-label="Leave and go to your path" className="grid size-11 shrink-0 place-items-center rounded-xl text-navy hover:bg-white">
          <X aria-hidden />
        </Link>
        <ProgressBar
          label={content ? "Lesson progress" : "Checkpoint progress"}
          value={furthest + answered}
          max={intro + quiz.total}
        />
      </div>
      <h1 className="mt-5 text-base font-semibold tracking-normal text-muted">
        {stop.number ? `Lesson ${stop.number}: ` : ""}
        {stop.title}
      </h1>
      {step > 0 && !finished && (
        <button
          type="button"
          onClick={() => setStep(step - 1)}
          className="mt-1 -ml-2 flex min-h-11 items-center gap-2 rounded-xl px-2 font-semibold text-navy hover:bg-white"
        >
          <ArrowLeft aria-hidden className="size-5" />
          Back to the {{ learn: "lesson", example: "example" }[steps[step - 1]] ?? "activity"}
        </button>
      )}

      <div className="mt-3">
        {content && (
          <Step {...at("learn")}>
            <div className="card p-5 sm:p-8">
              <StepHeading focus={furthest > 0}>{stop.title}</StepHeading>
              <p className="mt-2 text-sm text-muted">About {content.minutes} minutes. By the end you can:</p>
              <ul className="mt-1 list-disc pl-5 text-sm text-muted">
                {content.objectives.map((objective) => (
                  <li key={objective}>{objective}</li>
                ))}
              </ul>
              <div className="mt-6 space-y-4 text-lg">
                {content.explanation.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <h3 className="mt-8 text-lg">Key words</h3>
              <dl className="mt-3 space-y-3">
                {content.vocabulary.map(({ term, meaning }) => (
                  <div key={term} className="rounded-xl bg-ground px-4 py-3">
                    <dt className="font-bold text-navy">{term}</dt>
                    <dd>{meaning}</dd>
                  </div>
                ))}
              </dl>
              <button type="button" onClick={advance} className="btn btn-primary mt-8 w-full">Continue</button>
            </div>
          </Step>
        )}

        {content?.warmUp && (
          <Step {...at("warm-up")}>
            <ActivityStep activity={content.warmUp} onContinue={advance} />
          </Step>
        )}

        {content && (
          <Step {...at("example")}>
            <div className="card p-5 sm:p-8">
              <StepHeading>{content.example.title}</StepHeading>
              <div className="mt-5 flex flex-col gap-5 sm:flex-row">
                <Penny className="size-20 shrink-0" />
                <p className="text-lg">{content.example.body}</p>
              </div>
              <button type="button" onClick={advance} className="btn btn-primary mt-8 w-full">Continue</button>
            </div>
          </Step>
        )}

        {content && (
          <Step {...at("activity")}>
            <ActivityStep activity={content.activity} onContinue={advance} />
          </Step>
        )}

        {!finished && (
          <Step at={intro} step={step} furthest={furthest}>
            <div className="card">
              <QuestionCard
                key={quiz.turn}
                question={quiz.queue[0]}
                autoFocus={step > 0 || quiz.turn > 0}
                onContinue={(correct) => {
                  const result = answer(quiz, correct, !!content);
                  setQuiz(result);
                  if (result.queue.length === 0) finish(result);
                }}
              />
            </div>
          </Step>
        )}

        {finished && (
          <div className="card flex flex-col items-center p-8 text-center">
            <Penny mood={passed ? "happy" : "thinking"} className="size-32" />
            <div className="mt-5">
              <StepHeading>
                {reward?.mastered
                  ? "Unit mastered"
                  : content
                    ? "Lesson complete"
                    : passed
                      ? "Checkpoint passed"
                      : "Not there yet"}
              </StepHeading>
            </div>
            <p className="mt-3 text-lg">
              You got {quiz.firstTry} of {quiz.total} {content ? "on the first try" : "right"}.
            </p>
            {!passed && (
              <p className="mt-1 text-muted">
                You need {Math.ceil((quiz.total * PASS_PERCENT) / 100)} to pass. Try again as many times as you like, or
                replay a lesson first.
              </p>
            )}
            {reward && (
              <div className="feedback mt-6 flex flex-col items-center gap-5">
                {reward.xp > 0 && (
                  <p className="text-2xl font-extrabold text-green-ink">
                    +{reward.xp} XP
                    {percent(quiz) === 100 && <span className="block text-base font-semibold">Perfect first try</span>}
                  </p>
                )}
                {reward.badges.map((badge) => (
                  <p key={badge.name} className="flex items-center gap-4 text-left text-lg font-bold text-navy">
                    <Coin color={badge.color} icon={badge.icon} />
                    New badge: {badge.name}
                  </p>
                ))}
                <Stats stops={stops} progress={progress} />
              </div>
            )}
            {reward?.saved === false && (
              <p role="alert" className="mt-4 rounded-xl bg-coral-wash p-4 font-medium text-coral-ink">
                Your browser isn&apos;t letting us save progress, so it will be lost when you close or reload this page.
                Private browsing can cause this.
              </p>
            )}
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {passed ? (
                <>
                  {next?.ready && (
                    <Link href={`/learn/lesson/${next.slug}`} className="btn btn-primary">Next: {next.title}</Link>
                  )}
                  {content?.simulator && (
                    <Link href={`/simulations/${content.simulator}`} className="btn btn-quiet">Try it in the simulator</Link>
                  )}
                  <Link href="/learn" className={`btn ${next?.ready ? "btn-quiet" : "btn-primary"}`}>Back to your path</Link>
                </>
              ) : (
                <>
                  <button type="button" onClick={restart} className="btn btn-primary">Try again</button>
                  <Link href="/learn" className="btn btn-quiet">Back to your path</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
