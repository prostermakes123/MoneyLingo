/** Costs are negative. `later` is a bill that shows up about nine days on. */
export type Choice = {
  text: string;
  cash?: number;
  toSavings?: number;
  card?: number;
  fun?: number;
  later?: { name: string; amount: number };
  outcome: string;
};
export type MonthEvent = { title: string; text: string; choices: Choice[] };

export const payday: MonthEvent = {
  title: "It's payday",
  text: "Your $1,600 paycheck lands in checking. Rent, groceries and other bills are on the way. How much do you move to savings first?",
  choices: [
    { text: "Move $150 to savings", toSavings: 150, outcome: "You paid yourself first. If checking runs out, savings will cover the gap." },
    { text: "Move $50 to savings", toSavings: 50, outcome: "It's a start, and you keep more in checking for the bills." },
    { text: "Leave it all in checking", outcome: "You have $1,600 to spend, or so it seems. The bills haven't come yet." },
  ],
};

/** Each game uses eight of these, in a random order. */
export const events: MonthEvent[] = [
  {
    title: "Your tire looks flat",
    text: "The shop says it has a slow leak. It could go any day.",
    choices: [
      { text: "Fix it now for $60", cash: -60, outcome: "It isn't fun to pay for, but the leak is gone." },
      { text: "Keep driving and add air", later: { name: "Blown tire and tow", amount: 190 }, outcome: "You saved $60 today. The leak is still there." },
    ],
  },
  {
    title: "Your best friend's birthday",
    text: "Everyone is going out for dinner on Friday.",
    choices: [
      { text: "Dinner and a gift, $75", cash: -75, fun: 2, outcome: "It was a great night, and an expensive one." },
      { text: "Skip dinner and meet for dessert, $15", cash: -15, fun: 1, outcome: "You were there for the cake, and your friend was happy you came." },
      { text: "Say you're busy", fun: -1, outcome: "You saved money, but you missed out." },
    ],
  },
  {
    title: "Sneakers, 40% off",
    text: "They were $120 and now they're $72, today only. Yours still work fine.",
    choices: [
      { text: "Buy them for $72", cash: -72, fun: 1, outcome: "They look good. You didn't save $48, though. You spent $72." },
      { text: "Wait a day and see if you still want them", outcome: "The next day you'd nearly forgotten about them." },
      { text: "Put them on your credit card", card: 72, fun: 1, outcome: "Nothing left your checking account today, but you owe $72." },
    ],
  },
  {
    title: "An extra shift",
    text: "Your manager needs someone on Saturday. It pays $85 after taxes.",
    choices: [
      { text: "Take it", cash: 85, fun: -1, outcome: "You're tired, and $85 richer." },
      { text: "Keep your day off", fun: 1, outcome: "You rested and saw friends. The opportunity cost was $85." },
    ],
  },
  {
    title: "Your phone screen cracks",
    text: "It still works, but there's glass coming off one corner.",
    choices: [
      { text: "Repair it for $90", cash: -90, outcome: "It's as good as new." },
      { text: "Put a $10 screen cover over it", cash: -10, fun: -1, outcome: "It's ugly, but it's safe to use and it buys you time." },
      { text: "Get a new phone on the credit card, $400", card: 400, fun: 2, outcome: "It's a lovely phone. You now owe $400 on the card." },
    ],
  },
  {
    title: "A text from your \"bank\"",
    text: "\"Your account is locked. Tap here and enter your PIN within 10 minutes.\"",
    choices: [
      { text: "Tap the link and enter your PIN", cash: -120, fun: -1, outcome: "It was a scam. The thief took out $120 before you called the bank. Report it fast, because your bank may be able to return it, but not this month." },
      { text: "Open the bank's own app to check", outcome: "Your account was fine. You deleted the text." },
    ],
  },
  {
    title: "Concert tickets",
    text: "A band you love is coming to town.",
    choices: [
      { text: "Floor tickets, $140", cash: -140, fun: 3, outcome: "It was unforgettable. So is the hole in your budget." },
      { text: "Seats at the back, $50", cash: -50, fun: 2, outcome: "You could still hear every word." },
      { text: "Listen at home", outcome: "You turned it up loud, and it was free." },
    ],
  },
  {
    title: "A sore tooth",
    text: "It hurts when you drink something cold.",
    choices: [
      { text: "See the dentist now, $80", cash: -80, outcome: "It was a small cavity, and it's fixed." },
      { text: "Wait and hope it stops", fun: -1, later: { name: "Emergency dentist visit", amount: 230 }, outcome: "It feels a little better today. Teeth don't heal themselves, though." },
    ],
  },
  {
    title: "Too tired to cook",
    text: "It's been a long week, and delivery sounds perfect.",
    choices: [
      { text: "Order delivery all weekend, $65", cash: -65, fun: 1, outcome: "It was delicious. Fees and tips were $18 of it." },
      { text: "One pizza, $16", cash: -16, fun: 1, outcome: "It fed you for two nights." },
      { text: "Eat what's in the fridge", outcome: "Eggs and toast for dinner. It did the job." },
    ],
  },
  {
    title: "A free trial is ending",
    text: "You signed up for a fitness app and haven't opened it in weeks.",
    choices: [
      { text: "Cancel it now", outcome: "It took two minutes, and it saved you $40." },
      { text: "Deal with it later", later: { name: "Fitness app, yearly plan", amount: 40 }, outcome: "You'll get to it. Probably." },
    ],
  },
  {
    title: "You find an old game console",
    text: "It's in the closet. Someone online would pay $70 for it.",
    choices: [
      { text: "Sell it for $70", cash: 70, outcome: "You met the buyer in a busy public place and got paid in cash." },
      { text: "Plug it in and play", fun: 1, outcome: "It still works, and that was your evening." },
    ],
  },
  {
    title: "Your roommate is short",
    text: "They ask to borrow $60 until next month.",
    choices: [
      { text: "Lend the $60", cash: -60, fun: 1, outcome: "They're grateful. You won't see it again this month." },
      { text: "Offer to share your groceries instead", cash: -15, fun: 1, outcome: "It helped, and it cost you far less." },
      { text: "Say you can't this month", outcome: "It was an awkward talk, but they understood." },
    ],
  },
];
