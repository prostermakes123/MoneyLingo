import type { Metadata } from "next";
import { Penny } from "@/components/penny";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: "About",
  description: `Why ${brand.name} exists, and how it handles privacy and accuracy.`,
};

export default function AboutPage() {
  return (
    <div className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-[3fr_1fr]">
      <article className="max-w-2xl space-y-12 text-lg">
        <header>
          <h1 className="text-4xl sm:text-5xl">Money makes more sense when someone explains it</h1>
          <p className="mt-6">
            Your first paycheck, first card and first lease can all show up within a few years. {brand.name} is a free
            place to practice those decisions before they cost you anything.
          </p>
        </header>
        <section>
          <h2 className="text-2xl">Your privacy</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>There are no accounts, so we don&apos;t ask for your name, email or school.</li>
            <li>Your scores and the days you learned are saved only in the browser you&apos;re using. Clearing its site data erases them.</li>
            <li>We&apos;ll never ask for a bank login, card number or Social Security number.</li>
            <li>There are no ads and no behavior tracking.</li>
            <li>There are no public student profiles.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl">Getting it right</h2>
          <p className="mt-4">
            We&apos;re writing the lessons with Virginia&apos;s Economics and Personal Finance standards in mind, while
            keeping them useful in any state. A qualified educator hasn&apos;t reviewed them yet. That needs to happen
            before schools rely on them.
          </p>
          <p className="mt-4">
            Provided by {brand.name} using materials adapted in part from the FDIC&apos;s Money Smart Curriculum. The FDIC
            hasn&apos;t reviewed or endorsed this site.
          </p>
        </section>
        <section>
          <h2 className="text-2xl">Education, not advice</h2>
          <p className="mt-4">
            Lessons use made-up people and simplified numbers. They can&apos;t tell you what to do with your own money,
            taxes or investments. For that, talk with a parent, guardian or qualified professional.
          </p>
        </section>
      </article>
      <Penny className="mx-auto hidden w-52 lg:block" />
    </div>
  );
}
