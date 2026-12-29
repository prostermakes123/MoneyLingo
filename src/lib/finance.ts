export function dollars(amount: number) {
  const rounded = Math.round(Math.abs(amount));
  return `${amount < 0 && rounded ? "−" : ""}$${rounded.toLocaleString("en-US")}`;
}

/** Yearly balances with interest added monthly and each deposit made at the end of the month. */
export function compound(start: number, monthly: number, ratePercent: number, years: number) {
  let balance = start;
  const rows = [{ year: 0, putIn: start, interest: 0 }];
  for (let year = 1; year <= years; year++) {
    for (let month = 0; month < 12; month++) balance = balance * (1 + ratePercent / 1200) + monthly;
    const putIn = start + monthly * 12 * year;
    rows.push({ year, putIn, interest: balance - putIn });
  }
  return rows;
}

/** The fixed monthly payment that clears a loan in the given number of years. */
export function loanPayment(amount: number, ratePercent: number, years: number) {
  const months = years * 12;
  const rate = ratePercent / 1200;
  return rate === 0 ? amount / months : (amount * rate) / (1 - (1 + rate) ** -months);
}

export type CollegeOption = {
  tuition: number;
  housing: number;
  other: number;
  scholarships: number;
  grants: number;
  family: number;
};

/** Whatever aid and family money don't cover is borrowed. Same prices every year, no interest until repayment starts. */
export function collegeCost(option: CollegeOption, years: number, ratePercent: number, repayYears: number) {
  const sticker = option.tuition + option.housing + option.other;
  const net = Math.max(0, sticker - option.scholarships - option.grants);
  const borrowed = Math.max(0, net - option.family) * years;
  const payment = loanPayment(borrowed, ratePercent, repayYears);
  return { sticker, net, borrowed, payment, interest: payment * repayYears * 12 - borrowed };
}

export const assets = ["One company", "Stock index fund", "Bond fund", "Cash savings"] as const;

/** Made-up yearly returns in percent, in the same order as `assets`. */
export const markets = [
  {
    name: "Mostly good years",
    returns: [
      [22, -18, 35, 12, -30, 40, 8, 15, -12, 28],
      [12, 8, 15, 10, -6, 14, 9, 11, 4, 13],
      [4, 3, 4, 5, 2, 4, 3, 4, 4, 3],
      [2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
    ],
  },
  {
    name: "Early crash",
    returns: [
      [10, -55, -20, 30, 12, -10, 25, 8, -15, 20],
      [11, -34, -8, 24, 16, 9, 12, -4, 13, 10],
      [3, 5, 4, 2, 3, 3, -2, 3, 4, 3],
      [2, 2, 1, 1, 1, 2, 2, 2, 2, 2],
    ],
  },
  {
    name: "Your company fails",
    returns: [
      [30, 45, 20, -60, -85, -20, 10, -40, 5, 0],
      [9, 12, 7, -5, 10, 8, 13, -9, 11, 9],
      [3, 4, 2, 4, 3, -3, 3, 5, 3, 3],
      [2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
    ],
  },
];

/** `mix` is percents adding to 100. The mix is reset to those percents every year. */
export function portfolio(start: number, mix: number[], returns: number[][]) {
  let value = start;
  let peak = start;
  let biggestDrop = 0;
  const rows = [{ year: 0, value, change: 0 }];
  for (let i = 0; i < returns[0].length; i++) {
    const change = mix.reduce((sum, percent, a) => sum + (percent / 100) * returns[a][i], 0);
    value *= 1 + change / 100;
    peak = Math.max(peak, value);
    biggestDrop = Math.max(biggestDrop, (1 - value / peak) * 100);
    rows.push({ year: i + 1, value, change });
  }
  return { rows, biggestDrop };
}

export const budgetLines = ["Housing", "Food", "Transportation", "Savings", "Entertainment", "Other"] as const;

/** What a monthly budget is likely to lead to. Amounts are in the same order as `budgetLines`. */
export function budgetResult(income: number, amounts: number[]) {
  const [housing, food, transportation, savings, entertainment, other] = amounts;
  const left = income - amounts.reduce((sum, amount) => sum + amount, 0);
  const share = (amount: number) => Math.round((amount / income) * 100);
  const notes: string[] = [];
  if (left < 0) notes.push(`You're ${dollars(-left)} over. Each month that has to come from savings or borrowing.`);
  if (left > 0) notes.push(`${dollars(left)} has no job yet. Money without a plan is easy to spend by accident.`);
  if (housing === 0) notes.push("There's nothing for housing. That only works if someone else is covering it.");
  else if (share(housing) > 40)
    notes.push(`Housing takes ${share(housing)}% of your pay. One higher bill could squeeze everything else.`);
  if (food === 0) notes.push("There's nothing for food, so this plan won't last a week.");
  if (transportation === 0) notes.push("There's nothing for transportation. Can you walk everywhere you need to go?");
  if (savings === 0) notes.push("With no savings, a surprise like a $400 repair could turn into debt.");
  else if (left >= 0) notes.push(`Saving ${dollars(savings)} a month adds up to ${dollars(savings * 12)} in a year.`);
  if (entertainment === 0) notes.push("There's no fun in this plan. A small amount can make it easier to stick with.");
  return {
    left,
    notes,
    shares: [
      { name: "Needs", percent: share(housing + food + transportation), guide: 50 },
      { name: "Wants and other", percent: share(entertainment + other), guide: 30 },
      { name: "Savings", percent: share(savings), guide: 20 },
    ],
  };
}
