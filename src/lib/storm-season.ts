import { type Bill, BUDGET, care, events, type Plan, policies, type PolicyId, SAVINGS, SPARE, type StormEvent } from "@/content/storm-season";
import { dollars } from "./finance";
import { type Goal, goalState } from "./week";

export const policyIds = Object.keys(policies) as PolicyId[];

export type Year = {
  /** The plan you picked for each kind of coverage. */
  cover: Partial<Record<PolicyId, number>>;
  /** Which version of each event happens. */
  luck: number[];
  /** The event you're on, or null while you're still choosing coverage. */
  at: number | null;
  /** Below zero, it's debt. */
  savings: number;
  /** Bills sent to the wrong place. */
  wrong: number;
  wrongCare: boolean;
  /** What you've paid for care your health plan helped with. It counts toward the out-of-pocket maximum. */
  carePaid: number;
  /** Totals for the year, for bills only. */
  yours: number;
  insurers: number;
  /** `uncovered` marks a bill you had no coverage for, which isn't a mistake in where you sent it. */
  note: { right: boolean; uncovered?: boolean; text: string } | null;
  over: boolean;
};

export const newYear = (random = Math.random): Year => ({
  cover: {},
  luck: events.map((event) => ("bills" in event ? Math.floor(random() * event.bills.length) : 0)),
  at: null,
  savings: SAVINGS,
  wrong: 0,
  wrongCare: false,
  carePaid: 0,
  yours: 0,
  insurers: 0,
  note: null,
  over: false,
});

export const planFor = ({ cover }: Pick<Year, "cover">, id: PolicyId): Plan | undefined => policies[id].plans[cover[id] ?? -1];
export const premiums = (year: Pick<Year, "cover">) => policyIds.reduce((sum, id) => sum + (planFor(year, id)?.premium ?? 0), 0);

export const pick = (year: Year, id: PolicyId, plan: number | undefined): Year => (year.at === null ? { ...year, cover: { ...year.cover, [id]: plan } } : year);

/** Three months of what's left after premiums goes into savings when a season starts. */
const startSeason = (year: Year, at: number): Year => ({ ...year, at, note: null, savings: year.savings + 3 * (BUDGET - premiums(year)) });

export const startYear = (year: Year): Year => (year.at === null && premiums(year) <= BUDGET ? startSeason(year, 0) : year);

/** Your part of a bill. `paid` is what already counts toward the out-of-pocket maximum. */
export function yourShare({ deductible, share = 0, most = Infinity }: Plan, amount: number, paid = 0) {
  if (amount <= deductible) return amount;
  return Math.min(most - paid, deductible + ((amount - deductible) * share) / 100);
}

export const billAt = ({ luck, at }: Year): (StormEvent & Bill) | null => {
  const event = events[at ?? 0];
  return "bills" in event ? { ...event, ...event.bills[luck[at ?? 0]] } : null;
};

const pay = (year: Year, yours: number, insurers: number) => ({ savings: year.savings - yours, yours: year.yours + yours, insurers: year.insurers + insurers });

/** Sends a bill to one of your policies, or to savings with null. A mistake is explained, and the bill goes where it should. */
export function send(year: Year, to: PolicyId | null): Year {
  const bill = year.at === null || year.note ? null : billAt(year);
  if (!bill) return year;
  const { covers, amount, why } = bill;
  const plan = covers ? planFor(year, covers) : undefined;
  // Paying for a small phone repair yourself is fine, even with coverage.
  const right = plan ? to === covers || (covers === "phone" && to === null) : to === null;
  const paid = covers === "health" ? year.carePaid : 0;
  const yours = plan && !(covers === "phone" && to === null) ? yourShare(plan, amount, paid) : amount;
  const uncovered = right && !!covers && covers !== "phone" && !plan;
  // Why the place you picked doesn't fit, before what does.
  const mistake = right ? "" : to ? `That policy covers ${policies[to].covers[0].toLowerCase()}${policies[to].covers.slice(1)}. ` : "You have coverage for this. ";
  const reached = plan?.most && paid ? ` With the ${dollars(paid)} you paid for your wrist, that's your ${dollars(plan.most)} maximum.` : "";
  const outcome =
    yours < amount
      ? `You pay ${dollars(yours)}, and insurance pays ${dollars(amount - yours)}.`
      : covers && covers !== "phone" && !plan
        ? `You don't have that coverage, so all ${dollars(amount)} is yours to pay.`
        : `You pay all ${dollars(amount)}.`;
  return { ...year, ...pay(year, yours, amount - yours), wrong: year.wrong + (right ? 0 : 1), note: { right, uncovered, text: `${mistake}${why} ${outcome}${reached}` } };
}

/** The words for a place to get care, which depend on whether you have a health plan. */
export const careWords = (year: Year, { text, why, aloneText = text, aloneWhy = why }: (typeof care.choices)[number]) =>
  planFor(year, "health") ? { text, why } : { text: aloneText, why: aloneWhy };

export function getCare(year: Year, choice: (typeof care.choices)[number]): Year {
  if (year.at === null || year.note || events[year.at] !== care) return year;
  const yours = planFor(year, "health") ? choice.insured : choice.alone;
  const helped = yours < choice.alone;
  const outcome = `You pay ${dollars(yours)}.${helped ? ` Without insurance, it would be ${dollars(choice.alone)}.` : ""}`;
  return {
    ...year,
    ...pay(year, yours, choice.alone - yours),
    wrongCare: !choice.best,
    carePaid: helped ? yours : 0,
    note: { right: !!choice.best, text: `${careWords(year, choice).why} ${outcome}` },
  };
}

export function nextEvent(year: Year): Year {
  if (year.at === null || !year.note) return year;
  const at = year.at + 1;
  if (at === events.length) return { ...year, over: true };
  return events[at].season === events[year.at].season ? { ...year, at, note: null } : startSeason(year, at);
}

export function yearGoals(year: Year): Goal[] {
  const { at, over, savings, wrong, wrongCare } = year;
  const locked = at !== null;
  const extras = 12 * ((planFor(year, "phone")?.premium ?? 0) + (planFor(year, "life")?.premium ?? 0));
  const has = (...ids: PolicyId[]) => ids.every((id) => planFor(year, id));
  return [
    {
      text: "Be covered for every loss that could wipe you out",
      lesson: "why-do-people-need-insurance",
      missed: "Look for what's rare but huge: a hospital stay, or hurting someone with your car. Those are the ones to insure first.",
      state: locked ? (has("liability", "health") ? "done" : "missed") : "open",
    },
    {
      text: "Finish the year without debt",
      lesson: "premiums-deductibles-and-copays",
      missed: `${extras ? `You spent ${dollars(extras)} on coverage you could do without. ` : ""}Add up what a bad year could cost you: every deductible, your health plan's out-of-pocket maximum, and anything you didn't insure. Your savings need to cover that.`,
      state: goalState(over && savings >= 0, over),
    },
    {
      text: `Send every bill to the right place. You can miss ${SPARE}.`,
      lesson: "auto-insurance-basics",
      missed: "Ask who or what was hurt. Liability is for other people, collision is for your car, and a bill under your deductible is yours.",
      state: wrong > SPARE ? "missed" : goalState(over, over),
    },
    {
      text: "Go to the right place for care",
      lesson: "health-insurance-basics",
      missed: "For something that can wait a little, find urgent care in your plan's network. Save the emergency room for emergencies.",
      state: wrongCare ? "missed" : goalState(over, over),
    },
    {
      text: "Be able to replace your things if they're stolen or ruined",
      lesson: "homeowners-and-renters-insurance",
      missed: "Your landlord's insurance covers the building, not your things. Renters insurance is one of the cheapest kinds there is.",
      state: locked ? (has("renters") ? "done" : "missed") : "open",
    },
  ];
}
