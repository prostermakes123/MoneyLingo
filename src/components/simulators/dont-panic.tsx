"use client";

import { Smartphone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ProgressBar } from "@/components/progress-bar";
import { Slider } from "@/components/slider";
import type { PathUnit, Stop } from "@/content";
import { COURSE, EMERGENCY, type FundId, funds, HOME, MONTHLY, prices, rideStops, SAVED } from "@/content/dont-panic";
import { dollars } from "@/lib/finance";
import { buckleUp, canUseEmergency, choicesNow, choose, END, getOff, isMoving, newRide, petraRows, pickFund, replay, type Ride, rideGoals, setStart, stopNow, tick } from "@/lib/dont-panic";
import { Goals, Lines, Simulation } from "./simulation";

const x = (t: number) => 20 + t * 10.8;
const y = (t: number) => 172 - prices[t] * 0.56;
/** How far the market is below its highest point so far. */
const drop = (t: number) => Math.round((1 - prices[t] / Math.max(...prices.slice(0, t + 1))) * 100);

function Rider({ shirt, hair, scared }: { shirt: string; hair: string; scared: boolean }) {
  return (
    <>
      <path fill={shirt} d="M-6-6q0-6 6-6t6 6v6H-6z" />
      {scared && <path stroke={shirt} strokeWidth="3" strokeLinecap="round" d="M-5-8l-5-9M5-8l5-9" />}
      <circle cy="-17" r="6" fill="#d9a077" />
      <path fill={hair} d="M-6.5-17c0-9 13-9 13 0-4-1-6-2-7-3-1 1-3 2-6 3z" />
    </>
  );
}

/** The track is the market so far. What's ahead is hidden, because nobody knows it. */
function Coaster({ t, off, petraOff }: { t: number; off: boolean; petraOff: boolean }) {
  const track = prices.slice(0, t + 1).map((_, i) => `${i ? "L" : "M"}${x(i)} ${y(i)}`).join("");
  const falling = t > 0 && prices[t] < prices[t - 1];
  const fallen = drop(t);
  const cart = (at: number) => {
    const from = Math.max(0, at - 1);
    const angle = at ? (Math.atan2(y(at) - y(from), x(at) - x(from)) * 180) / Math.PI : 0;
    return { transform: `translate(${x(at)}px, ${y(at)}px) rotate(${angle}deg)`, transition: "transform 200ms linear" };
  };
  return (
    <svg viewBox="0 0 360 200" aria-hidden className="block w-full">
      <path fill={fallen > 20 ? "#aab6c4" : fallen > 8 ? "#c9d8e4" : "#cdeafb"} d="M0 0h360v200H0z" style={{ transition: "fill 400ms" }} />
      {fallen > 8 ? (
        <path fill="#8796a8" d="M40 34c0-9 13-12 18-5 5-10 22-7 22 4 10 0 11 13 1 13H42c-11 0-11-11-2-12zM250 26c0-9 13-12 18-5 5-10 22-7 22 4 10 0 11 13 1 13h-39c-11 0-11-11-2-12z" />
      ) : (
        <circle cx="42" cy="34" r="15" fill="#ffd166" />
      )}
      <path fill="#9cc98a" d="M0 176h360v24H0z" />
      {/* Supports, then the track */}
      {prices.slice(0, t + 1).map((_, i) => <path key={i} stroke="#b98a5e" strokeWidth="2" d={`M${x(i)} ${y(i)}V178`} />)}
      <path fill="none" stroke="#7c4427" strokeWidth="6" strokeLinejoin="round" d={track} />
      <path fill="none" stroke="#f2b632" strokeWidth="2" strokeLinejoin="round" d={track} />
      {/* The unknown */}
      {t < END && (
        <>
          <path fill="#eef3f7" opacity=".92" d={`M${x(t) + 12} 0H360v200H${x(t) + 12}z`} />
          {x(t) < 300 && <text x={(x(t) + 372) / 2} y="104" textAnchor="middle" fontSize="30" fontWeight="800" fill="#8796a8">?</text>}
        </>
      )}
      {/* The platform, for anyone who got off */}
      <path fill="#6b4527" d="M6 184h66v8H6z" />
      {petraOff && <g transform="translate(24 184)"><Rider shirt="#8d6cc9" hair="#2b1a12" scared={false} /></g>}
      {off && <g transform="translate(54 184)"><Rider shirt="#14b8a6" hair="#4a2c1d" scared={false} /></g>}
      {!(off && petraOff) && (
        <g style={cart(t)}>
          {!petraOff && <g transform="translate(-7 -9)"><Rider shirt="#8d6cc9" hair="#2b1a12" scared={falling} /></g>}
          {!off && <g transform="translate(7 -9)"><Rider shirt="#14b8a6" hair="#4a2c1d" scared={falling} /></g>}
          <path fill="#d8413a" stroke="#8f211c" strokeWidth="1.5" d="M-17-12h34l-3 9h-28z" />
          <circle cx="-9" cy="-3" r="3" fill="#33475b" />
          <circle cx="9" cy="-3" r="3" fill="#33475b" />
        </g>
      )}
    </svg>
  );
}

const years = (t: number) => (t % 2 ? `Year ${(t - 1) / 2}, and six months` : `Year ${t / 2}`);

function Play({ ride, play, restart }: { ride: Ride; play: (next: Ride) => void; restart: () => void }) {
  const top = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  /** The ride waits after each answer, so there's time to read why. */
  const [rolling, setRolling] = useState(false);
  const { step, note, t } = ride;
  const stop = stopNow(ride);
  const moving = rolling && isMoving(ride);
  const me = replay(ride, t)[t];
  const petra = petraRows(ride, t)[t];
  const fallen = drop(t);

  useEffect(() => {
    if (!rolling || !isMoving(ride)) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => play(tick(ride)), still ? 0 : 260);
    return () => clearTimeout(id);
  }, [rolling, ride, play]);

  // After an answer, go back up to see why. When the ride stops, go to the headline.
  useEffect(() => {
    if (note) top.current?.scrollIntoView();
    heading.current?.focus({ preventScroll: !!note });
  }, [note]);
  useEffect(() => {
    if (stop) heading.current?.focus();
  }, [stop]);

  const title =
    step === "fund" ? "Choose your seat" : step === "money" ? "How much will you ride with?" : stop ? "Your phone buzzes" : moving ? "Hold on!" : t === END ? "End of the line" : "Ready to ride on?";

  return (
    <>
      <div ref={top} className="min-w-0 overflow-clip rounded-3xl border-2 border-line bg-white">
        <div role="status">
          {note && !rolling && (
            <p key={note.text} className={`feedback px-5 py-4 sm:px-8 ${note.right ? "bg-green-wash" : "bg-coral-wash"}`}>
              <strong className={note.right ? "text-green-ink" : "text-coral-ink"}>{note.right ? "Good call." : "Not quite."}</strong> {note.text}
            </p>
          )}
        </div>
        <Coaster t={t} off={me.off} petraOff={petra.off} />
        {step === "ride" && (
          <dl className="grid grid-cols-2 border-y-2 border-line text-center">
            <div className="border-r-2 border-line px-2 py-2">
              <dt className="font-semibold"><span aria-hidden className="mr-1.5 inline-block size-3 rounded-full bg-teal" />You{me.off && " (off the ride)"}</dt>
              <dd className="text-xl font-bold text-navy tabular-nums">{dollars(me.value)}</dd>
            </div>
            <div className="px-2 py-2">
              <dt className="font-semibold"><span aria-hidden className="mr-1.5 inline-block size-3 rounded-full bg-[#8d6cc9]" />Petra{petra.off && " (off the ride)"}</dt>
              <dd className="text-xl font-bold text-navy tabular-nums">{dollars(petra.value)}</dd>
            </div>
          </dl>
        )}
        <div className="p-5 sm:p-8">
          {step === "ride" && (
            <p className="font-semibold text-muted">{years(t)}. {fallen ? `The market is down ${fallen}% from its top.` : "The market is at a new high."}</p>
          )}
          <h2 ref={heading} tabIndex={-1} className="text-2xl outline-none">{title}</h2>

          {step === "fund" && (
            <>
              <p className="mt-2">You&apos;re 20, and you&apos;re about to ride the market for 15 years. Your friend Petra is coming too. What will you put your money in?</p>
              <div className="mt-5 grid gap-3">
                {(Object.keys(funds) as FundId[]).map((id) => (
                  <button key={id} type="button" onClick={() => play(pickFund(ride, id))} className="choice text-left">
                    <span>
                      <strong className="block text-lg text-navy">{funds[id].name}</strong>
                      <span className="block">{funds[id].about}</span>
                      <span className="block font-semibold">{funds[id].fee ? `Fee: ${funds[id].fee}% a year` : "No yearly fee"}</span>
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === "money" && (
            <>
              <p className="mt-2">You have {dollars(SAVED)}. Of that, {dollars(EMERGENCY)} is your emergency savings, and {dollars(COURSE)} is for a course next year. You&apos;ll also add ${MONTHLY} a month.</p>
              <div className="mt-6"><Slider label="On the ride" value={ride.start} onChange={(next) => play(setStart(ride, next))} min={500} max={SAVED} step={500} /></div>
              <p role="status" className="mt-1 text-muted">{dollars(SAVED - ride.start)} stays in savings.</p>
              <button type="button" onClick={() => play(buckleUp(ride))} className="btn btn-primary mt-5 w-full">Buckle up</button>
            </>
          )}

          {stop && (
            <>
              <div className="hit mt-4 rounded-2xl border-4 border-navy bg-ground p-4">
                <p className="flex items-center gap-2 font-semibold text-muted"><Smartphone aria-hidden className="size-5" /> {stop.from}</p>
                <p className="mt-1 text-lg font-bold text-navy">{stop.headline}</p>
                <p className="mt-1">{stop.text}</p>
              </div>
              <h3 className="mt-5 text-lg">What do you do?</h3>
              <div className="mt-3 grid gap-3">
                {choicesNow(ride).map(({ act, text }) => {
                  const gone = act === "emergency" && !canUseEmergency(ride);
                  return (
                    <button
                      key={act}
                      type="button"
                      disabled={gone}
                      onClick={() => {
                        setRolling(false);
                        play(choose(ride, act));
                      }}
                      className="choice text-left disabled:cursor-default disabled:bg-ground disabled:text-muted"
                    >
                      {text}{gone && " (you put it on the ride)"}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {step === "ride" && !stop && t < END && (
            <button type="button" disabled={moving} onClick={() => setRolling(true)} className="btn btn-primary mt-4 w-full">{moving ? "Riding…" : "Ride on"}</button>
          )}
          {step === "ride" && t === END && (
            <>
              <p className="mt-2">You made it through 15 years, two big drops and a lot of loud headlines.</p>
              <button type="button" onClick={() => play(getOff(ride))} className="btn btn-primary mt-4 w-full">See how you did</button>
            </>
          )}
        </div>
      </div>

      <div className="card p-5">
        <ProgressBar label={`Headline ${Math.min(ride.acts.length + 1, rideStops.length)} of ${rideStops.length}`} value={t} max={END} />
        <h2 className="mt-5 text-lg">Your goals</h2>
        <Goals goals={rideGoals(ride)} />
        <button type="button" onClick={restart} className="link mt-6 cursor-pointer">Start the ride over</button>
      </div>
    </>
  );
}

function Report({ ride }: { ride: Ride }) {
  const { value, putIn } = replay(ride, END)[END];
  const petra = petraRows(ride, END)[END].value;
  return (
    <>
      <h3 className="mt-8 text-lg">After 15 years</h3>
      <Lines rows={[["You put in", dollars(putIn)], ["Used for your home", dollars(HOME)], ["You have now", dollars(value)], ["Petra has now", dollars(petra)]]} />
      <p className="mt-4">
        Petra rode the Whole Market Index Fund with the same starting money. She made one mistake: she sold near the bottom and waited until it felt safe to get back on.
        {value > petra ? ` You finished ${dollars(value - petra)} ahead of her.` : " Even so, she finished ahead of you this time."}
      </p>
      <p className="mt-3">
        This market is made up. Real markets have come back from every big drop so far, but sometimes it took many years, and nobody can promise the next one.
        A single company may never come back.
      </p>
    </>
  );
}

/** The second simulation stop in the investing unit. */
export function DontPanic({ stop, path }: { stop: Stop; path: PathUnit[] }) {
  return (
    <Simulation
      stop={stop}
      path={path}
      span="ride"
      by="the end of the ride"
      intro="Welcome to the Market Coaster. Choose your seat, decide how much to ride with, and hold on for 15 years. Your phone will try to scare you. Will you stick to your plan?"
      fresh={newRide}
      goals={rideGoals}
      report={(ride) => <Report ride={ride} />}
    >
      {(ride, play, restart) => <Play ride={ride} play={play} restart={restart} />}
    </Simulation>
  );
}
