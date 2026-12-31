/** The simulation in the saving unit: "Time Machine". Save, jump ahead, then go back and change the past. All rates are made up. */

export const START_AGE = 16;
/** How fast prices rise each year, in percent. */
export const INFLATION = 3;
/** How many times you can go back. */
export const FUEL = 3;
/** The most of your own money you can put in and still pass. */
export const MOST_PUT_IN = 15_000;

export type PlaceId = "jar" | "corner" | "union" | "flash";

export const places: Record<PlaceId, { name: string; detail: string; apy: number; fee: number }> = {
  jar: { name: "A jar at home", detail: "No interest", apy: 0, fee: 0 },
  corner: { name: "Corner Bank savings", detail: "0.5% APY, no fee", apy: 0.5, fee: 0 },
  union: { name: "Orchard Credit Union savings", detail: "4% APY, no fee", apy: 4, fee: 0 },
  flash: { name: "FlashBank savings", detail: "5% APY, $5 fee every month", apy: 5, fee: 5 },
};

/** Each stretch of time ends at a stop, where something costs money. `most` is what you can spare a month. */
export const stretches = [
  { to: 21, most: 80, life: "You have a part-time job.", costName: "Broken laptop and a dentist bill", cost: 1_000, rises: false },
  { to: 26, most: 150, life: "You're working full time and paying rent.", costName: "Down payment on a used car", cost: 2_000, rises: true },
  { to: 46, most: 200, life: "You earn more, but you have more bills too.", costName: "What $10,000 buys today", cost: 10_000, rises: true },
] as const;

export const PIZZA = 12;
