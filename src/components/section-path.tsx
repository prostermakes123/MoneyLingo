import { Flag } from "lucide-react";
import type { Unit } from "@/content/schema";

const STEP = 104;
const xs = [90, 160, 196, 150, 84, 130];

/** One section drawn as a stretch of road: five lesson stops and its checkpoint. */
export function SectionPath({ unit, section, start }: { unit: Unit; section: number; start: number }) {
  const { lessons } = unit.sections[section];
  const height = STEP * xs.length;
  const y = (i: number) => i * STEP + STEP / 2;
  const road = xs
    .map((x, i) =>
      i === 0 ? `M${x} ${y(0)}` : `C${xs[i - 1]} ${y(i) - STEP / 2} ${x} ${y(i) - STEP / 2} ${x} ${y(i)}`,
    )
    .join("");
  const edge = `color-mix(in srgb, ${unit.color} 70%, #142a43)`;

  return (
    <div className="relative mx-auto w-full max-w-md" style={{ height }}>
      <svg width="280" height={height} className="absolute left-0 top-0" aria-hidden="true">
        <path d={road} fill="none" stroke="#203b56" strokeWidth="34" strokeLinecap="round" />
        <path d={road} fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="10 12" opacity=".7" />
      </svg>
      <ol>
        {xs.map((x, i) => {
          const last = i === lessons.length;
          return (
            <li key={x} className="absolute right-0 flex items-center gap-4" style={{ left: x - 32, top: y(i) - 34 }}>
              <span
                aria-hidden="true"
                className={`grid size-16 shrink-0 place-items-center text-xl font-extrabold text-navy ${last ? "rounded-2xl" : "rounded-full"}`}
                style={{
                  background: last ? "#ffc233" : unit.color,
                  boxShadow: `0 6px 0 ${last ? "#b98200" : edge}`,
                }}
              >
                {last ? <Flag className="size-7" /> : start + i}
              </span>
              <span className="text-sm font-semibold leading-snug sm:text-base">
                {last ? "Checkpoint" : lessons[i].title}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
