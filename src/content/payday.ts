/** The Unit 1 simulation after Lessons 6 to 10: "Payday". One month with four paychecks. */
export const WAGE = 15;
export const RENT = 300;
export const LOAN = 60;
export const SAVE_SHARE = 0.2;
/** Hours missing from the pay slip in a week marked `short`. */
export const MISSING_HOURS = 4;

export const jars = {
  bills: { name: "Bills", color: "#3F8FE8" },
  food: { name: "Food", color: "#FF8F6B" },
  fun: { name: "Fun", color: "#FFC233" },
  savings: { name: "Savings", color: "#2CC9B6" },
} as const;
export type JarId = keyof typeof jars;

export type Offer = {
  text: string;
  note: string;
  /** Hours added to this week's pay slip. */
  hours?: number;
  /** Money from other work, after its costs. */
  side?: number;
  /** Leaves you with the most of this week's offers. */
  best?: boolean;
  outcome: string;
};

export type Choice = { text: string; cost: number; outcome: string; fun?: boolean; skipsShift?: boolean };
export type PaydayEvent = { title: string; text: string; jar: JarId; choices: Choice[] };

type PayWeek = {
  intro: string;
  /** Your own notes of what you worked. */
  shifts: [day: string, hours: number][];
  short?: boolean;
  offers?: Offer[];
  loan?: boolean;
  events: PaydayEvent[];
  costs: { name: string; amount: number; jar: JarId }[];
};

const groceries = { name: "Groceries", amount: 50, jar: "food" } as const;

export const payWeeks: PayWeek[] = [
  {
    intro: "A busy first week at the café. You have Sunday free to earn a bit more.",
    shifts: [["Tuesday", 5], ["Thursday", 6], ["Saturday", 9]],
    offers: [
      {
        text: "Deliver food for an app",
        note: "You'd bring in $75 and use $30 of gas.",
        side: 45,
        outcome: "You brought in $75, but $30 went on gas. That leaves $45, and nobody took taxes out for you.",
      },
      {
        text: "Work an extra café shift",
        note: `4 hours at your usual $${WAGE} an hour.`,
        hours: 4,
        best: true,
        outcome: "4 hours at $15 is $60 before deductions. It will be on your pay slip.",
      },
      {
        text: "Sell at the phone store",
        note: "You'd get 10% of what you sell. Most people sell about $350 in a day.",
        side: 35,
        outcome: "You sold $350 of phone cases and chargers. Your 10% commission is $35.",
      },
    ],
    events: [
      {
        title: "Your favorite band is in town",
        text: "Tickets are $60. Your friends are also having pizza at Jo's, which would cost you $15.",
        jar: "fun",
        choices: [
          { text: "Go to the concert", cost: 60, fun: true, outcome: "You lost your voice singing." },
          { text: "Have pizza at Jo's", cost: 15, fun: true, outcome: "Jo burned one pizza. The other three were great." },
          { text: "Stay home", cost: 0, outcome: "A quiet night, and your Fun jar is untouched." },
        ],
      },
    ],
    costs: [groceries],
  },
  {
    intro: "A normal week at the café, with no extra work going.",
    shifts: [["Tuesday", 5], ["Thursday", 5], ["Saturday", 6]],
    short: true,
    events: [
      {
        title: "A day at the theme park",
        text: "Everyone from work is going on Sunday. It's $45 with lunch.",
        jar: "fun",
        choices: [
          { text: "Go with them", cost: 45, fun: true, outcome: "You rode the big one three times." },
          { text: "Skip it", cost: 0, outcome: "You slept in and went for a long walk." },
        ],
      },
    ],
    costs: [groceries, { name: "Phone bill", amount: 45, jar: "bills" }],
  },
  {
    intro: "A pipe burst, and the café closed until Saturday. You worked one shift. Sunday is free again.",
    shifts: [["Saturday", 8]],
    offers: [
      {
        text: "Deliver food for an app",
        note: "It's a busy Sunday. You'd bring in $95 and use $40 of gas.",
        side: 55,
        outcome: "You brought in $95, but $40 went on gas. That leaves $55.",
      },
      {
        text: "Sell at the phone store",
        note: "You'd get 10% of what you sell. There's a sale on, so expect about $500.",
        side: 50,
        outcome: "You sold $500 of phones and cases. Your 10% commission is $50.",
      },
      {
        text: "Mow two lawns",
        note: "$40 a lawn. Gas for the mower costs $10.",
        side: 70,
        best: true,
        outcome: "Two lawns is $80, less $10 for gas. That leaves $70. You're self-employed for the day.",
      },
    ],
    loan: true,
    events: [
      {
        title: "Your bike has a flat",
        text: "You ride it to work. A new tire is $35, and surprises like this are what savings are for.",
        jar: "savings",
        choices: [
          { text: "Buy the tire", cost: 35, outcome: "New tire on, and you're back to riding to work." },
          {
            text: "Put it off",
            cost: 0,
            skipsShift: true,
            outcome: "You couldn't get to work on Tuesday and missed a 4-hour shift. It will show on your next pay slip.",
          },
        ],
      },
      {
        title: "Movie night",
        text: "There's a new one at the cinema for $15. Jo would also happily watch an old one at your place.",
        jar: "fun",
        choices: [
          { text: "Go to the cinema", cost: 15, fun: true, outcome: "Worth it for the big screen." },
          { text: "Watch one at home", cost: 0, fun: true, outcome: "Free, and nobody minded you talking." },
        ],
      },
    ],
    costs: [groceries],
  },
  {
    intro: "The café is open again. It's the last week of the month, and rent is due.",
    shifts: [["Tuesday", 4], ["Thursday", 4], ["Saturday", 6]],
    events: [
      {
        title: "Jo's birthday dinner",
        text: "Dinner out would be $30 each. You could bake a cake for $10 instead.",
        jar: "fun",
        choices: [
          { text: "Go to the dinner", cost: 30, fun: true, outcome: "Four people sang, and only one in tune." },
          { text: "Bake a cake", cost: 10, fun: true, outcome: "It leaned to one side. Jo loved it." },
        ],
      },
    ],
    costs: [groceries, { name: "Rent", amount: RENT, jar: "bills" }],
  },
];
