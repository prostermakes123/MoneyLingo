/** The simulation in the unit about life after high school: "Two Lives". Guide twins down two paths. Every school, award and number is made up. */

/** Hours the twins have for paperwork. */
export const HOURS = 10;
/** Scholarships to win to meet the goal. */
export const ENOUGH_AWARDS = 2_500;

export const YEARS = 4;
/** What family and a part-time job cover: Nora's each year, and Jude's for his one year. */
export const NORA_COVERS = 8_000;
export const JUDE_COVERS = 4_000;
/** What the state adds each year they're in school, if they fill out the FAFSA. */
export const STATE_GRANT = 1_000;

/** Made-up working lives. `LIVING` is a year of everything they spend. */
export const TAKE_HOME = 0.78;
export const LIVING = 27_000;
export const NURSE_PAY = 62_000;
/** Jude's pay goes up each year until Nora graduates. After that they both stay level, to keep the comparison simple. */
export const JUDE_RAISE = 2_000;
export const LAST_AGE = 40;

export type PaperId = "sweepstakes" | "fafsa" | "nurses" | "guaranteed" | "guild" | "volunteer" | "essay";

/** `award` is what a twin wins. */
export const papers: Record<PaperId, { name: string; about: string; hours: number; award?: { to: "nora" | "jude"; amount: number }; scam?: true; why: string }> = {
  sweepstakes: { name: "$50,000 Dream Scholarship", about: "Open to the whole country. 400,000 people entered last year, for one prize.", hours: 5, why: "Jude didn't win the Dream Scholarship. Neither did 400,000 other people." },
  nurses: { name: "County Nurses' Club award", about: "For future nurses. 11 people applied last year, and 4 won $1,500.", hours: 3, award: { to: "nora", amount: 1_500 }, why: "Nora wins $1,500 from the Nurses' Club." },
  guaranteed: { name: "Guaranteed Grant Finders", about: "“You've already been chosen!” Pay $75 to claim your money.", hours: 1, scam: true, why: "Guaranteed Grant Finders keeps the $75 and disappears. Real scholarships never charge you to claim them." },
  fafsa: { name: "The FAFSA, for both twins", about: "The free federal form. The state also uses it to give grants until the money runs out.", hours: 2, why: "The FAFSA gets each twin a $1,000 state grant for every year in school. It works for many trade programs too." },
  guild: { name: "Builders' Guild award", about: "For students in the trades. 6 people applied last year, and 3 won $1,000.", hours: 3, award: { to: "jude", amount: 1_000 }, why: "Jude wins $1,000 from the Builders' Guild." },
  essay: { name: "National essay contest", about: "A new five-page essay. 9,000 people entered last year, and 10 won $2,000.", hours: 4, why: "Nora's essay was good, but 9,000 people entered the contest." },
  volunteer: { name: "Hospital volunteers' award", about: "Nora can reuse an essay. 9 people applied last year, and 4 won $1,000.", hours: 2, award: { to: "nora", amount: 1_000 }, why: "Nora wins $1,000 from the hospital volunteers." },
};

export type CollegeId = "riverton" | "lakeside" | "clair";

/** Nora's offers, for one year. Only `gifts` lower the price. */
export const colleges: Record<CollegeId, { name: string; cost: number; gifts: [string, number][]; other: [string, number][]; why: string }> = {
  riverton: { name: "Riverton State", cost: 27_000, gifts: [["Grant", 6_000]], other: [["Work-study", 3_000], ["Loans", 7_000]], why: "It has the lowest full price, but only $6,000 is a gift." },
  lakeside: { name: "Lakeside University", cost: 45_000, gifts: [["Grant", 14_000]], other: [["Loans", 20_000]], why: "It has the biggest package, but $20,000 of it is loans she'd pay back." },
  clair: { name: "St. Clair College", cost: 46_000, gifts: [["Grant", 17_000], ["Scholarship", 13_000]], other: [], why: "It has the highest full price, but all $30,000 is a gift." },
};

export type ProgramId = "fast" | "community" | "evergreen";

/** Jude's programs. Each takes a year. `pay` is what he'd really start at. */
export const programs: Record<ProgramId, { name: string; cost: number; pay: number; facts: string[]; why: string }> = {
  fast: {
    name: "FastTrack Tech",
    cost: 19_000,
    pay: 36_000,
    facts: ["“Graduates earn up to $95,000!”", "Not accredited", "Share who finish: “We can tell you after you sign.”"],
    why: "“Up to” is one person's story, and the school hides who finishes. Employers don't know it, so he starts at $36,000.",
  },
  evergreen: {
    name: "Evergreen Institute",
    cost: 16_000,
    pay: 47_000,
    facts: ["Typical starting pay nearby: $47,000", "Accredited", "Share who finish: 71%"],
    why: "It's a real school, but it costs $8,000 more for $1,000 more a year. That takes about eight years to pay off.",
  },
  community: {
    name: "Pennywood Community College",
    cost: 8_000,
    pay: 46_000,
    facts: ["Typical starting pay nearby: $46,000", "Accredited", "Share who finish: 78%"],
    why: "It's accredited, most students finish, and it costs half as much as Evergreen for nearly the same pay.",
  },
};

export type LenderId = "private" | "federal";

export const lenders: Record<LenderId, { name: string; rate: number; facts: string; why: string }> = {
  private: {
    name: "SwiftLend",
    rate: 9.5,
    facts: "“Rates from 5.9%!” The rate can change. Needs a cosigner. Payments stay the same if you lose your job.",
    why: "“From 5.9%” is for the best credit, and Nora's rate ends up at 9.5%. Federal loans usually come first: the rate is fixed, and payments can go down if her income does.",
  },
  federal: {
    name: "Federal student loan",
    rate: 6.5,
    facts: "Fixed at 6.5%. No cosigner. Payments can be based on your income.",
    why: "A federal loan has a fixed rate and more help if money gets tight.",
  },
};
