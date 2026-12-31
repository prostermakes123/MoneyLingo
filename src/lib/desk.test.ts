import { expect, test } from "vitest";
import { stops } from "@/content";
import { clients, trays, type Tray } from "@/content/desk";
import { choose, type Desk, deskGoals, newDesk, nextPerson, sortPaper, taxOn, taxReturn } from "./desk";
import { dollars } from "./finance";

const trayIds = Object.keys(trays) as Tray[];

/** Plays the whole day, getting wrong only what `slips` says to. */
function play(slips: { papers?: number; ask?: string; stamp?: string; after?: boolean } = {}) {
  let desk = newDesk();
  let papers = slips.papers ?? 0;
  const pick = (choices: { best?: true }[], wrong: boolean) => choices.find((choice) => !!choice.best !== wrong) as never;
  for (const { name, papers: pile, ask, stamps, after } of clients) {
    for (const { tray } of pile) desk = sortPaper(desk, papers-- > 0 ? trayIds.find((id) => id !== tray)! : tray);
    desk = choose(desk, pick(ask.choices, slips.ask === name));
    desk = choose(desk, pick(stamps, slips.stamp === name));
    if (after) desk = choose(desk, pick(after.choices, !!slips.after));
    desk = nextPerson(desk);
  }
  return desk;
}
const missed = (desk: Desk) => deskGoals(desk).flatMap(({ state, lesson }) => (state === "done" ? [] : [lesson]));

test("each return adds up, and its right stamp matches", () => {
  expect([taxOn(0), taxOn(12_400), taxOn(20_000)]).toEqual([0, 1_240, 2_152]); // The last one is Bianca, in the brackets lesson.
  expect(clients.map((client) => taxReturn(client).back)).toEqual([160, 308, -180, -388]);
  for (const client of clients) {
    const { back } = taxReturn(client);
    expect(client.stamps.filter((stamp) => stamp.best).map((stamp) => stamp.text)).toEqual([`${back < 0 ? "Bill" : "Refund"}: ${dollars(Math.abs(back))}`]);
    for (const { choices } of [client.ask, ...(client.after ? [client.after] : [])]) expect(choices.filter((choice) => choice.best)).toHaveLength(1);
  }
});

test("the amounts on the papers match the return", () => {
  const amount = (text: string, pattern: RegExp) => Number(text.match(pattern)?.[1].replace(",", "") ?? 0);
  for (const { papers, withheld } of clients) {
    const sum = papers.reduce((total, { lines }) => total + amount(lines.join(" "), /withheld: \$([\d,]+)/), 0);
    expect(sum).toBe(withheld);
  }
});

test("a careful day passes, even with two papers in the wrong tray", () => {
  expect(play().over).toBe(true);
  expect(missed(play())).toEqual([]);
  expect(missed(play({ papers: 2 }))).toEqual([]);
});

test("each mistake misses the goal of the lesson it comes from", () => {
  expect(missed(play({ papers: 3 }))).toEqual(["what-is-a-w-2-form"]);
  expect(missed(play({ ask: "Nia" }))).toEqual(["understanding-tax-brackets"]);
  expect(missed(play({ ask: "Marcus" }))).toEqual(["understanding-tax-brackets"]);
  expect(missed(play({ ask: "Rosa" }))).toEqual(["tax-credits-explained"]);
  expect(missed(play({ ask: "Theo" }))).toEqual(["when-your-money-earns-money"]);
  expect(missed(play({ stamp: "Rosa" }))).toEqual(["what-is-a-tax-refund"]);
  expect(missed(play({ after: true }))).toEqual(["what-does-filing-taxes-mean"]);
});

test("steps can't be skipped", () => {
  const desk = newDesk();
  expect(choose(desk, clients[0].stamps[0])).toBe(desk);
  expect(nextPerson(desk)).toBe(desk);
  const asking = { ...desk, step: "ask" as const };
  expect(sortPaper(asking, "income")).toBe(asking);
});

test("every goal points at a lesson to review", () => {
  for (const { lesson } of deskGoals(newDesk())) expect(stops.map((stop) => stop.slug)).toContain(lesson);
});
