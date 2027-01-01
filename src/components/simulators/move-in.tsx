"use client";

import { Camera, Check, Flag } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";
import { ProgressBar } from "@/components/progress-bar";
import type { PathUnit, Stop } from "@/content";
import { charges, CUSHION, homes, type ItemId, items, lease, order, type PlaceId, ROOM_IN_BUDGET, SAVED, type SpotId, spots } from "@/content/move-in";
import { dollars } from "@/lib/finance";
import { answerOrder, buy, cashLeft, checkOut, choose, dispute, donePhotos, flag, type Move, moveGoals, moveOut, newMove, settled, sign, snap, stepCount, stepNumber } from "@/lib/move-in";
import { Goals, Lines, Simulation } from "./simulation";

const ids = <T extends string>(record: Record<T, unknown>) => Object.keys(record) as T[];

/** The apartment, with the damage that was there on the first day, and whatever you've bought since. */
function Room({ bought }: { bought: ItemId[] }) {
  const has = (id: ItemId) => bought.includes(id);
  return (
    <svg viewBox="0 0 360 270" aria-hidden className="block w-full">
      <path fill="#f3e6cf" d="M0 0h360v200H0z" />
      <path fill="#fffaf0" d="M0 0h360l-16 34H16z" />
      <path fill="#c99a66" d="M0 200h360v70H0z" />
      <path stroke="#b58550" strokeWidth="1.5" d="M0 218h360M0 240h360M70 200l-22 70M150 200l-8 70M230 200l8 70M310 200l22 70" />
      <path fill="#fff" d="M0 194h360v6H0z" />
      {/* Ceiling stain and light */}
      <path fill="#c9a26d" opacity=".75" d="M132 16c4-8 16-9 24-6 10 1 17 6 13 12-4 7-15 6-22 5-9 1-18-4-15-11z" />
      <path d="M222 14v18" stroke="#5b6b7b" strokeWidth="2.5" />
      <path fill="#ffd166" stroke="#b98310" strokeWidth="2" d="M206 48c0-10 7-17 16-17s16 7 16 17z" />
      {/* Window, cracked in the top corner */}
      <path fill="#fff" stroke="#b9a78a" strokeWidth="2" d="M24 48h76v80H24z" />
      <path fill="#a9d8ee" d="M31 55h28v66H31zM65 55h28v66H65z" />
      <path fill="none" stroke="#33475b" strokeWidth="1.8" d="M93 55 80 68l4 8-10 8M80 68l-11-2M84 76l9 3" />
      {/* Radiator */}
      <path fill="#dfe5ea" stroke="#8795a3" strokeWidth="2" d="M28 150h68v40H28z" />
      <path stroke="#8795a3" strokeWidth="2" d="M39 150v40M50 150v40M62 150v40M73 150v40M84 150v40" />
      {/* Hole in the wall */}
      <path fill="#5a4630" stroke="#cdb893" strokeWidth="2" d="m134 104 7-4 6 3 4 7-4 7-9 1-5-6z" />
      {/* Counter with a burn, and the sink */}
      <path fill="#6f9aa8" d="M180 146h100v48H180z" />
      <path fill="none" stroke="#4d7684" strokeWidth="2" d="M186 152h40v36h-40zM234 152h40v36h-40z" />
      <path fill="#efece6" stroke="#a79f92" strokeWidth="1.5" d="M182 132h96l6 14H176z" />
      <ellipse cx="200" cy="139" rx="11" ry="4" fill="#4a3324" />
      <ellipse cx="200" cy="139" rx="6" ry="2" fill="#8a6a50" />
      <ellipse cx="256" cy="139" rx="17" ry="4" fill="#a8b4be" />
      <path fill="none" stroke="#6c7a87" strokeWidth="4" strokeLinecap="round" d="M256 134v-16q0-7 7-7t7 7v3" />
      {/* Door */}
      <path fill="#a9603c" stroke="#7c4427" strokeWidth="2" d="M294 68h50v132h-50z" />
      <path fill="none" stroke="#7c4427" strokeWidth="2" d="M302 78h34v44h-34zM302 134h34v54h-34z" />
      <circle cx="301" cy="129" r="3.5" fill="#f2b632" />
      {/* Stain on the floor */}
      <path fill="#6d4a2c" opacity=".8" d="M104 236c2-9 16-9 25-8 12-1 21 3 20 9-2 8-15 8-24 8-11 1-22-2-21-9z" />

      {has("rug") && <ellipse cx="246" cy="252" rx="58" ry="13" fill="#d9573f" stroke="#ffd166" strokeWidth="3" />}
      {has("tv") && <path fill="#1d2b3a" stroke="#4b5b6b" strokeWidth="2" d="M110 86h62v38h-62z" />}
      {has("bath") && <path fill="#2f9e8f" d="M308 84h22v40h-22z" />}
      {has("kitchen") && <path fill="#3b4a59" d="M210 120h22v14h-22zM232 124h9v3h-9z" />}
      {has("desk") && <path fill="none" stroke="#7a5230" strokeWidth="5" d="M232 246v-28h48v28M248 246v-16h16v16" />}
      {(has("used") || has("new")) && (
        <>
          <path fill={has("new") ? "#33557a" : "#8a5a34"} d="M10 190h9v60h-9zM104 222h7v28h-7zM12 236h96v8H12z" />
          <path fill="#fff" stroke="#c3ccd4" strokeWidth="1.5" d="M19 218h85v19H19z" />
        </>
      )}
      {has("sheets") && <path fill="#8d6cc9" d="M46 215h60v24H46zM22 210h20v9H22z" />}
      {has("couch") && <path fill="#e08e45" stroke="#a8612a" strokeWidth="2" d="M122 216q0-8 8-8h72q8 0 8 8v8h6v24h-100v-24h6z" />}
    </svg>
  );
}

const windows = [0, 1, 2].flatMap((row) => [0, 1].map((column) => [column, row]));
const buildings: Record<PlaceId, { x: number; y: number; w: number; fill: string }> = {
  cedar: { x: 10, y: 70, w: 62, fill: "#7fa37a" },
  sunny: { x: 80, y: 50, w: 62, fill: "#f2b632" },
  birch: { x: 150, y: 58, w: 62, fill: "#c9704f" },
  loft: { x: 220, y: 22, w: 62, fill: "#5f87a8" },
  share: { x: 290, y: 62, w: 62, fill: "#a586c4" },
};

/** The five places, in the order they're listed. One you've ruled out goes gray. */
function Street({ move }: { move: Move }) {
  return (
    <svg viewBox="0 0 360 150" aria-hidden className="block w-full">
      <path fill="#cfe8f5" d="M0 0h360v150H0z" />
      {ids(buildings).map((id) => {
        const { x, y, w, fill } = buildings[id];
        const out = move.ruledOut.includes(id);
        return (
          <g key={id}>
            <path fill={out ? "#b4bcc4" : fill} d={`M${x} ${y}h${w}v${132 - y}H${x}z`} />
            <path fill={out ? "#8f99a3" : "#33475b"} d={`M${x - 3} ${y - 6}h${w + 6}v7H${x - 3}zM${x + w / 2 - 7} 112h14v20h-14z`} />
            {windows.map(([column, row]) => (
              <path key={`${column}${row}`} fill={out ? "#dfe3e7" : "#fff3c4"} d={`M${x + 11 + column * 27} ${y + 7 + row * 12}h13v8h-13z`} />
            ))}
            {move.home === id && <path fill="#1f8a3b" stroke="#fff" strokeWidth="2" d={`M${x + w / 2 - 9} ${y - 26}h18v12l-9 8-9-8z`} />}
          </g>
        );
      })}
      <path fill="#8b97a3" d="M0 132h360v18H0z" />
      <path stroke="#fff" strokeWidth="2" strokeDasharray="14 10" d="M0 142h360" />
    </svg>
  );
}

/** A list you mark things on. The icon says it's marked, so it isn't only the color. */
function Marks({ rows, icon: Icon }: { rows: { key: string; on: boolean; mark: () => void; body: ReactNode; end?: string }[]; icon: typeof Flag }) {
  return (
    <ul className="mt-5 grid gap-3">
      {rows.map(({ key, on, mark, body, end }) => (
        <li key={key}>
          <button type="button" aria-pressed={on} onClick={mark} className="choice w-full gap-3 text-left">
            <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-lg border-2 ${on ? "border-navy bg-navy text-white" : "border-line"}`}>
              {on && <Icon className="size-4" />}
            </span>
            <span className="min-w-0 flex-1">{body}</span>
            {end && <strong className="text-navy">{end}</strong>}
          </button>
        </li>
      ))}
    </ul>
  );
}

const titles = {
  find: ["January", "Find a place"],
  lease: ["The week before", "Read the lease"],
  photos: ["Move-in day, 9 a.m.", "Take photos of the empty room"],
  furnish: ["Move-in day, noon", "Get what you need"],
  order: ["Three weeks later", "Your lamp never came"],
  out: ["A year later", "Get your deposit back"],
};

function Play({ move, play, restart }: { move: Move; play: (next: Move) => void; restart: () => void }) {
  const top = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const { step, note, home } = move;
  const [when, title] = titles[step];
  const left = cashLeft(move);

  // What just happened sits above the new step's heading, so scroll to that and focus the heading.
  useEffect(() => {
    if (note) top.current?.scrollIntoView();
    heading.current?.focus({ preventScroll: !!note });
  }, [note]);

  return (
    <>
      <div ref={top} className="overflow-clip rounded-3xl border-2 border-line bg-white">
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
        {step === "find" || step === "lease" ? (
          <Street move={move} />
        ) : (
          <div className="relative">
            <Room bought={step === "out" ? [] : move.bought} />
            {step === "photos" &&
              ids(spots).map((id: SpotId) => {
                const { label, x, y, w, h } = spots[id];
                const taken = move.photos.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-label={label}
                    aria-pressed={taken}
                    onClick={() => play(snap(move, id))}
                    style={{ left: `${x / 3.6}%`, top: `${y / 2.7}%`, width: `${w / 3.6}%`, height: `${h / 2.7}%` }}
                    className={`absolute grid cursor-pointer items-end justify-items-end rounded-lg border-2 ${taken ? "border-navy" : "border-transparent hover:border-navy/40"}`}
                  >
                    {taken && <span className="grid size-6 place-items-center rounded-tl-lg bg-navy text-white"><Camera aria-hidden className="size-4" /></span>}
                  </button>
                );
              })}
          </div>
        )}

        <div className="p-5 sm:p-8">
          <p className="font-semibold text-muted">{when}</p>
          <h2 ref={heading} tabIndex={-1} className="text-2xl outline-none">{title}</h2>

          {step === "find" && (
            <>
              <p className="mt-2">
                You have <strong className="text-navy">{dollars(ROOM_IN_BUDGET)}</strong> a month for rent, utilities and getting to work. Add them up, then choose.
              </p>
              <ul className="mt-5 grid gap-3">
                {ids(homes).map((id) => {
                  const { name, rent, utilities, commute, about } = homes[id];
                  const out = move.ruledOut.includes(id);
                  return (
                    <li key={id}>
                      <button type="button" disabled={out} onClick={() => play(choose(move, id))} className="choice w-full text-left disabled:cursor-default disabled:bg-ground disabled:text-muted">
                        <span>
                          <strong className={`block text-lg ${out ? "" : "text-navy"}`}>{name}{out && " (ruled out)"}</strong>
                          <span className="block">{about}</span>
                          <span className="mt-2 flex flex-wrap gap-x-4 font-semibold">
                            <span>Rent {dollars(rent)}</span> <span>Utilities {dollars(utilities)}</span> <span>Getting to work {dollars(commute)}</span>
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          )}

          {step === "lease" && (
            <>
              <p className="mt-2">Flag every line that&apos;s unfair to you. Leave the normal ones alone.</p>
              <Marks icon={Flag} rows={lease.map(({ text }, i) => ({ key: text, on: move.flagged.includes(i), mark: () => play(flag(move, i)), body: text }))} />
              <button type="button" onClick={() => play(sign(move))} className="btn btn-primary mt-6 w-full">Ask for changes and sign</button>
            </>
          )}

          {step === "photos" && (
            <>
              <p className="mt-2">You have the keys, and the room is empty. Look closely, and tap anything you&apos;d want a photo of before you bring your things in.</p>
              <p role="status" className="mt-4 font-semibold text-navy">Photos taken: {move.photos.length}</p>
              <button type="button" onClick={() => play(donePhotos(move))} className="btn btn-primary mt-4 w-full">
                {move.photos.length ? "Send them to the landlord" : "Skip the photos"}
              </button>
            </>
          )}

          {step === "furnish" && (
            <>
              <p className="mt-2">
                You&apos;ve paid the first month, the deposit and the application fee. Buy what you need for your first night, and keep at least {dollars(CUSHION)} in savings.
              </p>
              <Marks
                icon={Check}
                rows={ids(items).map((id) => ({ key: id, on: move.bought.includes(id), mark: () => play(buy(move, id)), body: items[id].name, end: dollars(items[id].price) }))}
              />
              <div className="sticky bottom-0 -mx-5 mt-5 border-t-2 border-line bg-white px-5 pt-3 pb-4 sm:-mx-8 sm:px-8">
                <p role="status" className="flex justify-between gap-3 font-bold text-navy tabular-nums">
                  <span>{left < 0 ? "More than you have" : "Left in savings"}</span> <span>{dollars(left)}</span>
                </p>
                <button type="button" disabled={left < 0} onClick={() => play(checkOut(move))} className="btn btn-primary mt-3 w-full">Move in</button>
              </div>
            </>
          )}

          {step === "order" && (
            <>
              <p className="mt-2 text-lg">{order.text}</p>
              <div className="mt-5 grid gap-3">
                {order.choices.map((choice) => (
                  <button key={choice.text} type="button" onClick={() => play(answerOrder(move, choice))} className="choice text-left">{choice.text}</button>
                ))}
              </div>
            </>
          )}

          {step === "out" && home && (
            <>
              <p className="mt-2">
                You&apos;ve moved out. The landlord wants to keep part of your {dollars(homes[home].rent)} deposit for these. Mark the ones you&apos;ll dispute.
              </p>
              <Marks
                icon={Flag}
                rows={charges.map(({ text, amount, spot }, i) => ({
                  key: text,
                  on: move.disputed.includes(i),
                  mark: () => play(dispute(move, i)),
                  body: (
                    <>
                      {text}
                      {spot && move.photos.includes(spot) && (
                        <span className="flex items-center gap-1.5 text-muted"><Camera aria-hidden className="size-4 shrink-0" /> In your move-in photos</span>
                      )}
                    </>
                  ),
                  end: dollars(amount),
                }))}
              />
              <button type="button" onClick={() => play(moveOut(move))} className="btn btn-primary mt-6 w-full">Send your answer</button>
            </>
          )}
        </div>
      </div>

      <div className="card p-5">
        <ProgressBar label={`Step ${stepNumber(move)} of ${stepCount}`} value={stepNumber(move) - 1} max={stepCount} />
        <h2 className="mt-5 text-lg">Your goals</h2>
        <Goals goals={moveGoals(move)} />
        <button type="button" onClick={restart} className="link mt-6 cursor-pointer">Start the year over</button>
      </div>
    </>
  );
}

function Report({ move }: { move: Move }) {
  const rows = settled(move);
  const kept = rows.reduce((sum, { paid }) => sum + paid, 0);
  const deposit = move.home ? homes[move.home].rent : 0;
  return (
    <>
      <h3 className="mt-8 text-lg">Your deposit</h3>
      <Lines rows={[["You paid", dollars(deposit)], ["The landlord keeps", dollars(kept)], ["You get back", dollars(deposit - kept)]]} />
      <ul className="mt-4 grid gap-3">
        {rows.map(({ text, amount, paid, reason }) => (
          <li key={text}>
            <strong className="text-navy">{text}, {dollars(amount)}: {paid ? "you pay." : "taken off."}</strong> {reason}
          </li>
        ))}
      </ul>
      <p className="mt-4">The prices are made up. Rules about deposits, repairs and when a landlord can come in depend on your state, so look yours up before you sign.</p>
    </>
  );
}

/** The simulation stop in the housing unit. */
export function MoveIn({ stop, path }: { stop: Stop; path: PathUnit[] }) {
  return (
    <Simulation
      stop={stop}
      path={path}
      span="year"
      by="the day you move out"
      intro={`You've saved ${dollars(SAVED)}, and you're ready for a place of your own. Find one, read the lease, move in, and get your deposit back a year later.`}
      fresh={newMove}
      goals={moveGoals}
      report={(move) => <Report move={move} />}
    >
      {(move, play, restart) => <Play move={move} play={play} restart={restart} />}
    </Simulation>
  );
}
