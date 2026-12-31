import {
  type Advice,
  type AmountId,
  amounts,
  type ClueId,
  clues,
  firstClues,
  lateClues,
  type LineId,
  MISSING,
  statement,
  type SuspectId,
  suspects,
  THIEF,
} from "@/content/case";
import { type Goal, goalState } from "./week";

const steps = ["statement", "total", "suspects", "hold", "act"] as const;
export type CaseStep = (typeof steps)[number];
export const stepCount = steps.length;

export const lineIds = Object.keys(statement) as LineId[];
export const suspectIds = Object.keys(suspects) as SuspectId[];

export type Case = {
  step: CaseStep;
  /** The clue pinned to each line, or null for "nothing explains it". */
  lines: Partial<Record<LineId, ClueId | null>>;
  /** What you think Ravi left out of his math. */
  picked: AmountId[];
  proof: Partial<Record<SuspectId, ClueId>>;
  accused: SuspectId | null;
  /** Steps that went wrong. */
  wrong: CaseStep[];
  news: string[];
  over: boolean;
};

export const newCase = (): Case => ({
  step: "statement",
  lines: { wages: "pay" }, // One done as an example.
  picked: [],
  proof: {},
  accused: null,
  wrong: [],
  news: [],
  over: false,
});

export const stepNumber = ({ step }: Case) => steps.indexOf(step) + 1;

export const cluesAt = ({ step }: Case) => (step === "statement" || step === "total" ? firstClues : [...lateClues, ...firstClues]);

/** Ends a step. A mistake is explained, and the case carries on with the right answer. */
function finish(file: Case, right: boolean, news: string[]): Case {
  const next = steps[steps.indexOf(file.step) + 1];
  return { ...file, step: next ?? file.step, over: !next, wrong: right ? file.wrong : [...file.wrong, file.step], news };
}

export const pinLine = (file: Case, line: LineId, clue: ClueId | null): Case => ({ ...file, lines: { ...file.lines, [line]: clue } });

export const linesDone = ({ lines }: Case) => lineIds.every((id) => lines[id] !== undefined);

export function checkLines(file: Case): Case {
  if (!linesDone(file)) return file;
  const missed = lineIds.filter((id) => file.lines[id] !== statement[id].clue);
  return finish(
    file,
    !missed.length,
    missed.length
      ? missed.map((id) => {
          const { name, amount, clue } = statement[id];
          return `${name}, $${Math.abs(amount)}: ${clue ? `the clue was “${clues[clue].title}”.` : "no clue explains it, so it needs a closer look."}`;
        })
      : ["Every line checks out except two. Nothing explains the charges from Volt Games."],
  );
}

export const togglePick = (file: Case, id: AmountId): Case => ({
  ...file,
  picked: file.picked.includes(id) ? file.picked.filter((other) => other !== id) : [...file.picked, id],
});

export const pickedTotal = ({ picked }: Case) => picked.reduce((sum, id) => sum + amounts[id].amount, 0);

export function checkTotal(file: Case): Case {
  if (pickedTotal(file) !== MISSING) return file;
  const right = file.picked.every((id) => amounts[id].missed);
  return finish(file, right, [
    right
      ? "That's all $83: $7 in ATM fees, a $12 app he forgot, and $64 he never spent."
      : "That adds up to $83, but Ravi had already counted some of it. He left out $7 in ATM fees, the $12 app, and $64 from Volt Games.",
    "You ask Volt Games about its two charges, and Ravi remembers a strange text. There are two new clues on the board.",
  ]);
}

export const pinProof = (file: Case, suspect: SuspectId, clue: ClueId): Case => ({ ...file, proof: { ...file.proof, [suspect]: clue } });

export const accuse = (file: Case, accused: SuspectId): Case => ({ ...file, accused });

export const suspectsDone = ({ proof, accused }: Case) => !!accused && suspectIds.every((id) => proof[id]);

export function checkSuspects(file: Case): Case {
  if (!suspectsDone(file)) return file;
  const missed = suspectIds.filter((id) => !suspects[id].clues.includes(file.proof[id]!));
  const right = !missed.length && file.accused === THIEF;
  const explain = suspectIds.filter((id) => id === THIEF || missed.includes(id) || id === file.accused);
  return finish(file, right, [
    file.accused === THIEF ? "You found the thief." : `It wasn't ${suspects[file.accused!].name}.`,
    ...explain.map((id) => suspects[id].settled),
  ]);
}

export const answerAdvice = (file: Case, choice: Advice["choices"][number]): Case => finish(file, !!choice.best, [choice.outcome]);

/** Goals from Lessons 26 to 30. */
export function caseGoals(file: Case): Goal[] {
  const state = (step: CaseStep) =>
    file.wrong.includes(step) ? "missed" : goalState(file.over || steps.indexOf(step) < steps.indexOf(file.step), file.over);
  return [
    {
      text: "Match every line on the statement to a clue, or find that nothing explains it",
      lesson: "understanding-bank-statements",
      missed: "At least one line was matched to the wrong clue. Compare the day and the amount, because a shop's name can look different on a statement.",
      state: state("statement"),
    },
    {
      text: `Account for all $${MISSING}, to the dollar`,
      lesson: "what-is-an-atm",
      missed: "Look for what Ravi's own math left out. An ATM outside your network can charge you twice: once by its owner and once by your bank.",
      state: state("total"),
    },
    {
      text: "Name the thief and clear everyone else, with proof",
      lesson: "what-is-a-bank-routing-number",
      missed: "Compare what the thief used with what each suspect had, and when. Bank account numbers and card numbers aren't the same thing.",
      state: state("suspects"),
    },
    {
      text: "Tell Ravi what the $100 pending charge is",
      lesson: "how-debit-card-transactions-work",
      missed: "A gas station can hold more than you spend. The hold isn't theft, but it does lower your available balance until it's released.",
      state: state("hold"),
    },
    {
      text: "Give Ravi the right advice for tonight",
      lesson: "how-debit-card-transactions-work",
      missed: "Lock the card and tell the bank right away. The sooner you report it, the less you can lose.",
      state: state("act"),
    },
  ];
}
