"use client";

import { PiggyBank, Umbrella as UmbrellaIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import { ProgressBar } from "@/components/progress-bar";
import type { PathUnit, Stop } from "@/content";
import { BUDGET, care, events, type Plan, policies, type PolicyId, SAVINGS, seasons } from "@/content/storm-season";
import { dollars } from "@/lib/finance";
import { billAt, careWords, getCare, newYear, nextEvent, pick, planFor, policyIds, premiums, send, startYear, type Year, yearGoals } from "@/lib/storm-season";
import { Goals, Lines, Simulation } from "./simulation";

const colors: Record<PolicyId, string> = { liability: "#ff8f6b", health: "#e5484d", car: "#3f8fe8", renters: "#b49bff", phone: "#ffc233", life: "#2cc9b6" };

const Shade = ({ x, y, r, id, handle = r * 0.9 }: { x: number; y: number; r: number; id: PolicyId; handle?: number }) => (
  <g className="feedback">
    <path d={`M${x} ${y}v${handle}`} stroke="#142a43" strokeWidth="3" />
    <path d={`M${x - r} ${y}a${r} ${r * 0.8} 0 0 1 ${r * 2} 0q-${r / 3}-${r / 4}-${(r * 2) / 3} 0q-${r / 3}-${r / 4}-${(r * 2) / 3} 0q-${r / 3}-${r / 4}-${(r * 2) / 3} 0z`} fill={colors[id]} stroke="#142a43" strokeWidth="2" />
  </g>
);

const Car = ({ x, color }: { x: number; color: string }) => (
  <g transform={`translate(${x} 136)`}>
    <path d="M10 14 19 2h26l10 12z" fill="#bdebff" stroke="#142a43" strokeWidth="2" />
    <rect y="13" width="66" height="17" rx="6" fill={color} />
    <circle cx="15" cy="31" r="7" fill="#142a43" />
    <circle cx="51" cy="31" r="7" fill="#142a43" />
  </g>
);

const skies = ["#c9d9e6", "#b5cbd8", "#8ea3bd", "#e3cfb4"];
const drops = Array.from({ length: 34 }, (_, i) => [(i * 73) % 400, (i * 41) % 120]);

/** Your street. Each thing you've covered gets an umbrella. */
function Street({ year, season }: { year: Year; season: number | null }) {
  const has = (id: PolicyId) => !!planFor(year, id);
  return (
    <svg viewBox="0 0 400 190" aria-hidden className="block w-full">
      <path fill={season === null ? "#cfeefb" : skies[season]} d="M0 0h400v190H0z" />
      {season === null ? (
        <circle cx="350" cy="36" r="18" fill="#ffd166" />
      ) : (
        <g fill="#5f7288">
          {[[60, 18], [190, 12], [320, 20]].map(([x, y]) => <path key={x} d={`M${x - 42} ${y + 14}a16 16 0 0 1 14-24 24 24 0 0 1 44-4 18 18 0 0 1 24 28z`} />)}
        </g>
      )}
      <path fill={season === 0 ? "#f4f8fb" : "#a9cf97"} d="M0 150h400v40H0z" />
      <path fill="#4b5a6b" d="M0 166h400v24H0z" />
      <path d="M0 179h400" stroke="#fff" strokeWidth="2" strokeDasharray="14 12" />
      <path fill="#d98f6a" d="M18 72h84v82H18z" />
      <path fill="#a85f3f" d="M12 66h96v9H12z" />
      {[82, 108].flatMap((y) => [28, 53, 78].map((x) => <rect key={`${x}${y}`} x={x} y={y} width="15" height="17" fill="#ffe08a" />))}
      <path fill="#203b56" d="M52 132h17v22H52z" />
      {/* You. */}
      <circle cx="150" cy="112" r="11" fill="#c98a5e" />
      <path d="M139 110a11 11 0 0 1 22 0q-11-6-22 0z" fill="#2b1b14" />
      <path d="M137 150v-14a13 13 0 0 1 26 0v14z" fill="#14b8a6" />
      <path d="M141 150h7v14h-7zM152 150h7v14h-7z" fill="#203b56" />
      <Car x={200} color="#3f8fe8" />
      <Car x={312} color="#e0a030" />
      {has("renters") && <Shade id="renters" x={60} y={62} r={50} />}
      {has("health") && <Shade id="health" x={166} y={96} r={30} handle={44} />}
      {has("car") && <Shade id="car" x={233} y={122} r={36} />}
      {has("liability") && <Shade id="liability" x={345} y={122} r={36} />}
      {season === 0 && drops.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y + 32} r="2.4" fill="#fff" />)}
      {(season === 1 || season === 2) && <path d={drops.map(([x, y]) => `M${x} ${y + 32}l-4 11`).join("")} stroke="#eaf6ff" strokeWidth="2" strokeLinecap="round" />}
      {season === 2 && <path d="M286 38l-13 26h11l-9 26 25-34h-12l10-18z" fill="#ffd166" stroke="#142a43" strokeWidth="1.5" />}
      {season === 3 && drops.slice(0, 20).map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y + 34}q6-6 12 0-6 6-12 0z`} fill="#c2571a" />)}
    </svg>
  );
}

const terms = ({ premium, deductible, share, most }: Plan) =>
  `${dollars(premium)} a month${deductible ? `, ${dollars(deductible)} deductible` : ""}${share ? `. After that, you pay ${share}%, up to a ${dollars(most!)} out-of-pocket maximum` : ""}`;

function Shop({ year, move }: { year: Year; move: (next: Year) => void }) {
  const total = premiums(year);
  const left = BUDGET - total;
  return (
    <>
      <p className="mt-2 text-lg">
        You have {dollars(BUDGET)} a month for coverage and saving, and {dollars(SAVINGS)} in savings. You can&apos;t change your coverage once the storms start.
      </p>
      <div className="mt-6 grid gap-7">
        {policyIds.map((id) => {
          const { name, covers, risk, plans } = policies[id];
          return (
            <fieldset key={id} aria-describedby={`${id}-about`}>
              <legend className="flex items-center gap-2 text-lg font-extrabold text-navy">
                <UmbrellaIcon aria-hidden className="size-5" style={{ fill: colors[id] }} /> {name}
              </legend>
              <div id={`${id}-about`} className="mb-3">
                <p className="mt-1"><strong>Covers:</strong> {covers}.</p>
                <p className="text-muted">{risk}</p>
              </div>
              <div className="grid gap-2">
                {[undefined, ...plans].map((plan, i) => (
                  <label key={i} className="choice">
                    {/* The scroll margins keep the focused choice clear of the header and the total. */}
                    <input type="radio" name={id} checked={year.cover[id] === (plan && i - 1)} onChange={() => move(pick(year, id, plan && i - 1))} className="sr-only scroll-mt-32 scroll-mb-56" />
                    {plan ? <span>{plans.length > 1 && <strong className="block text-navy">{plan.name}</strong>} {terms(plan)}</span> : "Skip it"}
                  </label>
                ))}
              </div>
            </fieldset>
          );
        })}
      </div>
      <div className="sticky bottom-0 -mx-5 mt-6 border-t-2 border-line bg-white px-5 py-4 sm:-mx-8 sm:px-8">
        <p role="status" className={`mb-3 font-bold ${left < 0 ? "text-coral-ink" : "text-navy"}`}>
          {dollars(total)} a month, {left < 0 ? `${dollars(-left)} too much` : `${dollars(left)} left to save`}
        </p>
        <button type="button" disabled={left < 0} onClick={() => move(startYear(year))} className="btn btn-primary w-full">Start the year</button>
      </div>
    </>
  );
}

function Play({ year, move, restart }: { year: Year; move: (next: Year) => void; restart: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const { at, note, savings } = year;
  const event = at === null ? null : events[at];
  const bill = event && billAt(year);

  // Each event starts at its heading, and paying for it moves on to the result.
  useEffect(() => {
    if (note) button.current?.focus();
    else heading.current?.focus();
  }, [at, note]);

  return (
    <>
      {/* `clip` keeps the round corners without stopping the total from sticking to the bottom. */}
      <div className="overflow-clip rounded-3xl border-2 border-line bg-white">
        <Street year={year} season={event && event.season} />
        <div className="p-5 pb-0 sm:p-8 sm:pb-0">
          {event && <p className="font-semibold text-muted">{seasons[event.season]}</p>}
          <h2 ref={heading} tabIndex={-1} className="scroll-mt-72 text-2xl outline-none">{at === null ? "Choose your coverage" : bill ? bill.title : care.title}</h2>
          {at === null ? (
            <Shop year={year} move={move} />
          ) : (
            <div className="pb-5 sm:pb-8">
              <p className="mt-3 text-lg">{bill ? bill.text : care.text}</p>
              {!note && (
                <>
                  {bill && <h3 className="mt-5 text-lg">Who pays for this?</h3>}
                  <div className="mt-4 grid gap-3">
                    {bill
                      ? [...policyIds.filter((id) => planFor(year, id)), null].map((id) => (
                          <button key={id} type="button" onClick={() => move(send(year, id))} className="choice gap-3 text-left">
                            {id ? <UmbrellaIcon aria-hidden className="size-6 shrink-0" style={{ fill: colors[id] }} /> : <PiggyBank aria-hidden className="size-6 shrink-0" />}
                            {id ? `${policies[id].name}${planFor(year, id)!.deductible ? `, ${dollars(planFor(year, id)!.deductible)} deductible` : ""}` : "Me, from savings"}
                          </button>
                        ))
                      : care.choices.map((choice) => (
                          <button key={choice.text} type="button" onClick={() => move(getCare(year, choice))} className="choice text-left">{careWords(year, choice).text}</button>
                        ))}
                  </div>
                </>
              )}
              <div role="status">
                {note && (
                  <p className={`feedback mt-5 rounded-xl px-4 py-3 ${note.right && !note.uncovered ? "bg-green-wash" : "bg-coral-wash"}`}>
                    <strong className={note.right && !note.uncovered ? "text-green-ink" : "text-coral-ink"}>{note.uncovered ? "Not covered." : note.right ? "Right." : "Not quite."}</strong> {note.text}{" "}
                    {savings < 0 ? `You're ${dollars(-savings)} in debt.` : `You have ${dollars(savings)} left.`}
                  </p>
                )}
              </div>
              {note && (
                <button ref={button} type="button" onClick={() => move(nextEvent(year))} className="btn btn-primary mt-5 w-full">
                  {at === events.length - 1 ? "See how the year went" : "Next"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="card p-5">
        {at !== null && (
          <>
            <ProgressBar label={`Event ${at + 1} of ${events.length}`} value={at + (note ? 1 : 0)} max={events.length} />
            <p className={`mt-4 text-2xl font-extrabold ${savings < 0 ? "text-coral-ink" : "text-navy"}`}>
              {savings < 0 ? `${dollars(-savings)} in debt` : `${dollars(savings)} in savings`}
            </p>
            <p className="mb-5 text-muted">{dollars(3 * (BUDGET - premiums(year)))} is added at the start of each season.</p>
          </>
        )}
        <h2 className="text-lg">Your goals</h2>
        <Goals goals={yearGoals(year)} />
        <button type="button" onClick={restart} className="link mt-6 cursor-pointer">Start the year over</button>
      </div>
    </>
  );
}

/** The simulation stop in the insurance unit. */
export function StormSeason({ stop, path }: { stop: Stop; path: PathUnit[] }) {
  return (
    <Simulation
      stop={stop}
      path={path}
      span="year"
      by="the end of the year"
      intro={`You rent an apartment, drive an old car and have ${dollars(SAVINGS)} saved. A year of storms is coming. Choose your coverage, then work out who pays for each thing that goes wrong.`}
      fresh={() => newYear()}
      goals={yearGoals}
      report={(year) => (
        <>
          <h3 className="mt-8 text-lg">Your year in numbers</h3>
          <Lines
            rows={[
              ["Everything that went wrong", dollars(year.yours + year.insurers)],
              ["Covered by your insurance", dollars(year.insurers)],
              ["You paid in bills", dollars(year.yours)],
              ["You paid in premiums", dollars(premiums(year) * 12)],
              [year.savings < 0 ? "Debt at the end" : "Savings at the end", dollars(Math.abs(year.savings))],
            ]}
          />
          <p className="mt-3">
            This was a terrible year on purpose. In most years, little goes wrong and your premiums are more than you get back. That&apos;s the deal:
            you pay a little to be safe from a loss you couldn&apos;t afford. The prices are made up, and a high deductible can be the better buy when
            you have enough savings to cover it.
          </p>
        </>
      )}
    >
      {(year, move, restart) => <Play year={year} move={move} restart={restart} />}
    </Simulation>
  );
}
