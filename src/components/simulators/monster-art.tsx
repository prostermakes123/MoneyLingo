import type { ReactNode } from "react";
import type { DebtId } from "@/content/debts";

const ink = "#142a43";
const teeth = (points: string) => <path d={points} fill="#fff" />;

function Eye({ x, y, r = 8, beaten }: { x: number; y: number; r?: number; beaten: boolean }) {
  return beaten ? (
    <path d={`M${x - 5} ${y - 5}l10 10m0-10l-10 10`} stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
  ) : (
    <>
      <circle cx={x} cy={y} r={r} fill="#fff" />
      <circle cx={x} cy={y + 1} r={r / 2} fill={ink} />
    </>
  );
}

const bodies: Record<DebtId, (beaten: boolean) => ReactNode> = {
  payday: (beaten) => (
    <>
      <path d="M72 50 96 28v44Z" fill="#c2410c" />
      <path d="M34 24 50 6l14 20Z" fill="#c2410c" />
      <ellipse cx="44" cy="52" rx="38" ry="32" fill="#ff6b4a" />
      <path d="M12 68c12 20 46 22 60 2-16 6-40 6-60-2Z" fill="#ffb199" />
      <path d="M9 56c14 5 30 6 46 0-4 18-34 22-46 0Z" fill={ink} />
      {teeth("M12 57l5 9 5-7 5 9 5-8 5 8 5-8 5 7 4-10c-14 4-26 4-39 0Z")}
      <Eye x={32} y={38} r={9} beaten={beaten} />
      {!beaten && <path d="M20 26l20 6" stroke={ink} strokeWidth="4" strokeLinecap="round" />}
    </>
  ),
  card: (beaten) => (
    <>
      <path d="M22 88v-14h14v14ZM64 88v-14h14v14Z" fill="#5b3fc4" />
      <path d="M20 22 26 6l10 14 14-16 14 16L74 6l6 16Z" fill="#5b3fc4" />
      <rect x="8" y="18" width="84" height="62" rx="10" fill="#8b6cf0" />
      <path d="M8 27h84v9H8Z" fill={ink} />
      <rect x="72" y="42" width="13" height="10" rx="2" fill="#ffc233" />
      <Eye x={36} y={46} beaten={beaten} />
      <Eye x={58} y={46} beaten={beaten} />
      <path d="M22 60h56c-2 18-54 18-56 0Z" fill={ink} />
      {teeth("M24 60l5 8 6-8 6 8 6-8 6 8 6-8 6 8 6-8Z")}
    </>
  ),
  car: (beaten) => (
    <>
      <path d="M26 38 34 16h32l8 22Z" fill="#0b7d71" />
      <path d="M33 36l5-14h24l5 14Z" fill="#c9f2ec" />
      <rect x="8" y="34" width="84" height="40" rx="12" fill="#14b8a6" />
      <rect x="12" y="70" width="18" height="22" rx="7" fill={ink} />
      <rect x="70" y="70" width="18" height="22" rx="7" fill={ink} />
      <Eye x={24} y={47} r={9} beaten={beaten} />
      <Eye x={76} y={47} r={9} beaten={beaten} />
      <rect x="26" y="57" width="48" height="13" rx="5" fill={ink} />
      {teeth("M29 57l5 8 5-8 6 8 5-8 5 8 6-8 5 8 5-8Z")}
    </>
  ),
  dentist: (beaten) => (
    <>
      <path d="M50 20c16-12 38-6 36 20-1 18-8 20-10 38-1 14-13 16-16 2-2-10-4-14-10-14s-8 4-10 14c-3 14-15 12-16-2-2-18-9-20-10-38-2-26 20-32 36-20Z" fill="#a9cdf0" stroke="#5f93c4" strokeWidth="3" />
      <path d="M66 14l8 10-5 6 7 8" stroke="#5f93c4" strokeWidth="3" fill="none" strokeLinecap="round" />
      <Eye x={38} y={40} beaten={beaten} />
      <Eye x={62} y={40} beaten={beaten} />
      <path d={beaten ? "M42 57h16" : "M40 58c5-6 15-6 20 0"} stroke={ink} strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </>
  ),
};

/** Decorative: the name and amount are always written next to it. */
export function MonsterArt({ id, beaten }: { id: DebtId; beaten: boolean }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={beaten ? "opacity-50" : ""}>
      {bodies[id](beaten)}
    </svg>
  );
}
