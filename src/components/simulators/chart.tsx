import type { ReactNode } from "react";
import { dollars } from "@/lib/finance";

const compact = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

const tick = { fill: "#4b6075", fontSize: 13 };
export const xAxis = { dataKey: "year", tick, tickLine: false, stroke: "#d5dfd8", minTickGap: 16 };
export const yAxis = {
  tick,
  tickLine: false,
  axisLine: false,
  width: 58,
  tickFormatter: (value: number) => compact.format(value),
};
export const grid = { vertical: false, stroke: "#d5dfd8" };
export const tooltip = {
  formatter: (value: unknown) => dollars(Number(value)),
  labelFormatter: (year: unknown) => `Year ${year}`,
  itemStyle: { color: "#183047" },
  labelStyle: { color: "#142a43", fontWeight: 700 },
  contentStyle: { borderRadius: 12, border: "2px solid #d5dfd8" },
  isAnimationActive: false,
};

/** The chart's numbers as a table, for anyone who can't use or doesn't want the chart. */
export function NumbersTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <details className="mt-5">
      <summary className="cursor-pointer py-2 font-semibold text-navy">See the numbers</summary>
      <div className="max-h-96 overflow-auto" tabIndex={0} role="region" aria-label="Numbers by year">
        <table className="w-full text-right text-sm tabular-nums">
          <thead className="border-b-2 border-line">
            <tr>
              {head.map((cell) => (
                <th key={cell} scope="col" className="p-2 first:text-left">{cell}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([first, ...rest], i) => (
              <tr key={i} className="border-b border-line">
                <th scope="row" className="p-2 text-left">{first}</th>
                {rest.map((cell, j) => (
                  <td key={j} className="p-2">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
