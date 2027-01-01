import { expect, test } from "vitest";
import { stops } from "@/content";
import { type Act, type FundId, prices, rideStops } from "@/content/dont-panic";
import { buckleUp, choicesNow, choose, END, getOff, isMoving, newRide, petraRows, pickFund, replay, type Ride, rideGoals, setStart, SPARE_CASH, stopNow, tick } from "./dont-panic";

const calm: Act[] = ["keep", "keep", "keep", "emergency", "keep", "setAside"];
function play({ fund = "market" as FundId, start = SPARE_CASH, swap = {} as Record<number, Act> } = {}) {
  let ride = buckleUp(setStart(pickFund(newRide(), fund), start));
  while (ride.t < END) {
    while (isMoving(ride)) ride = tick(ride);
    if (stopNow(ride)) {
      const next = choose(ride, swap[ride.acts.length] ?? calm[ride.acts.length]);
      expect(next).not.toBe(ride);
      ride = next;
    }
  }
  return getOff(ride);
}
const missed = (ride: Ride) => rideGoals(ride).flatMap(({ state }, i) => (state === "done" ? [] : [i]));
const end = (ride: Ride) => replay(ride, END)[END].value;

test("the headlines match the market", () => {
  const drop = (t: number) => Math.round((1 - prices[t] / Math.max(...prices.slice(0, t + 1))) * 100);
  expect([drop(6), drop(8)]).toEqual([12, 34]);
  expect(prices[9]).toBe(Math.min(...prices));
  expect(prices[22]).toBe(Math.max(...prices.slice(0, 23)));
  expect(Math.round((1 - prices[25] / prices[22]) * 100)).toBe(18);
  // Everyone who jumps off gets back on at a higher price.
  for (const [sold, back] of [[3, 5], [6, 12], [8, 12], [12, 25], [22, 28]]) expect(prices[back]).toBeGreaterThan(prices[sold]);
  for (const { choices, off } of rideStops) for (const list of [choices, off ?? choices]) expect(list.some(({ miss }) => !miss)).toBe(true);
});

test("a calm rider meets every goal and ends well ahead of Petra", () => {
  const ride = play();
  expect(ride.over).toBe(true);
  expect(missed(ride)).toEqual([]);
  const rows = replay(ride, END);
  expect(rows).toHaveLength(END + 1);
  expect(rows[END].putIn).toBe(SPARE_CASH + (END - 1) * 600);
  expect(rows[END].value).toBeGreaterThan(petraRows(ride, END)[END].value + 1_000);
});

test("each mistake misses its own goal and costs money", () => {
  const best = end(play());
  const cases: [Parameters<typeof play>[0], number][] = [
    [{ fund: "chips" }, 0],
    [{ fund: "snap" }, 0],
    [{ fund: "star" }, 1],
    [{ swap: { 0: "borrow" } }, 4],
    [{ swap: { 0: "sell" } }, 3],
    [{ swap: { 1: "pause" } }, 3],
    [{ swap: { 1: "sell" } }, 3],
    [{ swap: { 2: "sell" } }, 3],
    [{ swap: { 2: "pause" } }, 3],
    [{ swap: { 3: "sellSome" } }, 3],
    [{ swap: { 3: "payday" } }, 4],
    [{ swap: { 4: "chase" } }, 4],
    [{ swap: { 4: "wait" } }, 3],
    [{ swap: { 5: "leave" } }, 5],
    [{ swap: { 5: "sellAll" } }, 5],
  ];
  for (const [change, goal] of cases) {
    const ride = play(change);
    expect(missed(ride), JSON.stringify(change)).toEqual([goal]);
    expect(end(ride), JSON.stringify(change)).toBeLessThan(best);
  }
  expect(missed(play({ start: SPARE_CASH + 500 }))).toEqual([2]);
});

test("putting the safety net on the ride means it isn't there when shifts are cut", () => {
  let ride = buckleUp(setStart(pickFund(newRide(), "market"), 6_000));
  for (const act of calm.slice(0, 3)) {
    while (isMoving(ride)) ride = tick(ride);
    ride = choose(ride, act);
  }
  while (isMoving(ride)) ride = tick(ride);
  expect(choose(ride, "emergency")).toBe(ride);
  expect(choose(ride, "sellSome")).not.toBe(ride);
});

test("after selling, the choices are for someone off the ride, until they get back on", () => {
  let ride = buckleUp(setStart(pickFund(newRide(), "market"), SPARE_CASH));
  for (const act of ["keep", "sell"] as const) {
    while (isMoving(ride)) ride = tick(ride);
    ride = choose(ride, act);
  }
  while (isMoving(ride)) ride = tick(ride);
  expect(choicesNow(ride).map(({ act }) => act)).toEqual(["back", "keep"]);
  ride = choose(ride, "back");
  while (isMoving(ride)) ride = tick(ride);
  expect(choicesNow(ride)).toBe(rideStops[3].choices);
});

test("steps can't be skipped, and every goal points at a lesson to review", () => {
  const fresh = newRide();
  expect(buckleUp(fresh)).toBe(fresh);
  expect(tick(fresh)).toBe(fresh);
  expect(getOff(fresh)).toBe(fresh);
  expect(choose(fresh, "keep")).toBe(fresh);
  for (const { lesson } of rideGoals(fresh)) expect(stops.map((stop) => stop.slug)).toContain(lesson);
});
