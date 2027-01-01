/** The simulation about credit records: "Credit Climb". Your height on a wall is your credit score, and every hold is a choice. */

/** The card's limit, what you charged, and what you can pay before the statement closes. */
export const LIMIT = 500;
export const CHARGED = 380;
export const SPARE = 270;
/** The first score, after six months with one card. */
export const FIRST = 650;
/** What two mistakes on your report take off. */
export const ROCKFALL = 70;
/** The ledges. Landlords and lenders pick their own numbers in real life. */
export const TOP_LEDGE = 700;
export const MID_LEDGE = 640;

export type Mark = "start" | "balance" | "pay" | "report" | "steady" | "cosign";

export type Hold = {
  /** Fits on the wall. */
  name: string;
  about: string;
  /** How far it moves you. */
  move: number;
  /** The goal it breaks. */
  miss?: Mark;
  why: string;
};

/** A pitch of the climb. `holds` go left, middle, right. The card and report pitches have their own play. */
export type Pitch = { id: "first" | "card" | "due" | "store" | "report" | "fix" | "old" | "friend"; when: string; title: string; text: string; holds: Hold[] };

export const pitches: Pitch[] = [
  {
    id: "first",
    when: "The bottom of the wall",
    title: "Grab your first hold",
    text: "You're 18 and you've never borrowed, so you have no credit score. How do you start one?",
    holds: [
      {
        name: "Three cards",
        about: "Apply for three cards this week. Each one comes with a free T-shirt.",
        move: -30,
        miss: "start",
        why: "Three applications in a week and three new accounts make you look risky. That's three bills to remember, too.",
      },
      {
        name: "Secured card",
        about: `Put down a $${LIMIT} deposit, and get one card with a $${LIMIT} limit. You get the deposit back when you close the card and owe nothing.`,
        move: 0,
        why: "One small card is enough to start a record. Six months later, you have your first score.",
      },
      {
        name: "Fresh file",
        about: "Pay a website $300 for a “brand-new credit number” that comes with a great score.",
        move: -20,
        miss: "start",
        why: "That's a scam, and using a made-up number to borrow is a crime. You lose $300 and some time, and then start over with one secured card.",
      },
    ],
  },
  {
    id: "card",
    when: "Month 7",
    title: "How much will the bank report?",
    text: `Your card has a $${LIMIT} limit, and you charged $${CHARGED} for a laptop repair. Your statement closes tomorrow. The balance left then is what usually goes on your credit report. You can spare up to $${SPARE} today. Slide to pay, and watch yourself on the wall.`,
    holds: [],
  },
  {
    id: "due",
    when: "Month 8",
    title: "The bill is due during finals",
    text: "Your statement is here, and payment is due in three weeks. That's right in the middle of finals. You'll have the money by then. Which hold do you trust?",
    holds: [
      {
        name: "Autopay: all",
        about: "The bank pays the full statement balance from your checking account on the due date.",
        move: 30,
        why: "It's paid on time and in full, with no interest. You only need to keep enough in checking.",
      },
      {
        name: "My memory",
        about: "You've never missed a bill. You'll pay it when finals are over.",
        move: -90,
        miss: "pay",
        why: "Finals ran long, and you paid 35 days late. Payment history counts the most, so one late mark is a big fall. You turn on autopay after that.",
      },
      {
        name: "Autopay: least",
        about: "The bank pays only the smallest amount allowed. You'll deal with the rest later.",
        move: 10,
        miss: "pay",
        why: "You're on time, so your record is safe. But the rest of the balance is charged interest every month. Autopay can cover the full balance instead.",
      },
    ],
  },
  {
    id: "store",
    when: "Month 11",
    title: "“Save 20% today!”",
    text: "You're buying $60 shoes. The cashier says you can save $12 if you open a store card right now.",
    holds: [
      {
        name: "Open it",
        about: "Save $12 today. The store card's APR is 31%.",
        move: -15,
        miss: "steady",
        why: "You saved $12, but the application and the new account pull your score down for a while. Now you have another bill with a high rate.",
      },
      {
        name: "Shop around",
        about: "Apply for cards at three stores, and use the best one.",
        move: -30,
        miss: "steady",
        why: "Each application is a hard inquiry. Several card applications close together look risky.",
      },
      {
        name: "No thanks",
        about: "Pay $60 with the money you planned to spend.",
        move: 10,
        why: "Another month passes with no new accounts or applications. Time is doing the climbing for you.",
      },
    ],
  },
  {
    id: "report",
    when: "Month 14",
    title: "Rockfall! Check your report",
    text: "Your score just dropped, and you don't know why. You get your free report from AnnualCreditReport.com. Mark every line that's wrong. Your own notes are below.",
    holds: [],
  },
  {
    id: "fix",
    when: "Month 14",
    title: "How do you get it fixed?",
    text: "You have your list of what's wrong. Now what?",
    holds: [
      {
        name: "Hire a fixer",
        about: "Pay $400 to a company that promises to erase anything bad from your report.",
        move: 0,
        miss: "report",
        why: "You paid $400, and nothing changed. No one can erase true information, and you can dispute mistakes yourself for free.",
      },
      {
        name: "File a dispute",
        about: "Tell the credit bureau and the companies that reported it. Send your proof.",
        move: 0,
        why: "It's free, and the bureau generally has 30 days to look into it.",
      },
      {
        name: "Wait it out",
        about: "Old marks drop off your report by themselves one day.",
        move: 0,
        miss: "report",
        why: "Most negative marks stay for seven years. That's a long wait for something that isn't even true.",
      },
    ],
  },
  {
    id: "old",
    when: "Month 20",
    title: "Your first card feels small",
    text: "You mostly pay with debit now. Your first card still has no yearly fee. What do you do with it?",
    holds: [
      {
        name: "Keep it alive",
        about: "Put one $12 subscription on it, and let autopay cover the full balance.",
        move: 15,
        why: "Your oldest account keeps getting older, and it gets an on-time payment every month.",
      },
      {
        name: "Close it",
        about: "One less card to think about.",
        move: -25,
        miss: "steady",
        why: "Closing it takes away its limit, so anything you owe uses a bigger share of what's left. Later, you lose its age too. With no yearly fee, there was no rush.",
      },
      {
        name: "Shrink it",
        about: "Ask the bank to cut your limit to $100, so you can't overspend.",
        move: -10,
        miss: "steady",
        why: "With a $100 limit, even a $40 balance is 40% of it. If you worry about overspending, a low-balance habit or a spending alert works without that.",
      },
    ],
  },
  {
    id: "friend",
    when: "Month 24",
    title: "Marco needs a favor",
    text: "Your friend Marco wants a $3,000 loan, and the bank says no. He asks you for help.",
    holds: [
      {
        name: "Cosign",
        about: "Sign his loan with him. He promises to make every payment.",
        move: -80,
        miss: "cosign",
        why: "Marco lost his job and missed two payments. You signed, so the late marks are yours too, and the bank wants the money from you.",
      },
      {
        name: "Lend your card",
        about: "Give him your card for a month. He'll pay you back.",
        move: -50,
        miss: "cosign",
        why: "He ran it almost to the limit. You let him use it, so the balance is yours to pay, and it's on your report.",
      },
      {
        name: "Help him start",
        about: "Say no to signing. Show him how a secured card works, and go with him to a credit union.",
        move: 15,
        why: "He gets a start of his own, and your record stays in your hands.",
      },
    ],
  },
];

export type LineId = "card" | "address" | "late" | "phone" | "checks" | "missed";

/** The report. `wrong` lines are mistakes, and the rest are true even when they look bad. */
export const report: Record<LineId, { name: string; about: string; wrong?: true; why: string }> = {
  card: { name: "First card", about: `Opened 14 months ago. Limit: $${LIMIT}.`, why: "That's your first card, and the details are right." },
  address: { name: "Old address", about: "31 Mill Road", why: "You used to live there. An old address isn't a mistake." },
  late: { name: "First card, month 12", about: "Payment 30 days late.", wrong: true, why: "Your bank record shows you paid on time." },
  phone: { name: "QuickTel phone account", about: "$240 in collections.", wrong: true, why: "You've never had a QuickTel account." },
  checks: { name: "Who has checked", about: "The banks and stores where you applied.", why: "You did apply, so those checks are real." },
  missed: { name: "First card, month 8", about: "Payment 30 days late.", why: "It hurts, but it's true. You did pay late during finals." },
};

/** Your own records, to check the report against. */
export const records = [
  "Lived at 31 Mill Road until last year",
  "Month 12: autopay covered the card on the due date",
  "Phone plan: always with Bluebird Mobile, never late",
];
/** Only if you trusted your memory. */
export const lateRecord = "Month 8: paid the card 35 days late, after finals";

/** What the same $8,000, four-year car loan costs from each ledge. And what the landlord asks for. All made up. */
export const CAR = 8_000;
export const CAR_YEARS = 4;
export const ledges = [
  { from: TOP_LEDGE, name: "Top ledge", rate: 7, apartment: "one month's rent as a deposit" },
  { from: MID_LEDGE, name: "Middle ledge", rate: 12, apartment: "two months' rent as a deposit" },
  { from: 0, name: "The ground", rate: 19, apartment: "only with a cosigner" },
];
