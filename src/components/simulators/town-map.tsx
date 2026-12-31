"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { Penny } from "@/components/penny";
import type { Option } from "@/lib/town";
import { type ArtId, Building } from "./town-art";

/** Nine places on a three by three map. The gaps between lots are the roads, and Penny stands at `at`. */
export function TownMap<Id extends ArtId>({
  places,
  at,
  sad,
  badge,
  onOpen,
}: {
  places: Record<Id, string>;
  at: Id;
  sad: boolean;
  badge: (place: Id) => string | null;
  onOpen: (place: Id) => void;
}) {
  const ids = Object.keys(places) as Id[];
  const here = ids.indexOf(at);
  return (
    <div className="relative bg-navy-soft">
      <svg aria-hidden="true" className="absolute inset-0 size-full" stroke="#fff" strokeWidth="2" strokeDasharray="10 10">
        {["33.33%", "66.67%"].map((p) => (
          <g key={p}>
            <line x1={p} x2={p} y1="0" y2="100%" />
            <line y1={p} y2={p} x1="0" x2="100%" />
          </g>
        ))}
      </svg>
      <ul aria-label="Places in town" className="relative grid grid-cols-3 gap-4 sm:gap-6">
        {ids.map((place) => (
          <li key={place}>
            <button
              type="button"
              onClick={() => onOpen(place)}
              className="group relative flex w-full cursor-pointer flex-col items-center bg-[#9FE08A] px-1 pt-2 pb-2 hover:bg-[#b5eaa4] focus-visible:z-10"
            >
              <Building place={place} className="w-4/5 max-w-28 transition-transform group-hover:-translate-y-1" />
              <span className="text-sm leading-tight font-bold text-navy sm:text-base">{places[place]}</span>
              {badge(place) && (
                <span className="absolute top-1 left-1 rounded-lg bg-navy px-1.5 py-0.5 text-xs font-bold text-white">{badge(place)}</span>
              )}
            </button>
          </li>
        ))}
      </ul>
      <div
        className="pointer-events-none absolute size-9 -translate-y-full transition-all duration-500 sm:size-12"
        style={{ left: `${(here % 3) * 34 + 22}%`, top: `${Math.floor(here / 3) * 34 + 27}%` }}
      >
        <Penny mood={sad ? "thinking" : "happy"} className="size-full" />
      </div>
    </div>
  );
}

/** Open while `view` is set, with focus on the title. A `locked` one can only be closed by answering it. */
export function TownDialog({
  view,
  locked,
  title,
  icon,
  onClose,
  children,
}: {
  view: string | null;
  locked: boolean;
  title: string;
  icon?: ReactNode;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!view) dialog.current?.close();
    else {
      if (!dialog.current?.open) dialog.current?.showModal();
      heading.current?.focus();
    }
  }, [view]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="town-dialog"
      className="card m-auto max-h-[90dvh] w-[min(34rem,calc(100%-2rem))] overflow-y-auto p-5 text-ink backdrop:bg-navy/50 sm:p-7"
      closedby={locked ? "none" : "closerequest"}
      onCancel={(e) => locked && e.preventDefault()}
      onClose={() => {
        if (dialog.current?.open) return; // This event can arrive late, after the next place is already open.
        // Browsers without `closedby` let a second Escape close any dialog, but a locked one still needs an answer.
        if (locked) dialog.current?.showModal();
        else onClose();
      }}
    >
      {view && (
        <>
          <div className="flex items-end gap-4">
            {icon}
            <h2 id="town-dialog" ref={heading} tabIndex={-1} className="pb-1 text-2xl outline-none">{title}</h2>
          </div>
          {children}
        </>
      )}
    </dialog>
  );
}

/** What you can do at a place. Anything blocked says why. */
export function Options<State>({ options, onPick }: { options: Option<State>[]; onPick: (next: State) => void }) {
  return (
    <ul className="mt-4 grid gap-4">
      {options.map(({ text, note, blocked, next }) => (
        <li key={text}>
          {blocked ? (
            <p className="rounded-xl bg-ground px-4 py-3">
              <strong className="block text-muted">{text}</strong>
              {blocked}
            </p>
          ) : (
            <button type="button" onClick={() => onPick(next)} className="choice w-full text-left">
              <span>
                <strong className="block text-navy">{text}</strong>
                <span className="text-muted">{note}</span>
              </span>
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
