import Link from "next/link";
import { Penny } from "@/components/penny";
import { SectionPath } from "@/components/section-path";
import { TownScene } from "@/components/town-scene";
import { TryQuestions } from "@/components/try-questions";
import { UnitIcon } from "@/components/unit-icon";
import { brand } from "@/config/brand";
import { units } from "@/content";

export default function HomePage() {
  return (
    <>
      <section className="overflow-hidden bg-linear-to-b from-white to-[#dff3f6]">
        <div className="wrap pt-14 text-center sm:pt-20">
          <h1 className="mx-auto max-w-4xl text-[2.75rem] sm:text-6xl lg:text-7xl">{brand.tagline}</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            Short lessons on paychecks, budgets, credit and investing, made for high school. Free, with no ads and no
            sign-up.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#try" className="btn btn-primary">Try a question</a>
            <Link href="/curriculum" className="btn btn-quiet">See all 120 lessons</Link>
          </div>
        </div>
        <div className="relative mt-4">
          <TownScene className="block h-64 w-full sm:h-80 lg:h-[26rem]" />
          <Penny className="absolute bottom-[14%] left-1/2 h-24 -translate-x-1/2 sm:h-28" />
        </div>
      </section>

      <section id="try" className="wrap grid items-start gap-10 py-20 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-28">
        <div className="lg:pt-6">
          <h2 className="text-3xl sm:text-4xl">Wrong answers count too</h2>
          <p className="mt-4 text-lg text-muted">
            Pick an answer and you&apos;ll see why it works or where it slips. Miss one and it comes back until you&apos;ve
            got it.
          </p>
        </div>
        <TryQuestions />
      </section>

      <section className="border-y-2 border-line bg-white">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
          <div>
            <h2 className="text-3xl sm:text-4xl">One road, six districts</h2>
            <p className="mt-4 text-lg text-muted">
              You start with what money is and finish with a plan for life after graduation. There&apos;s a checkpoint
              after every fifth lesson, and each unit ends in a challenge.
            </p>
            <ol className="mt-10 space-y-3">
              {units.map((unit) => (
                <li key={unit.slug}>
                  <Link
                    href={`/curriculum#${unit.slug}`}
                    className="-mx-3 flex items-center gap-5 rounded-2xl p-3 hover:bg-ground"
                  >
                    <UnitIcon unit={unit} />
                    <span>
                      <span className="block text-lg font-bold text-navy">{unit.title}</span>
                      <span className="block text-sm text-muted">{unit.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="mb-6 text-center text-xl">First stretch: {units[0].sections[0].title.toLowerCase()}</h3>
            <SectionPath unit={units[0]} section={0} start={1} />
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <h2 className="max-w-2xl text-3xl sm:text-4xl">Nothing to buy, nothing to give away</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          {brand.name} won&apos;t ask for your bank details, show you ads or sell your data. Every paycheck and purchase
          in the lessons is made up.
        </p>
        <p className="mt-6">
          <Link href="/about" className="link">How we handle privacy and accuracy</Link>
        </p>
      </section>
    </>
  );
}
