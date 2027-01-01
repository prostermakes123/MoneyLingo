import type { Choice } from "./desk";

/** The first simulation in the investing unit: "Open the Market". Run a small exchange for four mornings. Every company is made up. */

/** How many mornings can go wrong and still pass, for the news and for the price. */
export const SPARE = 1;

/** For a buyer, `limit` is the most they'll pay. For a seller, it's the least they'll take. */
export type Order = { limit: number; shares: number };

export type Morning = {
  day: string;
  name: string;
  ticker: string;
  about: string;
  /** What changes hands. */
  unit: "shares" | "bonds";
  /** The price yesterday, where the slider starts. */
  last: number;
  min: number;
  max: number;
  step: number;
  news: string;
  /** Which way the price opens, and why. */
  opens: "higher" | "lower";
  why: string;
  buyers: Order[];
  sellers: Order[];
  ask: { goal: "order" | "stock" | "bond" | "saving"; who: string; text: string; choices: Choice[] };
};

export const mornings: Morning[] = [
  {
    day: "Tuesday",
    name: "Maple Bikes",
    ticker: "MAPL",
    about: "Makes bikes",
    unit: "shares",
    last: 50,
    min: 45,
    max: 60,
    step: 1,
    news: "Surprise! Three big cities picked Maple to build their bike-share bikes. Nobody saw it coming.",
    opens: "higher",
    why: "Investors now expect more profit, so more people want to buy than sell at yesterday's price.",
    buyers: [{ limit: 57, shares: 30 }, { limit: 55, shares: 20 }, { limit: 54, shares: 20 }, { limit: 52, shares: 40 }, { limit: 50, shares: 30 }],
    sellers: [{ limit: 49, shares: 20 }, { limit: 52, shares: 20 }, { limit: 54, shares: 30 }, { limit: 56, shares: 40 }, { limit: 58, shares: 20 }],
    ask: {
      goal: "order",
      who: "Priya",
      text: "“I put in a limit order to buy Maple at $52, and it opened at $54. Did I get my shares?”",
      choices: [
        { text: "Yes, at $54. An order always goes through.", why: "That's a market order, which takes the best price right away. A limit order to buy never pays more than its limit." },
        { text: "Not yet. The order waits unless the price comes down to $52.", why: "A limit order only trades at your price or better. The trade-off is that it may never happen.", best: true },
        { text: "Yes, at $52. Someone has to sell at that price.", why: "Nobody has to sell. At $54, sellers can do better than $52." },
      ],
    },
  },
  {
    day: "Wednesday",
    name: "Comet Shoes",
    ticker: "CMET",
    about: "Makes running shoes",
    unit: "shares",
    last: 40,
    min: 30,
    max: 45,
    step: 1,
    news: "Comet reports a record profit of $3 a share. Most investors were counting on $4.",
    opens: "lower",
    why: "A record sounds good, but yesterday's price already counted on $4. Falling short lets investors down.",
    buyers: [{ limit: 39, shares: 10 }, { limit: 37, shares: 30 }, { limit: 36, shares: 20 }, { limit: 35, shares: 30 }, { limit: 33, shares: 40 }],
    sellers: [{ limit: 33, shares: 20 }, { limit: 35, shares: 20 }, { limit: 36, shares: 20 }, { limit: 38, shares: 30 }, { limit: 40, shares: 40 }],
    ask: {
      goal: "stock",
      who: "Marco",
      text: "“Comet pays owners a dividend of $1.80 a year for each share. If I buy at $36, what's my dividend yield?”",
      choices: [
        { text: "5%", why: "Divide the yearly dividend by the price: $1.80 ÷ $36 is 5%. The company can cut it at any time.", best: true },
        { text: "20%", why: "That's $36 ÷ $1.80, which is upside down. Divide the dividend by the price to get 5%." },
        { text: "1.8%", why: "The dividend is $1.80, not 1.8%. Divide it by the $36 price to get 5%." },
      ],
    },
  },
  {
    day: "Thursday",
    name: "Pennywood town bond",
    ticker: "TOWN",
    about: "Pays 4% a year on $1,000, with five years to go",
    unit: "bonds",
    last: 1_000,
    min: 860,
    max: 1_010,
    step: 10,
    news: "Interest rates jumped overnight. New bonds just as safe as this one now pay 6%.",
    opens: "lower",
    why: "Why pay full price for 4% when new bonds pay 6%? Older bonds have to get cheaper to find a buyer.",
    buyers: [{ limit: 950, shares: 4 }, { limit: 930, shares: 5 }, { limit: 920, shares: 6 }, { limit: 900, shares: 8 }, { limit: 880, shares: 10 }],
    sellers: [{ limit: 890, shares: 3 }, { limit: 910, shares: 4 }, { limit: 920, shares: 8 }, { limit: 960, shares: 6 }, { limit: 1_000, shares: 9 }],
    ask: {
      goal: "bond",
      who: "Mrs. Okafor",
      text: "“I paid $1,000 for one of these. If I keep it until it matures in five years, what do I get back?”",
      choices: [
        { text: "$920, because that's today's price", why: "Today's price only matters if she sells early. At maturity, the town owes her the full $1,000." },
        { text: "A share of the town's profits", why: "Owners share profits, and she's a lender. The town owes her interest and her $1,000." },
        { text: "$1,000, plus $40 each year until then", why: "She's a lender. As long as the town doesn't default, she gets her interest and her $1,000, whatever the price does.", best: true },
      ],
    },
  },
  {
    day: "Friday",
    name: "Fizzy Farms",
    ticker: "FIZZ",
    about: "Makes soda, and hasn't made a profit yet",
    unit: "shares",
    last: 20,
    min: 18,
    max: 38,
    step: 1,
    news: "An online star posts: “FIZZ is going to the moon! Everyone's buying!” The company has announced nothing.",
    opens: "higher",
    why: "Nothing changed at the company, but excitement brings in buyers. In the short run, moods move prices too.",
    buyers: [{ limit: 34, shares: 40 }, { limit: 31, shares: 30 }, { limit: 29, shares: 50 }, { limit: 26, shares: 40 }, { limit: 22, shares: 30 }],
    sellers: [{ limit: 20, shares: 20 }, { limit: 24, shares: 30 }, { limit: 27, shares: 30 }, { limit: 29, shares: 40 }, { limit: 33, shares: 50 }],
    ask: {
      goal: "saving",
      who: "Dev",
      text: "“I have $900 for the deposit on an apartment in three months. Should I put it into FIZZ and double it?”",
      choices: [
        { text: "Put in half, so the risk is smaller", why: "Losing half of $450 would still cost Dev the apartment. Money needed in three months belongs in savings." },
        { text: "Keep it in savings, where it will be there in three months", why: "Money needed soon can't wait out a drop. A week later the excitement fades, and FIZZ is back at $21.", best: true },
        { text: "Buy now and sell the day before the deposit is due", why: "The price could be anything that day. A week later the excitement fades, and FIZZ is back at $21." },
      ],
    },
  },
];
