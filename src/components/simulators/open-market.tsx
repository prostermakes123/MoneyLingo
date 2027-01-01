"use client";

import { Bell, Check, TrendingDown, TrendingUp } from "lucide-react";
import { useEffect, useRef } from "react";
import { ProgressBar } from "@/components/progress-bar";
import { Slider } from "@/components/slider";
import type { PathUnit, Stop } from "@/content";
import { type Morning, mornings, type Order } from "@/content/open-market";
import { dollars } from "@/lib/finance";
import { answer, callIt, type Market, marketGoals, newMarket, nextMorning, openingPrice, ordersAt, ringBell, seeOrders, setPrice } from "@/lib/open-market";
import { Goals, Lines, Simulation } from "./simulation";

/** The trading hall, with the opening bell and the price board. */
function Hall({ morning, price, open }: { morning: Morning; price: number; open: boolean }) {
  const change = price - morning.last;
  return (
    <svg viewBox="0 0 400 170" aria-hidden className="block w-full">
      <path fill="#dfe9f2" d="M0 0h400v170H0z" />
      {[20, 62, 306, 348].map((x) => <path key={x} fill="#f7fafc" d={`M${x} 12h34v10h-5v112h-24V22h-5z`} />)}
      <path fill="#c9a26d" d="M0 134h400v36H0z" />
      <path fill="#b38a54" d="M0 134h400v6H0z" />
      <rect x="196" y="24" width="172" height="86" rx="8" fill="#142a43" />
      <text x="212" y="50" fontSize="17" fontWeight="700" fill="#fff">{morning.ticker}</text>
      <text x="212" y="78" fontSize="25" fontWeight="800" fill="#ffd166">{dollars(price)}</text>
      <text x="212" y="98" fontSize="12.5" fontWeight="600" fill="#d7e3ee">
        {open ? (change > 0 ? `▲ up ${dollars(change)} from yesterday` : `▼ down ${dollars(-change)} from yesterday`) : "Opens at the bell"}
      </text>
      {/* The stand and the bell. A new key swings it when the market opens. */}
      <path d="M58 146V40q0-10 10-10h44q10 0 10 10v106" fill="none" stroke="#6b4527" strokeWidth="9" />
      <path fill="#6b4527" d="M44 142h92v11H44z" />
      <g key={open ? "open" : "closed"} className={open ? "hit" : ""}>
        <path d="M90 32v12" stroke="#142a43" strokeWidth="4" />
        <path fill="#f2b632" stroke="#8a5f10" strokeWidth="2.5" d="M90 42c17 0 21 14 22 30 1 12 5 17 11 22H57c6-5 10-10 11-22 1-16 5-30 22-30z" />
        <circle cx="90" cy="100" r="7" fill="#8a5f10" />
      </g>
    </svg>
  );
}

/** One side's orders. The ones willing to trade at this price light up. */
function Orders({ title, word, orders, willing, unit }: { title: string; word: string; orders: Order[]; willing: (order: Order) => boolean; unit: string }) {
  return (
    <section>
      <h3 className="text-lg">{title}</h3>
      <ul className="mt-2 grid gap-1.5">
        {orders.map((order) => {
          const yes = willing(order);
          return (
            <li key={order.limit} className={`rounded-lg border-2 px-3 py-1 leading-snug ${yes ? "border-green-deep bg-green-wash" : "border-dashed border-line text-muted"}`}>
              <span className="flex items-center justify-between gap-1 font-bold">
                <span>{word} {dollars(order.limit)}</span>
                {yes && <Check aria-label="Willing" className="size-5 shrink-0 text-green-ink" />}
              </span>
              {order.shares} {unit}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Play({ market, move, restart }: { market: Market; move: (next: Market) => void; restart: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const { step, price, note } = market;
  const morning = mornings[market.morning];
  const { day, name, about, unit, last, news, ask } = morning;
  const { wanted, offered } = ordersAt(morning, price);

  // Each step starts at its heading. Setting the price also scrolls it to the top, so the orders fit above the price on a phone.
  useEffect(() => {
    if (step === "price") heading.current?.scrollIntoView();
    heading.current?.focus({ preventScroll: step === "price" });
  }, [market.morning, step]);

  const title = { news: name, called: name, price: "Set the opening price", ask: `${ask.who} has a question`, done: `${name} is open` }[step];

  return (
    <>
      {/* `clip` keeps the round corners without stopping the price from sticking to the bottom. */}
      <div className="overflow-clip rounded-3xl border-2 border-line bg-white">
        <Hall morning={morning} price={price} open={step === "ask" || step === "done"} />
        <div className="p-5 sm:p-8">
          <p className="font-semibold text-muted">{day}</p>
          <h2 ref={heading} tabIndex={-1} className="text-2xl outline-none">{title}</h2>
          <div role="status">
            {note && (
              <p key={note.text} className={`feedback mt-3 rounded-xl px-4 py-3 ${note.right ? "bg-green-wash" : "bg-coral-wash"}`}>
                <strong className={note.right ? "text-green-ink" : "text-coral-ink"}>{note.right ? "Right." : "Not quite."}</strong> {note.text}
              </p>
            )}
          </div>

          {step === "news" && (
            <>
              <p className="mt-1">{about}. Yesterday&apos;s price: <strong className="text-navy">{dollars(last)}</strong></p>
              <p className="mt-4 border-l-4 border-navy pl-4 text-lg"><strong>This morning&apos;s news:</strong> {news}</p>
              <h3 className="mt-6 text-lg">How will it open?</h3>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {(["higher", "lower"] as const).map((way) => (
                  <button key={way} type="button" onClick={() => move(callIt(market, way))} className="choice justify-center gap-2 font-bold">
                    {way === "higher" ? <TrendingUp aria-hidden className="size-6 shrink-0" /> : <TrendingDown aria-hidden className="size-6 shrink-0" />}
                    {way === "higher" ? "Higher" : "Lower"}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === "called" && (
            <button type="button" onClick={() => move(seeOrders(market))} className="btn btn-primary mt-5 w-full">See the orders</button>
          )}

          {step === "price" && (
            <>
              <p className="mt-2">Find the price where the most {unit} can trade. A check means that order is willing to trade at your price.</p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-6">
                <Orders title="Buyers" word="Up to" orders={morning.buyers} willing={({ limit }) => limit >= price} unit={unit} />
                <Orders title="Sellers" word="From" orders={morning.sellers} willing={({ limit }) => limit <= price} unit={unit} />
              </div>
              <div className="sticky bottom-0 -mx-5 mt-5 border-t-2 border-line bg-white px-5 pt-3 pb-4 sm:-mx-8 sm:px-8">
                <p role="status" className="mb-2 flex justify-between gap-3 font-bold text-navy tabular-nums">
                  <span>{wanted} wanted</span> <span>{offered} for sale</span>
                </p>
                <Slider label="Opening price" value={price} onChange={(next) => move(setPrice(market, next))} min={morning.min} max={morning.max} step={morning.step} />
                <button type="button" onClick={() => move(ringBell(market))} className="btn btn-primary mt-3 w-full gap-2">
                  <Bell aria-hidden className="size-5" /> Ring the bell at {dollars(price)}
                </button>
              </div>
            </>
          )}

          {step === "ask" && (
            <>
              <p className="mt-5 text-lg">{ask.text}</p>
              <div className="mt-5 grid gap-3">
                {ask.choices.map((choice) => (
                  <button key={choice.text} type="button" onClick={() => move(answer(market, choice))} className="choice text-left">{choice.text}</button>
                ))}
              </div>
            </>
          )}

          {step === "done" && (
            <button type="button" onClick={() => move(nextMorning(market))} className="btn btn-primary mt-5 w-full">
              {market.morning === mornings.length - 1 ? "Close for the week" : "Next morning"}
            </button>
          )}
        </div>
      </div>

      <div className="card p-5">
        <ProgressBar label={`Morning ${market.morning + 1} of ${mornings.length}`} value={market.morning} max={mornings.length} />
        <h2 className="mt-5 text-lg">Your goals</h2>
        <Goals goals={marketGoals(market)} />
        <button type="button" onClick={restart} className="link mt-6 cursor-pointer">Start the week over</button>
      </div>
    </>
  );
}

/** The first simulation stop in the investing unit. */
export function OpenMarket({ stop, path }: { stop: Stop; path: PathUnit[] }) {
  return (
    <Simulation
      stop={stop}
      path={path}
      span="week"
      by="Friday's close"
      intro="You're running the Pennywood Exchange. Monday is a holiday, so you have four mornings. Read the news, set the price where buyers and sellers meet, ring the bell, and help whoever comes to the counter."
      fresh={newMarket}
      goals={marketGoals}
      report={() => (
        <>
          <h3 className="mt-8 text-lg">This week&apos;s openings</h3>
          <Lines rows={mornings.map((morning) => [morning.name, `${dollars(morning.last)} to ${dollars(openingPrice(morning))}`])} />
          <p className="mt-3">
            Everything here is made up. Big exchanges match orders in a similar way to open each day, with computers and millions of shares. Then prices
            keep moving, and nobody can reliably say where they&apos;ll go next.
          </p>
        </>
      )}
    >
      {(market, move, restart) => <Play market={market} move={move} restart={restart} />}
    </Simulation>
  );
}
