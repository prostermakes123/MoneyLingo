"use client";

import { FileText, HeartHandshake, MessageCircle, Receipt, Stamp } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";
import { ProgressBar } from "@/components/progress-bar";
import type { PathUnit, Stop } from "@/content";
import { type Choice, clients, DEDUCTION, type Paper, type Tray, trays } from "@/content/desk";
import { choose, type Desk, deskGoals, newDesk, nextPerson, paperCount, sortPaper, SPARE, taxReturn } from "@/lib/desk";
import { dollars } from "@/lib/finance";
import { Goals, Lines, Simulation } from "./simulation";

const kinds = {
  form: { icon: FileText, color: "#ffffff" },
  receipt: { icon: Receipt, color: "#fffbe8" },
  message: { icon: MessageCircle, color: "#e1f1ff" },
  photo: { icon: HeartHandshake, color: "#ffe9f1" },
};
const trayColors: Record<Tray, string> = { income: "#c9ecc0", saver: "#bfe3f5", none: "#e3ddd3" };

const looks = [
  { skin: "#8d5a3b", hair: "#2b1b14", shirt: "#ff8f6b", style: "M121 74c-6-34 8-50 39-50s45 16 39 50c4 14 2 26-4 32 0-22-3-34-9-42-16 4-36 4-52 0-6 8-9 20-9 42-6-6-8-18-4-32z" },
  { skin: "#e8b48c", hair: "#6b3f1d", shirt: "#3b82c4", style: "M126 66c-4-28 10-42 34-42s38 14 34 42c-4-10-8-14-12-16-14 4-30 2-40-4-6 4-12 10-16 20z" },
  { skin: "#c98a5e", hair: "#3a1f16", shirt: "#8b5cc2", style: "M160 6c9 0 14 6 14 13 16 6 23 22 20 47-6-16-16-22-34-22s-28 6-34 22c-3-25 4-41 20-47 0-7 5-13 14-13z" },
  { skin: "#f1c9a5", hair: "#8a8f98", shirt: "#2f8f00", style: "M128 58c0-22 12-32 32-32s32 10 32 32c-8-8-18-11-32-11s-24 3-32 11z" },
];

/** The counter at Town Hall, with whoever's turn it is. */
function Counter({ turn }: { turn: number }) {
  const { skin, hair, shirt, style } = looks[turn];
  return (
    <svg viewBox="0 0 320 170" aria-hidden className="block w-full">
      <path fill="#dbe9e4" d="M0 0h320v170H0z" />
      {[18, 58, 240, 280].map((x) => (
        <path key={x} fill="#f4faf7" d={`M${x} 14h22v8h-3v112h-16V22h-3z`} />
      ))}
      <rect x="244" y="24" width="60" height="42" rx="6" fill="#142a43" />
      <text x="274" y="38" textAnchor="middle" fontSize="9" fontWeight="600" fill="#fff">Now serving</text>
      <text x="274" y="59" textAnchor="middle" fontSize="19" fontWeight="800" fill="#ffd166">{turn + 1}</text>
      <circle cx="46" cy="44" r="17" fill="#fff" stroke="#142a43" strokeWidth="3" />
      <path d="M46 33v11l7 5" fill="none" stroke="#142a43" strokeWidth="3" strokeLinecap="round" />
      <g key={turn} className="feedback">
        <path fill={shirt} d="M108 150c0-20 16-32 52-32s52 12 52 32z" />
        <path fill={skin} d="M149 96h22v24c-4 8-18 8-22 0z" />
        <ellipse cx="160" cy="72" rx="30" ry="34" fill={skin} />
        <path fill={hair} d={style} />
        <circle cx="149" cy="74" r="3.2" fill="#142a43" />
        <circle cx="171" cy="74" r="3.2" fill="#142a43" />
        <path d="M151 88q9 7 18 0" fill="none" stroke="#142a43" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <path fill="#8a5a34" d="M0 142h320v28H0z" />
      <path fill="#b57c4c" d="M0 136h320v9H0z" />
    </svg>
  );
}

const PaperCard = ({ paper: { title, kind, lines } }: { paper: Paper }) => {
  const { icon: Icon, color } = kinds[kind];
  return (
    <div className="feedback relative min-h-36 rounded-sm p-5 text-ink shadow-[2px_4px_6px_#0003]" style={{ background: color }}>
      <h3 className="flex items-start gap-2 text-lg"><Icon aria-hidden className="mt-0.5 size-5 shrink-0" /> {title}</h3>
      {lines.map((line) => <p key={line} className="mt-2">{line}</p>)}
    </div>
  );
};

/** The return, filled in as far as it's been worked out. */
function Return({ desk }: { desk: Desk }) {
  const client = clients[desk.turn];
  const { income, interest, credit, withheld, ask, stamps } = client;
  const { taxable, tax } = taxReturn(client);
  const rows: [line: string, name: string, value: string][] = [
    ["income", "Income", dollars(income)],
    ...(interest ? [["interest", "Student loan interest", dollars(-interest)] as [string, string, string]] : []),
    ["deduction", "Standard deduction", dollars(-DEDUCTION)],
    ["taxable", "Taxable income", dollars(taxable)],
    ["tax", "Tax", dollars(tax)],
    ...(credit ? [["credit", "Education credit", dollars(-credit)] as [string, string, string]] : []),
    ["withheld", "Already taken from checks", dollars(withheld)],
  ];
  // The first line that's still blank.
  const blank = desk.step === "ask" ? rows.findIndex(([line]) => line === ask.line) : rows.length;
  const stamp = desk.step === "after" || desk.step === "done" ? stamps.find(({ best }) => best)!.text : null;
  return (
    <section className="mt-5 rounded-sm border border-line p-4 shadow-[2px_4px_8px_#0002]">
      <h3 className="border-b-4 border-navy pb-2 text-lg">{client.name}&apos;s tax return</h3>
      <dl>
        {rows.map(([line, name, value], i) => (
          <div key={line} className="flex justify-between gap-4 border-b border-line py-2">
            <dt>{name}</dt>
            <dd className="font-bold whitespace-nowrap text-navy tabular-nums">{i < blank ? value : <span className="font-medium text-muted">blank</span>}</dd>
          </div>
        ))}
      </dl>
      {stamp && (
        <p className={`stamp mx-auto mt-6 mb-2 w-fit rounded-lg border-4 px-4 py-1 text-2xl font-extrabold ${stamp.startsWith("Bill") ? "border-coral-ink text-coral-ink" : "border-green-ink text-green-ink"}`}>
          {stamp}
        </p>
      )}
    </section>
  );
}

const Choices = ({ choices, onPick, icon }: { choices: Choice[]; onPick: (choice: Choice) => void; icon?: ReactNode }) => (
  <div className="mt-5 grid gap-3">
    {choices.map((choice) => (
      <button key={choice.text} type="button" onClick={() => onPick(choice)} className="choice gap-3 text-left">{icon}{choice.text}</button>
    ))}
  </div>
);

function Play({ desk, move, restart }: { desk: Desk; move: (next: Desk) => void; restart: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const { turn, step, sorted, note } = desk;
  const { name, age, says, papers, ask, stamps, after } = clients[turn];

  // Each new step starts at its heading, which also scrolls there on a phone.
  useEffect(() => {
    heading.current?.focus();
  }, [turn, step]);

  const title = {
    papers: `Sort ${name}'s papers`,
    ask: "One line needs you",
    stamp: `Stamp ${name}'s return`,
    after: `${name} has a question`,
    done: `${name}'s return is done`,
  }[step];

  return (
    <>
      <div className="overflow-hidden rounded-3xl border-2 border-line bg-white">
        <Counter turn={turn} />
        <div className="p-5 sm:p-8">
          <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 text-2xl outline-none">{title}</h2>
          {step === "papers" && !sorted && <p className="mt-2 text-lg"><strong>{name}, {age}:</strong> “{says}”</p>}
          <div role="status">
            {note && (
              <p key={note.text} className={`feedback mt-3 rounded-xl px-4 py-3 ${note.right ? "bg-green-wash" : "bg-coral-wash"}`}>
                <strong className={note.right ? "text-green-ink" : "text-coral-ink"}>{note.right ? "Right." : "Not quite."}</strong> {note.text}
              </p>
            )}
          </div>

          {step !== "papers" && <Return desk={desk} />}

          {step === "papers" && (
            <>
              <div className="mt-4 rounded-2xl bg-[#d9ab74] p-4 pb-7 sm:px-8">
                <p className="font-semibold text-navy">Paper {sorted + 1} of {papers.length}</p>
                {/* The papers still underneath. */}
                <div className="relative isolate mt-2">
                  {papers.slice(sorted + 1).map(({ title: under }, i) => (
                    <span key={under} aria-hidden className="absolute inset-0 rounded-sm border border-line bg-white" style={{ transform: `translate(${(i + 1) * 3}px, ${(i + 1) * 4}px)`, zIndex: -i }} />
                  ))}
                  <div aria-live="polite" className="relative z-10"><PaperCard key={sorted} paper={papers[sorted]} /></div>
                </div>
              </div>
              <div role="group" aria-label="Which tray does it go in?" className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                {(Object.keys(trays) as Tray[]).map((tray) => (
                  <button
                    key={tray}
                    type="button"
                    onClick={() => move(sortPaper(desk, tray))}
                    className="min-h-14 cursor-pointer rounded-lg border-2 border-b-8 border-[#5d4a36] px-1 py-2 font-bold text-navy hover:brightness-95"
                    style={{ background: trayColors[tray] }}
                  >
                    {trays[tray]}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === "ask" && (
            <>
              <p className="mt-4 text-lg">{ask.text}</p>
              <Choices choices={ask.choices} onPick={(choice) => move(choose(desk, choice))} />
            </>
          )}
          {step === "stamp" && (
            <>
              <p className="mt-4 text-lg">Compare the tax with what was already taken from {name}&apos;s checks. Which stamp fits?</p>
              <Choices choices={stamps} onPick={(choice) => move(choose(desk, choice))} icon={<Stamp aria-hidden className="size-5 shrink-0" />} />
            </>
          )}
          {step === "after" && after && (
            <>
              <p className="mt-4 text-lg">{after.text}</p>
              <Choices choices={after.choices} onPick={(choice) => move(choose(desk, choice))} />
            </>
          )}
          {step === "done" && (
            <button type="button" onClick={() => move(nextPerson(desk))} className="btn btn-primary mt-5 w-full">
              {turn === clients.length - 1 ? "Close the desk" : "Next person"}
            </button>
          )}
        </div>
      </div>

      <div className="card p-5">
        <ProgressBar label={`Person ${turn + 1} of ${clients.length}`} value={turn} max={clients.length} />
        <p className="mt-4">
          Papers in the wrong tray: <strong className="text-navy">{desk.misfiled}</strong>. You can miss {SPARE} of {paperCount}.
        </p>
        <h2 className="mt-5 text-lg">Your goals</h2>
        <Goals goals={deskGoals(desk)} />
        <button type="button" onClick={restart} className="link mt-6 cursor-pointer">Start the day over</button>
      </div>
    </>
  );
}

/** The simulation stop in the tax unit. */
export function TaxDesk({ stop, path }: { stop: Stop; path: PathUnit[] }) {
  return (
    <Simulation
      stop={stop}
      path={path}
      span="day"
      by="the end of the day"
      intro="You're running the tax desk at Town Hall today. Four people need help with their federal returns for 2026. Sort their papers, fill in the line that's tricky, and stamp each one."
      fresh={newDesk}
      goals={deskGoals}
      report={() => (
        <>
          <h3 className="mt-8 text-lg">Today&apos;s returns</h3>
          <Lines rows={clients.map(({ name, stamps }) => [name, stamps.find(({ best }) => best)!.text])} />
          <p className="mt-3">These people are made up, and the rules are simplified. For your own taxes, check IRS.gov.</p>
        </>
      )}
    >
      {(desk, move, restart) => <Play desk={desk} move={move} restart={restart} />}
    </Simulation>
  );
}
