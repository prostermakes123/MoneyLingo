/** The second simulation in the investing unit: "Don't Panic". Ride a made-up market for 15 years. */

export const SAVED = 6_000;
/** Money that isn't for the ride: a safety net, and a course next year. */
export const EMERGENCY = 2_000;
export const COURSE = 1_500;
export const MONTHLY = 100;
/** What losing shifts costs, and what you need for a home. */
export const SHIFTS = 1_500;
export const HOME = 5_000;

/** A share of the whole market, every six months for 15 years. */
export const prices = [
  100, 108, 118, 130, 138, 142, 125, 108, 94, 90, 101, 115, 132, 141, 150, 146, 157, 168, 178, 186, 195, 204, 215, 220, 198, 176, 189, 204, 222, 236, 250,
];

export type FundId = "chips" | "star" | "market" | "snap";

/** `up` and `down` multiply the market's moves. `fee` is a percent a year. */
export const funds: Record<FundId, { name: string; about: string; fee: number; up: number; down: number; narrow?: true; why: string }> = {
  chips: {
    name: "Chip Makers Index Fund",
    about: "Follows an index of 12 computer chip companies.",
    fee: 0.08,
    up: 1.2,
    down: 1.5,
    narrow: true,
    why: "It's cheap, and it says “index,” but 12 companies in one business can all fall on the same bad news.",
  },
  star: { name: "Star Pickers Fund", about: "Experts pick from 600 companies. It beat the market last year!", fee: 1.2, up: 1, down: 1, why: "It's spread out, but 1.2% a year is a big bite, and last year's winners usually don't keep winning." },
  market: { name: "Whole Market Index Fund", about: "Holds a slice of 3,000 companies of every kind.", fee: 0.04, up: 1, down: 1, why: "It owns thousands of companies of every kind, and the fee on $1,000 is 40 cents a year." },
  snap: {
    name: "SnapSoda stock",
    about: "One company. Everyone at school drinks it.",
    fee: 0,
    up: 0.7,
    down: 1.5,
    narrow: true,
    why: "There's no fund fee, but it's one company. If SnapSoda stumbles, all your money stumbles with it.",
  },
};

/** What a choice does to your money. */
export type Act = "keep" | "borrow" | "sell" | "pause" | "back" | "sellSome" | "emergency" | "payday" | "chase" | "wait" | "leave" | "setAside" | "sellAll";
export type RideChoice = { act: Act; text: string; why: string; miss?: "stay" | "chase" | "need" };

export type RideStop = {
  /** How many half-years in. */
  at: number;
  from: string;
  headline: string;
  text: string;
  choices: RideChoice[];
  /** Used instead when you've sold and are waiting on the platform. */
  off?: RideChoice[];
};

const keep = (why: string): RideChoice => ({ act: "keep", text: `Stick to the plan and keep adding $${MONTHLY} a month`, why });

export const rideStops: RideStop[] = [
  {
    at: 3,
    from: "Market Buzz",
    headline: "STOCKS SOAR! Is everyone getting rich but you?",
    text: "Your cousin put $3,000 on a credit card to buy more, and says you should too.",
    choices: [
      { act: "borrow", text: "Put $3,000 on a card at 24% and buy more", why: "At 24%, the card costs far more than stocks usually earn. Your $100 a month goes to the card for almost four years.", miss: "chase" },
      keep("Good news is already in the price. Nobody knows what comes next, and your plan doesn't need to."),
      { act: "sell", text: "Sell everything, because it has to fall soon", why: "It keeps rising for another year. You get tired of waiting and buy back at a higher price.", miss: "stay" },
    ],
  },
  {
    at: 6,
    from: "Market Buzz",
    headline: "WORST SIX MONTHS IN YEARS. Experts fear more pain.",
    text: "The market is down 12% from its top.",
    choices: [
      { act: "pause", text: "Pause the $100 a month until things calm down", why: "By the time it feels calm, prices are back up. You miss buying shares while they're cheap.", miss: "stay" },
      { act: "sell", text: "Sell everything before it gets worse", why: "It does get worse. But you don't get back on until it feels safe, and by then the price is higher than when you sold.", miss: "stay" },
      keep("Drops of 10% or more are normal. Your $100 now buys more shares than it did last year."),
    ],
  },
  {
    at: 8,
    from: "Petra",
    headline: "I SOLD EVERYTHING. GET OUT NOW!!!",
    text: "The market is down 34% from its top. Every channel is showing red arrows.",
    choices: [
      { act: "sell", text: "Sell everything, like Petra", why: "Selling turns a drop on a screen into a real loss. You get back on when it feels safe, after most of the climb.", miss: "stay" },
      keep("You don't need this money for years. The same $100 now buys about half again as many shares as it did at the top."),
      { act: "pause", text: "Keep what you have, but stop adding", why: "You didn't sell, which helps. But you stopped buying just as shares got cheap.", miss: "stay" },
    ],
    off: [
      { act: "back", text: "Get back on now, while it's scary", why: "That's hard to do. Most people who sell wait for good news, and by then prices are higher." },
      { act: "keep", text: "Wait until it feels safe", why: "It will feel safe once prices have climbed. That's the trouble with waiting.", miss: "stay" },
    ],
  },
  {
    at: 9,
    from: "Your boss",
    headline: "Sorry, we have to cut your shifts for a while.",
    text: `You're $${SHIFTS.toLocaleString("en-US")} short on bills, and you can't add money for six months. The market just hit its lowest point.`,
    choices: [
      { act: "sellSome", text: "Sell $1,500 of your fund", why: "You had to sell at the lowest price of the whole ride. This is what emergency savings are for.", miss: "stay" },
      { act: "payday", text: "Take a payday loan", why: "The fees pile up. It takes two years of your $100 a month to get free.", miss: "chase" },
      { act: "emergency", text: "Use your emergency savings", why: "That's what it's for. Your shares stay put, and you didn't have to sell at the bottom." },
    ],
    off: [
      { act: "sellSome", text: "Use $1,500 of the cash you pulled out", why: "It covers the bills, but it's money that was meant to grow for years." },
      { act: "payday", text: "Take a payday loan", why: "The fees pile up. It takes two years of your $100 a month to get free.", miss: "chase" },
      { act: "emergency", text: "Use your emergency savings", why: "That's what it's for. The rest of your plan is untouched." },
    ],
  },
  {
    at: 12,
    from: "HotTipz",
    headline: "ROBO PETS IS UP 300%! Don't miss out AGAIN.",
    text: "One small company makes robot dogs. Your fund has been climbing back too, but nobody posts about that.",
    choices: [
      { act: "chase", text: "Move everything into Robo Pets", why: "People lose interest in robot dogs, and the stock falls 60%. You go back to your fund with what's left.", miss: "chase" },
      { act: "wait", text: "Stop adding, and wait for the next drop to buy", why: "The next big drop takes about six years. Even then, the price is higher than it is today.", miss: "stay" },
      keep("By the time a stock is famous for tripling, the people who tripled their money bought it long ago. Robo Pets falls 60% within a year."),
    ],
  },
  {
    at: 22,
    from: "Your partner",
    headline: "We found a place! We need $5,000 in about 18 months.",
    text: "The market just hit a new high. The rest of your money is for when you're much older.",
    choices: [
      { act: "leave", text: "Leave it all on the ride. It's been going up for years.", why: "The market falls about 18% before you need the money, so you sell shares at a low price to pay for the home.", miss: "need" },
      { act: "sellAll", text: "Sell everything to be safe", why: "The $5,000 is safe, but the rest had decades to grow. You buy back later at a higher price.", miss: "need" },
      { act: "setAside", text: "Move $5,000 to savings, and leave the rest", why: "The market falls before you move in, and your $5,000 isn't on the ride. The rest has years to recover." },
    ],
  },
];
