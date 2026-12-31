import type { Activity } from "@/content/schema";

type Game<Kind extends Activity["kind"]> = Extract<Activity, { kind: Kind }>;

/** Money left after each month's bills, for the choices made so far. The game stops at the first month that comes up short. */
export function playMonths({ bills, months }: Pick<Game<"months">, "bills" | "months">, picks: number[]) {
  let left = 0;
  let due = bills;
  let owed = 0;
  const rows: { name: string; income: number; left: number }[] = [];
  for (const [i, pick] of picks.entries()) {
    const { name, income, choices } = months[i];
    const { now = 0, monthly = 0, owe = 0 } = choices[pick];
    due += monthly;
    owed += owe;
    left += income + now - due;
    rows.push({ name, income, left });
    if (left < 0) break;
  }
  return { rows, left, due, owed };
}

/** Every line on the dial's slip, to the cent. */
export function dialLines({ sliders, lines }: Pick<Game<"dial">, "sliders" | "lines">, values: number[]) {
  return lines.map(({ base = 0, per }) => {
    const sum = sliders.reduce((total, _, i) => total + per[i] * values[i], base);
    return Math.round(sum * 100) / 100;
  });
}

/** What's still off in this round, or undefined when it's solved. */
export function dialMiss(game: Pick<Game<"dial">, "sliders" | "lines" | "rounds">, round: number, values: number[]) {
  const totals = dialLines(game, values);
  for (const { on, min, max } of game.rounds[round].goals) {
    const slider = game.sliders.findIndex(({ name }) => name === on);
    const value = slider >= 0 ? values[slider] : totals[game.lines.findIndex(({ name }) => name === on)];
    if (min && value < min.at) return min.no;
    if (max && value > max.at) return max.no;
  }
}
