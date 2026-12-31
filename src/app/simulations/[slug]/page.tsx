import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BudgetSimulator } from "@/components/simulators/budget";
import { CollegeSimulator } from "@/components/simulators/college";
import { CompoundSimulator } from "@/components/simulators/compound";
import { MonthGame } from "@/components/simulators/month";
import { PortfolioSimulator } from "@/components/simulators/portfolio";
import { TownGame } from "@/components/simulators/town";
import { simulators } from "@/content/simulators";

const views = {
  town: TownGame,
  "survive-the-month": MonthGame,
  budget: BudgetSimulator,
  "compound-interest": CompoundSimulator,
  portfolio: PortfolioSimulator,
  "college-cost": CollegeSimulator,
};

export const dynamicParams = false;
export const generateStaticParams = () => simulators.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return simulators.find((simulator) => simulator.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const simulator = await find(params);
  return { title: simulator?.title, description: simulator?.intro };
}

export default async function SimulatorPage({ params }: Props) {
  const simulator = await find(params);
  if (!simulator) notFound();
  const View = views[simulator.slug];

  return (
    <div className="wrap py-10 sm:py-14">
      <Link href="/simulations" className="link">All games and simulators</Link>
      <h1 className="mt-5 text-4xl sm:text-5xl">{simulator.title}</h1>
      <p className="mt-4 text-lg">{simulator.intro}</p>
      <View />
      <section className="mt-10 max-w-3xl">
        <h2 className="text-xl">What this leaves out</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {simulator.assumptions.map((text) => (
            <li key={text}>{text}</li>
          ))}
          <li>This is for learning. It isn&apos;t financial advice.</li>
        </ul>
      </section>
    </div>
  );
}
