import { expect, test } from "vitest";
import { type HomeId, type JobId, type PlaceId, places, townEvents } from "@/content/town";
import { answerEvent, billsAhead, newTown, nextDay, nextMonth, optionsAt, type Town, townGoals, townSchema } from "./town";

const pick = (town: Town, place: PlaceId, i = 0) => {
  const option = optionsAt(town, place)[i];
  return !option || option.blocked ? town : option.next;
};
const settle = (job: JobId, home: HomeId, seed = 7) => pick(pick(newTown(seed), job), home);
const won = (town: Town) => townGoals(town).every((goal) => goal.met);

function live(town: Town, errand: (town: Town) => Town, answer: (town: Town) => number) {
  while (!town.over) {
    if (town.event) town = answerEvent(town, townEvents[town.event].choices[answer(town)]);
    town = nextDay(errand(town));
  }
  expect(() => townSchema.parse(town)).not.toThrow();
  return town;
}

const shop = (town: Town) => pick(pick(town, "grocery", 1), "grocery", 0);
/** Shops before the fridge is empty, and goes to the movies only when worn out. */
const careful = (town: Town) =>
  town.food <= 1 ? shop(town) : town.mood < 6 ? pick(town, "cinema") : pick(town, "park", town.mood < 8 ? 0 : 1);
/** Pays for fun whenever there's time. A heavy job needs it. */
const movies = (town: Town) => (town.food <= 1 ? shop(town) : pick(town, "cinema"));
const spender = (town: Town) => pick(pick(town, "cinema"), "thrift", 1);

test("every job and home can win with a plan that suits it, but not by coasting or always spending", { timeout: 20_000 }, () => {
  for (const job of ["cafe", "warehouse", "truck"] as const)
    for (const home of ["shared", "studio"] as const) {
      const wins = (errand: typeof careful) =>
        Array.from({ length: 40 }, (_, seed) =>
          live(settle(job, home, seed * 97 + 1), errand, (town) => (seed + town.day) % 2),
        ).filter(won).length;
      const name = `${job}, ${home}`;
      expect(Math.max(wins(careful), wins(movies)), name).toBeGreaterThan(10);
      expect(wins(spender), name).toBeLessThan(3);
      expect(wins((town) => town), name).toBeLessThan(3);
    }
});

test("you need a job and a home before time moves, and both are fixed until next month", () => {
  expect(nextDay(newTown(1)).day).toBe(1);
  const town = nextDay(settle("cafe", "shared"));
  expect(town.day).toBe(2);
  expect(optionsAt(town, "truck")[0].blocked).toBeDefined();
  expect(optionsAt(town, "studio")[0].blocked).toBeDefined();
  const later = nextMonth(live(town, careful, () => 0));
  expect(later).toMatchObject({ month: 2, day: 1, job: "cafe", home: "shared" });
  expect(optionsAt(later, "studio")[0].blocked).toBeUndefined();
});

test("the first paycheck pays for the shifts worked, less taxes", () => {
  let town = settle("cafe", "studio");
  for (let day = 1; day < 5; day++) town = nextDay(town);
  expect(town.slip).toEqual({ hours: 20, wage: 16, gross: 320, tax: 32, net: 288 });
  // Two days of takeout after the two days of food you arrive with.
  expect(town.cash).toBe(150 + 288 - 32);
});

test("a bill you can't cover is owed, then paid back from the next money in", () => {
  const broke = { ...settle("truck", "shared"), day: 27, cash: 100, food: 5 };
  const rent = nextDay({ ...broke, job: "cafe" as const });
  expect([rent.cash, rent.owed]).toEqual([0, 340]);
  const after = nextDay({ ...rent, job: "truck" as const });
  expect(after.cash).toBe(0);
  expect(after.owed).toBeLessThan(340);
});

test("one outing a day, and nothing you can't afford", () => {
  const town = pick(settle("cafe", "shared"), "park");
  for (const place of ["park", "cinema", "grocery", "thrift"] as const)
    for (const option of optionsAt(town, place)) expect(option.blocked, option.text).toBeDefined();
  expect(optionsAt({ ...settle("cafe", "shared"), cash: 10 }, "cinema")[0].blocked).toBeDefined();
  for (const place of Object.keys(places) as PlaceId[]) expect(optionsAt(town, place).length).toBeGreaterThan(0);
});

test("anything put off comes due before the month ends", () => {
  for (const [id, event] of Object.entries(townEvents))
    for (const choice of event.choices)
      if (choice.later) {
        const town = answerEvent({ ...settle("cafe", "shared"), day: 25, event: id }, choice);
        expect(billsAhead(town).map((bill) => bill.name)).toContain(choice.later.name);
      }
});
