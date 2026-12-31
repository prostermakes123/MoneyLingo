import { z } from "zod";
import {
  type HomeId,
  homes,
  type ItemId,
  items,
  type JobId,
  jobs,
  oddJobs,
  type PlaceId,
  places,
  type TownChoice,
  townEvents,
} from "@/content/town";
import { dollars } from "./finance";

export const LAST_DAY = 30;
export const RENT_DAY = 28;
const EVENT_DAYS = [6, 10, 16, 21, 25];
const FRIDGE = 10;
const BUS = 5;
const TAKEOUT = 16;
const TAX = 0.1;
export const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const kinds = ["Home and phone", "Food", "Getting to work", "Fun", "Everything else"] as const;
type Kind = (typeof kinds)[number];

const keys = <K extends string>(record: Record<K, unknown>) => z.enum(Object.keys(record) as [K, ...K[]]);
const count = z.number().int().nonnegative();

/** Everything about one student's town. It's read back from the browser, so it's checked first. */
export const townSchema = z.object({
  seed: count,
  month: z.number().int().positive(),
  day: z.number().int().min(1).max(LAST_DAY),
  cash: count,
  /** What your cousin has covered for you. It's paid back from the next money that comes in. */
  owed: count,
  /** Days of meals at home. */
  food: count.max(FRIDGE),
  mood: count.max(10),
  /** Shifts worked since the last paycheck. */
  shifts: count,
  job: keys<JobId>(jobs).nullable(),
  home: keys<HomeId>(homes).nullable(),
  items: z.array(keys<ItemId>(items)),
  at: keys<PlaceId>(places),
  /** You get one errand or outing a day. */
  busy: z.boolean(),
  later: z.array(z.object({ day: count, name: z.string(), amount: z.number() })),
  deck: z.array(keys<string>(townEvents)),
  event: keys<string>(townEvents).nullable(),
  news: z.array(z.string()),
  slip: z.object({ hours: count, wage: count, gross: count, tax: count, net: count }).nullable(),
  /** Bills were paid this morning, so the news is worth stopping for. */
  stop: z.boolean(),
  spent: z.record(z.enum(kinds), count),
  over: z.boolean(),
});
export type Town = z.infer<typeof townSchema>;

/** The same number from 0 to 1 every time for one seed and day, so reloading can't change your luck. */
function roll(seed: number, day: number) {
  let x = Math.imul(seed ^ Math.imul(day, 0x9e3779b1), 0x85ebca6b);
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
  return ((x ^ (x >>> 16)) >>> 0) / 2 ** 32;
}

const noSpending = () => Object.fromEntries(kinds.map((kind) => [kind, 0])) as Record<Kind, number>;
const shuffled = (seed: number) =>
  Object.keys(townEvents)
    .map((id, i) => ({ id, order: roll(seed, 100 + i) }))
    .sort((a, b) => a.order - b.order)
    .map(({ id }) => id);

export const newTown = (seed: number): Town => ({
  seed,
  month: 1,
  day: 1,
  cash: 150,
  owed: 0,
  food: 2,
  mood: 6,
  shifts: 0,
  job: null,
  home: null,
  items: [],
  at: "park",
  busy: false,
  later: [],
  deck: shuffled(seed),
  event: null,
  news: ["You just moved to town with $150. Find a job and a place to live."],
  slip: null,
  stop: false,
  spent: noSpending(),
  over: false,
});

/** Same job, home, belongings and money, with a new set of surprises. On day 1 you can switch job or home. */
export const nextMonth = (town: Town): Town => ({
  ...town,
  seed: town.seed + 1,
  month: town.month + 1,
  day: 1,
  busy: false,
  later: [],
  deck: shuffled(town.seed + 1),
  news: ["A new month. Today you can switch jobs or move if you want to."],
  slip: null,
  stop: false,
  spent: noSpending(),
  over: false,
});

const weekday = (day: number) => (day - 1) % 7;
export const worksToday = ({ job, day }: Town) => job !== null && jobs[job].days.some((d) => d === weekday(day));
const feel = (town: Town, change: number) => {
  town.mood = Math.min(10, Math.max(0, town.mood + change));
};

/** Takes the money, and says so when your cousin has to cover some of it. */
function pay(town: Town, amount: number, kind: Kind): string {
  const cash = Math.min(town.cash, amount);
  town.cash -= cash;
  town.owed += amount - cash;
  town.spent[kind] += amount;
  return amount > cash ? ` You were ${dollars(amount - cash)} short, so your cousin covered it.` : "";
}

function earn(town: Town, amount: number): string {
  const back = Math.min(amount, town.owed);
  town.owed -= back;
  town.cash += amount - back;
  return back ? ` ${dollars(back)} of it went to pay back your cousin.` : "";
}

export function billsAhead({ home, day, later, over }: Town) {
  if (over) return [];
  const bills = [
    { day: 12, name: "Phone", amount: -40 },
    ...(home && homes[home].utilities ? [{ day: 20, name: "Utilities", amount: -homes[home].utilities }] : []),
    ...(home ? [{ day: RENT_DAY, name: "Rent", amount: -homes[home].rent }] : []),
    ...later,
  ];
  return bills.filter((bill) => bill.day > day).sort((a, b) => a.day - b.day);
}

/** What a paycheck shows. The tax is a made-up flat 10%. */
function payslip(job: JobId, shifts: number) {
  const { hours, ...rest } = jobs[job];
  const wage = "wage" in rest ? rest.wage : 0;
  const gross = shifts * hours * wage;
  const tax = Math.round(gross * TAX);
  return { hours: shifts * hours, wage, gross, tax, net: gross - tax };
}

function payday(town: Town) {
  if (!town.job || !town.shifts) return;
  town.slip = payslip(town.job, town.shifts);
  town.shifts = 0;
  town.news.push(`Payday: ${dollars(town.slip.net)} after taxes.${earn(town, town.slip.net)}`);
}

/** Finish today, with work and dinner, then wake up to whatever tomorrow brings. */
export function nextDay(before: Town): Town {
  const town = structuredClone(before);
  if (!town.job || !town.home || town.event || town.over) return town;
  const job = jobs[town.job];
  town.news = [];
  town.slip = null;
  town.stop = false;

  if (worksToday(town)) {
    if (town.mood === 0) {
      town.news.push("You were too worn out to go to work, so you lost a day's pay. You slept instead.");
      feel(town, 3);
    } else {
      const walks = town.items.includes("bike") || (homes[town.home].walk && town.job !== "warehouse");
      const bus = walks ? "" : pay(town, BUS, "Getting to work");
      if ("tips" in job) {
        const [low, high] = job.tips;
        const made = Math.round(low + roll(town.seed, town.day) * (high - low));
        town.news.push(`You made ${dollars(made)} after taxes at the food truck.${earn(town, made)}`);
      } else {
        town.shifts += 1;
        town.news.push(`You worked ${job.hours} hours.`);
      }
      if (!walks) town.news.push(`The bus cost ${dollars(BUS)}.${bus}`);
      feel(town, -job.tired);
    }
  }

  if (town.food > 0) town.food -= 1;
  else town.news.push(`Your fridge was empty, so you got takeout for ${dollars(TAKEOUT)}.${pay(town, TAKEOUT, "Food")}`);
  if (weekday(town.day) >= 5 && town.home === "studio") feel(town, 1);
  if (weekday(town.day) === 6 && town.items.includes("console")) feel(town, 1);

  town.busy = false;
  town.at = town.home;
  if (town.day === LAST_DAY) {
    payday(town);
    town.over = true;
    return town;
  }

  const due = billsAhead(town).filter((bill) => bill.day === town.day + 1);
  town.day += 1;
  if (weekday(town.day) === 4) payday(town);
  for (const { name, amount } of due) {
    town.stop = true;
    const kind = ["Rent", "Utilities", "Phone"].includes(name) ? "Home and phone" : "Everything else";
    town.news.push(`${name}: ${dollars(Math.abs(amount))}.${amount < 0 ? pay(town, -amount, kind) : earn(town, amount)}`);
  }
  town.later = town.later.filter((bill) => bill.day > town.day);
  const turn = EVENT_DAYS.indexOf(town.day);
  if (turn >= 0) town.event = town.deck[turn];
  return town;
}

export function answerEvent(before: Town, choice: TownChoice): Town {
  const town = structuredClone(before);
  const { cash = 0, mood = 0, food = 0, later, outcome } = choice;
  town.event = null;
  town.news = [outcome + (cash < 0 ? pay(town, -cash, mood > 0 ? "Fun" : "Everything else") : "")];
  town.food = Math.max(0, town.food + food);
  feel(town, mood);
  if (later) town.later.push({ ...later, day: Math.min(LAST_DAY, town.day + later.days) });
  return town;
}

export type Option<State = Town> = { text: string; note: string; blocked?: string; next: State };

/** What you can do at a place today, and the town you'd have afterwards. */
export function optionsAt(town: Town, place: PlaceId): Option[] {
  const option = (text: string, note: string, blocked: string | false, change: (next: Town) => string): Option => {
    const next = structuredClone(town);
    next.news = [change(next)];
    next.at = place;
    return { text, note, blocked: blocked || undefined, next };
  };
  /** Anything that takes your free time today. */
  const outing = (text: string, note: string, price: number, kind: Kind, blocked: string | false, change: (next: Town) => string) =>
    option(
      text,
      note,
      (town.busy && "You've used your free time today.") ||
        (price > town.cash && `You need ${dollars(price)}, and you have ${dollars(town.cash)}.`) ||
        blocked,
      (next) => {
        next.busy = true;
        pay(next, price, kind);
        return change(next);
      },
    );

  if (place in jobs) {
    const id = place as JobId;
    return [
      option(
        "Take this job",
        jobs[id].about,
        (town.job === id && "You work here.") || (town.day > 1 && "You can switch jobs on day 1 of next month."),
        (next) => {
          next.job = id;
          return `You got the job: ${jobs[id].title.toLowerCase()}.`;
        },
      ),
    ];
  }
  if (place in homes) {
    const id = place as HomeId;
    return [
      option(
        "Move in",
        homes[id].about,
        (town.home === id && "You live here.") || (town.day > 1 && "You can move on day 1 of next month."),
        (next) => {
          next.home = id;
          return `You moved in. Rent is ${dollars(homes[id].rent)}, due on day ${RENT_DAY}.`;
        },
      ),
    ];
  }
  if (place === "grocery") {
    const bag = (text: string, meals: number, price: number) =>
      outing(
        `${text}, ${dollars(price)}`,
        `${meals} days of meals. That's ${dollars(price / meals)} a day.`,
        price,
        "Food",
        town.food + meals > FRIDGE && `It won't fit. Your fridge holds ${FRIDGE} days of meals.`,
        (next) => {
          next.food += meals;
          return `You stocked up. You have ${next.food} days of meals at home.`;
        },
      );
    return [bag("Small bag", 3, 27), bag("Big shop", 7, 49)];
  }
  if (place === "thrift")
    return (Object.keys(items) as ItemId[]).map((id) => {
      const { title, price, mood, about } = items[id];
      return outing(`${title}, ${dollars(price)}`, about, price, id === "bike" ? "Getting to work" : "Fun", town.items.includes(id) && "You have one.", (next) => {
        next.items.push(id);
        feel(next, mood);
        return `You bought it. ${about}`;
      });
    });
  if (place === "cinema")
    return [
      outing("See a movie, $18", "Mood +3.", 18, "Fun", false, (next) => {
        feel(next, 3);
        return "Great movie. You feel a lot better.";
      }),
    ];
  const odd = Math.floor(roll(town.seed, 200 + town.day) * oddJobs.length * 2);
  return [
    outing("Hang out with friends, free", "Mood +1.", 0, "Fun", false, (next) => {
      feel(next, 1);
      return "You played some basketball. It didn't cost a thing.";
    }),
    ...(odd < oddJobs.length && !worksToday(town)
      ? [
          outing(`${oddJobs[odd]}, earn $30`, "From the notice board. Mood −1.", 0, "Fun", false, (next) => {
            feel(next, -1);
            return `You earned $30.${earn(next, 30)}`;
          }),
        ]
      : []),
  ];
}

export const townGoals = (town: Town) => [
  { text: "Owe your cousin nothing", met: town.owed === 0 },
  { text: "Have at least $400 left after rent", met: town.cash >= 400 },
  { text: "Keep your mood at 5 or higher", met: town.mood >= 5 },
];
