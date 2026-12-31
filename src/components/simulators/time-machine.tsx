"use client";

import { Fuel, History, Rocket } from "lucide-react";
import { useEffect, useRef } from "react";
import { Slider } from "@/components/slider";
import type { PathUnit, Stop } from "@/content";
import { FUEL, INFLATION, PIZZA, type PlaceId, places, START_AGE, stretches } from "@/content/time-machine";
import { dollars } from "@/lib/finance";
import { ageAt, future, goBack, goHome, jump, newTrip, priceAt, setPlan, type StopResult, type Trip, tripGoals } from "@/lib/time-machine";
import { Goals, Lines, Simulation } from "./simulation";

const skies = ["#cfeefb", "#bfe3f5", "#ffe2b8", "#e6d3f2"];
const apples = [[0, -96], [-24, -78], [24, -80], [-36, -58], [36, -58], [0, -66], [-16, -108], [18, -106], [-4, -46]];

/** The orchard: a tree as big as what your savings can buy, with an apple for each bit of interest. */
function Orchard({ at, stop }: { at: number; stop?: StopResult }) {
  const age = ageAt(at);
  const buys = stop ? stop.left / priceAt(1, age) : 0;
  const size = 0.22 + 0.88 * Math.sqrt(Math.min(1, buys / stretches[2].cost));
  const count = stop && stop.interest > 0 ? Math.min(apples.length, Math.ceil(stop.interest / 1_500)) : 0;
  return (
    <svg viewBox="0 0 320 170" aria-hidden className="block w-full">
      <path fill={skies[at]} d="M0 0h320v170H0z" />
      <circle cx={60 + at * 30} cy={62 - at * 8} r="15" fill="#ffd166" />
      <path fill="#b9dfa6" d="M0 118q80-34 170-8t150-14v74H0z" />
      <path fill="#8fca78" d="M0 142q90-18 180-4t140-6v38H0z" />
      <g transform="translate(222 146)">
        <g className="transition-transform duration-700" style={{ transform: `scale(${size})` }}>
          <path fill="#8a5a34" d="M-7 4q5-26 2-52h10q-3 26 2 52z" />
          <circle cx="-26" cy="-62" r="25" fill="#3f9d3a" />
          <circle cx="26" cy="-62" r="25" fill="#3f9d3a" />
          <circle cx="0" cy="-88" r="32" fill="#4bb043" />
          <circle cx="0" cy="-58" r="24" fill="#4bb043" />
          {apples.slice(0, count).map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5.5" fill="#e5484d" />)}
        </g>
      </g>
      {/* The machine. A new key makes it land again after every trip. */}
      <g key={at} className="hit">
        <ellipse cx="82" cy="153" rx="46" ry="7" fill="#142a4333" />
        <path d="M56 142l-9 11M108 142l9 11" stroke="#142a43" strokeWidth="6" strokeLinecap="round" />
        <path d="M82 58v-12" stroke="#142a43" strokeWidth="4" />
        <circle cx="82" cy="42" r="6" fill="#ff8f6b" />
        <rect x="46" y="56" width="72" height="90" rx="30" fill="#14b8a6" />
        <path d="M46 116h72v2a28 28 0 0 1-28 28H74a28 28 0 0 1-28-28z" fill="#0c8577" />
        <circle cx="82" cy="89" r="23" fill="#142a43" />
        <text x="82" y="82" textAnchor="middle" fontSize="8" fontWeight="600" fill="#fff">Age</text>
        <text x="82" y="102" textAnchor="middle" fontSize="20" fontWeight="800" fill="#ffd166">{age}</text>
      </g>
    </svg>
  );
}

/** Where the money came from and went. With what's spent taken off, it adds up to the savings on arrival. */
const totals = ({ saved, putIn, interest }: StopResult): [string, string][] => [
  ["You've put in", dollars(putIn)],
  ["Interest, after any fees", dollars(interest)],
  ["Spent before this", dollars(putIn + interest - saved)],
];

/** What your future self says. */
function story(at: number, { cost, met, saved }: StopResult) {
  if (at === 1) {
    return met
      ? `“My laptop died, and I chipped a tooth. That was ${dollars(cost)} in one week, and we had it. Thanks!”`
      : `“My laptop died, and I chipped a tooth. That was ${dollars(cost)}, and we only had ${dollars(saved)}. The rest went on a credit card.”`;
  }
  if (at === 2) {
    return met
      ? `“We got the car! The down payment was ${dollars(stretches[1].cost)} when you were ${START_AGE}. Now it's ${dollars(cost)}.”`
      : `“No car yet. The down payment was ${dollars(stretches[1].cost)} when you were ${START_AGE}. Now it's ${dollars(cost)}, and we have ${dollars(saved)}.”`;
  }
  return met
    ? `“${dollars(saved)}! It takes ${dollars(cost)} now to buy what ${dollars(stretches[2].cost)} bought back then, so we made it.”`
    : `“We have ${dollars(saved)}. That sounds like a lot, but it takes ${dollars(cost)} now to buy what ${dollars(stretches[2].cost)} bought back then.”`;
}

/** Every future so far, side by side. */
function Futures({ trip }: { trip: Trip }) {
  const all = [...trip.past, ...(trip.at ? [future(trip)] : [])];
  if (!all.length) return null;
  return (
    <>
      <h2 className="mt-6 text-lg">Futures you&apos;ve seen</h2>
      <table className="mt-2 w-full text-left tabular-nums">
        <caption className="sr-only">Savings on arrival at each age</caption>
        <thead>
          <tr className="border-b-2 border-line text-sm">
            <th scope="col" className="py-1 font-semibold">Trip</th>
            {stretches.map(({ to }) => <th key={to} scope="col" className="py-1 text-right font-semibold">Age {to}</th>)}
          </tr>
        </thead>
        <tbody>
          {all.map((stops, i) => (
            <tr key={i} className={i === trip.past.length ? "font-bold text-navy" : ""}>
              <th scope="row" className="py-1 [font-weight:inherit]">{i + 1}</th>
              {stretches.map(({ to }, j) => <td key={to} className="py-1 text-right">{stops[j] ? dollars(stops[j].saved) : <span className="text-muted">?</span>}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Play({ trip, move, restart }: { trip: Trip; move: (next: Trip) => void; restart: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const { at, fuel, plans, past } = trip;
  const stops = future(trip);
  const stop = stops.at(-1);
  const stretch = stretches[at];
  const plan = plans[at];
  const age = ageAt(at);

  // Every landing starts at its heading, which also scrolls there on a phone.
  useEffect(() => {
    heading.current?.focus();
  }, [at, past.length]);

  return (
    <>
      <div className="overflow-hidden rounded-3xl border-2 border-line bg-white">
        <Orchard at={at} stop={stop} />
        <div className="p-5 sm:p-8">
          <h2 ref={heading} tabIndex={-1} className="scroll-mt-72 text-2xl outline-none">You&apos;re {age}</h2>
          {stop ? (
            <>
              <p className={`feedback mt-3 rounded-xl px-4 py-3 ${stop.met ? "bg-green-wash" : "bg-coral-wash"}`}>{story(at, stop)}</p>
              <Lines
                rows={[
                  ["Savings when you landed", dollars(stop.saved)],
                  ...(at < stretches.length ? [["Left to keep growing", dollars(stop.left)] as [string, string]] : []),
                  ...totals(stop),
                  [`A pizza that was ${dollars(PIZZA)}`, dollars(priceAt(PIZZA, age))],
                ]}
              />
            </>
          ) : (
            <p className="mt-2 text-lg">
              {past.length ? "You're back at the start, and nobody else remembers a thing. What will you change?" : "This is the start. Make a plan, jump ahead, and see how it turns out. Prices will rise along the way."}
            </p>
          )}

          {stretch ? (
            <>
              <h3 className="mt-7 text-xl">Your plan from {age} to {stretch.to}</h3>
              <p className="mt-1 mb-4">{stretch.life} You can spare up to {dollars(stretch.most)} a month.</p>
              <Slider label="Save each month" value={plan.monthly} onChange={(monthly) => move(setPlan(trip, { monthly }))} max={stretch.most} step={10} />
              <fieldset className="mt-4 grid gap-2">
                <legend className="mb-2 font-semibold">Keep all your savings in</legend>
                {(Object.keys(places) as PlaceId[]).map((id) => (
                  <label key={id} className="choice">
                    <input type="radio" name="place" checked={plan.place === id} onChange={() => move(setPlan(trip, { place: id }))} className="sr-only" />
                    <span>
                      <strong className="block text-navy">{places[id].name}</strong> {places[id].detail}
                    </span>
                  </label>
                ))}
              </fieldset>
              <button type="button" onClick={() => move(jump(trip))} className="btn btn-primary mt-6 w-full gap-2">
                <Rocket aria-hidden className="size-5" /> Jump to age {stretch.to}
              </button>
            </>
          ) : (
            <button type="button" onClick={() => move(goHome(trip))} className="btn btn-primary mt-6 w-full">Go home with this future</button>
          )}

          {at > 0 && (
            <div className="mt-6 border-t-2 border-line pt-5">
              <h3 className="text-lg">Or change the past</h3>
              <p className="mt-1">{fuel ? "Going back uses one can of fuel. Your old plans stay set until you change them." : "You're out of fuel, so this is the future you've got. You can still start over."}</p>
              {fuel > 0 && (
                <div className="mt-3 flex flex-wrap gap-3">
                  {Array.from({ length: at }, (_, to) => (
                    <button key={to} type="button" onClick={() => move(goBack(trip, to))} className="btn btn-quiet gap-2">
                      <History aria-hidden className="size-5" /> Back to {ageAt(to)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="card p-5">
        <p className="flex items-center gap-2 font-semibold text-navy">
          <span className="sr-only">Fuel: {fuel} of {FUEL} cans left</span>
          <span aria-hidden>Fuel</span>
          {Array.from({ length: FUEL }, (_, i) => <Fuel key={i} aria-hidden className={`size-7 ${i < fuel ? "text-green-deep" : "text-line"}`} />)}
        </p>
        <Futures trip={trip} />
        <h2 className="mt-6 text-lg">Your goals</h2>
        <Goals goals={tripGoals(trip)} />
        <button type="button" onClick={restart} className="link mt-6 cursor-pointer">Start the trip over</button>
      </div>
    </>
  );
}

/** The simulation stop in the saving unit. */
export function TimeMachine({ stop, path }: { stop: Stop; path: PathUnit[] }) {
  return (
    <Simulation
      stop={stop}
      path={path}
      span="trip"
      by="the time you go home"
      intro={`You're ${START_AGE}, and there's a time machine in the Orchard. Plan your savings, jump ahead and meet your future self. If you don't like what you see, go back and change it. You have fuel to go back ${FUEL} times.`}
      fresh={newTrip}
      goals={tripGoals}
      report={(trip) => {
        const last = future(trip).at(-1)!;
        return (
          <>
            <h3 className="mt-8 text-lg">The future you brought home</h3>
            <Lines
              rows={[
                [`Savings at ${last.age}`, dollars(last.saved)],
                ...totals(last),
              ]}
            />
            <p className="mt-3">
              The rates here are made up, and prices rise {INFLATION}% every year. Real rates and prices change all the time. For money you won&apos;t
              need for decades, many people also invest, which you&apos;ll get to in a later unit.
            </p>
          </>
        );
      }}
    >
      {(trip, move, restart) => <Play trip={trip} move={move} restart={restart} />}
    </Simulation>
  );
}
