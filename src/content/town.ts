/** Pay is before taxes. `days` counts from Monday as 0. A `tips` job pays a different amount every shift, the same day. */
export const jobs = {
  cafe: { title: "Barista", days: [0, 1, 2, 3], hours: 5, wage: 16, tired: 1, about: "Steady hours, Monday to Thursday. The same pay every week." },
  warehouse: { title: "Warehouse packer", days: [0, 1, 2, 3], hours: 5, wage: 20, tired: 2, about: "The best pay in town, Monday to Thursday. The work is heavy and wears you out twice as fast." },
  truck: { title: "Food truck server", days: [3, 4, 5, 6], hours: 5, tips: [40, 130], tired: 1, about: "Thursday to Sunday, mostly tips. Some nights are great and some are dead. You're paid after every shift." },
} as const;

export const homes = {
  shared: { title: "Room in a shared house", rent: 440, utilities: 0, walk: false, about: "Utilities are included. It's across town, so you need the bus to get to work." },
  studio: { title: "Your own studio", rent: 620, utilities: 45, walk: true, about: "Quiet and all yours, so weekends lift your mood. You can walk to most jobs." },
} as const;

export const items = {
  bike: { title: "Used bike", price: 95, mood: 0, about: "No more bus fares to work." },
  console: { title: "Used game console", price: 60, mood: 0, about: "Lifts your mood every Sunday." },
  plant: { title: "Potted plant", price: 12, mood: 1, about: "Your room looks better right away." },
} as const;

export type JobId = keyof typeof jobs;
export type HomeId = keyof typeof homes;
export type ItemId = keyof typeof items;

/** The map, left to right and top to bottom. */
export const places = {
  shared: "Maple House",
  warehouse: "Warehouse",
  park: "Park",
  grocery: "Grocery",
  cafe: "Café",
  cinema: "Cinema",
  studio: "Elm Studios",
  thrift: "Thrift shop",
  truck: "Food truck",
} as const;
export type PlaceId = keyof typeof places;

/** One of these can turn up on the park's notice board on a day off. */
export const oddJobs = ["Walk two dogs", "Wash a neighbor's car", "Help someone move a couch", "Rake leaves"];

/** Costs are negative. `later` comes due that many days on, and a positive amount is money coming back to you. */
export type TownChoice = {
  text: string;
  cash?: number;
  mood?: number;
  food?: number;
  later?: { days: number; name: string; amount: number };
  outcome: string;
};

export const townEvents: Record<string, { title: string; text: string; choices: TownChoice[] }> = {
  shoes: {
    title: "Your work shoes split",
    text: "You need a new pair before your next shift.",
    choices: [
      { text: "Buy the $48 pair that lasts", cash: -48, outcome: "They cost more today, and you won't think about shoes again for a long time." },
      { text: "Buy the $28 pair", cash: -28, later: { days: 8, name: "Another pair of shoes", amount: -28 }, outcome: "You kept $20 for now. The soles already feel thin." },
    ],
  },
  concert: {
    title: "A concert this weekend",
    text: "Your friends are going to see a local band, and there's one ticket left.",
    choices: [
      { text: "Buy the ticket for $35", cash: -35, mood: 3, outcome: "You sang the whole way home." },
      { text: "Meet them for a slice after, $6", cash: -6, mood: 1, outcome: "You heard all about it and still got to hang out." },
      { text: "Stay home", mood: -1, outcome: "You saved money, but you saw every photo." },
    ],
  },
  loan: {
    title: "Your cousin needs a favor",
    text: "“Can you lend me $40? I get paid next week.”",
    choices: [
      { text: "Lend the $40", cash: -40, mood: 1, later: { days: 7, name: "Your cousin pays you back", amount: 40 }, outcome: "You're out $40 for a week. Could your plan handle it?" },
      { text: "Say you can't right now", outcome: "Your cousin gets it. It's okay to say no when bills are coming." },
    ],
  },
  tooth: {
    title: "Your tooth hurts",
    text: "The clinic can see you today for $65.",
    choices: [
      { text: "Go today for $65", cash: -65, outcome: "It was a small filling, and it's fixed." },
      { text: "Wait and hope it stops", mood: -1, later: { days: 6, name: "Emergency dentist", amount: -150 }, outcome: "It still hurts, and it isn't getting better on its own." },
    ],
  },
  trial: {
    title: "“Free for 7 days!”",
    text: "A streaming app offers a free trial. It wants a payment method first.",
    choices: [
      { text: "Start it and set a reminder to cancel", mood: 1, outcome: "You watched a whole season and canceled in time." },
      { text: "Start it and deal with it later", mood: 1, later: { days: 7, name: "Streaming app, you forgot to cancel", amount: -18 }, outcome: "Seven days is plenty of time to remember. Probably." },
      { text: "Skip it", outcome: "One less thing to keep track of." },
    ],
  },
  power: {
    title: "The power went out",
    text: "Your fridge is getting warm.",
    choices: [
      { text: "Buy ice for $8", cash: -8, outcome: "It was a boring $8, but your food is fine." },
      { text: "Cook for your neighbors", food: -3, mood: 2, outcome: "It turned into a street dinner. Your fridge is a lot emptier." },
    ],
  },
  sneakers: {
    title: "Sneakers, 40% off",
    text: "They were $90 and now they're $54, today only. Yours still work fine.",
    choices: [
      { text: "Buy them for $54", cash: -54, mood: 2, outcome: "They look great. You didn't save $36, though. You spent $54." },
      { text: "Wait a day", outcome: "The next day you'd nearly forgotten about them." },
    ],
  },
  birthday: {
    title: "Your best friend's birthday",
    text: "What are you bringing?",
    choices: [
      { text: "A $30 gift", cash: -30, mood: 2, outcome: "They loved it." },
      { text: "A cake you baked, $7", cash: -7, mood: 2, outcome: "Everyone had seconds. Nobody asked what it cost." },
      { text: "Say you're busy", mood: -2, outcome: "You saved money, but it didn't feel good." },
    ],
  },
};
