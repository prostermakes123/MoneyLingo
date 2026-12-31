/** The Unit 2 simulation after Lessons 21 to 30: "The Missing $83". Match charges to clues, then find the thief. */

export const START = 240;
export const EXPECTED = 287;
export const ACTUAL = 204;
export const MISSING = EXPECTED - ACTUAL;

export type ClueId = "pay" | "pizza" | "tickets" | "atm" | "burger" | "trial" | "text" | "volt";

export const clues: Record<ClueId, { title: string; kind: "receipt" | "ticket" | "message" | "letter"; lines: string[] }> = {
  pay: {
    title: "Note from Dana, café manager",
    kind: "letter",
    lines: ["Your $160 went in on Friday the 10th.", "I used the routing number and account number from your direct deposit form. That's all I have on file."],
  },
  pizza: { title: "Nonna's Pizza receipt", kind: "receipt", lines: ["Mon 13", "2 pizzas: $22", "Paid with Ravi's card, picked up by Kai"] },
  tickets: {
    title: "Two movie tickets",
    kind: "ticket",
    lines: ["Cinema 8, Tue 14, 8:00 to 10:20 pm", "2 seats: $24", "Ravi wrote: “Kai sat next to me the whole time. His phone was at home.”"],
  },
  atm: { title: "Slip from the street fair ATM", kind: "receipt", lines: ["Wed 15, 1:30 pm", "Cash: $40", "Machine owner's fee: $4", "Your own bank may charge you too."] },
  burger: { title: "Moon Burger receipt", kind: "receipt", lines: ["Thu 16", "3 meals: $27", "Shows on statements as MBQ Holdings"] },
  trial: { title: "Email from FitTrack", kind: "message", lines: ["Your free trial ends on the 16th.", "After that, it's $12 a month until you cancel."] },
  text: {
    title: "Text from “River Bank Security”",
    kind: "message",
    lines: ["From 555-0142, Tue 14, 6:40 pm", "“Your card is locked! Reply with your card number and security code to unlock it.”", "Ravi replied with both."],
  },
  volt: {
    title: "Reply from Volt Games",
    kind: "message",
    lines: ["Both orders were placed online with a card number and security code.", "The first was on Tue 14 at 9:12 pm.", "The buyer's phone number is 555-0142."],
  },
};

/** Clues you have from the start. */
export const firstClues: ClueId[] = ["pay", "pizza", "tickets", "atm", "burger", "trial"];
/** These arrive when you look for the thief, and go at the top of the board. */
export const lateClues: ClueId[] = ["volt", "text"];

export type LineId = "wages" | "pizzas" | "cinema" | "test" | "big" | "cash" | "network" | "mbq" | "app";

/** The statement. `clue` is what explains a line, or null when nothing does. */
export const statement: Record<LineId, { day: string; name: string; amount: number; clue: ClueId | null }> = {
  wages: { day: "Fri 10", name: "CORNER CAFE PAY", amount: 160, clue: "pay" },
  pizzas: { day: "Mon 13", name: "NONNAS PIZZA", amount: -22, clue: "pizza" },
  cinema: { day: "Tue 14", name: "CINEMA 8", amount: -24, clue: "tickets" },
  test: { day: "Tue 14", name: "VOLT GAMES ONLINE", amount: -1, clue: null },
  big: { day: "Wed 15", name: "VOLT GAMES ONLINE", amount: -63, clue: null },
  cash: { day: "Wed 15", name: "ATM STREET FAIR", amount: -44, clue: "atm" },
  network: { day: "Wed 15", name: "OUT OF NETWORK FEE", amount: -3, clue: "atm" },
  mbq: { day: "Thu 16", name: "MBQ HOLDINGS", amount: -27, clue: "burger" },
  app: { day: "Thu 16", name: "FITTRACK", amount: -12, clue: "trial" },
};

export type AmountId = "pizza" | "movies" | "cash" | "machine" | "bank" | "burgers" | "app" | "test" | "big";

/** Everything Ravi paid for that week. `missed` marks what he left out of his own math. */
export const amounts: Record<AmountId, { name: string; amount: number; missed?: true }> = {
  pizza: { name: "Pizza", amount: 22 },
  movies: { name: "Movie tickets", amount: 24 },
  test: { name: "Volt Games, first charge", amount: 1, missed: true },
  big: { name: "Volt Games, second charge", amount: 63, missed: true },
  cash: { name: "Cash from the ATM", amount: 40 },
  machine: { name: "ATM owner's fee", amount: 4, missed: true },
  bank: { name: "Ravi's bank's ATM fee", amount: 3, missed: true },
  burgers: { name: "Burgers", amount: 27 },
  app: { name: "FitTrack", amount: 12, missed: true },
};

export type SuspectId = "kai" | "fair" | "dana" | "texter";

/** `clues` holds every clue that settles a suspect, one way or the other. */
export const suspects: Record<SuspectId, { name: string; why: string; clues: ClueId[]; settled: string }> = {
  kai: {
    name: "Kai, Ravi's brother",
    why: "He borrowed the card on Monday.",
    clues: ["tickets"],
    settled: "Kai was at the movies without his phone when the first fake order was placed.",
  },
  fair: {
    name: "A skimmer on the fair's ATM",
    why: "It could have copied the card.",
    clues: ["atm"],
    settled: "Ravi used that ATM on Wednesday. The first fake order was on Tuesday.",
  },
  dana: {
    name: "Dana, the café manager",
    why: "She has Ravi's bank numbers.",
    clues: ["pay"],
    settled: "Dana only has his routing and account numbers. The thief used his card number and security code.",
  },
  texter: {
    name: "Whoever sent the “River Bank Security” text",
    why: "Ravi answered it on Tuesday.",
    clues: ["volt", "text"],
    settled: "The text and the fake orders came from the same phone number, 555-0142. A real bank never texts you for your security code.",
  },
};
export const THIEF: SuspectId = "texter";

export type Advice = { title: string; text: string; choices: { text: string; outcome: string; best?: true }[] };

export const advice: Record<"hold" | "act", Advice> = {
  hold: {
    title: "Wait, another $100?",
    text: `Ravi sends a screenshot from his bank's app: “Balance $${ACTUAL}. Pending: Pump & Go gas station, $100. I only bought $18 of gas! Is this the thief again?”`,
    choices: [
      { text: "Yes, report the gas station too", outcome: "It isn't theft. The station set aside $100 before it knew the total. The real $18 will replace the hold." },
      {
        text: `No, it's a hold. Until it's released, he has $${ACTUAL - 100} to spend`,
        outcome: `Right. The $18 will replace the hold in a few days. Until then his available balance is $${ACTUAL - 100}.`,
        best: true,
      },
      { text: `No, ignore it. He still has $${ACTUAL} to spend`, outcome: `It isn't theft, but the hold still counts. Until it's released, his available balance is only $${ACTUAL - 100}, and a bigger purchase could be declined.` },
    ],
  },
  act: {
    title: "What should Ravi do now?",
    text: "It's Thursday night, and Ravi has just seen the two Volt Games charges. The thief still has his card number.",
    choices: [
      { text: "Text 555-0142 and demand the money back", outcome: "The thief won't pay him back, and now knows the number still gets answers. The card is still open." },
      { text: "Wait for next month's statement, in case there are more", outcome: "Waiting gives the thief time to spend more, and Ravi could end up responsible for more of the loss." },
      {
        text: "Lock the card in the app and report both charges to his bank tonight",
        outcome: "The card is locked, and the bank starts a dispute. Because Ravi reported it right away, his bank returns the $64 and sends a new card.",
        best: true,
      },
      { text: "Change his PIN and keep using the card", outcome: "The thief never needed the PIN. The card number and security code still work online." },
    ],
  },
};
