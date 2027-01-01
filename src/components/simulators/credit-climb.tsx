"use client";

import { Flag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ProgressBar } from "@/components/progress-bar";
import { Slider } from "@/components/slider";
import type { PathUnit, Stop } from "@/content";
import { CAR, CAR_YEARS, CHARGED, type Hold, lateRecord, ledges, LIMIT, MID_LEDGE, pitches, records, report, SPARE, TOP_LEDGE } from "@/content/credit-climb";
import { checkReport, type Climb, climbGoals, finish, flag, grab, height, ledgeFor, newClimb, payCard, pitchNow, reportLines, setPay } from "@/lib/credit-climb";
import { dollars, loanPayment } from "@/lib/finance";
import { Goals, Marks, Simulation } from "./simulation";

const WALL = 400;
/** How much of the wall you can see. The view follows you up, so the buttons stay close on a phone. */
const VIEW = 270;
/** Where a score sits on the wall. Scores under 500 stand on the ground. */
const y = (score: number | null) => Math.min(WALL - 26, (860 - (score ?? 500)) * 1.04);
/** Holds are left, middle and right, always within reach above you. */
const spots = [{ left: "2%", up: 92 }, { left: "35%", up: 128 }, { left: "68%", up: 92 }];
const rocks = ["#e8a33d", "#e2735a", "#4aa3df"];

function Climber({ reach }: { reach: number | null }) {
  const [left, right] = [["-13-44", "9-26"], ["-4-50", "5-50"], ["-9-26", "13-44"]][reach ?? 1].map((to) => `L${to}`);
  return (
    <svg viewBox="-22 -56 44 60" aria-hidden className="w-11">
      <path stroke="#33475b" strokeWidth="5" strokeLinecap="round" fill="none" d="M-3-14l-6 8 2 7M3-14l7 5-1 8" />
      <path stroke="#d9a077" strokeWidth="4" strokeLinecap="round" fill="none" d={`M-5-27${left}M5-27${right}`} />
      <path fill="#14b8a6" d="M-7-26q0-5 7-5t7 5v13H-7z" />
      <path stroke="#f2b632" strokeWidth="2.5" d="M-7-15H7" />
      <circle cy="-37" r="6.5" fill="#d9a077" />
      <path fill="#e2483d" d="M-7.5-38c0-10 15-10 15 0z" />
    </svg>
  );
}

function Rock() {
  return (
    <svg viewBox="0 0 360 400" preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full">
      <path fill="#cdeafb" d="M0 0h360v400H0z" />
      <path fill="#b9a18a" d="M0 52L44 30l38 14 52-32 60 18 48-20 56 26 62-16v380H0z" />
      <path fill="#fff" d="M134 12l60 18-16 8-22-8-18 10-22-8zM242 10l56 26-18 4-20-12-16 6-16-8z" />
      <path fill="#a68d76" d="M0 120l70-22 46 30-30 58-86 20zM250 84l110-18v110l-64 22-60-44zM120 220l82-20 52 44-40 62-84-12zM0 268l60-10 34 50-28 92H0zM290 262l70-22v160h-88z" />
      <path fill="#c9b39d" d="M150 60l60-8 22 40-46 26-44-20zM20 218l64-16 26 32-44 20zM214 318l52-14 14 50-50 20z" />
      <path fill="none" stroke="#8d745e" strokeWidth="2" d="M96 60l-14 62 24 52-20 62M268 50l-20 60 18 66-26 70 16 58M150 150l24 50-22 70" />
      <path fill="#86b96f" d="M0 382q60-14 120-4t120-2 120 2v22H0z" />
    </svg>
  );
}

/** The wall: your height is your score. Holds are real buttons, so you can reach for one before you grab it. */
function Wall({ climb, holds, reach, onReach }: { climb: Climb; holds: Hold[]; reach: number | null; onReach: (i: number) => void }) {
  const score = height(climb);
  const feet = y(score);
  const ease = { transition: "top 500ms cubic-bezier(.3,.9,.3,1), height 500ms cubic-bezier(.3,.9,.3,1), transform 200ms ease-out" };
  return (
    <div className="overflow-clip" style={{ height: VIEW }}>
      <div className="relative" style={{ height: WALL, transform: `translateY(${-Math.min(WALL - VIEW, Math.max(0, feet - 200))}px)`, transition: "transform 500ms cubic-bezier(.3,.9,.3,1)" }}>
        <Rock />
        {[[TOP_LEDGE, "Top"], [MID_LEDGE, "Middle"]].map(([at, name]) => (
          <div key={name} aria-hidden className="absolute inset-x-0 border-t-4 border-dashed border-white/90" style={{ top: y(+at) }}>
            <span className="absolute left-2 rounded-b-lg bg-white/90 px-2 text-sm font-semibold text-navy">{name}: {at}</span>
          </div>
        ))}
        <div aria-hidden className="absolute left-1/2 w-0.5 bg-[#e2483d]" style={{ top: feet - 16, height: WALL - feet + 16, ...ease }} />
        <div className="absolute left-1/2 -ml-5.5" style={{ top: feet - 56, transform: `translateX(${reach === null ? 0 : (reach - 1) * 12}px)`, ...ease }}>
          <Climber reach={reach} />
        </div>
        <p aria-hidden className="absolute left-1/2 ml-8 rounded-full bg-navy px-3 py-0.5 font-bold text-white tabular-nums" style={{ top: feet - 30, ...ease }}>{score ?? "No score"}</p>
        <div role="group" aria-label="Holds you can reach">
          {holds.map(({ name }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={reach === i}
              onClick={() => onReach(i)}
              className={`absolute grid min-h-14 w-[30%] cursor-pointer place-items-center rounded-[1.4rem_1rem_1.6rem_0.9rem] border-3 px-1 py-1 text-center leading-tight font-bold text-navy ${reach === i ? "border-navy bg-white" : "border-white"}`}
              style={{ left: spots[i].left, top: feet - spots[i].up, background: reach === i ? undefined : `color-mix(in srgb, ${rocks[i]} 45%, white)` }}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Play({ climb, play, restart }: { climb: Climb; play: (next: Climb) => void; restart: () => void }) {
  const top = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const grabber = useRef<HTMLButtonElement>(null);
  const [reach, setReach] = useState<number | null>(null);
  const { at, note } = climb;
  const pitch = pitchNow(climb);
  const hold = reach === null ? null : pitch?.holds[reach];
  const score = height(climb);

  const go = (next: Climb) => {
    setReach(null);
    play(next);
  };

  // After each move, go back up to see where you are and why.
  useEffect(() => {
    if (!at) return;
    top.current?.scrollIntoView();
    heading.current?.focus({ preventScroll: true });
  }, [at]);

  useEffect(() => {
    if (reach !== null) grabber.current?.scrollIntoView({ block: "nearest" });
  }, [reach]);

  return (
    <>
      <div ref={top} className="min-w-0 overflow-clip rounded-3xl border-2 border-line bg-white">
        <div role="status">
          {note && (
            <p key={at} className={`feedback px-5 py-4 sm:px-8 ${note.right ? "bg-green-wash" : "bg-coral-wash"}`}>
              <strong className={note.right ? "text-green-ink" : "text-coral-ink"}>{note.right ? "Solid hold." : "That one slipped."}</strong> {note.text}
            </p>
          )}
        </div>
        <div className="p-5 pb-4 sm:px-8">
          <p className="font-semibold text-muted">{pitch?.when ?? "Two years later"}. {score === null ? "You have no score yet." : `Your score is ${score}.`}</p>
          <h2 ref={heading} tabIndex={-1} className="mt-1 text-2xl outline-none">{pitch?.title ?? "This is as high as you'll go today"}</h2>
          <p className="mt-2">{pitch?.text ?? "You've been climbing for two years. Now you want an apartment and a car, and both the landlord and the lender are going to check your credit."}</p>
        </div>
        <Wall climb={climb} holds={pitch?.holds ?? []} reach={reach} onReach={setReach} />
        <div className="p-5 sm:p-8">
          {!!pitch?.holds.length && (
            <>
              <div role="status">
                {hold ? <p><strong className="text-navy">{hold.name}.</strong> {hold.about}</p> : <p className="text-muted">Tap a hold to reach for it. You can look at all three before you grab one.</p>}
              </div>
              <button ref={grabber} type="button" disabled={!hold} onClick={() => reach !== null && go(grab(climb, reach))} className="btn btn-primary mt-4 w-full scroll-mb-4">Grab this hold</button>
            </>
          )}

          {pitch?.id === "card" && (
            <>
              <Slider label="Pay before the statement closes" value={climb.pay} onChange={(pay) => play(setPay(climb, pay))} max={SPARE} step={10} />
              <p role="status" className="mt-2">The bank will report <strong className="text-navy">{dollars(CHARGED - climb.pay)}</strong> of your ${LIMIT} limit. Your score would be about <strong className="text-navy">{score}</strong>.</p>
              <button type="button" onClick={() => go(payCard(climb))} className="btn btn-primary mt-4 w-full">{climb.pay ? `Pay ${dollars(climb.pay)}` : "Pay nothing yet"}</button>
            </>
          )}

          {pitch?.id === "report" && (
            <>
              <h3 className="text-lg">Your notes</h3>
              <ul className="mt-2 list-disc space-y-1 rounded-xl bg-ground py-3 pr-4 pl-9">
                {[...records, ...(climb.late ? [lateRecord] : [])].map((line) => <li key={line}>{line}</li>)}
              </ul>
              <h3 className="mt-5 text-lg">Your credit report</h3>
              <Marks
                icon={Flag}
                rows={reportLines(climb).map((id) => ({
                  key: id,
                  on: climb.flagged.includes(id),
                  mark: () => play(flag(climb, id)),
                  body: <><strong className="block text-navy">{report[id].name}</strong>{report[id].about}</>,
                }))}
              />
              <button type="button" disabled={!climb.flagged.length} onClick={() => go(checkReport(climb))} className="btn btn-primary mt-5 w-full">
                {climb.flagged.length ? "These lines are wrong" : "Mark what's wrong first"}
              </button>
            </>
          )}

          {!pitch && <button type="button" onClick={() => play(finish(climb))} className="btn btn-primary w-full">See what your score gets you</button>}
        </div>
      </div>

      <div className="card p-5">
        <ProgressBar label={`Move ${Math.min(at + 1, pitches.length)} of ${pitches.length}`} value={at} max={pitches.length} />
        <h2 className="mt-5 text-lg">Your goals</h2>
        <Goals goals={climbGoals(climb)} />
        <button type="button" onClick={restart} className="link mt-6 cursor-pointer">Start the climb over</button>
      </div>
    </>
  );
}

function Report({ climb }: { climb: Climb }) {
  const score = climb.score ?? 300;
  const mine = ledgeFor(score);
  const interest = (rate: number) => Math.round((loanPayment(CAR, rate, CAR_YEARS) * CAR_YEARS * 12 - CAR) / 10) * 10;
  return (
    <>
      <h3 className="mt-8 text-lg">You finished at {score}</h3>
      <p className="mt-2">Here&apos;s the same {dollars(CAR)} car loan, paid back over {CAR_YEARS} years, and the same apartment.</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-3">
        {ledges.map((ledge, i) => (
          <div key={ledge.name} className={`rounded-2xl border-2 p-4 ${ledge === mine ? "border-teal bg-[#e3f7f4]" : "border-line"}`}>
            <h4 className="font-bold text-navy">{ledge.name}{ledge === mine && " (you)"}</h4>
            <p className="text-muted">{i === 0 ? `${ledge.from} and up` : ledge.from ? `${ledge.from} to ${ledges[i - 1].from - 1}` : `Under ${ledges[i - 1].from}`}</p>
            <p className="mt-2">Loan at {ledge.rate}%: <strong className="text-navy">{dollars(interest(ledge.rate))}</strong> in interest</p>
            <p className="mt-1">Apartment: {ledge.apartment}</p>
          </div>
        ))}
      </div>
      <p className="mt-4">
        The scores, rates and deposits here are made up to show the idea. Real formulas are secret, you have more than one score, and each lender and landlord makes its own rules.
      </p>
    </>
  );
}

/** The simulation stop in the credit record section. */
export function CreditClimb({ stop, path }: { stop: Stop; path: PathUnit[] }) {
  return (
    <Simulation
      stop={stop}
      path={path}
      span="climb"
      by="the end of the climb"
      intro="On this wall, your height is your credit score, and every hold is a choice. Some holds are solid. Others look great and crumble. Reach for one to see what it is before you grab it."
      fresh={newClimb}
      goals={climbGoals}
      report={(climb) => <Report climb={climb} />}
    >
      {(climb, play, restart) => <Play climb={climb} play={play} restart={restart} />}
    </Simulation>
  );
}
