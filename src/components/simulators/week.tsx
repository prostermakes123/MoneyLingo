"use client";

import { Banknote, Moon, PiggyBank, Refrigerator } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ProgressBar } from "@/components/progress-bar";
import type { PathUnit, Stop } from "@/content";
import { BUS_DAY, CHARGER_DAY, DAYS, START_CASH, weekEvents, type WeekPlaceId, weekPlaces } from "@/content/week";
import { dollars } from "@/lib/finance";
import { weekdays } from "@/lib/town";
import { answerEvent, cantChoose, newWeek, nextDay, optionsAt, type Week, weekGoals } from "@/lib/week";
import { Goals, Lines, Simulation } from "./simulation";
import { Building } from "./town-art";
import { Options, TownDialog, TownMap } from "./town-map";

function Play({ week, move, restart }: { week: Week; move: (next: Week) => void; restart: () => void }) {
  const [open, setOpen] = useState<WeekPlaceId | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => heading.current?.focus(), []);

  return (
    <>
      <div className="card overflow-hidden">
        <dl className="grid grid-cols-3 divide-x-2 divide-line border-b-2 border-line">
          {[
            { name: "Cash", icon: Banknote, value: dollars(week.cash) },
            { name: "Savings", icon: PiggyBank, value: dollars(week.savings) },
            { name: "Dinners", icon: Refrigerator, value: `${week.food}` },
          ].map(({ name, icon: Icon, value }) => (
            <div key={name} className="px-3 py-3 sm:px-5">
              <dt className="flex items-center gap-1.5 text-sm text-muted">
                <Icon aria-hidden className="size-4" /> {name}
              </dt>
              <dd key={value} className="feedback text-lg font-extrabold text-navy sm:text-xl">{value}</dd>
            </div>
          ))}
        </dl>
        <TownMap places={weekPlaces} at={week.at} sad={week.food === 0} badge={() => null} onOpen={setOpen} />
        <div className="p-5 sm:p-7">
          <h2 ref={heading} tabIndex={-1} className="text-xl outline-none">{weekdays[week.day - 1]}, day {week.day} of {DAYS}</h2>
          <p className="mt-1 text-muted">{week.busy ? "You've been out today." : "You have time for one outing. Tap a place to see what's there."}</p>
          <div role="status" className="mt-3 min-h-14">
            <p key={`${week.day}${week.news.join()}`} className="feedback font-medium">{week.news.join(" ")}</p>
          </div>
          <button type="button" onClick={() => move(nextDay(week))} className="btn btn-primary mt-4 w-full">
            <Moon aria-hidden className="size-5" />
            {week.day === DAYS ? "Finish the week" : week.busy ? "Eat dinner and sleep" : "Stay in and sleep"}
          </button>
        </div>
      </div>

      <div className="card p-5 sm:p-7">
        <ProgressBar label="Days of the week" value={week.day - 1} max={DAYS} />
        <h2 className="mt-5 text-lg">Your goals</h2>
        <Goals goals={weekGoals(week)} />
        <h2 className="mt-6 text-lg">What you need this week</h2>
        <ul className="mt-2 space-y-1">
          {[
            ["Bus pass", week.bus, `by ${weekdays[BUS_DAY - 1]}`],
            ["Phone charger", week.charger, `by ${weekdays[CHARGER_DAY - 1]}`],
            ["Dinners left to cover", week.food >= DAYS - week.day + 1, `${Math.max(0, DAYS - week.day + 1 - week.food)} more`],
          ].map(([name, done, when]) => (
            <li key={String(name)} className="flex justify-between gap-4">
              <span>{name}</span>
              <span className={done ? "font-semibold text-green-ink" : "font-semibold text-navy"}>{done ? "Got it" : when}</span>
            </li>
          ))}
        </ul>
        <button type="button" onClick={restart} className="link mt-6 cursor-pointer">Start the week over</button>
      </div>

      <TownDialog
        view={week.event ?? open}
        locked={!!week.event}
        title={week.event ? weekEvents[week.event].title : open ? weekPlaces[open] : ""}
        icon={!week.event && open && <Building place={open} className="size-20 shrink-0" />}
        onClose={() => setOpen(null)}
      >
        {week.event ? (
          <>
            <p className="mt-3 text-lg">{weekEvents[week.event].text}</p>
            <p className="mt-2 text-muted">You have {dollars(week.cash)} in cash.</p>
            <div className="mt-5 grid gap-3">
              {weekEvents[week.event].choices.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  disabled={cantChoose(week, choice)}
                  onClick={() => move(answerEvent(week, choice))}
                  className="choice text-left disabled:cursor-not-allowed disabled:text-muted"
                >
                  {choice.text}
                  {cantChoose(week, choice) && ". You don't have enough cash."}
                </button>
              ))}
            </div>
          </>
        ) : (
          open && (
            <>
              <Options
                options={optionsAt(week, open)}
                onPick={(after) => {
                  move(after);
                  setOpen(null);
                }}
              />
              <button type="button" onClick={() => setOpen(null)} className="btn btn-quiet mt-6 w-full">Back to town</button>
            </>
          )
        )}
      </TownDialog>
    </>
  );
}

/** The simulation stop before Checkpoint 1. */
export function WeekSimulation({ stop, path }: { stop: Stop; path: PathUnit[] }) {
  return (
    <Simulation
      stop={stop}
      path={path}
      span="week"
      by="Sunday night"
      intro={`Your cousin is away, and the apartment is yours for a week. You have ${dollars(START_CASH)} and time for one outing a day.`}
      fresh={newWeek}
      goals={weekGoals}
      report={(week) => (
        <>
          <h3 className="mt-8 text-lg">Where your money went</h3>
          <Lines
            rows={[
              ["Businesses in town", dollars(week.paid.businesses)],
              ["The city, for your bus pass", dollars(week.paid.city)],
              ["The bank, as savings", dollars(week.savings)],
              ["Still in your pocket", dollars(week.cash)],
            ]}
          />
          <p className="mt-3">
            You started with {dollars(START_CASH)} and earned {dollars(week.earned)}. What you spent is now someone else&apos;s income, and it will move
            again.
          </p>
        </>
      )}
    >
      {(week, move, restart) => <Play week={week} move={move} restart={restart} />}
    </Simulation>
  );
}
