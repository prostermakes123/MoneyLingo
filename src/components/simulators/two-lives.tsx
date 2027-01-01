"use client";

import { Check } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";
import { CartesianGrid, Line, LineChart, ReferenceLine, Tooltip, XAxis, YAxis } from "recharts";
import { ProgressBar } from "@/components/progress-bar";
import { Slider } from "@/components/slider";
import type { PathUnit, Stop } from "@/content";
import { type CollegeId, colleges, HOURS, LAST_AGE, lenders, type PaperId, papers, type ProgramId, programs, YEARS } from "@/content/two-lives";
import { dollars } from "@/lib/finance";
import {
  bill,
  clues,
  endStory,
  enroll,
  GRADUATES,
  hoursLeft,
  type Lives,
  livesGoals,
  lockGuess,
  newLives,
  offered,
  passes,
  pickCollege,
  pickLender,
  pickPaper,
  pickProgram,
  race,
  sendPapers,
  setAge,
  setBorrow,
  setGuess,
  signLoan,
  stepCount,
  stepNumber,
} from "@/lib/two-lives";
import { grid, NumbersTable, tooltip, xAxis, yAxis } from "./chart";
import { Goals, Lines, Marks, Simulation } from "./simulation";

const ids = <T extends string>(record: Record<T, unknown>) => Object.keys(record) as T[];
const colors = { nora: "#2f7fd6", jude: "#c2570c" };
const ageText = (age: number) => (age === LAST_AGE ? `${LAST_AGE} or later` : `${age}`);

/** The twins side by side. Their clothes follow their lives: a student, then a nurse or an HVAC technician. */
function Twins({ age, started }: { age: number; started: boolean }) {
  const nurse = age >= GRADUATES;
  const tech = started && age > 18;
  return (
    <svg viewBox="0 0 360 150" aria-hidden className="block w-full">
      <path fill="#dcebfa" d="M0 0h180v150H0z" />
      <path fill="#fbe6d6" d="M180 0h180v150H180z" />
      {/* College or hospital on the left, a workshop or a house on the right */}
      <path fill="#a9c8e8" d="M12 60h62v72H12z" />
      <path fill="#7fa9d3" d={nurse ? "M8 52h70v9H8z" : "M6 60l37-26 37 26z"} />
      {nurse ? <path fill="#d8413a" d="M39 68h8v8h8v8h-8v8h-8v-8h-8v-8h8z" /> : <path fill="#eef5fc" d="M20 70h8v62h-8zM39 70h8v62h-8zM58 70h8v62h-8z" />}
      <path fill="#e3a77c" d="M286 66h62v66h-62z" />
      <path fill="#b9703f" d="M279 67l38-30 38 30z" />
      <path fill="#fff3c4" d="M296 78h16v16h-16zM322 78h16v16h-16z" />
      <path fill="#8b6a4f" d="M309 104h16v28h-16z" />
      {tech && <path fill="#dfe5ea" stroke="#8795a3" strokeWidth="2" d="M262 108h22v24h-22zM266 114h14M266 120h14M266 126h14" />}
      <path fill="#b9d2a6" d="M0 132h360v18H0z" />

      {/* Nora */}
      <path fill="#4a2c1d" d="M108 50c0-18 11-28 24-28s24 10 24 28v22h-48z" />
      <path fill="#33475b" d="M119 112h11v28h-11zM134 112h11v28h-11z" />
      <path fill={nurse ? "#2f9e8f" : colors.nora} d="M112 88q0-13 13-13h14q13 0 13 13v28h-40z" />
      <circle cx="132" cy="52" r="19" fill="#b9784f" />
      <path fill="#4a2c1d" d="M112 50c2-14 10-22 20-22s18 8 20 22c-10-2-16-6-20-11-4 5-10 9-20 11z" />
      <path fill="#2b1a12" d="M123 53h4v5h-4zM137 53h4v5h-4z" />
      <path fill="none" stroke="#2b1a12" strokeWidth="2" strokeLinecap="round" d="M126 62q6 5 12 0" />
      {nurse ? <path fill="none" stroke="#1d2b3a" strokeWidth="2.5" d="M124 76c0 14 16 14 16 0M132 86v10" /> : <path fill="#f2b632" d="M144 92h17v22h-17z" />}

      {/* Jude */}
      <path fill="#33475b" d="M215 112h11v28h-11zM230 112h11v28h-11z" />
      <path fill={colors.jude} d="M208 88q0-13 13-13h14q13 0 13 13v28h-40z" />
      <circle cx="228" cy="52" r="19" fill="#b9784f" />
      <path fill="#4a2c1d" d="M208 50c0-14 8-23 20-23s20 9 20 23l-6-8h-28z" />
      <path fill="#2b1a12" d="M219 53h4v5h-4zM233 53h4v5h-4z" />
      <path fill="none" stroke="#2b1a12" strokeWidth="2" strokeLinecap="round" d="M222 62q6 5 12 0" />
      {tech && (
        <>
          <path fill="#ffd166" stroke="#b98310" strokeWidth="1.5" d="M209 42c0-13 8-21 19-21s19 8 19 21zM204 41h48v5h-48z" />
          <path fill="#6b4527" d="M207 106h42v7h-42zM240 110h10v12h-10z" />
        </>
      )}
    </svg>
  );
}

/** One twin's side of a choice. */
function Side({ name, text, children }: { name: string; text: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="text-lg">{name}</h3>
      <p>{text}</p>
      <div className="mt-3 grid gap-3">{children}</div>
    </section>
  );
}

function Option({ on, pick, name, children }: { on: boolean; pick: () => void; name: string; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={pick} className="choice w-full items-start text-left">
      <span className="w-full">
        <strong className="flex justify-between gap-2 text-lg text-navy">{name} {on && <Check aria-hidden className="size-6 shrink-0" />}</strong>
        {children}
      </span>
    </button>
  );
}

const titles = {
  papers: ["Age 17, one free weekend", "Find money for school"],
  schools: ["Spring of senior year", "Pick their schools"],
  loan: ["That summer", "Nora's loan"],
  guess: ["Age 22", "When will Nora catch up?"],
  race: ["The years ahead", "Watch their lives"],
};

function Play({ lives, play, restart }: { lives: Lives; play: (next: Lives) => void; restart: () => void }) {
  const top = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const { step, note, age } = lives;
  const [when, title] = titles[step];
  const hours = hoursLeft(lives);
  const rows = race(lives);
  const { nora, jude, gap, gain } = clues(rows);
  const now = rows[age - 18];
  const caughtUp = passes(rows);
  const values = rows.flatMap((row) => [row.nora, row.jude]);
  const low = Math.floor(Math.min(...values) / 100_000);
  const ticks = Array.from({ length: Math.ceil(Math.max(...values) / 100_000) - low + 1 }, (_, i) => (low + i) * 100_000);

  // What just happened sits above the new step's heading, so scroll to that and focus the heading.
  useEffect(() => {
    if (note) top.current?.scrollIntoView();
    heading.current?.focus({ preventScroll: !!note });
  }, [note]);

  return (
    <>
      <div ref={top} className="min-w-0 overflow-clip rounded-3xl border-2 border-line bg-white">
        <div role="status">
          {note && (
            <div key={note.lines.join()} className={`feedback grid gap-2 px-5 py-4 sm:px-8 ${note.right === false ? "bg-coral-wash" : "bg-green-wash"}`}>
              {note.lines.map((line, i) => (
                <p key={line}>
                  {i === 0 && note.right !== undefined && (
                    <strong className={note.right ? "text-green-ink" : "text-coral-ink"}>{note.right ? "Nice work." : "Not quite."} </strong>
                  )}
                  {line}
                </p>
              ))}
            </div>
          )}
        </div>
        <Twins age={step === "race" ? age : step === "guess" ? GRADUATES : 18} started={step === "race" || step === "guess"} />
        <div className="p-5 sm:p-8">
          <p className="font-semibold text-muted">{when}</p>
          <h2 ref={heading} tabIndex={-1} className="text-2xl outline-none">{title}</h2>

          {step === "papers" && (
            <>
              <p className="mt-2">
                Nora wants to be a nurse. Jude wants to fix heating and cooling systems. They have {HOURS} hours for forms and applications. What&apos;s worth their time?
              </p>
              <Marks
                icon={Check}
                rows={ids(papers).map((id: PaperId) => ({
                  key: id,
                  on: lives.papers.includes(id),
                  mark: () => play(pickPaper(lives, id)),
                  body: <><strong className="block text-navy">{papers[id].name}</strong> {papers[id].about}</>,
                  end: `${papers[id].hours} hr`,
                }))}
              />
              <div className="sticky bottom-0 -mx-5 mt-5 border-t-2 border-line bg-white px-5 pt-3 pb-4 sm:-mx-8 sm:px-8">
                <p role="status" className="flex justify-between gap-3 font-bold text-navy tabular-nums">
                  <span>{hours < 0 ? "Hours over" : "Hours left"}</span> <span>{Math.abs(hours)}</span>
                </p>
                <button type="button" disabled={hours < 0} onClick={() => play(sendPapers(lives))} className="btn btn-primary mt-3 w-full">Send them in</button>
              </div>
            </>
          )}

          {step === "schools" && (
            <>
              <p className="mt-2">Both twins got in everywhere. Choose one school for each.</p>
              <div className="mt-5 grid gap-8">
                <Side name="Nora: nursing, four years" text="All three lead to the same job. These are her offers for one year.">
                  {ids(colleges).map((id: CollegeId) => {
                    const { name, cost, gifts, other } = colleges[id];
                    const offer = [...gifts, ...other];
                    return (
                      <Option key={id} on={lives.college === id} pick={() => play(pickCollege(lives, id))} name={name}>
                        <span className="block">Full cost {dollars(cost)}</span>
                        <span className="block font-semibold">“Your aid package: {dollars(offer.reduce((sum, [, amount]) => sum + amount, 0))}!”</span>
                        {offer.map(([kind, amount]) => <span key={kind} className="flex justify-between gap-3"><span>{kind}</span> <span>{dollars(amount)}</span></span>)}
                      </Option>
                    );
                  })}
                </Side>
                <Side name="Jude: heating and cooling, one year" text="Without training, he'd earn about $30,000 a year.">
                  {ids(programs).map((id: ProgramId) => (
                    <Option key={id} on={lives.program === id} pick={() => play(pickProgram(lives, id))} name={programs[id].name}>
                      <span className="block">Full cost {dollars(programs[id].cost)}</span>
                      {programs[id].facts.map((fact) => <span key={fact} className="block">{fact}</span>)}
                    </Option>
                  ))}
                </Side>
              </div>
              <button type="button" disabled={!lives.college || !lives.program} onClick={() => play(enroll(lives))} className="btn btn-primary mt-6 w-full">
                {lives.college && lives.program ? "Enroll them both" : "Choose a school for each"}
              </button>
            </>
          )}

          {step === "loan" && (
            <>
              <p className="mt-2">Here&apos;s what all {YEARS} years of college come to. Nora has to borrow whatever is left. She&apos;s been offered {dollars(offered(lives))}.</p>
              <Lines rows={bill(lives).map(([name, amount]) => [name, dollars(amount)])} />
              <div className="mt-6"><Slider label="Borrow in all" value={lives.borrow} onChange={(next) => play(setBorrow(lives, next))} max={offered(lives)} step={500} /></div>
              <h3 className="mt-5 text-lg">Who lends it?</h3>
              <div className="mt-3 grid gap-3">
                {ids(lenders).map((id) => (
                  <Option key={id} on={lives.lender === id} pick={() => play(pickLender(lives, id))} name={lenders[id].name}>{lenders[id].facts}</Option>
                ))}
              </div>
              <button type="button" disabled={!lives.lender} onClick={() => play(signLoan(lives))} className="btn btn-primary mt-6 w-full">
                {lives.lender ? `Borrow ${dollars(lives.borrow)}` : "Choose a lender"}
              </button>
            </>
          )}

          {step === "guess" && (
            <>
              <p className="mt-2">Nora just graduated, and Jude has worked for three years. This is what each has, minus what they owe.</p>
              <Lines rows={[["Jude", dollars(jude)], ["Nora", dollars(nora)], ["Jude is ahead by", dollars(gap)]]} />
              <p className="mt-4">
                {gain > 0
                  ? <>But nurses earn more here. In her first ten years at work, Nora adds about <strong className="text-navy">{dollars(Math.round(gain / 100) * 100)}</strong> a year more than Jude does.</>
                  : "Nurses earn more here, but Nora's loan is so big that Jude still adds more each year for the first ten years."}
              </p>
              <div className="mt-6">
                <Slider label="Nora passes Jude at age" value={lives.guess} onChange={(next) => play(setGuess(lives, next))} min={GRADUATES + 1} max={LAST_AGE} step={1} format={ageText} />
              </div>
              <button type="button" onClick={() => play(lockGuess(lives))} className="btn btn-primary mt-5 w-full">Lock in your guess</button>
            </>
          )}

          {step === "race" && (
            <>
              <div className="mt-3"><Slider label="Age" value={age} onChange={(next) => play(setAge(lives, next))} min={18} max={LAST_AGE} step={1} format={String} /></div>
              <dl className="mt-3 grid grid-cols-2 gap-3">
                {(["nora", "jude"] as const).map((who) => (
                  <div key={who} className="rounded-xl border-l-8 bg-ground px-3 py-2" style={{ borderColor: colors[who] }}>
                    <dt className="font-semibold">{who === "nora" ? "Nora" : "Jude"}</dt>
                    <dd className="text-xl font-bold text-navy tabular-nums">{dollars(now[who])}</dd>
                  </div>
                ))}
              </dl>
              <LineChart
                responsive
                data={rows.map((row) => (row.year <= age ? row : { year: row.year }))}
                style={{ width: "100%", height: 260, marginTop: 16 }}
                margin={{ top: 8, right: 12 }}
                title="What each twin has, minus what they owe, by age"
              >
                <CartesianGrid {...grid} />
                <XAxis {...xAxis} />
                <YAxis {...yAxis} ticks={ticks} domain={[ticks[0], ticks[ticks.length - 1]]} />
                <Tooltip {...tooltip} labelFormatter={(year) => `Age ${year}`} />
                <ReferenceLine y={0} stroke="#4b6075" strokeWidth={1.5} strokeDasharray="6 4" />
                <Line dataKey="nora" name="Nora" stroke={colors.nora} strokeWidth={2} dot={false} isAnimationActive={false} />
                <Line dataKey="jude" name="Jude" stroke={colors.jude} strokeWidth={2} dot={false} isAnimationActive={false} />
              </LineChart>
              <p className="text-center text-sm text-muted">Age. The dashed line is zero: below it, they owe more than they have.</p>
              <p role="status" className="mt-4 font-semibold text-navy">
                {caughtUp && age >= caughtUp ? `Nora passed Jude at ${caughtUp}.` : age === LAST_AGE ? `At ${LAST_AGE}, Jude is still ahead.` : now.jude > now.nora ? "Jude is ahead." : "They're close to even."}
              </p>
              <NumbersTable head={["Age", "Nora", "Jude"]} rows={rows.slice(0, age - 17).map((row) => [row.year, dollars(row.nora), dollars(row.jude)])} />
              <button type="button" disabled={age < LAST_AGE} onClick={() => play(endStory(lives))} className="btn btn-primary mt-5 w-full">
                {age < LAST_AGE ? `Slide to ${LAST_AGE} to finish` : "See how you did"}
              </button>
            </>
          )}
        </div>
      </div>

      <div className="card p-5">
        <ProgressBar label={`Step ${stepNumber(lives)} of ${stepCount}`} value={stepNumber(lives) - 1} max={stepCount} />
        <h2 className="mt-5 text-lg">Your goals</h2>
        <Goals goals={livesGoals(lives)} />
        <button type="button" onClick={restart} className="link mt-6 cursor-pointer">Start the story over</button>
      </div>
    </>
  );
}

function Report({ lives }: { lives: Lives }) {
  const rows = race(lives);
  const caughtUp = passes(rows);
  const last = rows[rows.length - 1];
  return (
    <>
      <h3 className="mt-8 text-lg">Two lives</h3>
      <Lines
        rows={[
          [`Nora at ${GRADUATES}`, dollars(rows[YEARS].nora)],
          [`Jude at ${GRADUATES}`, dollars(rows[YEARS].jude)],
          ["Your guess", ageText(lives.guess)],
          ["Nora passed Jude", caughtUp ? `at ${caughtUp}` : `not by ${LAST_AGE}`],
          [`Nora at ${LAST_AGE}`, dollars(last.nora)],
          [`Jude at ${LAST_AGE}`, dollars(last.jude)],
        ]}
      />
      <p className="mt-4">
        Money is only part of it. Nora likes caring for people, and Jude would rather be up on a roof than in a lecture. If they swapped paths, the chart
        might look the same, but their days wouldn&apos;t.
      </p>
      <p className="mt-3">The schools, pay and prices are made up, and the years are simplified: same spending, no raises after 22 and no investing. Look up real pay near you before you choose.</p>
    </>
  );
}

/** The simulation stop in the unit about life after high school. */
export function TwoLives({ stop, path }: { stop: Stop; path: PathUnit[] }) {
  return (
    <Simulation
      stop={stop}
      path={path}
      span="story"
      by={`the twins' ${LAST_AGE}th birthday`}
      intro="Nora and Jude are twins, and they want different lives. Help them both: find money for school, pick where they go, and then watch the years go by."
      fresh={newLives}
      goals={livesGoals}
      report={(lives) => <Report lives={lives} />}
    >
      {(lives, play, restart) => <Play lives={lives} play={play} restart={restart} />}
    </Simulation>
  );
}
