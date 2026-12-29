import { expect, test } from "vitest";
import { assets, budgetLines, budgetResult, collegeCost, compound, dollars, loanPayment, markets, portfolio } from "./finance";

const total = (row: { putIn: number; interest: number }) => row.putIn + row.interest;

test("compound interest matches known answers", () => {
  expect(total(compound(1000, 0, 12, 1)[1])).toBeCloseTo(1126.83, 2);
  expect(total(compound(0, 100, 6, 10)[10])).toBeCloseTo(16387.93, 2);
  expect(compound(500, 50, 0, 2)[2]).toEqual({ year: 2, putIn: 1700, interest: 0 });
  expect(compound(500, 50, 5, 20)).toHaveLength(21);
});

test("loan payments match known answers", () => {
  expect(loanPayment(10000, 6, 10)).toBeCloseTo(111.02, 2);
  expect(loanPayment(12000, 0, 10)).toBe(100);
  expect(loanPayment(0, 6, 10)).toBe(0);
});

test("college cost borrows only what aid and family money don't cover", () => {
  const option = { tuition: 12000, housing: 10000, other: 3000, scholarships: 4000, grants: 5000, family: 6000 };
  expect(collegeCost(option, 4, 0, 10)).toEqual({ sticker: 25000, net: 16000, borrowed: 40000, payment: 40000 / 120, interest: 0 });
  expect(collegeCost({ ...option, scholarships: 90000 }, 4, 6, 10)).toMatchObject({ net: 0, borrowed: 0, payment: 0 });
  expect(collegeCost(option, 4, 6, 10).interest).toBeGreaterThan(0);
});

test("portfolio returns follow the mix", () => {
  for (const market of markets) {
    expect(market.returns).toHaveLength(assets.length);
    for (const years of market.returns) expect(years).toHaveLength(10);
  }
  const cash = portfolio(10000, [0, 0, 0, 100], markets[0].returns);
  expect(cash.rows[10].value).toBeCloseTo(12189.94, 2);
  expect(cash.biggestDrop).toBe(0);
  expect(portfolio(10000, [0, 50, 50, 0], markets[1].returns).rows[2].change).toBeCloseTo(-14.5);
  // Up 50% then down 50% ends at 75, which is half of the peak.
  const swing = portfolio(100, [100], [[50, -50]]);
  expect(swing.rows[2].value).toBe(75);
  expect(swing.biggestDrop).toBe(50);
});

test("spreading money out beats one failing company", () => {
  const { returns } = markets[2];
  const alone = portfolio(10000, [100, 0, 0, 0], returns);
  const spread = portfolio(10000, [10, 50, 30, 10], returns);
  expect(spread.rows[10].value).toBeGreaterThan(alone.rows[10].value);
  expect(spread.biggestDrop).toBeLessThan(alone.biggestDrop);
});

test("budget results add up and explain problems", () => {
  expect(budgetLines).toHaveLength(6);
  const good = budgetResult(2000, [700, 300, 100, 400, 300, 200]);
  expect(good.left).toBe(0);
  expect(good.shares.map((s) => s.percent)).toEqual([55, 25, 20]);
  expect(budgetResult(2000, [1000, 300, 100, 400, 300, 200]).notes[0]).toContain("$300 over");
  expect(budgetResult(2000, [0, 0, 0, 0, 0, 0]).notes).toHaveLength(6);
  expect(dollars(-1234.5)).toBe("−$1,235");
});
