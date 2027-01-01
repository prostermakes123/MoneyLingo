import type { Choice } from "./desk";

/** The simulation in the housing unit: "Move-In Day". Find a place, sign, move in, and move out a year later. All prices are made up. */

export const SAVED = 3_600;
/** What's left each month for rent, utilities and getting to work, after food, phone, savings and the rest. */
export const ROOM_IN_BUDGET = 1_400;
export const APPLICATION = 40;
/** What should still be in savings after moving in. */
export const CUSHION = 1_000;

export type PlaceId = "birch" | "cedar" | "loft" | "sunny" | "share";

/** The deposit is one month's rent. `commute` is a month of getting to work. */
export const homes: Record<PlaceId, { name: string; rent: number; utilities: number; commute: number; about: string; why: string; scam?: true }> = {
  cedar: {
    name: "Cedar Park apartment",
    rent: 720,
    utilities: 160,
    commute: 550,
    about: "Quiet and roomy. No bus comes here, so you'd need a car: about $550 a month with the loan, insurance and gas.",
    why: "The rent is low, but you'd need a car to get to work.",
  },
  sunny: {
    name: "Sunny two-bedroom",
    rent: 500,
    utilities: 0,
    commute: 0,
    about: "Downtown, everything included! The owner is overseas and can't show it. Send the deposit in gift cards today to hold it.",
    why: "It's a fake listing. The price is too good, nobody can show it to you, and no real landlord takes gift cards. Never pay for a place you or someone you trust hasn't seen.",
    scam: true,
  },
  birch: { name: "Birch Street studio", rent: 850, utilities: 90, commute: 50, about: "Small and a bit worn. Heat is included, and the bus to work stops outside.", why: "It fits, with room to spare." },
  loft: {
    name: "Riverside loft",
    rent: 1_250,
    utilities: 190,
    commute: 0,
    about: "Big windows and a gym. You could walk to work. The landlord wants income of three times the rent, and you earn $3,000 a month before taxes.",
    why: "You could walk to work, but the rent alone eats most of your budget. You'd also need to earn $3,750 a month to be approved.",
  },
  share: { name: "Room in a shared apartment", rent: 640, utilities: 70, commute: 50, about: "You'd have your own room and share the kitchen with two roommates. The bus stops a block away.", why: "Sharing keeps your costs low." },
};

export type Line = { text: string; bad?: true; why: string };

export const lease: Line[] = [
  { text: "The lease runs for 12 months. Give 60 days' notice before you move out.", why: "A set length and a notice date are normal. Put the date in your calendar." },
  { text: "The landlord may enter at any time, without notice.", bad: true, why: "Ask for notice, such as 24 hours, except in an emergency. Many states require it." },
  { text: "Rent is due on the 1st. After the 5th, there's a $40 late fee.", why: "A due date and a modest late fee are normal." },
  { text: "The tenant pays for all repairs, including the heat and the pipes.", bad: true, why: "Keeping the heat and plumbing working is usually the landlord's job." },
  { text: "The tenant pays for electricity and internet.", why: "That's common. Just ask what they usually cost." },
  { text: "The landlord may keep the deposit for any reason.", bad: true, why: "A deposit is for unpaid rent and real damage. State laws limit what a landlord can keep." },
  { text: "No smoking inside the apartment.", why: "A rule like this is normal." },
];

export type SpotId = "window" | "ceiling" | "light" | "wall" | "radiator" | "counter" | "faucet" | "door" | "floor";

/** Things to photograph in the empty room, placed on a 360 by 270 picture. `label` is for screen readers. */
export const spots: Record<SpotId, { label: string; x: number; y: number; w: number; h: number }> = {
  window: { label: "Window, with a crack in one corner", x: 20, y: 44, w: 84, h: 88 },
  ceiling: { label: "Ceiling, with a brown water stain", x: 118, y: 0, w: 66, h: 50 },
  light: { label: "Ceiling light, working", x: 196, y: 0, w: 52, h: 58 },
  wall: { label: "Wall, with a small hole", x: 114, y: 84, w: 52, h: 52 },
  radiator: { label: "Radiator, no damage", x: 20, y: 142, w: 84, h: 56 },
  counter: { label: "Kitchen counter, with a round burn mark", x: 176, y: 116, w: 52, h: 82 },
  faucet: { label: "Sink and faucet, working", x: 230, y: 100, w: 52, h: 98 },
  door: { label: "Front door, no damage", x: 290, y: 62, w: 58, h: 138 },
  floor: { label: "Floor, with a dark stain", x: 84, y: 208, w: 84, h: 54 },
};

/** What the landlord wants to take from the deposit. `spot` was there when you moved in, so a photo proves it. */
export const charges: { text: string; amount: number; spot?: SpotId; kind: "old" | "wear" | "yours"; why: string }[] = [
  { text: "Cracked window", amount: 90, spot: "window", kind: "old", why: "It was cracked when you moved in." },
  { text: "Paint faded by the sun", amount: 70, kind: "wear", why: "That's normal wear, and tenants don't pay for it." },
  { text: "Water stain on the ceiling", amount: 110, spot: "ceiling", kind: "old", why: "It was there when you moved in." },
  { text: "Cabinet door you broke in March", amount: 30, kind: "yours", why: "You broke it, so it's fair." },
  { text: "Hole in the wall", amount: 60, spot: "wall", kind: "old", why: "It was there when you moved in." },
  { text: "Burn on the counter", amount: 120, spot: "counter", kind: "old", why: "It was there when you moved in." },
  { text: "Stain on the floor", amount: 80, spot: "floor", kind: "old", why: "It was there when you moved in." },
];

export type ItemId = "used" | "new" | "sheets" | "kitchen" | "bath" | "couch" | "tv" | "rug" | "desk";

export const items: Record<ItemId, { name: string; price: number; need?: "bed" | "sheets" | "kitchen" | "bath" }> = {
  tv: { name: "TV", price: 380 },
  new: { name: "New bed and mattress", price: 650, need: "bed" },
  sheets: { name: "Sheets and a blanket", price: 60, need: "sheets" },
  couch: { name: "Couch", price: 450 },
  kitchen: { name: "A pot, a pan and dishes", price: 55, need: "kitchen" },
  used: { name: "Used bed frame, new mattress", price: 320, need: "bed" },
  rug: { name: "Rug", price: 90 },
  bath: { name: "Towels, soap and a shower curtain", price: 55, need: "bath" },
  desk: { name: "Desk and chair", price: 140 },
};

export const needs = { bed: "a bed", sheets: "sheets", kitchen: "something to cook and eat with", bath: "towels and soap" } as const;

export const order: { text: string; choices: Choice[] } = {
  text: "Three weeks ago you ordered a $45 lamp online and paid by credit card. It never came, and the store has ignored two emails. What do you do?",
  choices: [
    { text: "Cancel it under the three-day rule", why: "That rule covers many sales made at your home, not online orders. Dispute the charge with your card company." },
    { text: "Dispute the charge with your card company, and send the emails as proof", why: "You tried the seller first, and you have it in writing. Your card company can take off a charge for something that never came.", best: true },
    { text: "Give up, because all sales are final", why: "You never got the lamp, so a store policy doesn't settle it. Dispute the charge with your card company." },
  ],
};
