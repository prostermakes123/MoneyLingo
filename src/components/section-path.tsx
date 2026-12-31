import { Check, Clock, Flag, Gamepad2, Lock, Trophy } from "lucide-react";
import Link from "next/link";
import type { PathUnit, Stop } from "@/content";
import type { StopState } from "@/lib/progress";

const STEP = 104;
const TOP = 72;
const CENTER = 105;
/** Two sections of road meet this far down, hidden by the title sign. */
const JOIN = 32;
const xs = [70, 122, 150, 118, 66, 100, 138];

const darker = (color: string) => `color-mix(in srgb, ${color} 70%, #142a43)`;

/** One section drawn as a stretch of road. Without `stateOf` it's a plain preview with no links. */
export function SectionPath({
  unit,
  section,
  stateOf,
}: {
  unit: PathUnit;
  section: number;
  stateOf?: (stop: Stop) => StopState;
}) {
  const { title, stops } = unit.sections[section];
  const last = section === unit.sections.length - 1;
  const height = TOP + STEP * stops.length;
  // On a unit's page, the first section's road runs out from under the card above it.
  const lead = stateOf && section === 0 ? 40 : 0;
  const points = [
    [CENTER, section ? JOIN : 0],
    ...stops.map((_, i) => [xs[i % xs.length], TOP + i * STEP + STEP / 2]),
    // The road runs on into the next section, except at the end of the unit.
    ...(!last ? [[CENTER, height]] : []),
  ];
  const road = points
    .map(([x, y], i) => {
      if (i === 0) return `M${x} ${section ? y : -lead}V${y}`;
      const [px, py] = points[i - 1];
      const mid = (py + y) / 2;
      return `C${px} ${mid} ${x} ${mid} ${x} ${y}`;
    })
    .join("")
    .concat(stateOf && !last ? `V${height + JOIN}` : "");

  return (
    <div className="relative mx-auto w-full max-w-sm" style={{ height }}>
      <svg width="210" height={height} className="absolute left-0 top-0 overflow-visible" aria-hidden="true" fill="none">
        {/* From the bottom up: shadow, curb, sidewalk, edge lines, asphalt and the center line. */}
        <path d={road} stroke="#1c3a5c" strokeWidth="54" opacity=".13" transform="translate(6)" />
        <path d={road} stroke="#cdbf9f" strokeWidth="54" />
        <path d={road} stroke="#f5eedd" strokeWidth="51" />
        <path d={road} stroke="#71838f" strokeWidth="40" />
        <path d={road} stroke="#fff" strokeWidth="34" />
        <path d={road} stroke="#8496a1" strokeWidth="31" />
        <path d={road} stroke="#ffd45c" strokeWidth="3" strokeDasharray="12 10" />
      </svg>
      <h3 className="absolute left-0 top-3 rounded-xl border-2 border-line bg-white px-4 py-2 text-base">{title}</h3>
      <ol>
        {stops.map((stop, i) => {
          const state = stateOf?.(stop);
          const closed = state === "locked" || state === "soon";
          const open = !!state && !closed;
          const challenge = last && i === stops.length - 1 && stop.number !== null;
          const special = stop.number === null || challenge;
          const fill = closed ? "#dfe7e1" : special ? "#ffc233" : unit.color;
          const content = (
            <>
              <span
                aria-hidden="true"
                className={`grid size-16 shrink-0 place-items-center text-xl font-extrabold ${special ? "rounded-2xl" : "rounded-full"} ${closed ? "text-muted" : "text-navy"} ${state === "current" ? "outline-4 outline-offset-4 outline-teal" : ""}`}
                style={{ background: fill, boxShadow: `0 6px 0 ${closed ? "#b9c7bd" : darker(fill)}` }}
              >
                {state === "done" ? (
                  <Check className="size-8" strokeWidth={3.5} />
                ) : state === "locked" ? (
                  <Lock className="size-6" />
                ) : state === "soon" ? (
                  <Clock className="size-6" />
                ) : challenge ? (
                  <Trophy className="size-7" />
                ) : stop.simulation ? (
                  <Gamepad2 className="size-7" />
                ) : (
                  (stop.number ?? <Flag className="size-7" />)
                )}
              </span>
              <span
                className={`min-w-0 text-sm font-semibold leading-snug wrap-break-word sm:text-base ${closed ? "text-muted" : ""}`}
              >
                {stop.title}
                {state === "done" && <span className="sr-only">, completed</span>}
                {state === "locked" && <span className="sr-only">, locked</span>}
                {state === "current" && <span className="block font-bold text-green-ink">Start here</span>}
                {state === "soon" && <span className="block font-normal">Coming soon</span>}
              </span>
            </>
          );
          const className = "flex items-center gap-4 rounded-2xl";
          return (
            <li
              key={stop.slug}
              className="absolute right-0"
              style={{ left: xs[i % xs.length] - 32, top: TOP + i * STEP + STEP / 2 - 34 }}
            >
              {open ? (
                <Link href={`/learn/lesson/${stop.slug}`} className={className}>
                  {content}
                </Link>
              ) : (
                <div className={className}>{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
