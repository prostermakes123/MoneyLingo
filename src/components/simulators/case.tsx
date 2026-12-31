"use client";

import { Mail, MessageCircle, Pin, Receipt, Search, Ticket } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ProgressBar } from "@/components/progress-bar";
import type { PathUnit, Stop } from "@/content";
import { ACTUAL, advice, type AmountId, amounts, type ClueId, clues, EXPECTED, type LineId, MISSING, START, statement, type SuspectId, suspects } from "@/content/case";
import {
  accuse,
  answerAdvice,
  type Case,
  caseGoals,
  checkLines,
  checkSuspects,
  checkTotal,
  cluesAt,
  lineIds,
  linesDone,
  newCase,
  pickedTotal,
  pinLine,
  pinProof,
  stepCount,
  stepNumber,
  suspectIds,
  suspectsDone,
  togglePick,
} from "@/lib/case";
import { dollars } from "@/lib/finance";
import { Goals, Lines, Simulation } from "./simulation";

const papers = {
  receipt: { icon: Receipt, color: "#fffdf6" },
  ticket: { icon: Ticket, color: "#ffe9ae" },
  message: { icon: MessageCircle, color: "#e1f1ff" },
  letter: { icon: Mail, color: "#e8f6e0" },
};
const tilts = [-1.2, 0.9, -0.6, 1.3, -0.9, 0.6];

/** The clues, pinned up. While something is being explained, tapping a clue pins it there. */
function CorkBoard({ file, asking, onPick, onNone }: { file: Case; asking: string | null; onPick: (clue: ClueId) => void; onNone?: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  // Moves to the clues when a line or suspect is chosen, which also scrolls there on a phone.
  useEffect(() => {
    if (asking) heading.current?.focus();
  }, [asking]);
  return (
    <section className="cork rounded-3xl p-4 sm:p-5">
      <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 rounded-xl bg-white px-4 py-2 text-lg outline-none">{asking ?? "Clues"}</h2>
      {asking && onNone && (
        <button type="button" onClick={onNone} className="btn btn-quiet mt-3 w-full">Nothing explains it</button>
      )}
      <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {cluesAt(file).map((id, i) => {
          const { title, kind, lines } = clues[id];
          const { icon: Icon, color } = papers[kind];
          return (
            <li key={id} className="relative" style={{ rotate: `${tilts[i % tilts.length]}deg` }}>
              <span aria-hidden className="absolute -top-2 left-1/2 z-10 size-4 -translate-x-1/2 rounded-full bg-[#ff6b4a] shadow-[inset_-2px_-2px_0_#c2410c,1px_3px_2px_#0004]" />
              <button
                type="button"
                disabled={!asking}
                onClick={() => onPick(id)}
                className={`flex h-full w-full flex-col justify-start rounded-sm p-4 pt-5 text-left text-ink shadow-[2px_4px_6px_#0003] ${asking ? "cursor-pointer hover:outline-3 hover:outline-teal" : ""}`}
                style={{ background: color }}
              >
                <span className="flex items-start gap-2 font-bold text-navy">
                  <Icon aria-hidden className="mt-0.5 size-5 shrink-0" /> {title}
                </span>
                {lines.map((line) => <span key={line} className="mt-1.5 block text-sm leading-snug">{line}</span>)}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** What's pinned to a line or a suspect. */
const Pinned = ({ clue }: { clue: ClueId | null | undefined }) =>
  clue === undefined ? (
    <span className="mt-1 block text-sm font-medium text-muted">Tap to choose a clue</span>
  ) : (
    <span className="mt-1 flex items-start gap-1.5 text-sm font-semibold text-green-ink">
      <Pin aria-hidden className="mt-0.5 size-4 shrink-0" /> {clue ? clues[clue].title : "Nothing explains it"}
    </span>
  );

function Play({ file, move, restart }: { file: Case; move: (next: Case) => void; restart: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [line, setLine] = useState<LineId | null>(null);
  const [suspect, setSuspect] = useState<SuspectId | null>(null);
  const { step } = file;

  useEffect(() => {
    heading.current?.focus();
  }, [step]);

  /** Goes back from the board to the line or suspect that was just explained. */
  const back = (id: string) => document.getElementById(id)?.focus();
  const pin = (clue: ClueId | null) => {
    if (line) {
      move(pinLine(file, line, clue));
      back(line);
      setLine(null);
    } else if (suspect && clue) {
      move(pinProof(file, suspect, clue));
      back(suspect);
      setSuspect(null);
    }
  };
  const asking = line
    ? `What explains ${statement[line].name}, ${dollars(Math.abs(statement[line].amount))}?`
    : suspect
      ? `Which clue settles it for ${suspects[suspect].name}?`
      : null;

  const total = pickedTotal(file);
  const title = {
    statement: "Check Ravi's bank statement",
    total: `Find the missing ${dollars(MISSING)}`,
    suspects: "Who used Ravi's card?",
    hold: advice.hold.title,
    act: advice.act.title,
  }[step];

  return (
    <>
      <div className="grid gap-6">
        <div>
          {/* The tab of a case folder. */}
          <p className="ml-5 inline-flex items-center gap-2 rounded-t-xl bg-[#f3d58f] px-4 pt-2 pb-1 font-bold text-navy">
            <Search aria-hidden className="size-5" /> Case file {MISSING}
          </p>
          <div className="rounded-3xl bg-[#f3d58f] p-3 sm:p-4">
            <div className="rounded-2xl bg-white p-4 sm:p-6">
              <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 text-2xl outline-none">{title}</h2>
              <div role="status">
                {file.news.map((text) => <p key={text} className="feedback mt-3 font-medium">{text}</p>)}
              </div>

              {step === "statement" && (
                <>
                  <p className="mt-2">Tap a line, then tap the clue that explains it. A clue can explain more than one line, and some lines may have none.</p>
                  <p className="mt-4 flex justify-between gap-4 font-semibold"><span>Starting balance</span> {dollars(START)}</p>
                  <ul className="mt-2 grid gap-2">
                    {lineIds.map((id) => {
                      const { day, name, amount } = statement[id];
                      return (
                        <li key={id}>
                          <button id={id} type="button" aria-pressed={line === id} onClick={() => setLine(line === id ? null : id)} className="choice w-full text-left">
                            <span className="min-w-0 flex-1">
                              <span className="flex justify-between gap-3 font-semibold text-navy">
                                <span><span className="font-normal text-muted">{day}</span> {name}</span>
                                <span className="whitespace-nowrap tabular-nums">{amount < 0 ? "−" : "+"}{dollars(Math.abs(amount))}</span>
                              </span>
                              <Pinned clue={file.lines[id]} />
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-3 flex justify-between gap-4 font-semibold"><span>Ending balance</span> {dollars(ACTUAL)}</p>
                  <button type="button" disabled={!linesDone(file)} onClick={() => move(checkLines(file))} className="btn btn-primary mt-5 w-full">Check the statement</button>
                </>
              )}

              {step === "total" && (
                <>
                  <p className="mt-3">
                    Ravi&apos;s own math: “I had {dollars(START)} and got paid {dollars(statement.wages.amount)}. I spent $22 on pizza, $24 on movies and $27
                    on burgers, and took out $40. I should have {dollars(EXPECTED)}!”
                  </p>
                  <p className="mt-3 font-semibold text-navy">Tap everything he left out, until it adds up to {dollars(MISSING)}.</p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {(Object.keys(amounts) as AmountId[]).map((id) => (
                      <li key={id}>
                        <button type="button" aria-pressed={file.picked.includes(id)} onClick={() => move(togglePick(file, id))} className="choice w-full justify-between gap-3 text-left">
                          {amounts[id].name} <strong className="text-navy">{dollars(amounts[id].amount)}</strong>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <p role="status" className="mt-4 text-xl font-extrabold text-navy">
                    {dollars(total)} of {dollars(MISSING)}{total > MISSING ? `, ${dollars(total - MISSING)} too much` : ""}
                  </p>
                  <button type="button" disabled={total !== MISSING} onClick={() => move(checkTotal(file))} className="btn btn-primary mt-4 w-full">That&apos;s all of it</button>
                </>
              )}

              {step === "suspects" && (
                <>
                  <p className="mt-3">Tap each suspect and choose the clue that clears them or proves they did it. Then name the thief.</p>
                  <ul className="mt-4 grid gap-3">
                    {suspectIds.map((id) => (
                      <li key={id} className="rounded-2xl bg-ground p-3">
                        <button id={id} type="button" aria-pressed={suspect === id} onClick={() => setSuspect(suspect === id ? null : id)} className="choice w-full text-left">
                          <span>
                            <strong className="block text-navy">{suspects[id].name}</strong>
                            <span className="text-muted">{suspects[id].why}</span>
                            <Pinned clue={file.proof[id]} />
                          </span>
                        </button>
                        <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-3 px-2 font-semibold">
                          <input type="radio" name="thief" checked={file.accused === id} onChange={() => move(accuse(file, id))} className="size-5 accent-green-deep" />
                          <span>This is the thief<span className="sr-only">: {suspects[id].name}</span></span>
                        </label>
                      </li>
                    ))}
                  </ul>
                  <button type="button" disabled={!suspectsDone(file)} onClick={() => move(checkSuspects(file))} className="btn btn-primary mt-5 w-full">Name the thief</button>
                </>
              )}

              {(step === "hold" || step === "act") && (
                <>
                  <p className="mt-3 text-lg">{advice[step].text}</p>
                  <div className="mt-5 grid gap-3">
                    {advice[step].choices.map((choice) => (
                      <button key={choice.text} type="button" onClick={() => move(answerAdvice(file, choice))} className="choice text-left">{choice.text}</button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        <CorkBoard file={file} asking={asking} onPick={pin} onNone={line ? () => pin(null) : undefined} />
        <div className="card p-5">
          <ProgressBar label={`Part ${stepNumber(file)} of ${stepCount}`} value={stepNumber(file) - 1} max={stepCount} />
          <h2 className="mt-5 text-lg">Your goals</h2>
          <Goals goals={caseGoals(file)} />
          <button type="button" onClick={restart} className="link mt-6 cursor-pointer">Start the case over</button>
        </div>
      </div>
    </>
  );
}

/** The simulation stop before Checkpoint 2 of Unit 2. */
export function MissingMoney({ stop, path }: { stop: Stop; path: PathUnit[] }) {
  return (
    <Simulation
      stop={stop}
      path={path}
      span="case"
      by="the end of the case"
      intro={`Ravi's bank account is ${dollars(MISSING)} short, and he has no idea why. Read the clues, follow the money and find out what happened.`}
      fresh={newCase}
      goals={caseGoals}
      report={(file) => (
        <>
          <h3 className="mt-8 text-lg">Where the {dollars(MISSING)} went</h3>
          <Lines
            rows={[
              ["Stolen, by text message", "$64"],
              ["FitTrack, a free trial he forgot", "$12"],
              ["Two ATM fees for one withdrawal", "$7"],
            ]}
          />
          {file.news.map((text) => <p key={text} className="mt-3">{text}</p>)}
        </>
      )}
    >
      {(file, move, restart) => <Play file={file} move={move} restart={restart} />}
    </Simulation>
  );
}
