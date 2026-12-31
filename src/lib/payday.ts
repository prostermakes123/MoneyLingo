import { type Choice, type JarId, jars, LOAN, MISSING_HOURS, type Offer, payWeeks, SAVE_SHARE, WAGE } from "@/content/payday";
import { dollars } from "./finance";
import { type Goal, goalState } from "./week";

export type Payday = {
  /** 0 to 3. */
  week: number;
  step: "work" | "slip" | "loan" | "jars" | "event" | "report";
  event: number;
  /** Money that isn't in a jar yet. */
  loose: number;
  jars: Record<JarId, number>;
  extraHours: number;
  side: number;
  /** The mistake on this week's slip has been put right. */
  fixed: boolean;
  skippedShift: boolean;
  owed: number;
  takeHome: number;
  needs: number;
  wants: number;
  didFun: boolean;
  picks: number;
  /** What went wrong, by goal. */
  poorPick: boolean;
  lostPay: boolean;
  borrowed: boolean;
  jarShort: boolean;
  news: string[];
  over: boolean;
};

const begin = (month: Payday, week: number): Payday => ({
  ...month,
  week,
  step: payWeeks[week].offers ? "work" : "slip",
  event: 0,
  extraHours: 0,
  side: 0,
  fixed: false,
  news: [],
});

export const newPayday = () =>
  begin(
    {
      week: 0,
      step: "work",
      event: 0,
      loose: 0,
      jars: { bills: 0, food: 0, fun: 0, savings: 0 },
      extraHours: 0,
      side: 0,
      fixed: false,
      skippedShift: false,
      owed: 0,
      takeHome: 0,
      needs: 0,
      wants: 0,
      didFun: false,
      picks: 0,
      poorPick: false,
      lostPay: false,
      borrowed: false,
      jarShort: false,
      news: [],
      over: false,
    },
    0,
  );

export const pickWork = (month: Payday, offer: Offer): Payday => ({
  ...month,
  step: "slip",
  extraHours: offer.hours ?? 0,
  side: offer.side ?? 0,
  picks: month.picks + 1,
  poorPick: month.poorPick || !offer.best,
  news: [offer.outcome],
});

/** Your own notes of the hours you worked. */
export function workLog({ week, extraHours, skippedShift }: Payday) {
  const shifts = skippedShift && week === 3 ? payWeeks[week].shifts.slice(1) : payWeeks[week].shifts;
  return extraHours ? [...shifts, ["Sunday", extraHours] as [string, number]] : shifts;
}

const isShort = (month: Payday) => !!payWeeks[month.week].short && !month.fixed;

/** Social Security and Medicare are the real 7.65%. Income tax is made up so that net pay lands on a multiple of $5. */
export function paySlip(month: Payday) {
  const worked = workLog(month).reduce((sum, [, hours]) => sum + hours, 0);
  const hours = worked - (isShort(month) ? MISSING_HOURS : 0);
  const gross = hours * WAGE;
  const payroll = Math.round(gross * 7.65) / 100;
  const net = Math.round((gross * 0.9) / 5) * 5;
  return { hours, gross, payroll, tax: gross - payroll - net, net };
}

export const askAboutSlip = (month: Payday): Payday =>
  isShort(month)
    ? { ...month, fixed: true, news: [`Your manager checks. “You're right, I missed ${MISSING_HOURS} hours. Here's a new slip.”`] }
    : { ...month, news: ["Your manager checks it with you. The hours match your notes, so this slip is right."] };

export function takePay(month: Payday): Payday {
  const pay = paySlip(month).net + month.side;
  return {
    ...month,
    step: payWeeks[month.week].loan ? "loan" : "jars",
    loose: month.loose + pay - month.owed,
    takeHome: month.takeHome + pay,
    lostPay: month.lostPay || isShort(month),
    owed: 0,
    news: month.owed ? [`You paid Jo back ${dollars(month.owed)}, so there's less to share out this week.`] : [],
  };
}

export const answerLoan = (month: Payday, yes: boolean): Payday => ({
  ...month,
  step: "jars",
  ...(yes ? { loose: month.loose + LOAN, owed: LOAN, borrowed: true } : {}),
  news: [
    yes
      ? `You have ${dollars(LOAN)} more today, and you owe Jo ${dollars(LOAN)}. That isn't income.`
      : "“No problem,” says Jo. You'll make this week's pay work.",
  ],
});

/** Moves money between a jar and the loose pile, never more than there is. */
export function setJar(month: Payday, jar: JarId, amount: number): Payday {
  const next = Math.min(Math.max(0, amount), month.jars[jar] + month.loose);
  return { ...month, loose: month.loose + month.jars[jar] - next, jars: { ...month.jars, [jar]: next } };
}

export const startWeek = (month: Payday): Payday => (month.loose ? month : { ...month, step: "event", news: [] });

/** Takes money from a jar. When it runs short the rest comes from the others, starting with savings. Changes `month`. */
function pay(month: Payday, name: string, jar: JarId, amount: number) {
  let due = amount;
  const from: string[] = [];
  for (const id of [jar, "savings", "fun", "food", "bills"] as JarId[]) {
    const part = Math.min(month.jars[id], due);
    month.jars[id] -= part;
    due -= part;
    if (part && id !== jar) from.push(`${dollars(part)} from ${jars[id].name}`);
  }
  month[jar === "fun" ? "wants" : "needs"] += amount - due;
  if (!from.length && !due) return `${name}: ${dollars(amount)} from your ${jars[jar].name} jar.`;
  month.jarShort = true;
  return `${name}: ${dollars(amount)}, but your ${jars[jar].name} jar was short.${from.length ? ` You took ${from.join(" and ")}.` : ""}${
    due ? ` You still couldn't pay ${dollars(due)}.` : ""
  }`;
}

export const total = (month: Payday) => month.loose + Object.values(month.jars).reduce((sum, amount) => sum + amount, 0);

export function answerEvent(before: Payday, choice: Choice): Payday {
  const month = structuredClone(before);
  const { events, costs } = payWeeks[month.week];
  const { title, jar } = events[month.event];
  month.news.push(choice.outcome);
  if (choice.cost) month.news.push(pay(month, title, jar, choice.cost));
  if (choice.fun) month.didFun = true;
  if (choice.skipsShift) month.skippedShift = true;
  month.event += 1;
  if (month.event === events.length) {
    for (const cost of costs) month.news.push(pay(month, cost.name, cost.jar, cost.amount));
    month.step = "report";
  }
  return month;
}

export const nextWeek = (month: Payday): Payday =>
  month.week === payWeeks.length - 1 ? { ...month, over: true } : begin(month, month.week + 1);

/** Every goal comes from a lesson in "Get Paid". */
export function paydayGoals(month: Payday): Goal[] {
  const { over, week, step } = month;
  const pastSlip = week > 1 || (week === 1 && step !== "slip");
  const pastLoan = week > 2 || (week === 2 && !["work", "slip", "loan"].includes(step));
  const missed = (wrong: boolean, done: boolean) => (wrong ? "missed" : goalState(done, over));
  return [
    {
      text: "Get through the slow week without borrowing",
      lesson: "different-ways-people-earn-money",
      missed: "Borrowed money isn't income. It came straight out of your next paycheck. Save from the busy weeks to cover the slow ones.",
      state: missed(month.borrowed, pastLoan),
    },
    {
      text: "Pick the extra work that leaves you the most, both times",
      lesson: "understanding-salary-vs-hourly-pay",
      missed: "The biggest number isn't always the best pay. Take away costs like gas before you compare.",
      state: missed(month.poorPick, month.picks === 2),
    },
    {
      text: "Check your pay slips and get any mistake fixed",
      lesson: "understanding-your-pay-stub",
      missed: `One slip left out ${MISSING_HOURS} hours you worked. Compare the hours with your own notes before you take the pay.`,
      state: missed(month.lostPay, pastSlip),
    },
    {
      text: "Keep to your plan, so no jar runs short",
      lesson: "when-the-job-market-moves",
      missed: "A jar was short when you needed it. Look at what's coming up, and fill those jars first.",
      state: missed(month.jarShort, over),
    },
    {
      text: `Save at least ${SAVE_SHARE * 100}% of your take-home pay, and still do something fun`,
      lesson: "understanding-your-pay-stub",
      missed: `${SAVE_SHARE * 100}% of your take-home pay was ${dollars(month.takeHome * SAVE_SHARE)}. Set savings aside each payday, along with something for fun.`,
      state: goalState(over && month.didFun && month.jars.savings >= month.takeHome * SAVE_SHARE, over),
    },
  ];
}
