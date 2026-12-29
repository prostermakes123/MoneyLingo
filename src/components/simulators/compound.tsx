"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import { Slider } from "@/components/slider";
import { compound, dollars } from "@/lib/finance";
import { grid, NumbersTable, tooltip, xAxis, yAxis } from "./chart";

const BLUE = "#2f7fd6";
const ORANGE = "#e0713f";

export function CompoundSimulator() {
  const [start, setStart] = useState(500);
  const [monthly, setMonthly] = useState(50);
  const [rate, setRate] = useState(5);
  const [years, setYears] = useState(30);
  const rows = compound(start, monthly, rate, years);
  const { putIn, interest } = rows[years];

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[22rem_1fr]">
      <div className="card grid gap-5 p-5 sm:p-7">
        <Slider label="Starting savings" value={start} onChange={setStart} max={10000} step={100} />
        <Slider label="Added each month" value={monthly} onChange={setMonthly} max={1000} step={10} />
        <Slider
          label="Yearly interest rate"
          value={rate}
          onChange={setRate}
          max={10}
          step={0.5}
          format={(value) => `${value}%`}
          hint="Made up. Nobody can promise you a rate for this long."
        />
        <Slider
          label="Time"
          value={years}
          onChange={setYears}
          min={1}
          max={50}
          step={1}
          format={(value) => `${value} ${value === 1 ? "year" : "years"}`}
        />
      </div>
      <div className="card min-w-0 p-5 sm:p-7">
        <p role="status" className="text-xl font-bold text-navy">
          After {years} {years === 1 ? "year" : "years"} you&apos;d have {dollars(putIn + interest)}.
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          <li className="flex items-center gap-2">
            <span aria-hidden className="size-4 rounded" style={{ background: BLUE }} />
            You put in {dollars(putIn)}
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden className="size-4 rounded" style={{ background: ORANGE }} />
            Interest added {dollars(interest)}
          </li>
        </ul>
        <BarChart
          responsive
          data={rows}
          style={{ width: "100%", height: 320, marginTop: 24 }}
          barCategoryGap="20%"
          maxBarSize={24}
          title="Savings by year, split into money you put in and interest"
        >
          <CartesianGrid {...grid} />
          <XAxis {...xAxis} />
          <YAxis {...yAxis} />
          <Tooltip {...tooltip} cursor={{ fill: "#f5f8f5" }} />
          <Bar dataKey="putIn" name="You put in" stackId="a" fill={BLUE} isAnimationActive={false} />
          <Bar dataKey="interest" name="Interest" stackId="a" fill={ORANGE} radius={[4, 4, 0, 0]} isAnimationActive={false} />
        </BarChart>
        <p className="text-center text-sm text-muted">Years</p>
        <NumbersTable
          head={["Year", "You put in", "Interest", "Total"]}
          rows={rows.map((row) => [row.year, dollars(row.putIn), dollars(row.interest), dollars(row.putIn + row.interest)])}
        />
      </div>
    </div>
  );
}
