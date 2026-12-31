import { APR_MONTH, type DebtId, debts, LATE_FEE, MONTHS, type Offer, offers, PAY, SCAM_MONTH, surprises } from "@/content/debts";
import { dollars } from "./finance";
import { type Goal, goalState } from "./week";

export const debtIds = Object.keys(debts) as DebtId[];

export type Battle = {
  /** 1 to 7. */
  month: number;
  /** An offer has to be answered before the month's payments. */
  deciding: boolean;
  /** Money for payments. What's left at the end of a month takes the hit from a surprise. */
  cash: number;
  /** What you owe now, after this month's payments. */
  owed: Record<DebtId, number>;
  paid: Record<DebtId, number>;
  /** The card's rate and label, which a loan can change. */
  card: { rate: number; apr: string };
  /** Interest and fees so far. */
  cost: number;
  /** What went wrong, by goal. */
  late: boolean;
  poorLoan: boolean;
  scammed: boolean;
  onCard: boolean;
  news: string[];
  over: boolean;
};

const nothing = { payday: 0, card: 0, car: 0, dentist: 0 };

export const newBattle = (): Battle => ({
  month: 1,
  deciding: false,
  cash: PAY,
  owed: { payday: debts.payday.owed, card: debts.card.owed, car: debts.car.owed, dentist: debts.dentist.owed },
  paid: nothing,
  card: { rate: debts.card.rate, apr: debts.card.apr },
  cost: 0,
  late: false,
  poorLoan: false,
  scammed: false,
  onCard: false,
  news: [],
  over: false,
});

/** The interest a debt adds at the end of the month if nothing more is paid. */
export const growth = ({ owed, card }: Battle, id: DebtId) =>
  Math.round((owed[id] * (id === "card" ? card.rate : debts[id].rate)) / 100);

/** What's still needed to make this month's minimum payment. */
export const minimumLeft = ({ owed, paid }: Battle, id: DebtId) =>
  Math.max(0, Math.min(debts[id].minimum, owed[id] + paid[id]) - paid[id]);

export const allMinimums = (battle: Battle) => debtIds.reduce((sum, id) => sum + minimumLeft(battle, id), 0);

export const totalOwed = ({ owed }: Battle) => debtIds.reduce((sum, id) => sum + owed[id], 0);

/** Pays toward a debt, never more than is owed or than you have. */
export function hit(battle: Battle, id: DebtId, amount: number): Battle {
  const part = Math.max(0, Math.min(amount, battle.owed[id], battle.cash));
  return {
    ...battle,
    cash: battle.cash - part,
    owed: { ...battle.owed, [id]: battle.owed[id] - part },
    paid: { ...battle.paid, [id]: battle.paid[id] + part },
  };
}

export const payMinimums = (battle: Battle) => debtIds.reduce((after, id) => hit(after, id, minimumLeft(after, id)), battle);

/** Takes back this month's payments. */
export const undo = (battle: Battle): Battle => ({
  ...battle,
  cash: battle.cash + debtIds.reduce((sum, id) => sum + battle.paid[id], 0),
  owed: Object.fromEntries(debtIds.map((id) => [id, battle.owed[id] + battle.paid[id]])) as Battle["owed"],
  paid: nothing,
});

export function answerOffer(before: Battle, choice: Offer["choices"][number]): Battle {
  const battle = structuredClone(before);
  if (choice.loan) {
    const fee = Math.round((battle.owed.card * choice.loan.fee) / 100);
    battle.owed.card += fee;
    battle.cost += fee;
    battle.card = { rate: choice.loan.rate, apr: choice.loan.apr };
  }
  battle.cash -= choice.cost ?? 0;
  if (!choice.best) battle[battle.month === APR_MONTH ? "poorLoan" : "scammed"] = true;
  return { ...battle, deciding: false, news: [choice.outcome] };
}

/** Missed minimums bring a late fee, interest is added, and then any surprise lands. */
export function endMonth(before: Battle): Battle {
  const battle = structuredClone(before);
  const news: string[] = [];
  for (const id of debtIds) {
    const { name } = debts[id];
    if (battle.paid[id] && !battle.owed[id]) news.push(`${name} is beaten!`);
    const late = minimumLeft(battle, id) > 0;
    const added = growth(battle, id) + (late ? LATE_FEE : 0);
    if (late) {
      battle.late = true;
      news.push(`You missed ${name}'s minimum payment. It hit back with a ${dollars(LATE_FEE)} late fee.`);
    }
    battle.owed[id] += added;
    battle.cost += added;
  }
  const surprise = surprises[battle.month];
  if (surprise) {
    const short = Math.max(0, surprise.cost - battle.cash);
    battle.cash -= surprise.cost - short;
    // shortcut: this gets the loan's rate if the card was paid off with one, split them if the card gets its own monster.
    battle.owed.card += short;
    if (short) battle.onCard = true;
    news.push(
      `Surprise! ${surprise.name}, and it costs ${dollars(surprise.cost)}. ${
        short ? `You were ${dollars(short)} short, so it went on the credit card and fed Swipezilla.` : "The cash you kept took the whole hit."
      }`,
    );
  }
  if (!totalOwed(battle) || battle.month === MONTHS) return { ...battle, news, over: true };
  const month = battle.month + 1;
  return { ...battle, month, deciding: month in offers, cash: battle.cash + PAY, paid: nothing, news };
}

/** Goals from Lessons 52, 53, 54, 59 and 60. */
export function battleGoals(battle: Battle): Goal[] {
  const { over, month, deciding } = battle;
  const answered = (at: number) => month > at || (month === at && !deciding);
  const missed = (wrong: boolean, done: boolean) => (wrong ? "missed" : goalState(done, over));
  return [
    {
      text: `Beat all four monsters within ${MONTHS} months`,
      lesson: "how-credit-card-debt-builds",
      missed: "Some of the debt survived. Pay every minimum, then put all the extra on the debt that grows fastest.",
      state: goalState(over && !totalOwed(battle), over),
    },
    {
      text: "Pay every minimum, so no monster hits you with a late fee",
      lesson: "minimum-payments-explained",
      missed: "A minimum payment was missed. Cover all the minimums first, then choose where the extra goes.",
      state: missed(battle.late, over),
    },
    {
      text: "Pick the loan offer that costs the least",
      lesson: "understanding-apr",
      missed: "Compare the APR, not the interest rate. The APR counts certain fees too.",
      state: missed(battle.poorLoan, answered(APR_MONTH)),
    },
    {
      text: "Don't fall for a scam",
      lesson: "identity-theft-and-credit-fraud",
      missed: "Nobody can erase your debt for a fee. Rushing you, asking for money first and wanting your Social Security number are warning signs.",
      state: missed(battle.scammed, answered(SCAM_MONTH)),
    },
    {
      text: "Keep enough cash that no surprise goes on the credit card",
      lesson: "the-borrowing-decision-challenge",
      missed: "A surprise cost more than the cash you'd kept. Hold a little back each month, even while you're paying off debt.",
      state: missed(battle.onCard, over),
    },
  ];
}
