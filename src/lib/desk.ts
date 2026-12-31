import { type Choice, type Client, clients, DEDUCTION, FIRST_LAYER, trays, type Tray } from "@/content/desk";
import { type Goal, goalState } from "./week";

/** How many papers can go in the wrong tray and still pass. */
export const SPARE = 2;
export const paperCount = clients.reduce((sum, { papers }) => sum + papers.length, 0);

type Step = "papers" | "ask" | "stamp" | "after" | "done";
type Mistake = Client["ask"]["goal"] | "stamp" | "after";

export type Desk = {
  /** Who's at the counter. */
  turn: number;
  step: Step;
  /** Papers this person has had sorted. */
  sorted: number;
  misfiled: number;
  mistakes: Mistake[];
  note: { right: boolean; text: string } | null;
  over: boolean;
};

export const newDesk = (): Desk => ({ turn: 0, step: "papers", sorted: 0, misfiled: 0, mistakes: [], note: null, over: false });

export function taxOn(taxable: number) {
  return Math.min(taxable, FIRST_LAYER) * 0.1 + Math.max(0, taxable - FIRST_LAYER) * 0.12;
}

/** Someone's tax return. Above zero, `back` is a refund. Below zero, it's a bill. */
export function taxReturn({ income, interest = 0, credit = 0, withheld }: Client) {
  const taxable = Math.max(0, income - interest - DEDUCTION);
  const tax = taxOn(taxable);
  return { taxable, tax, back: withheld - Math.max(0, tax - credit) };
}

/** Puts the top paper in a tray. A mistake is explained, and the paper goes where it belongs. */
export function sortPaper(desk: Desk, tray: Tray): Desk {
  const { papers } = clients[desk.turn];
  if (desk.step !== "papers") return desk;
  const paper = papers[desk.sorted];
  const right = paper.tray === tray;
  const sorted = desk.sorted + 1;
  return {
    ...desk,
    sorted,
    step: sorted === papers.length ? "ask" : "papers",
    misfiled: desk.misfiled + (right ? 0 : 1),
    note: { right, text: right ? `${paper.title}: ${paper.why}` : `${paper.title} goes in “${trays[paper.tray]}.” ${paper.why}` },
  };
}

/** Answers the question for this step. The return carries on with the right answer. */
export function choose(desk: Desk, choice: Choice): Desk {
  const { ask, after } = clients[desk.turn];
  if (desk.step === "papers" || desk.step === "done") return desk;
  const mistake = desk.step === "ask" ? ask.goal : desk.step;
  return {
    ...desk,
    step: desk.step === "ask" ? "stamp" : desk.step === "stamp" && after ? "after" : "done",
    mistakes: choice.best ? desk.mistakes : [...desk.mistakes, mistake],
    note: { right: !!choice.best, text: choice.why },
  };
}

export function nextPerson(desk: Desk): Desk {
  if (desk.step !== "done") return desk;
  if (desk.turn === clients.length - 1) return { ...desk, over: true };
  return { ...desk, turn: desk.turn + 1, step: "papers", sorted: 0, note: null };
}

export function deskGoals({ misfiled, mistakes, over }: Desk): Goal[] {
  const state = (mistake: Mistake) => (mistakes.includes(mistake) ? "missed" : goalState(over, over));
  return [
    {
      text: `Put at least ${paperCount - SPARE} of the ${paperCount} papers in the right tray`,
      lesson: "what-is-a-w-2-form",
      missed: `${misfiled} papers went in the wrong tray. Wages, interest and cash pay are income. Gifts and everyday costs stay off the return.`,
      state: misfiled > SPARE ? "missed" : goalState(over, over),
    },
    {
      text: "Work out how much of someone's pay is taxed, and at what rate",
      lesson: "understanding-tax-brackets",
      missed: "Take off the standard deduction first. Then each rate only touches the money in its own layer.",
      state: state("layers"),
    },
    {
      text: "Use a tax credit the right way",
      lesson: "tax-credits-explained",
      missed: "A deduction shrinks the income that's taxed. A credit comes straight off the tax.",
      state: state("credit"),
    },
    {
      text: "Report a stock sale correctly",
      lesson: "when-your-money-earns-money",
      missed: "Only the gain is income, and the lower rate is for stock held more than a year.",
      state: state("sale"),
    },
    {
      text: "Put the right stamp on every return",
      lesson: "what-is-a-tax-refund",
      missed: "Compare the tax for the year with what was already taken from their checks. The difference is the refund or the bill.",
      state: state("stamp"),
    },
    {
      text: "Give good advice to someone who can't pay yet",
      lesson: "what-does-filing-taxes-mean",
      missed: "File on time even if you can't pay it all. Filing late usually costs more than paying late.",
      state: state("after"),
    },
  ];
}
