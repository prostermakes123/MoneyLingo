import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: "Educators",
  description: `What ${brand.name} covers and what's planned for classrooms.`,
};

export default function EducatorsPage() {
  return (
    <div className="wrap max-w-3xl space-y-12 py-14 text-lg sm:py-20">
      <header>
        <h1 className="text-4xl sm:text-5xl">Personal finance practice that fits in a warm-up</h1>
        <p className="mt-6">
          {brand.name} is a free course for grades 9 to 12. Each lesson is planned for 3 to 5 minutes and runs in a
          browser, so it can open class, fill the last few minutes or go home as practice.
        </p>
      </header>
      <section>
        <h2 className="text-2xl">How a unit is built</h2>
        <p className="mt-4">
          Each unit is split into sections of related lessons. Most sections end in a checkpoint, and each unit ends in a
          practical challenge or a final checkpoint. Some units also have a longer simulation that puts the lessons to
          use: a month of paychecks, a first week on your own, a detective case about a bank statement, a day at a
          tax desk, a time machine for savings, a climb up a credit score wall, a debt payoff
          battle, a stormy year of insurance claims, twins on two career paths, a first apartment, a week running a stock exchange and a roller coaster ride through the market. Students can retry anything and see why each answer is right or wrong.
        </p>
        <p className="mt-6">
          <Link href="/curriculum" className="btn btn-primary">Read the full curriculum</Link>
        </p>
      </section>
      <section>
        <h2 className="text-2xl">Before you use it in class</h2>
        <p className="mt-4">
          Lessons are still being written, and a qualified educator hasn&apos;t reviewed them yet. Please wait for that
          review before using them for graded work.
        </p>
      </section>
      <section>
        <h2 className="text-2xl">Planned for later</h2>
        <p className="mt-4">
          Teacher accounts, class codes, assignments and class progress aren&apos;t available yet. They&apos;ll come after
          the student experience, once student privacy requirements are worked out.
        </p>
      </section>
    </div>
  );
}
