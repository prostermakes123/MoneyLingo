/** The simulation in the insurance unit: "Storm Season". Choose your coverage, then get through one terrible year. All prices are made up. */

export const SAVINGS = 3_200;
/** What you can spend on coverage each month. Whatever you don't use goes into savings. */
export const BUDGET = 400;
/** How many bills can go to the wrong place and still pass. */
export const SPARE = 1;

export type PolicyId = "liability" | "car" | "health" | "renters" | "phone" | "life";

/** `share` and `most` are for health plans: your coinsurance, and your out-of-pocket maximum for the year. */
export type Plan = { name: string; premium: number; deductible: number; share?: number; most?: number };

export const policies: Record<PolicyId, { name: string; covers: string; risk: string; plans: Plan[] }> = {
  liability: {
    name: "Car liability",
    covers: "Harm you cause to other people and their things",
    risk: "Rare, but it could cost $25,000 or more. Most states require this coverage.",
    plans: [{ name: "Liability", premium: 90, deductible: 0 }],
  },
  health: {
    name: "Health insurance",
    covers: "Doctors, hospitals and medicine",
    risk: "Small costs are common. A hospital stay is rare, but it could cost $30,000.",
    plans: [
      { name: "Low deductible", premium: 190, deductible: 500, share: 20, most: 2_000 },
      { name: "High deductible", premium: 110, deductible: 2_000, share: 20, most: 5_000 },
    ],
  },
  car: {
    name: "Collision and comprehensive",
    covers: "Damage to your own car",
    risk: "Happens now and then. Your car is worth $4,000.",
    plans: [
      { name: "Low deductible", premium: 70, deductible: 500 },
      { name: "High deductible", premium: 45, deductible: 1_000 },
    ],
  },
  renters: {
    name: "Renters insurance",
    covers: "Your belongings, if they're stolen or ruined",
    risk: "Not common. Replacing everything could cost $3,000.",
    plans: [{ name: "Renters", premium: 15, deductible: 250 }],
  },
  phone: {
    name: "Phone insurance",
    covers: "A cracked or broken phone",
    risk: "Common, but a new screen costs about $120.",
    plans: [{ name: "Phone", premium: 14, deductible: 100 }],
  },
  life: {
    name: "Life insurance",
    covers: "The people who depend on your pay, if you die",
    risk: "Very rare at your age. Nobody depends on your pay right now.",
    plans: [{ name: "Life", premium: 20, deductible: 0 }],
  },
};

export const seasons = ["Winter", "Spring", "Summer", "Fall"] as const;

export type Bill = { title: string; text: string; amount: number };
export type StormEvent = {
  season: number;
  /** One of these happens, so a second try isn't the same. */
  bills: Bill[];
  /** The coverage that fits, or null when it's yours to pay. */
  covers: PolicyId | null;
  why: string;
};

/** The visit where you choose where to go. `insured` is your cost with health insurance, and `alone` is without it. Some words change when there's no plan to check. */
export const care = {
  season: 1,
  title: "A sore wrist",
  text: "You slip on wet stairs on a Saturday. Your wrist is sore, but you can move it, and it isn't swollen. Where do you go?",
  choices: [
    { text: "The emergency room at the hospital", insured: 350, alone: 1_400, why: "The emergency room is for things that can't wait, and it costs far more. Urgent care could have looked at a sore wrist." },
    { text: "An urgent care center on your plan's list", aloneText: "An urgent care center", insured: 40, alone: 180, best: true, why: "Urgent care handles a sore wrist for much less. It's only a sprain." },
    {
      text: "The closest walk-in clinic, without checking your plan",
      aloneText: "The closest walk-in clinic, without asking the price",
      insured: 220,
      alone: 220,
      why: "The clinic was outside your plan's network, so the plan didn't help. Check the list first when it's not an emergency.",
      aloneWhy: "This clinic charges more than urgent care does. Ask for the price first when it's not an emergency.",
    },
  ],
};

export const events: (StormEvent | typeof care)[] = [
  {
    season: 0,
    bills: [
      { title: "Cracked screen", text: "Your phone slides off an icy step. A new screen is $120.", amount: 120 },
      { title: "Dead battery", text: "Your phone won't hold a charge in the cold. A new battery and port cost $120.", amount: 120 },
    ],
    covers: "phone",
    why: `A small loss like this is one you can pay yourself. Phone insurance costs $${12 * policies.phone.plans[0].premium} a year and would pay just $20 of this.`,
  },
  {
    season: 0,
    bills: [
      { title: "Ice on Elm Street", text: "You slide through a stop sign and hit another car. The other driver's care and repairs come to $24,000.", amount: 24_000 },
      { title: "Black ice", text: "You skid into a parked van and a shop window. A person inside is hurt. The bills come to $26,500.", amount: 26_500 },
    ],
    covers: "liability",
    why: "Liability pays for harm you cause to other people and their things, up to the policy's limit.",
  },
  {
    season: 0,
    bills: [{ title: "Your car, too", text: "The same crash crumpled the front of your own car. The repair is $2,600.", amount: 2_600 }],
    covers: "car",
    why: "Liability only pays for the other side. Collision covers your own car.",
  },
  care,
  {
    season: 1,
    bills: [
      { title: "A pole in the parking lot", text: "You back into a pole and dent your bumper. Fixing it costs $380.", amount: 380 },
      { title: "Hail dents", text: "Spring hail leaves small dents on the hood. Fixing them costs $380.", amount: 380 },
    ],
    covers: null,
    why: "This repair costs less than even a $500 deductible, so there's nothing for insurance to pay.",
  },
  {
    season: 2,
    bills: [
      { title: "Appendix", text: "You wake up in terrible pain and go to the hospital. Surgery and two nights cost $28,000.", amount: 28_000 },
      { title: "Heat and a bad fall", text: "You faint in the heat, fall down the stairs and break your leg. The hospital bill is $31,000.", amount: 31_000 },
    ],
    covers: "health",
    why: "Health insurance pays most of a hospital bill. Your share stops at your plan's out-of-pocket maximum.",
  },
  {
    season: 3,
    bills: [
      { title: "A burst pipe", text: "A pipe bursts upstairs and ruins your bed, laptop and clothes, worth $2,600. Your landlord fixes the ceiling.", amount: 2_600 },
      { title: "Break-in", text: "Someone breaks in during a windstorm and takes your laptop, bike and coat, worth $2,400. Your landlord fixes the door.", amount: 2_400 },
    ],
    covers: "renters",
    why: "The landlord's insurance covers the building. Renters insurance covers your things.",
  },
];
