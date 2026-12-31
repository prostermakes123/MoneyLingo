import type { Metadata } from "next";
import Link from "next/link";
import { Coin } from "@/components/coin";
import { simulators } from "@/content/simulators";

export const metadata: Metadata = {
  title: "Games and simulators",
  description: "Play a money game, or try out budgeting, saving, investing and college costs with made-up money.",
};

export default function SimulationsPage() {
  return (
    <div className="wrap max-w-3xl py-12 sm:py-16">
      <h1 className="text-4xl sm:text-5xl">Try it with pretend money</h1>
      <p className="mt-5 text-lg">Play the games, move the sliders, make mistakes and see what happens. Your town is saved in this browser. Nothing else here is.</p>
      <ul className="mt-8 grid gap-4">
        {simulators.map((simulator) => (
          <li key={simulator.slug}>
            <Link href={`/simulations/${simulator.slug}`} className="card flex items-center gap-5 p-5 hover:bg-ground sm:p-6">
              <Coin color={simulator.color} icon={simulator.icon} />
              <span>
                <span className="block text-lg font-bold text-navy">{simulator.title}</span>
                <span className="block text-muted">{simulator.intro}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
