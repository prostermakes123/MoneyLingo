import { CHARGED, FIRST, ledges, LIMIT, type LineId, type Mark, pitches, report, ROCKFALL, SPARE } from "@/content/credit-climb";
import { type Goal, goalState } from "./week";

export type Climb = {
  /** Which pitch you're on. Past the last one, you're at the top. */
  at: number;
  /** Your score, or null before you have one. */
  score: number | null;
  /** Paid before the statement closes. */
  pay: number;
  late: boolean;
  /** Lines of the report marked as wrong. */
  flagged: LineId[];
  wrong: Mark[];
  note: { right: boolean; text: string } | null;
  over: boolean;
};

export const newClimb = (): Climb => ({ at: 0, score: null, pay: 0, late: false, flagged: [], wrong: [], note: null, over: false });

export const pitchNow = ({ at }: Pick<Climb, "at">) => pitches[at] ?? null;

/** Percent of the limit that will be reported. */
export const used = ({ pay }: Pick<Climb, "pay">) => ((CHARGED - pay) / LIMIT) * 100;

/** Your height. While you slide the payment, it shows where you'd end up. Scores run from 300 to 850. */
export function height(climb: Climb): number | null {
  const { score } = climb;
  if (score === null) return null;
  // shortcut: a made-up, straight-line effect. Real formulas are secret, and only need replacing here.
  return pitchNow(climb)?.id === "card" ? score + 40 - Math.round(used(climb)) : score;
}

const clamp = (score: number) => Math.min(850, Math.max(300, score));
const miss = (wrong: Mark[], mark?: Mark) => (mark && !wrong.includes(mark) ? [...wrong, mark] : wrong);

/** The lines on your report. A late payment that really happened is there too. */
export const reportLines = ({ late }: Pick<Climb, "late">) => (Object.keys(report) as LineId[]).filter((id) => id !== "missed" || late);

export const setPay = (climb: Climb, pay: number): Climb =>
  pitchNow(climb)?.id === "card" ? { ...climb, pay: Math.min(SPARE, Math.max(0, pay)) } : climb;

export function payCard(climb: Climb): Climb {
  if (pitchNow(climb)?.id !== "card") return climb;
  const right = used(climb) < 30;
  const owed = CHARGED - climb.pay;
  const share = `The bank reports $${owed} of your $${LIMIT} limit, which is ${Math.round(used(climb))}%.`;
  return {
    ...climb,
    at: climb.at + 1,
    score: height(climb),
    wrong: right ? climb.wrong : miss(climb.wrong, "balance"),
    note: { right, text: right ? `${share} That's under 30%, and lower is better.` : `${share} Many experts suggest staying under 30%, so that's under $${LIMIT * 0.3} here.` },
  };
}

export const flag = (climb: Climb, id: LineId): Climb =>
  pitchNow(climb)?.id !== "report"
    ? climb
    : { ...climb, flagged: climb.flagged.includes(id) ? climb.flagged.filter((other) => other !== id) : [...climb.flagged, id] };

export function checkReport(climb: Climb): Climb {
  if (pitchNow(climb)?.id !== "report" || !climb.flagged.length) return climb;
  const off = reportLines(climb).filter((id) => !!report[id].wrong !== climb.flagged.includes(id));
  return {
    ...climb,
    at: climb.at + 1,
    wrong: off.length ? miss(climb.wrong, "report") : climb.wrong,
    note: off.length
      ? { right: false, text: off.map((id) => `${report[id].name}: ${report[id].why}`).join(" ") }
      : { right: true, text: "You found both mistakes: a payment you made on time, and a phone account that was never yours." },
  };
}

export function grab(climb: Climb, index: number): Climb {
  const pitch = pitchNow(climb);
  const hold = pitch?.holds[index];
  if (!hold) return climb;
  let score = (climb.score ?? FIRST) + hold.move;
  let text = hold.why;
  if (pitch.id === "fix" && !hold.miss) {
    // Each mistake you found comes off. A true line stays, whatever you ask.
    const found = climb.flagged.filter((id) => report[id].wrong).length;
    score += (ROCKFALL / 2) * found;
    text += ["", " One mistake comes off your report. The one you didn't mark is still there.", " Three weeks later, both mistakes are gone."][found] || " But everything you marked was true, so it all stays.";
  }
  const at = climb.at + 1;
  if (pitches[at]?.id === "report") score -= ROCKFALL;
  return {
    ...climb,
    at,
    score: clamp(score),
    late: climb.late || (pitch.id === "due" && hold.move < 0),
    wrong: miss(climb.wrong, hold.miss),
    note: { right: !hold.miss, text },
  };
}

export const finish = (climb: Climb): Climb => (pitchNow(climb) ? climb : { ...climb, over: true });

export const ledgeFor = (score: number) => ledges.find(({ from }) => score >= from) ?? ledges[ledges.length - 1];

const past = (climb: Climb, id: string) => climb.at > pitches.findIndex((pitch) => pitch.id === id);

export function climbGoals(climb: Climb): Goal[] {
  const state = (mark: Mark, last: string) => (climb.wrong.includes(mark) ? "missed" : goalState(past(climb, last), climb.over));
  return [
    {
      text: "Start with one safe account",
      lesson: "how-to-read-a-credit-report",
      missed: "One small account, paid on time, is all it takes to start a record. Nobody can sell you a new one.",
      state: state("start", "first"),
    },
    {
      text: "Keep your reported balance under 30% of your limit",
      lesson: "understanding-credit-limits",
      missed: "Divide the balance by the limit. If it's high, pay some off before the statement closes.",
      state: state("balance", "card"),
    },
    {
      text: "Pay the card on time and in full",
      lesson: "how-credit-cards-work",
      missed: "Set autopay to cover the full statement balance. Then there's no late mark and no interest.",
      state: state("pay", "due"),
    },
    {
      text: "Find the mistakes on your report, and fix them for free",
      lesson: "how-to-read-a-credit-report",
      missed: "Check each line against your own records. Dispute what's false, and leave what's true.",
      state: state("report", "fix"),
    },
    {
      text: "Skip accounts you don't need, and hang on to your oldest one",
      lesson: "the-main-factors-behind-credit-scores",
      missed: "New applications and lost limits can both lower a score. Steady and boring wins here.",
      state: state("steady", "old"),
    },
    {
      text: "Don't put your record in someone else's hands",
      lesson: "who-else-looks-at-your-credit",
      missed: "If you cosign or share your card, their missed payments become yours. Help in another way.",
      state: state("cosign", "friend"),
    },
  ];
}
