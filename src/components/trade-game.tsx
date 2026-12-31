"use client";

import { useState } from "react";
import { GameEnd, type GameProps } from "@/components/game-end";
import type { Activity } from "@/content/schema";

/** Swap your way to the goal without money. You only learn what someone wants by asking. */
export function TradeGame({ activity, ...end }: GameProps & { activity: Extract<Activity, { kind: "trade" }> }) {
  const { start, goal, traders, ending } = activity;
  const [held, setHeld] = useState(start);
  const [asked, setAsked] = useState<string[]>([]);
  const [traded, setTraded] = useState<string[]>([]);
  const [offers, setOffers] = useState(0);
  const [note, setNote] = useState("Ask around. You won't know what people want until you make an offer.");

  if (held === goal) {
    return (
      <GameEnd {...end} title={`You got ${goal}`} note={`It took ${offers} offers and ${traded.length} trades.`}>
        <p className="text-lg">{ending}</p>
      </GameEnd>
    );
  }

  const offer = (trader: (typeof traders)[number]) => {
    if (traded.includes(trader.name)) return;
    setOffers(offers + 1);
    if (!asked.includes(trader.name)) setAsked([...asked, trader.name]);
    if (trader.wants === held) {
      setTraded([...traded, trader.name]);
      setHeld(trader.has);
      setNote(`${trader.name} takes ${held}. Now you have ${trader.has}.`);
    } else setNote(`“${trader.no}”`);
  };

  return (
    <div>
      <ul className="grid gap-3 p-5 sm:p-8">
        {traders.map((trader) => {
          const out = traded.includes(trader.name);
          return (
            <li key={trader.name} className="flex items-center justify-between gap-3 rounded-xl bg-ground px-4 py-3">
              <span>
                <strong className="block text-navy">{trader.name}</strong>
                <span className="block text-sm">Has {trader.has}</span>
                <span className="block text-sm text-muted">
                  {asked.includes(trader.name) ? `Wants ${trader.wants}` : "Wants: ask to find out"}
                </span>
              </span>
              <button
                type="button"
                // Not `disabled`: that would drop keyboard focus from the button just pressed.
                aria-disabled={out}
                aria-label={out ? `Traded with ${trader.name}` : `Offer ${held} to ${trader.name}`}
                onClick={() => offer(trader)}
                className={`btn shrink-0 px-4 ${out ? "bg-transparent text-muted" : "btn-quiet"}`}
              >
                {out ? "Traded" : "Offer"}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="sticky bottom-0 rounded-b-[1.35rem] border-t-2 border-line bg-white p-5 sm:px-8">
        <p className="text-lg font-bold text-navy">You have {held}</p>
        <p role="status" className="mt-1 min-h-12">
          <span key={offers} className="feedback block">{note}</span>
        </p>
      </div>
    </div>
  );
}
