"use client";

import { Banknote, Bus, Check, Moon, Refrigerator, Smile, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Penny } from "@/components/penny";
import { ProgressBar } from "@/components/progress-bar";
import { homes, type JobId, jobs, type PlaceId, places, townEvents } from "@/content/town";
import { dollars } from "@/lib/finance";
import { saveTown, useTown } from "@/lib/progress";
import {
  answerEvent,
  billsAhead,
  LAST_DAY,
  newTown,
  nextDay,
  nextMonth,
  optionsAt,
  type Town,
  townGoals,
  weekdays,
  worksToday,
} from "@/lib/town";
import { Building, Room } from "./town-art";
import { Options, TownDialog, TownMap } from "./town-map";

/** The town is saved after every move, so a student can leave and come back. */
export function TownGame() {
  const town = useTown();
  const [open, setOpen] = useState<PlaceId | "report" | null>(null);
  const [saved, setSaved] = useState(true);

  // An event waits until the morning's report has been read, and it has to be answered.
  const view = open ?? (town?.event ? "event" : null);
  const place = view && view !== "event" && view !== "report" ? view : null;

  if (town === undefined) return <p className="mt-8 min-h-dvh text-muted">Loading your town…</p>;

  const update = (next: Town) => setSaved(saveTown(next));
  const start = () => {
    setOpen(null);
    update(newTown(Math.floor(Math.random() * 1e9)));
  };

  if (!town) {
    return (
      <div className="card mt-8 flex max-w-3xl flex-col items-center p-6 text-center sm:p-10">
        <Penny className="size-28" />
        <h2 className="mt-5 text-2xl">You just moved to town</h2>
        <p className="mt-3 text-lg">You have $150 and one month to get on your feet. Pick a job, rent a place and live your life. By day {LAST_DAY}, try to:</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-left">
          {townGoals(newTown(0)).map(({ text }) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        <button type="button" onClick={start} className="btn btn-primary mt-8">Move in to town</button>
      </div>
    );
  }

  const working = worksToday(town);
  const waiting = !town.job ? "Find a job first. Tap the café, the warehouse or the food truck." : !town.home ? "Now find a home. Tap Maple House or Elm Studios." : null;
  const bills = billsAhead(town);

  const sleep = () => {
    const next = nextDay(town);
    update(next);
    if (next.slip || next.stop) setOpen("report");
  };

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[3fr_2fr]">
      <div className="card overflow-hidden">
        <dl className="grid grid-cols-3 divide-x-2 divide-line border-b-2 border-line">
          {[
            { name: "Money", icon: Banknote, value: dollars(town.cash), low: town.cash === 0 },
            { name: "Food", icon: Refrigerator, value: `${town.food} ${town.food === 1 ? "day" : "days"}`, low: town.food === 0 },
            { name: "Mood", icon: Smile, value: `${town.mood}/10`, low: town.mood < 3 },
          ].map(({ name, icon: Icon, value, low }) => (
            <div key={name} className="px-3 py-3 sm:px-5">
              <dt className="flex items-center gap-1.5 text-sm text-muted">
                <Icon aria-hidden className="size-4" /> {name}
              </dt>
              <dd key={value} className={`feedback text-lg font-extrabold whitespace-nowrap sm:text-xl ${low ? "text-coral-ink" : "text-navy"}`}>
                {value}
              </dd>
            </div>
          ))}
        </dl>

        {town.over ? (
          <MonthEnd town={town} onNext={() => update(nextMonth(town))} />
        ) : (
          <>
            <TownMap
              places={places}
              at={town.at}
              sad={town.mood < 3}
              badge={(place) => (place === town.job ? "Work" : place === town.home ? "Home" : null)}
              onOpen={setOpen}
            />

            <div className="p-5 sm:p-7">
              <h2 className="text-xl">
                {weekdays[(town.day - 1) % 7]}, day {town.day}
              </h2>
              <p className="mt-1 text-muted">
                {waiting ??
                  `${working ? `You work today at the ${places[town.job!].toLowerCase()}.` : "It's your day off."} ${
                    town.busy ? "You've used your free time." : "You have time for one outing. Tap a place."
                  }`}
              </p>
              <div role="status" className="mt-3 min-h-14">
                <p key={`${town.day}${town.news.join()}`} className="feedback font-medium">{town.news.join(" ")}</p>
              </div>
              <button type="button" disabled={!!waiting} onClick={sleep} className="btn btn-primary mt-4 w-full">
                {working ? <Bus aria-hidden className="size-5" /> : <Moon aria-hidden className="size-5" />}
                {town.day === LAST_DAY ? "Finish the month" : working ? "Go to work, then sleep" : "Go to sleep"}
              </button>
              {!saved && (
                <p role="alert" className="mt-4 text-coral-ink">Your browser isn&apos;t saving, so your town will be lost when you close this page.</p>
              )}
            </div>
          </>
        )}
      </div>

      <div className="grid gap-6">
        <div className="card p-5 sm:p-7">
          <ProgressBar label={`Month ${town.month}, day ${town.day} of ${LAST_DAY}`} value={town.over ? LAST_DAY : town.day - 1} max={LAST_DAY} />
          <h2 className="mt-5 text-lg">Goals for day {LAST_DAY}</h2>
          <ul className="mt-2 grid gap-2">
            {townGoals(town).map(({ text, met }) => (
              <li key={text} className="flex gap-2">
                {met ? <Check aria-label="On track:" className="size-6 shrink-0 text-green-ink" /> : <X aria-label="Not yet:" className="size-6 shrink-0 text-muted" />}
                {text}
              </li>
            ))}
          </ul>
          {town.owed > 0 && <p className="mt-4 font-semibold text-coral-ink">You owe your cousin {dollars(town.owed)}.</p>}
          {bills.length > 0 && (
            <>
              <h2 className="mt-6 text-lg">Coming up</h2>
              <ul className="mt-2 space-y-1">
                {bills.map(({ day: due, name, amount }) => (
                  <li key={`${due}${name}`} className="flex justify-between gap-4">
                    <span>Day {due}: {name}</span>
                    <span className={`font-semibold ${amount > 0 ? "text-green-ink" : "text-navy"}`}>{amount > 0 ? "+" : ""}{dollars(Math.abs(amount))}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        {town.home && (
          <div className="card p-5 sm:p-7">
            <h2 className="text-lg">{homes[town.home].title}</h2>
            <div className="mt-3"><Room items={town.items} food={town.food} /></div>
          </div>
        )}
        <button
          type="button"
          className="link w-fit cursor-pointer"
          onClick={() => window.confirm("Leave this town and start over? Your job, home and money will be gone.") && start()}
        >
          Start over
        </button>
      </div>

      <TownDialog
        view={view}
        locked={view === "event"}
        title={
          view === "event" && town.event
            ? townEvents[town.event].title
            : view === "report"
              ? town.slip ? "It's payday" : `Day ${town.day}`
              : place ? places[place] : ""
        }
        icon={place && <Building place={place} className="size-20 shrink-0" />}
        onClose={() => setOpen(null)}
      >
        {view === "event" && town.event && (
          <>
            <p className="mt-3 text-lg">{townEvents[town.event].text}</p>
            <p className="mt-2 text-muted">You have {dollars(town.cash)}.</p>
            <div className="mt-5 grid gap-3">
              {townEvents[town.event].choices.map((choice) => (
                <button key={choice.text} type="button" onClick={() => update(answerEvent(town, choice))} className="choice text-left">
                  {choice.text}
                </button>
              ))}
            </div>
          </>
        )}
        {view === "report" && (
          <>
            {town.slip && (
              <dl className="mt-4 rounded-xl bg-ground px-4 py-3">
                {[
                  [`${town.slip.hours} hours at ${dollars(town.slip.wage)}`, dollars(town.slip.gross)],
                  ["Taxes", dollars(-town.slip.tax)],
                  ["Net pay", dollars(town.slip.net)],
                ].map(([name, value], i) => (
                  <div key={name} className={`flex justify-between gap-4 py-1 ${i === 2 ? "mt-1 border-t-2 border-line text-lg font-bold text-navy" : ""}`}>
                    <dt>{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <ul className="mt-4 space-y-2">
              {town.news.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="mt-4 text-lg font-bold text-navy">You have {dollars(town.cash)}.</p>
            <button type="button" onClick={() => setOpen(null)} className="btn btn-primary mt-6 w-full">Continue</button>
          </>
        )}
        {place && (
          <Place
            town={town}
            place={place}
            onClose={() => setOpen(null)}
            onPick={(next) => {
              update(next);
              setOpen(null);
            }}
          />
        )}
      </TownDialog>
    </div>
  );
}

function Place({
  town,
  place,
  onPick,
  onClose,
}: {
  town: Town;
  place: PlaceId;
  onPick: (next: Town) => void;
  onClose: () => void;
}) {
  const options = optionsAt(town, place);
  const job = place in jobs ? jobs[place as JobId] : null;
  const home = place in homes ? homes[place as keyof typeof homes] : null;
  const facts = job
    ? [
        ["Job", job.title],
        ["Days", `${weekdays[job.days[0]]} to ${weekdays[job.days[job.days.length - 1]]}`],
        ["Pay", "tips" in job ? `$${job.tips[0]} to $${job.tips[1]} a shift, after taxes` : `${dollars(job.wage)} an hour, ${job.hours} hours a day, before taxes`],
        ["Each shift", `Mood −${job.tired}`],
      ]
    : home
      ? [
          ["Home", home.title],
          ["Rent", `${dollars(home.rent)} a month`],
          ["Utilities", home.utilities ? `${dollars(home.utilities)} a month` : "Included"],
          ["Getting to work", home.walk ? "Walk, or $5 by bus to the warehouse" : "$5 bus for every shift"],
        ]
      : [];

  return (
    <>
      {facts.length > 0 && (
        <dl className="mt-4 grid gap-2 rounded-xl bg-ground px-4 py-3">
          {facts.map(([name, value]) => (
            <div key={name} className="flex justify-between gap-4">
              <dt className="text-muted">{name}</dt>
              <dd className="text-right font-semibold text-navy">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {facts.length === 0 ? (
        <Options options={options} onPick={onPick} />
      ) : (
        options.map(({ text, note, blocked, next }) => (
          <div key={text} className="mt-4">
            <p className="mb-3">{note}</p>
            {blocked ? (
              <p className="rounded-xl bg-ground px-4 py-3 font-bold text-muted">{blocked}</p>
            ) : (
              <button type="button" onClick={() => onPick(next)} className="btn btn-primary w-full">{text}</button>
            )}
          </div>
        ))
      )}
      <button type="button" onClick={onClose} className="btn btn-quiet mt-6 w-full">Back to town</button>
    </>
  );
}

function MonthEnd({ town, onNext }: { town: Town; onNext: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  const goals = townGoals(town);
  const won = goals.every((goal) => goal.met);
  const spent = Object.entries(town.spent).filter(([, amount]) => amount > 0);
  const most = Math.max(...spent.map(([, amount]) => amount));

  return (
    <div className="p-5 sm:p-8">
      <div className="flex items-center gap-4">
        <Penny mood={won ? "happy" : "thinking"} className="size-20 shrink-0" />
        <h2 ref={heading} tabIndex={-1} className="text-2xl outline-none">{won ? "You're on your feet" : "You made it through the month"}</h2>
      </div>
      <ul className="mt-6 grid gap-3">
        {goals.map(({ text, met }) => (
          <li key={text} className={`flex gap-3 font-semibold ${met ? "text-green-ink" : "text-coral-ink"}`}>
            {met ? <Check aria-label="Done:" className="size-6 shrink-0" /> : <X aria-label="Missed:" className="size-6 shrink-0" />}
            {text}
          </li>
        ))}
      </ul>
      <h3 className="mt-8 text-lg">Where your money went</h3>
      <dl className="mt-3 grid gap-3">
        {spent.map(([name, amount]) => (
          <div key={name}>
            <div className="flex justify-between gap-4">
              <dt>{name}</dt>
              <dd className="font-semibold text-navy">{dollars(amount)}</dd>
            </div>
            <div aria-hidden className="mt-1 h-3 rounded-full bg-green" style={{ width: `${(amount / most) * 100}%` }} />
          </div>
        ))}
      </dl>
      <p className="mt-6 text-lg">
        {won
          ? "Your bills are paid, you have a cushion, and you enjoyed the month. You could move somewhere nicer now, or keep building your savings."
          : town.owed > 0
            ? `You still owe your cousin ${dollars(town.owed)}, and it comes out of your next pay. Look at your biggest costs. Which one could you change?`
            : !goals[1].met
              ? "Everything is paid, but there isn't much left for a surprise. Look at your biggest costs. Which one could you change?"
              : "Your money is in good shape, but you're worn out. A plan with no fun in it is hard to keep up."}
      </p>
      <button type="button" onClick={onNext} className="btn btn-primary mt-8 w-full">Start month {town.month + 1}</button>
    </div>
  );
}
