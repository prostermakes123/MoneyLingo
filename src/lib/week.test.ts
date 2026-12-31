import { expect, test } from "vitest";
import { stops } from "@/content";
import { weekEvents, type WeekPlaceId, weekPlaces } from "@/content/week";
import { answerEvent, cantChoose, newWeek, nextDay, optionsAt, type Week, weekGoals } from "./week";

const places = Object.keys(weekPlaces) as WeekPlaceId[];

/** One outing a day, as [place, option], and a choice for each event in order. */
function live(plan: ([WeekPlaceId, number] | null)[], answers = [0, 1]) {
  let week = newWeek();
  const left = [...answers];
  for (const step of plan) {
    if (week.event) week = answerEvent(week, weekEvents[week.event].choices[left.shift()!]);
    if (step) {
      const option = optionsAt(week, step[0])[step[1]];
      expect(option.blocked, `day ${week.day}: ${option.text}`).toBeUndefined();
      week = option.next;
    }
    week = nextDay(week);
  }
  return week;
}
const passed = (week: Week) => weekGoals(week).every((goal) => goal.state === "done");
const states = (week: Week) => weekGoals(week).map((goal) => goal.state);

test("a planned week passes, with money moving to businesses, the city and savings", () => {
  const week = live([["grocery", 1], ["transit", 0], ["thrift", 0], ["cafe", 0], ["park", 0], ["bank", 1], null]);
  expect(passed(week)).toBe(true);
  expect(week).toMatchObject({ over: true, savings: 40, cash: 15, paid: { businesses: 71, city: 24 } });
});

test("mowing for money is enough, and mowing for lemons isn't", () => {
  const plan = (lawn: number): [WeekPlaceId, number][] => [["grocery", 1], ["transit", 0], ["ortiz", lawn], ["thrift", 0], ["park", 0], ["library", 0]];
  expect(passed(live([...plan(0), ["bank", 1]]))).toBe(true);
  const lemons = live([...plan(1), null]);
  expect(states(lemons)).toEqual(["done", "done", "missed", "missed"]);
  expect(lemons.news.join()).not.toContain("NaN");
});

test("lemons are refused everywhere that sells things, and go moldy", () => {
  let week = optionsAt(newWeek(), "ortiz")[1].next;
  for (const place of ["grocery", "transit", "thrift", "cinema"] as const)
    expect(optionsAt(nextDay(week), place).at(-1)).toMatchObject({ text: "Pay with your lemons", blocked: expect.any(String) });
  while (week.day < 7) week = nextDay(week.event ? answerEvent(week, weekEvents[week.event].choices[1]) : week);
  expect(week.lemons).toBe(false);
});

test("doing nothing, putting off the leak and buying the sneakers all cost you", () => {
  expect(states(live([null, null, null, null, null, null, null]))).toEqual(["missed", "missed", "missed", "missed"]);
  const good: [WeekPlaceId, number][] = [["grocery", 1], ["transit", 0], ["thrift", 0], ["cafe", 0]];
  expect(passed(live([...good, ["bank", 1], ["park", 0], null], [1, 1]))).toBe(false);
  expect(live([...good, ["park", 0], null, null], [0, 0]).cash).toBeLessThan(40);
});

test("clicking at random rarely passes, and the money always adds up", () => {
  let seed = 1;
  const random = (n: number) => Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n);
  let wins = 0;
  for (let game = 0; game < 600; game++) {
    let week = newWeek();
    while (!week.over) {
      if (week.event) {
        const choices = weekEvents[week.event].choices.filter((choice) => !cantChoose(week, choice));
        week = answerEvent(week, choices[random(choices.length)]);
      }
      const open = places.flatMap((place) => optionsAt(week, place)).filter((option) => !option.blocked);
      if (open.length) week = open[random(open.length)].next;
      expect(week.cash).toBeGreaterThanOrEqual(0);
      week = nextDay(week);
    }
    expect(week.cash + week.savings + week.paid.businesses + week.paid.city).toBe(120 + week.earned);
    if (passed(week)) wins++;
  }
  expect(wins).toBeLessThan(30);
});

test("every goal points at a lesson to review", () => {
  for (const { lesson } of weekGoals(newWeek())) expect(stops.map((stop) => stop.slug)).toContain(lesson);
});
