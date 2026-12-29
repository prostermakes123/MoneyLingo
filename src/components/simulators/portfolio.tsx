"use client";

import { useState } from "react";
import { CartesianGrid, Line, LineChart, ReferenceLine, Tooltip, XAxis, YAxis } from "recharts";
import { Slider } from "@/components/slider";
import { assets, dollars, markets, portfolio } from "@/lib/finance";
import { grid, NumbersTable, tooltip, xAxis, yAxis } from "./chart";

const START = 10000;
const hints = [
  "Shares of a single business. Biggest swings, up and down.",
  "Small pieces of hundreds of businesses.",
  "Loans to governments and companies. Usually steadier.",
  "Barely moves, but rising prices can outrun it.",
];

export function PortfolioSimulator() {
  const [mix, setMix] = useState([100, 0, 0, 0]);
  const [market, setMarket] = useState(0);
  const total = mix.reduce((sum, percent) => sum + percent, 0);
  const { rows, biggestDrop } = portfolio(START, mix, markets[market].returns);
  const end = rows[rows.length - 1].value;
  const changes = rows.slice(1).map((row) => row.change);
  const percent = (value: number) => `${value < 0 ? "−" : ""}${Math.abs(value).toFixed(0)}%`;

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[22rem_1fr]">
      <div className="card grid gap-5 p-5 sm:p-7">
        <h2 className="text-xl">Your mix</h2>
        {assets.map((asset, i) => (
          <Slider
            key={asset}
            label={asset}
            hint={hints[i]}
            value={mix[i]}
            onChange={(value) => setMix(mix.with(i, value))}
            max={100}
            step={5}
            format={(value) => `${value}%`}
          />
        ))}
        <p role="status" className={`font-bold ${total === 100 ? "text-green-ink" : "text-coral-ink"}`}>
          {total === 100 && "All 100% invested"}
          {total < 100 && `${100 - total}% still to place`}
          {total > 100 && `${total - 100}% too much`}
        </p>
      </div>
      <div className="card min-w-0 p-5 sm:p-7">
        <fieldset>
          <legend className="text-xl font-extrabold text-navy">Pick ten years to live through</legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {markets.map(({ name }, i) => (
              <label key={name} className="choice min-h-12 px-4 py-2">
                <input
                  type="radio"
                  name="market"
                  className="sr-only"
                  checked={market === i}
                  onChange={() => setMarket(i)}
                />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
        {total === 100 ? (
          <>
            <p role="status" className="mt-6 text-xl font-bold text-navy">
              Your {dollars(START)} became {dollars(end)}.
            </p>
            <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
              {[
                ["Best year", percent(Math.max(...changes))],
                ["Worst year", percent(Math.min(...changes))],
                ["Biggest fall from a high", percent(biggestDrop)],
              ].map(([term, value]) => (
                <div key={term} className="flex gap-2">
                  <dt className="text-muted">{term}</dt>
                  <dd className="font-bold text-navy">{value}</dd>
                </div>
              ))}
            </dl>
            <LineChart
              responsive
              data={rows}
              style={{ width: "100%", height: 300, marginTop: 24 }}
              margin={{ top: 8, right: 12 }}
              title="Made-up portfolio value over ten years"
            >
              <CartesianGrid {...grid} />
              <XAxis {...xAxis} />
              <YAxis {...yAxis} />
              <Tooltip {...tooltip} />
              <ReferenceLine y={START} stroke="#4b6075" strokeWidth={1.5} strokeDasharray="6 4" />
              <Line
                dataKey="value"
                name="Value"
                stroke="#2f7fd6"
                strokeWidth={2}
                dot={{ r: 4, fill: "#2f7fd6", stroke: "#fff", strokeWidth: 2 }}
                isAnimationActive={false}
              />
            </LineChart>
            <p className="text-center text-sm text-muted">Years. The dashed line is the {dollars(START)} you started with.</p>
            <p className="mt-5">
              {mix[0] > 20
                ? `${mix[0]}% of your money rides on one company. Try the same ten years with most of it in funds.`
                : mix[2] + mix[3] >= 80
                  ? "This mix is steady, but it gives up most of the growth stocks can bring. Try it over good years to see the trade-off."
                  : "Your money is spread out, so one failing company can't sink it. A crash across the whole market still hurts."}
            </p>
            <NumbersTable
              head={["Year", "Change", "Value"]}
              rows={rows.map((row) => [row.year, row.year ? `${row.change.toFixed(1).replace("-", "−")}%` : "Start", dollars(row.value)])}
            />
          </>
        ) : (
          <p className="mt-6">Get your mix to exactly 100% to see how it does.</p>
        )}
      </div>
    </div>
  );
}
