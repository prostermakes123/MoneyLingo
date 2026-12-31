"use client";

import { useEffect, useRef } from "react";
import { ProgressBar } from "@/components/progress-bar";
import { Slider } from "@/components/slider";
import type { PathUnit, Stop } from "@/content";
import { type JarId, jars, LOAN, MISSING_HOURS, payWeeks, WAGE } from "@/content/payday";
import { dollars } from "@/lib/finance";
import {
  answerEvent,
  answerLoan,
  askAboutSlip,
  newPayday,
  nextWeek,
  type Payday,
  paydayGoals,
  paySlip,
  pickWork,
  setJar,
  startWeek,
  takePay,
  total,
  workLog,
} from "@/lib/payday";
import { Goals, Lines, Simulation } from "./simulation";
import { Building } from "./town-art";

const jarIds = Object.keys(jars) as JarId[];
/** The next time each cost of a jar is due, from this week on. */
const dueNext = (week: number, id: JarId) =>
  payWeeks
    .flatMap(({ costs }, i) => (i < week ? [] : costs.filter(({ jar }) => jar === id).map((cost) => ({ ...cost, i }))))
    .filter(({ name }, at, all) => all.findIndex((cost) => cost.name === name) === at)
    .map(({ name, amount, i }) => `${name}, ${dollars(amount)} ${i === week ? "this week" : `in week ${i + 1}`}`)
    .join(". ") || undefined;
const cents = (amount: number) => `$${amount.toFixed(2)}`;

/** Fills up with the money inside. Full at $300, the size of the biggest bill. */
function Jar({ id, amount }: { id: JarId; amount: number }) {
  const { name, color } = jars[id];
  return (
    <li className="flex flex-col items-center px-1 text-center">
      <span className="mt-2 h-2.5 w-11 rounded-sm bg-navy sm:w-14" />
      <span className="relative block h-20 w-14 overflow-hidden rounded-t-2xl rounded-b-xl border-[3px] border-navy bg-white sm:h-24 sm:w-18">
        <span
          className="absolute inset-0 origin-bottom transition-transform duration-500"
          style={{ background: color, transform: `scaleY(${Math.min(1, amount / 300)})` }}
        />
      </span>
      <span className="mt-2 text-sm text-muted">{name}</span>
      <span className="text-lg font-extrabold whitespace-nowrap text-navy">{dollars(amount)}</span>
    </li>
  );
}

function Play({ month, move, restart }: { month: Payday; move: (next: Payday) => void; restart: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const { week, step } = month;
  const { intro, offers, events } = payWeeks[week];
  const event = events[month.event];
  const slip = paySlip(month);
  const log = workLog(month);
  const last = week === payWeeks.length - 1;

  useEffect(() => {
    heading.current?.focus();
  }, [week, step, month.event]);

  const title = {
    work: `Week ${week + 1}: earn a bit extra`,
    slip: `Week ${week + 1}: check your pay slip`,
    loan: "Jo offers to help",
    jars: "Give every dollar a job",
    event: event?.title,
    report: `How week ${week + 1} went`,
  }[step];

  return (
    <>
      <div className="card overflow-hidden">
        <ul aria-label="Your jars" className="grid grid-cols-4 border-b-2 border-line bg-green-wash px-2 pb-3">
          {jarIds.map((id) => <Jar key={id} id={id} amount={month.jars[id]} />)}
        </ul>
        <div className="p-5 sm:p-7">
          <h2 ref={heading} tabIndex={-1} className="text-2xl outline-none">{title}</h2>
          {(step === "work" || (step === "slip" && !offers)) && <p className="mt-2 text-lg">{intro}</p>}
          <div role="status">
            {month.news.map((line) => <p key={line} className="feedback mt-3 font-medium">{line}</p>)}
          </div>

          {step === "work" && (
            <div className="mt-5 grid gap-3">
              {offers!.map((offer) => (
                <button key={offer.text} type="button" onClick={() => move(pickWork(month, offer))} className="choice text-left">
                  <span>
                    <strong className="block text-navy">{offer.text}</strong>
                    <span className="text-muted">{offer.note}</span>
                  </span>
                </button>
              ))}
            </div>
          )}

          {step === "slip" && (
            <>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <h3 className="flex items-end gap-2 text-lg">
                    <Building place="cafe" className="size-10" /> Pay slip
                  </h3>
                  <Lines
                    rows={[
                      ["Hours", `${slip.hours}`],
                      ["Hourly pay", dollars(WAGE)],
                      ["Gross pay", cents(slip.gross)],
                      ["Social Security and Medicare", `−${cents(slip.payroll)}`],
                      ["Income tax", `−${cents(slip.tax)}`],
                      ["Net pay", cents(slip.net)],
                    ]}
                  />
                </div>
                <div>
                  <h3 className="flex min-h-10 items-end text-lg">Your own notes</h3>
                  <Lines rows={log.map(([day, hours]) => [day, `${hours} hours`])} />
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button type="button" onClick={() => move(takePay(month))} className="btn btn-primary">It&apos;s right, take the pay</button>
                <button type="button" onClick={() => move(askAboutSlip(month))} className="btn btn-quiet">Ask about the hours</button>
              </div>
            </>
          )}

          {step === "loan" && (
            <>
              <p className="mt-3 text-lg">
                You have {dollars(month.loose)} this payday. “Slow week?” says Jo. “I can give you {dollars(LOAN)} now. Just pay me back next
                payday.”
              </p>
              <div className="mt-5 grid gap-3">
                <button type="button" onClick={() => move(answerLoan(month, true))} className="choice text-left">Borrow {dollars(LOAN)}</button>
                <button type="button" onClick={() => move(answerLoan(month, false))} className="choice text-left">No thanks, I&apos;ll manage</button>
              </div>
            </>
          )}

          {step === "jars" && (
            <>
              <p className="mt-3">Money you put in a jar stays there until you need it. You can move money between jars on payday. If one runs short during the week, the others have to cover it.</p>
              <p role="status" className="mt-4 text-xl font-extrabold text-navy">{month.loose ? `${dollars(month.loose)} left to share out` : "Every dollar has a job"}</p>
              <div className="mt-4 grid gap-5">
                {jarIds.map((id) => (
                  <Slider
                    key={id}
                    label={jars[id].name}
                    value={month.jars[id]}
                    onChange={(amount) => move(setJar(month, id, amount))}
                    max={total(month)}
                    step={5}
                    hint={dueNext(week, id)}
                  />
                ))}
              </div>
              <button type="button" disabled={month.loose > 0} onClick={() => move(startWeek(month))} className="btn btn-primary mt-6 w-full">
                Start the week
              </button>
            </>
          )}

          {step === "event" && (
            <>
              <p className="mt-3 text-lg">{event.text}</p>
              <p className="mt-2 text-muted">Your {jars[event.jar].name} jar has {dollars(month.jars[event.jar])}.</p>
              <div className="mt-5 grid gap-3">
                {event.choices.map((choice) => (
                  <button key={choice.text} type="button" onClick={() => move(answerEvent(month, choice))} className="choice text-left">
                    <span>
                      <strong className="block text-navy">{choice.text}{choice.cost > 0 && `, ${dollars(choice.cost)}`}</strong>
                      {choice.cost > month.jars[event.jar] && (
                        <span className="text-muted">Your {jars[event.jar].name} jar is short, so other jars would pay for part of it.</span>
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === "report" && (
            <button type="button" onClick={() => move(nextWeek(month))} className="btn btn-primary mt-6 w-full">
              {last ? "Finish the month" : "Go to the next payday"}
            </button>
          )}
        </div>
      </div>

      <div className="card p-5 sm:p-7">
        <ProgressBar label={`Week ${week + 1} of ${payWeeks.length}`} value={week} max={payWeeks.length} />
        <h2 className="mt-5 text-lg">Coming up</h2>
        <ul className="mt-2 space-y-1">
          {payWeeks.flatMap(({ costs: due }, i) =>
            i < week || (i === week && step === "report")
              ? []
              : due.map(({ name, amount }) => (
                  <li key={`${i}${name}`} className="flex justify-between gap-4">
                    <span>Week {i + 1}: {name}</span>
                    <span className="font-semibold text-navy">{dollars(amount)}</span>
                  </li>
                )),
          )}
        </ul>
        <h2 className="mt-6 text-lg">So far</h2>
        <Lines
          rows={[
            ["Take-home pay", dollars(month.takeHome)],
            ["In savings", `${month.takeHome ? Math.floor((month.jars.savings / month.takeHome) * 100) : 0}% of it`],
          ]}
        />
        <h2 className="mt-6 text-lg">Your goals</h2>
        <Goals goals={paydayGoals(month)} />
        <button type="button" onClick={restart} className="link mt-6 cursor-pointer">Start the month over</button>
      </div>
    </>
  );
}

/** The simulation stop before Checkpoint 2. */
export function PaydaySimulation({ stop, path }: { stop: Stop; path: PathUnit[] }) {
  return (
    <Simulation
      stop={stop}
      path={path}
      span="month"
      by="the end of the month"
      intro={`You're sharing an apartment for a month and working at the café for $${WAGE} an hour. You get paid every week, but your hours keep changing.`}
      fresh={newPayday}
      goals={paydayGoals}
      report={(month) => {
        const kept = total(month) - month.jars.savings;
        const share = (amount: number) => `${dollars(amount)}, ${Math.round((amount / month.takeHome) * 100)}%`;
        return (
          <>
            <h3 className="mt-8 text-lg">Where your {dollars(month.takeHome)} went</h3>
            <Lines
              rows={[
                ["Needs", share(month.needs)],
                ["Wants", share(month.wants)],
                ["Savings", share(month.jars.savings)],
                ...(kept ? [["Left in your other jars", share(kept)] as [string, string]] : []),
              ]}
            />
            <p className="mt-3">
              The 50/30/20 framework suggests up to 50% for needs, 30% for wants and 20% for savings. It&apos;s a guide, and rent often pushes needs past half.
            </p>
            {month.lostPay && <p className="mt-3">The hours missing from your pay slip cost you {dollars(MISSING_HOURS * WAGE)} before deductions.</p>}
          </>
        );
      }}
    >
      {(month, move, restart) => <Play month={month} move={move} restart={restart} />}
    </Simulation>
  );
}
