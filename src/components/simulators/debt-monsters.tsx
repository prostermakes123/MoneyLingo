"use client";

import { useEffect, useRef } from "react";
import { ProgressBar } from "@/components/progress-bar";
import type { PathUnit, Stop } from "@/content";
import { type DebtId, debts, LATE_FEE, MONTHS, offers, PAY, surprises } from "@/content/debts";
import {
  allMinimums,
  answerOffer,
  type Battle,
  battleGoals,
  debtIds,
  endMonth,
  growth,
  hit,
  minimumLeft,
  newBattle,
  payMinimums,
  totalOwed,
  undo,
} from "@/lib/debts";
import { dollars } from "@/lib/finance";
import { MonsterArt } from "./monster-art";
import { Goals, Lines, Simulation } from "./simulation";

const worstSurprise = Math.max(...Object.values(surprises).map(({ cost }) => cost));

function Monster({ id, battle, move }: { id: DebtId; battle: Battle; move: (next: Battle) => void }) {
  const { name, kind, owed: start, apr } = debts[id];
  const owed = battle.owed[id];
  const paid = battle.paid[id];
  const due = minimumLeft(battle, id);
  const beaten = !owed;
  const most = Math.min(owed, battle.cash);
  const grows = growth(battle, id);
  return (
    <li className="flex flex-col rounded-2xl bg-white p-4">
      <div className="flex items-center gap-3">
        {/* A new key restarts the shake on every hit. */}
        <span key={paid} className={`grid size-24 shrink-0 place-items-center ${paid ? "hit" : ""}`}>
          <span
            className="block size-24 transition-transform duration-500"
            style={{ transform: `scale(${beaten ? 0.6 : 0.6 + 0.4 * Math.min(1, owed / start)})` }}
          >
            <MonsterArt id={id} beaten={beaten} />
          </span>
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg">{name}</h3>
          <p className="text-sm leading-snug text-muted">{id !== "card" ? `${kind}. ${apr}` : `${battle.card.apr === apr ? kind : "Card balance, now a loan"}. ${battle.card.apr}`}.</p>
          <p className="mt-1 text-2xl font-extrabold text-navy tabular-nums">{beaten ? "Beaten!" : dollars(owed)}</p>
        </div>
      </div>
      <div aria-hidden className="mt-2 h-3 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-[#ff8f6b] transition-[width] duration-300" style={{ width: `${Math.min(100, (owed / start) * 100)}%` }} />
      </div>
      {!beaten && (
        <ul className="mt-3 space-y-1 text-sm font-medium">
          <li>{grows ? `Will grow by ${dollars(grows)}` : "Doesn't grow"}</li>
          <li className={due ? "text-coral-ink" : "text-green-ink"}>
            {due ? `Pay ${dollars(due)}${paid ? " more" : ""} or take a ${dollars(LATE_FEE)} late fee` : "Attack blocked"}
          </li>
        </ul>
      )}
      {(!beaten || paid > 0) && (
        <div className="mt-auto grid grid-cols-3 gap-2 pt-3">
          {[25, 100].map((amount) => (
            <button
              key={amount}
              type="button"
              disabled={most < amount}
              aria-label={`Pay $${amount} to ${name}`}
              onClick={() => move(hit(battle, id, amount))}
              className="btn btn-quiet px-1"
            >
              ${amount}
            </button>
          ))}
          <button
            type="button"
            disabled={!most}
            aria-label={most ? `Pay ${dollars(most)}, the most you can, to ${name}` : `Nothing more to pay to ${name}`}
            onClick={() => move(hit(battle, id, most))}
            className="btn btn-quiet px-1"
          >
            Max
          </button>
        </div>
      )}
    </li>
  );
}

function Play({ battle, move, restart }: { battle: Battle; move: (next: Battle) => void; restart: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const { month, deciding, cash, news } = battle;
  const offer = offers[month];
  const minimums = allMinimums(battle);

  useEffect(() => {
    heading.current?.focus();
  }, [month, deciding]);

  return (
    <>
      <div className="rounded-3xl bg-navy p-4 sm:p-6">
        <h2 ref={heading} tabIndex={-1} className="text-2xl text-white outline-none">
          {deciding ? offer.title : `Month ${month}: your turn`}
        </h2>
        <div role="status">
          {news.map((line) => <p key={line} className="feedback mt-3 rounded-xl bg-white/10 px-4 py-2 font-medium text-white">{line}</p>)}
        </div>
        {deciding ? (
          <>
            <p className="mt-4 text-lg text-white">{offer.text}</p>
            <div className="mt-5 grid gap-3">
              {offer.choices.map((choice) => (
                <button key={choice.text} type="button" onClick={() => move(answerOffer(battle, choice))} className="choice text-left">
                  <span>
                    <strong className="block text-navy">{choice.text}</strong>
                    <span className="text-muted">{choice.note}</span>
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {month === 1 && (
              <p className="mt-3 text-white">
                Each payment is a hit. Pay the minimum to block a monster&apos;s attack. Whatever is still standing grows when the month ends.
              </p>
            )}
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {debtIds.map((id) => <Monster key={id} id={id} battle={battle} move={move} />)}
            </ul>
            <p className="mt-4 text-white">Cash you keep is your shield. A surprise can cost up to {dollars(worstSurprise)}.</p>
            <div className="sticky bottom-2 mt-3 rounded-2xl border-2 border-line bg-white p-3">
              <p role="status" className="text-lg font-extrabold text-navy">{dollars(cash)} cash left</p>
              <div className="mt-2 grid grid-cols-2 gap-3">
                <button type="button" disabled={!minimums || cash < minimums} onClick={() => move(payMinimums(battle))} className="btn btn-quiet px-2">
                  {minimums ? `Block all, ${dollars(minimums)}` : "All blocked"}
                </button>
                <button type="button" onClick={() => move(endMonth(battle))} className="btn btn-primary px-2">End month {month}</button>
              </div>
            </div>
            <button
              type="button"
              disabled={!debtIds.some((id) => battle.paid[id])}
              onClick={() => move(undo(battle))}
              className="btn btn-quiet mt-4 w-full"
            >
              Take back this month&apos;s payments
            </button>
          </>
        )}
      </div>

      <div className="card p-5 sm:p-7">
        <ProgressBar label={`Month ${month} of ${MONTHS}`} value={month - 1} max={MONTHS} />
        <p className="mt-2 font-semibold text-navy">Month {month} of {MONTHS}</p>
        <Lines
          rows={[
            ["Total debt", dollars(totalOwed(battle))],
            ["Interest and fees so far", dollars(battle.cost)],
          ]}
        />
        <h2 className="mt-6 text-lg">Your goals</h2>
        <Goals goals={battleGoals(battle)} />
        <button type="button" onClick={restart} className="link mt-6 cursor-pointer">Start the battle over</button>
      </div>
    </>
  );
}

/** The simulation stop before the credit unit's challenge. */
export function DebtMonsters({ stop, path }: { stop: Stop; path: PathUnit[] }) {
  return (
    <Simulation
      stop={stop}
      path={path}
      span="battle"
      by={`the end of month ${MONTHS}`}
      intro={`Four debts have turned into monsters, and they grow every month. After rent and food, you have ${dollars(PAY)} a month to fight them with.`}
      fresh={newBattle}
      goals={battleGoals}
      report={(battle) => (
        <>
          <h3 className="mt-8 text-lg">How the battle ended</h3>
          <Lines
            rows={[
              ["Months", `${battle.month}`],
              ["Interest and fees", dollars(battle.cost)],
              ["Debt left", dollars(totalOwed(battle))],
              ["Cash left", dollars(battle.cash)],
            ]}
          />
          <p className="mt-3">
            Paying extra on the highest rate first costs the least. That&apos;s the avalanche method. Starting with the smallest debt, the snowball
            method, can work too.
          </p>
        </>
      )}
    >
      {(battle, move, restart) => <Play battle={battle} move={move} restart={restart} />}
    </Simulation>
  );
}
