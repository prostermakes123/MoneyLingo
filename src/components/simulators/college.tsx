"use client";

import { useState } from "react";
import { Slider } from "@/components/slider";
import { collegeCost, type CollegeOption, dollars } from "@/lib/finance";

const fields: { key: keyof CollegeOption; label: string; max: number }[] = [
  { key: "tuition", label: "Tuition and fees", max: 70000 },
  { key: "housing", label: "Housing and food", max: 25000 },
  { key: "other", label: "Books, travel and other", max: 10000 },
  { key: "scholarships", label: "Scholarships", max: 70000 },
  { key: "grants", label: "Grants", max: 70000 },
  { key: "family", label: "Paid by family, savings or a job", max: 70000 },
];

// Made-up starting numbers: the pricier college ends up cheaper once aid is counted.
const examples: CollegeOption[] = [
  { tuition: 12000, housing: 13000, other: 4000, scholarships: 2000, grants: 4000, family: 14000 },
  { tuition: 42000, housing: 15000, other: 4000, scholarships: 25000, grants: 16000, family: 14000 },
];
const names = ["College A", "College B"];

export function CollegeSimulator() {
  const [options, setOptions] = useState(examples);
  const [years, setYears] = useState(4);
  const [rate, setRate] = useState(6.52);
  const [repayYears, setRepayYears] = useState(10);
  const results = options.map((option) => collegeCost(option, years, rate, repayYears));
  const gap = results[0].net - results[1].net;

  const rows: [string, (result: (typeof results)[number]) => number][] = [
    ["Full price per year", (r) => r.sticker],
    ["After scholarships and grants", (r) => r.net],
    ["Total borrowed", (r) => r.borrowed],
    ["Monthly loan payment", (r) => r.payment],
    ["Interest paid on the loan", (r) => r.interest],
  ];

  return (
    <>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {options.map((option, i) => (
          <fieldset key={names[i]} className="card min-w-0 p-5 sm:p-7">
            <legend className="sr-only">{names[i]}, per year</legend>
            <h2 className="mb-5 text-xl">{names[i]}, per year</h2>
            <div className="grid gap-5">
              {fields.map(({ key, label, max }) => (
                <Slider
                  key={key}
                  label={label}
                  value={option[key]}
                  onChange={(value) => setOptions(options.with(i, { ...option, [key]: value }))}
                  max={max}
                  step={500}
                />
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="card mt-6 grid gap-x-8 gap-y-5 p-5 sm:p-7 md:grid-cols-3">
        <h2 className="text-xl md:col-span-3">Paying for it</h2>
        <Slider
          label="Time in college"
          value={years}
          onChange={setYears}
          min={1}
          max={6}
          step={1}
          format={(value) => `${value} ${value === 1 ? "year" : "years"}`}
        />
        <Slider
          label="Loan interest rate"
          value={rate}
          onChange={setRate}
          max={15}
          step={0.01}
          format={(value) => `${value.toFixed(2)}%`}
        />
        <Slider
          label="Time to pay it back"
          value={repayYears}
          onChange={setRepayYears}
          min={5}
          max={25}
          step={5}
          format={(value) => `${value} years`}
        />
      </div>
      <div className="card mt-6 p-5 sm:p-7">
        <p role="status" className="text-xl font-bold text-navy">
          {gap === 0
            ? "After aid, both colleges cost the same."
            : `After aid, ${names[gap > 0 ? 1 : 0]} costs ${dollars(Math.abs(gap))} less a year.`}
        </p>
        <table className="mt-5 w-full text-right tabular-nums">
          <thead className="border-b-2 border-line">
            <tr>
              <th scope="col" className="py-3 text-left">Estimate</th>
              {names.map((name) => (
                <th key={name} scope="col" className="py-3 pl-3">{name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label} className="border-b border-line">
                <th scope="row" className="py-3 text-left font-medium">{label}</th>
                {results.map((result, i) => (
                  <td key={names[i]} className="py-3 pl-3 font-bold text-navy">{dollars(value(result))}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {results.some((result) => result.borrowed / years > 5500) && (
          <p className="mt-5">
            <strong>Check the loan limits.</strong> Most students who count as dependents can borrow $5,500 in federal
            loans the first year, rising to $7,500 by the third. Past that, families often turn to other loans, which can
            cost more.
          </p>
        )}
      </div>
    </>
  );
}
