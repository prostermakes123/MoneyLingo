import {
  type CollegeId,
  colleges,
  ENOUGH_AWARDS,
  HOURS,
  JUDE_COVERS,
  JUDE_RAISE,
  LAST_AGE,
  type LenderId,
  lenders,
  LIVING,
  NORA_COVERS,
  NURSE_PAY,
  type PaperId,
  papers,
  type ProgramId,
  programs,
  STATE_GRANT,
  TAKE_HOME,
  YEARS,
} from "@/content/two-lives";
import { dollars, loanPayment } from "./finance";
import { type Goal, goalState } from "./week";

const steps = ["papers", "schools", "loan", "guess", "race"] as const;
export type LivesStep = (typeof steps)[number];
export const stepCount = steps.length;

const START = 18;
/** The age Nora starts work. */
export const GRADUATES = START + YEARS;
/** How many years off a guess can be. */
export const CLOSE = 3;

type Mark = "fafsa" | "awards" | "college" | "program" | "loan" | "guess";

export type Lives = {
  step: LivesStep;
  papers: PaperId[];
  college: CollegeId | null;
  program: ProgramId | null;
  borrow: number;
  lender: LenderId | null;
  guess: number;
  /** The age on the slider while you watch. */
  age: number;
  wrong: Mark[];
  /** `right` is left out for news that isn't a mark. */
  note: { right?: boolean; lines: string[] } | null;
  over: boolean;
};

export const newLives = (): Lives => ({
  step: "papers",
  papers: [],
  college: null,
  program: null,
  borrow: 0,
  lender: null,
  guess: GRADUATES + 1,
  age: START,
  wrong: [],
  note: null,
  over: false,
});

export const stepNumber = ({ step }: Lives) => steps.indexOf(step) + 1;

/** Ends a step. Mistakes are explained, and the twins live with them. */
const finish = (lives: Lives, missed: Mark[], lines: string[], marked = true): Lives => ({
  ...lives,
  step: steps[steps.indexOf(lives.step) + 1],
  wrong: [...lives.wrong, ...missed],
  note: { right: marked ? !missed.length : undefined, lines },
});

export const hoursLeft = (lives: Pick<Lives, "papers">) => HOURS - lives.papers.reduce((sum, id) => sum + papers[id].hours, 0);

export const pickPaper = (lives: Lives, id: PaperId): Lives =>
  lives.step === "papers" ? { ...lives, papers: lives.papers.includes(id) ? lives.papers.filter((other) => other !== id) : [...lives.papers, id] } : lives;

export const awards = ({ papers: picked }: Pick<Lives, "papers">, to?: "nora" | "jude") =>
  picked.reduce((sum, id) => {
    const { award } = papers[id];
    return sum + (award && (!to || award.to === to) ? award.amount : 0);
  }, 0);

export function sendPapers(lives: Lives): Lives {
  if (lives.step !== "papers" || hoursLeft(lives) < 0) return lives;
  const fafsa = lives.papers.includes("fafsa");
  const paidToApply = lives.papers.some((id) => papers[id].scam);
  const missed: Mark[] = [...(fafsa ? [] : ["fafsa" as const]), ...(awards(lives) >= ENOUGH_AWARDS && !paidToApply ? [] : ["awards" as const])];
  const lines = [
    ...(fafsa ? [] : ["Without the FAFSA, both twins miss the state grant. The school counselor helps them send it late, so Nora can still get a federal loan."]),
    ...lives.papers.map((id) => papers[id].why),
  ];
  return finish(lives, missed, lines);
}

export const pickCollege = (lives: Lives, college: CollegeId): Lives => (lives.step === "schools" ? { ...lives, college } : lives);
export const pickProgram = (lives: Lives, program: ProgramId): Lives => (lives.step === "schools" ? { ...lives, program } : lives);

/** The full cost minus gifts. Work-study is earned and loans are paid back, so they don't count. */
export const netPrice = (id: CollegeId) => colleges[id].cost - colleges[id].gifts.reduce((sum, [, amount]) => sum + amount, 0);

const stateGrant = ({ papers: picked }: Pick<Lives, "papers">) => (picked.includes("fafsa") ? STATE_GRANT : 0);

/** Nora's four years, as lines of a bill. Together they come to what she has to borrow. */
export const bill = (lives: Pick<Lives, "papers" | "college">): [string, number][] => [
  ["Four years after gifts", lives.college ? netPrice(lives.college) * YEARS : 0],
  ["Family and a part-time job", -NORA_COVERS * YEARS],
  ["State grant", -stateGrant(lives) * YEARS],
  ["Scholarships she won", -awards(lives, "nora")],
];
export const need = (lives: Pick<Lives, "papers" | "college">) => bill(lives).reduce((sum, [, amount]) => sum + amount, 0);

/** The most she's offered, which is far more than she needs. */
export const offered = (lives: Pick<Lives, "papers" | "college">) => need(lives) + 12_000;

export function enroll(lives: Lives): Lives {
  const { step, college, program } = lives;
  if (step !== "schools" || !college || !program) return lives;
  const missed: Mark[] = [...(college === "clair" ? [] : ["college" as const]), ...(program === "community" ? [] : ["program" as const])];
  return {
    ...finish(lives, missed, [
      `Nora goes to ${colleges[college].name}. ${colleges[college].why} Her net price is ${dollars(netPrice(college))} a year.`,
      `Jude goes to ${programs[program].name}. ${programs[program].why}`,
    ]),
    borrow: offered(lives),
  };
}

export const setBorrow = (lives: Lives, borrow: number): Lives => (lives.step === "loan" ? { ...lives, borrow } : lives);
export const pickLender = (lives: Lives, lender: LenderId): Lives => (lives.step === "loan" ? { ...lives, lender } : lives);

export function signLoan(lives: Lives): Lives {
  const { step, borrow, lender } = lives;
  if (step !== "loan" || !lender) return lives;
  const extra = borrow - need(lives);
  if (extra < 0) return { ...lives, note: { right: false, lines: [`${dollars(borrow)} doesn't cover the bill. Add it up again.`] } };
  const right = lender === "federal" && !extra;
  return finish(lives, right ? [] : ["loan"], [
    lenders[lender].why,
    extra ? `She borrowed ${dollars(extra)} more than she needed. It went to a nicer apartment, and she pays interest on it.` : "She borrowed just what she needed, and not the most she was offered.",
  ]);
}

export type Row = { year: number; nora: number; jude: number };

/** What each twin has, minus what they owe, on every birthday. */
export function race(lives: Pick<Lives, "papers" | "program" | "borrow" | "lender">): Row[] {
  const noraRate = lives.lender ? lenders[lives.lender].rate : 0;
  const school = programs[lives.program ?? "community"];
  let judeDebt = Math.max(0, school.cost - JUDE_COVERS - stateGrant(lives) - awards(lives, "jude"));
  let noraDebt = 0;
  const judePayment = loanPayment(judeDebt, lenders.federal.rate, 10) * 12;
  let noraPayment = 0;
  let nora = 0;
  let jude = 0;
  const rows: Row[] = [{ year: START, nora, jude }];
  for (let age = START; age < LAST_AGE; age++) {
    // One year of Nora: school on a loan, then work.
    if (age < GRADUATES) {
      noraDebt = (noraDebt + lives.borrow / YEARS) * (1 + noraRate / 100);
      nora = -noraDebt;
      noraPayment = loanPayment(noraDebt, noraRate, 10) * 12;
    } else {
      const interest = (noraDebt * noraRate) / 100;
      noraDebt = Math.max(0, noraDebt + interest - noraPayment);
      nora += NURSE_PAY * TAKE_HOME - LIVING - interest;
    }
    // One year of Jude: a year of training, then work.
    if (age === START) jude = -judeDebt;
    else {
      const interest = (judeDebt * lenders.federal.rate) / 100;
      judeDebt = Math.max(0, judeDebt + interest - judePayment);
      jude += (school.pay + JUDE_RAISE * Math.min(age - START - 1, YEARS - 1)) * TAKE_HOME - LIVING - interest;
    }
    rows.push({ year: age + 1, nora, jude });
  }
  return rows;
}

/** The first birthday after college when Nora has more, or null if it's past the end. */
export const passes = (rows: Row[]) => rows.find(({ year, nora, jude }) => year > GRADUATES && nora >= jude)?.year ?? null;

/** The clues for the guess: how far ahead Jude is at 22, and how much more Nora adds in a typical year of her first ten at work. */
export function clues(rows: Row[]) {
  const now = rows[YEARS];
  const later = rows[YEARS + 10];
  const gap = now.jude - now.nora;
  return { nora: now.nora, jude: now.jude, gap, gain: (later.nora - later.jude + gap) / 10 };
}

export const setGuess = (lives: Lives, guess: number): Lives => (lives.step === "guess" ? { ...lives, guess } : lives);

export function lockGuess(lives: Lives): Lives {
  if (lives.step !== "guess") return lives;
  const close = Math.abs((passes(race(lives)) ?? LAST_AGE) - lives.guess) <= CLOSE;
  const after = finish(lives, close ? [] : ["guess"], [`You guessed ${lives.guess}. Move the slider to watch the years go by.`], false);
  return { ...after, age: GRADUATES };
}

export const setAge = (lives: Lives, age: number): Lives => (lives.step === "race" ? { ...lives, age } : lives);

/** You have to watch to the end to finish. */
export const endStory = (lives: Lives): Lives => (lives.step === "race" && lives.age === LAST_AGE ? { ...lives, over: true } : lives);

export function livesGoals({ step, wrong, over }: Lives): Goal[] {
  // The guess isn't marked until the end, so the screen doesn't spoil it.
  const state = (mark: Mark, at: LivesStep) =>
    wrong.includes(mark) && (mark !== "guess" || over) ? "missed" : goalState(over || (mark !== "guess" && steps.indexOf(at) < steps.indexOf(step)), over);
  return [
    {
      text: "Get both twins' FAFSA in on time",
      lesson: "student-financial-aid-basics",
      missed: "The FAFSA is free, and it opens the door to grants for college and many trade programs. Some aid runs out, so do it first.",
      state: state("fafsa", "papers"),
    },
    {
      text: `Win ${dollars(ENOUGH_AWARDS)} or more in scholarships, without paying anyone`,
      lesson: "scholarships-and-grants",
      missed: "Spend your hours on local awards that few people apply for. Never pay to claim money.",
      state: state("awards", "papers"),
    },
    {
      text: "Send Nora to the college with the lowest net price",
      lesson: "understanding-college-costs",
      missed: "Net price is the full cost minus grants and scholarships. Loans and work-study don't lower it.",
      state: state("college", "schools"),
    },
    {
      text: "Send Jude to the program that pays off fastest",
      lesson: "will-it-pay-off",
      missed: "Compare the full cost with typical pay near you, and check who finishes. Skip a school that won't say.",
      state: state("program", "schools"),
    },
    {
      text: "Borrow only what Nora needs, from the safer lender",
      lesson: "understanding-student-loan-costs",
      missed: "Subtract everything that isn't a loan from the cost, borrow only the rest, and look at federal loans first.",
      state: state("loan", "loan"),
    },
    {
      text: `Guess when Nora catches up, within ${CLOSE} years`,
      lesson: "choosing-between-college-and-career-paths",
      missed: "Divide how far ahead Jude is by how much more Nora can put away each year. Then add that to 22.",
      state: state("guess", "guess"),
    },
  ];
}
