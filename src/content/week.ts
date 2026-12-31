/** The simulation after the first lessons on money: "First week on your own". */
export const START_CASH = 120;
export const SAVE_GOAL = 40;
/** Days run from Monday as 1 to Sunday as 7. */
export const DAYS = 7;
export const BUS_DAY = 3;
export const CHARGER_DAY = 5;
export const SHIFT_DAYS = [2, 4, 6];
export const SINK_DAY = 4;
export const SNEAKER_DAY = 5;
/** Lemons don't hold their value. */
export const MOLDY_DAY = 7;

export const prices = {
  bigShop: 49,
  smallBag: 27,
  takeout: 15,
  bus: 24,
  charger: 12,
  game: 10,
  movie: 15,
  sneakers: 45,
  washer: 10,
  flood: 30,
};
export const pay = { shift: 30, lawn: 20, lemons: 8 };

/** The map, left to right and top to bottom. */
export const weekPlaces = {
  ortiz: "Mr. Ortiz",
  transit: "Bus office",
  bank: "Bank",
  grocery: "Grocery",
  cafe: "Café",
  thrift: "Thrift shop",
  park: "Park",
  cinema: "Cinema",
  library: "Library",
} as const;
export type WeekPlaceId = keyof typeof weekPlaces;

export const weekEvents = {
  sink: {
    title: "The sink is leaking",
    text: "It's a slow drip under the kitchen sink. The hardware store has the part.",
    choices: [
      { id: "fix", text: "Buy the $10 part and fix it", outcome: "You fixed it with a video and a wrench." },
      { id: "bucket", text: "Put a bucket under it", outcome: "Drip, drip, drip. The bucket is holding for now." },
    ],
  },
  sneakers: {
    title: "Sneakers, half off today only",
    text: "They were $90 and now they're $45. Yours still work fine.",
    choices: [
      { id: "buy", text: "Buy them for $45", outcome: "They look great. You didn't save $45, though. You spent it." },
      { id: "leave", text: "Leave them", outcome: "You walked away. By dinner you'd stopped thinking about them." },
    ],
  },
} as const;
export type WeekEventId = keyof typeof weekEvents;
