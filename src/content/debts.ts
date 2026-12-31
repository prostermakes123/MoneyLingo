/** The simulation before the credit unit's challenge: "Debt Monsters". A battle against four debts, one month a turn. */

export const PAY = 400;
export const MONTHS = 7;
export const LATE_FEE = 30;

export type DebtId = "payday" | "card" | "car" | "dentist";

type Debt = {
  name: string;
  kind: string;
  owed: number;
  /** Percent added each month. */
  rate: number;
  apr: string;
  minimum: number;
};

export const debts: Record<DebtId, Debt> = {
  // $15 for every $100, every two weeks, as in "Good Debt vs. Bad Debt".
  payday: { name: "Payday Piranha", kind: "Payday loan", owed: 300, rate: 30, apr: "About 390% APR", minimum: 90 },
  card: { name: "Swipezilla", kind: "Credit card", owed: 900, rate: 2.5, apr: "30% APR", minimum: 35 },
  car: { name: "Loanster Truck", kind: "Car loan", owed: 1000, rate: 0.5, apr: "6% APR", minimum: 60 },
  dentist: { name: "Toothache", kind: "Dentist bill", owed: 150, rate: 0, apr: "No interest", minimum: 25 },
};

/** Hit at the end of a month. Your cash takes the blow, and the credit card pays for the rest. */
export const surprises: Record<number, { name: string; cost: number }> = {
  3: { name: "A tire goes flat", cost: 120 },
  6: { name: "Your phone stops charging", cost: 150 },
};

export type Offer = {
  title: string;
  text: string;
  choices: {
    text: string;
    note: string;
    outcome: string;
    /** The choice that meets the goal. */
    best?: boolean;
    /** Moves the card balance to a loan. The fee is a percent of the balance. */
    loan?: { fee: number; rate: number; apr: string };
    cost?: number;
  }[];
};

export const APR_MONTH = 2;
export const SCAM_MONTH = 4;

export const offers: Record<number, Offer> = {
  [APR_MONTH]: {
    title: "A way to weaken Swipezilla",
    text: "Two lenders offer a one-year loan to pay off your credit card. You'd owe the lender instead.",
    choices: [
      {
        text: "QuickSwap: 9% interest",
        note: "There's a fee of 12% of what you owe. The APR is 34%.",
        outcome: "The fee went straight onto your balance, so Swipezilla grew. The interest rate looked low, but the APR counted the fee.",
        loan: { fee: 12, rate: 0.75, apr: "9% interest, fee added" },
      },
      {
        text: "River Credit Union: 18% interest",
        note: "There's no fee. The APR is 18%.",
        outcome: "Swipezilla now grows more slowly. 18% was the lowest APR of the three.",
        loan: { fee: 0, rate: 1.5, apr: "18% APR" },
        best: true,
      },
      {
        text: "Keep the card as it is",
        note: "The APR is 30%.",
        outcome: "Nothing changes. Swipezilla keeps growing at 30% APR, and one of the loans had a lower one.",
      },
    ],
  },
  [SCAM_MONTH]: {
    title: "A text from “DebtErase Now”",
    text: "“We can wipe out HALF your debt TODAY! Send $150 and your Social Security number. Offer ends tonight.”",
    choices: [
      {
        text: "Send $150 and your number",
        note: "Half your debt would be gone.",
        outcome:
          "It was a scam. The $150 is gone, no debt was erased, and a thief has your number. In real life, freeze your credit for free at all three bureaus and go to IdentityTheft.gov.",
        cost: 150,
      },
      {
        text: "Send the $150, but not your number",
        note: "That keeps your identity safer.",
        outcome: "It was a scam. Your number is safe, but the $150 is gone and no debt was erased.",
        cost: 150,
      },
      {
        text: "Delete it",
        note: "You didn't ask for this.",
        outcome: "Good call. It was a scam: a rush, a big promise, money up front and a request for your Social Security number.",
        best: true,
      },
    ],
  },
};
