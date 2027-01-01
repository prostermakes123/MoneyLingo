import { expect, test } from "vitest";
import { stops } from "@/content";
import { charges, CUSHION, homes, type ItemId, lease, order, type PlaceId, ROOM_IN_BUDGET, type SpotId } from "@/content/move-in";
import { answerOrder, buy, cash, cashLeft, checkOut, choose, dispute, donePhotos, flag, monthly, type Move, moveGoals, moveOut, newMove, settled, sign, snap } from "./move-in";

const damage = charges.flatMap(({ spot }) => spot ?? []);
const basics: ItemId[] = ["used", "sheets", "kitchen", "bath"];
type Plan = { home: PlaceId[]; flags: number[]; photos: SpotId[]; buy: ItemId[]; order: boolean; disputes: number[] };
const good: Plan = {
  home: ["birch"],
  flags: lease.flatMap(({ bad }, i) => (bad ? [i] : [])),
  photos: damage,
  buy: basics,
  order: true,
  disputes: charges.flatMap(({ kind }, i) => (kind === "yours" ? [] : [i])),
};

function play(change: Partial<Plan> = {}) {
  const plan = { ...good, ...change };
  let move = plan.home.reduce(choose, newMove());
  move = sign(plan.flags.reduce(flag, move));
  move = donePhotos(plan.photos.reduce(snap, move));
  move = checkOut(plan.buy.reduce(buy, move));
  move = answerOrder(move, order.choices.find((choice) => !!choice.best === plan.order)!);
  return moveOut(plan.disputes.reduce(dispute, move));
}
const missed = (move: Move) => moveGoals(move).flatMap(({ state }, i) => (state === "done" ? [] : [i]));
const paid = (move: Move) => settled(move).reduce((sum, charge) => sum + charge.paid, 0);

test("two places fit the budget, and the charges fit inside either deposit", () => {
  const fits = (Object.keys(homes) as PlaceId[]).filter((id) => !homes[id].scam && monthly(id) <= ROOM_IN_BUDGET);
  expect(fits).toEqual(["birch", "share"]);
  const total = charges.reduce((sum, { amount }) => sum + amount, 0);
  for (const id of fits) expect(homes[id].rent).toBeGreaterThan(total);
});

test("a careful renter meets every goal in either place, and pays only for the cabinet", () => {
  for (const home of ["birch", "share"] as const) {
    const move = play({ home: [home] });
    expect(move.over).toBe(true);
    expect(missed(move)).toEqual([]);
    expect(paid(move)).toBe(30);
  }
});

test("each mistake misses its own goal", () => {
  for (const id of ["cedar", "loft", "sunny"] as const) expect(missed(play({ home: [id, "birch"] }))).toEqual([0]);
  expect(missed(play({ flags: good.flags.slice(1) }))).toEqual([1]);
  expect(missed(play({ flags: [...good.flags, 0] }))).toEqual([1]);
  expect(missed(play({ buy: basics.slice(1) }))).toEqual([2]);
  expect(missed(play({ buy: [...basics, "couch"] }))).toEqual([2]);
  expect(missed(play({ order: false }))).toEqual([3]);
  expect(missed(play({ photos: damage.slice(1) }))).toEqual([4]);
  expect(missed(play({ disputes: good.disputes.slice(1) }))).toEqual([4]);
  expect(missed(play({ disputes: charges.map((_, i) => i) }))).toEqual([4]);
});

test("no photos means paying for someone else's damage", () => {
  expect(paid(play({ photos: [] }))).toBe(30 + 90 + 110 + 60 + 120 + 80);
});

test("the cheaper place leaves room for more, and you can't spend money you don't have", () => {
  expect([cash({ home: "birch" }), cash({ home: "share" })]).toEqual([1_860, 2_280]);
  expect(missed(play({ home: ["share"], buy: [...basics, "couch"] }))).toEqual([]);
  const move = { ...newMove(), step: "furnish" as const, home: "birch" as const };
  const broke = (["new", "couch", "tv", "rug", "desk", "sheets", "kitchen", "bath"] as ItemId[]).reduce(buy, move);
  expect(cashLeft(broke)).toBeLessThan(0);
  expect(checkOut(broke)).toBe(broke);
  expect(buy(buy(move, "new"), "used").bought).toEqual(["used"]);
  expect(cashLeft(buy(move, "used"))).toBeGreaterThan(CUSHION);
});

test("steps can't be skipped, and every goal points at a lesson to review", () => {
  const move = newMove();
  for (const next of [sign, donePhotos, checkOut, moveOut]) expect(next(move)).toBe(move);
  const looking = choose(move, "sunny");
  expect(looking.step).toBe("find");
  expect(choose(looking, "sunny")).toBe(looking);
  for (const { lesson } of moveGoals(move)) expect(stops.map((stop) => stop.slug)).toContain(lesson);
});
