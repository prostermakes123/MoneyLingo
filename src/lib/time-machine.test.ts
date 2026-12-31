import { expect, test } from "vitest";
import { stops } from "@/content";
import { FUEL, places, type PlaceId, stretches } from "@/content/time-machine";
import { future, goBack, goHome, jump, newTrip, type Plan, priceAt, setPlan, type Trip, tripGoals } from "./time-machine";

const plan = (...list: [number, PlaceId][]): Plan[] => list.map(([monthly, place]) => ({ monthly, place }));
const finish = (plans: Plan[]): Trip => goHome({ ...newTrip(), plans, at: 3 });
const missed = (trip: Trip) => tripGoals(trip).flatMap(({ state, lesson }) => (state === "done" ? [] : [lesson]));

test("prices and balances grow by the yearly rates", () => {
  expect([priceAt(2_000, 26), priceAt(10_000, 46)]).toEqual([2_688, 24_273]);
  const [jar] = future({ plans: plan([50, "jar"]), at: 1 });
  expect(jar).toMatchObject({ saved: 3_000, left: 2_000, putIn: 3_000, interest: 0 });
  // $2,000 left alone for five years at a 4% APY.
  const [, union] = future({ plans: plan([50, "jar"], [0, "union"]), at: 2 });
  expect(union.saved).toBe(Math.round(2_000 * 1.04 ** 5));
  // A fee can't take a balance below zero.
  expect(future({ plans: plan([0, "flash"]), at: 1 })[0]).toMatchObject({ saved: 0, met: false, left: 0 });
});

test("saving early wins, with or without the account that charges a fee", () => {
  expect(missed(finish(plan([80, "union"], [150, "union"], [0, "union"])))).toEqual([]);
  expect(missed(finish(plan([50, "union"], [150, "union"], [0, "flash"])))).toEqual([]);
});

test("each mistake misses the goal of the lesson it comes from", () => {
  expect(missed(finish(plan([10, "union"], [150, "union"], [20, "flash"])))).toEqual(["how-much-should-you-save"]);
  expect(missed(finish(plan([30, "union"], [10, "union"], [50, "flash"])))).toContain("the-shrinking-dollar");
  expect(missed(finish(plan([80, "union"], [150, "union"], [0, "corner"])))).toEqual(["understanding-apy"]);
  expect(missed(finish(plan([20, "union"], [40, "union"], [100, "flash"])))).toContain("how-time-affects-your-savings");
});

test("no plan wins with only the jar and Corner Bank", () => {
  const slow: PlaceId[] = ["jar", "corner"];
  const tens = (most: number) => Array.from({ length: most / 10 + 1 }, (_, i) => i * 10);
  // Corner Bank always pays at least as much as the jar.
  for (const a of tens(stretches[0].most))
    for (const b of tens(stretches[1].most))
      for (const c of tens(stretches[2].most)) expect(missed(finish(plan([a, slow[1]], [b, slow[1]], [c, slow[1]]))).length).toBeGreaterThan(0);
  expect(places.jar.apy).toBeLessThan(places.corner.apy);
});

test("going back costs fuel and keeps the later plans", () => {
  let trip = jump(setPlan(newTrip(), { monthly: 40 }));
  trip = jump(setPlan(trip, { monthly: 90, place: "union" }));
  const back = goBack(trip, 0);
  expect(back).toMatchObject({ at: 0, fuel: FUEL - 1 });
  expect(back.plans).toBe(trip.plans);
  expect(back.past).toEqual([future(trip)]);
  expect(goBack({ ...trip, fuel: 0 }, 0)).toMatchObject({ at: 2 });
  expect(goBack(trip, 2)).toBe(trip);
  expect(goHome(trip)).toBe(trip);
  expect(jump({ ...trip, at: 3 }).at).toBe(3);
});

test("every goal points at a lesson to review", () => {
  for (const { lesson } of tripGoals(newTrip())) expect(stops.map((stop) => stop.slug)).toContain(lesson);
});
