import Link from "next/link";
import { brand } from "@/config/brand";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-white">
      <div className="wrap flex flex-col gap-8 py-10 sm:flex-row sm:justify-between">
        <div className="max-w-md">
          <p className="text-lg font-bold">{brand.name}</p>
          <p className="mt-2 text-sm text-white/80">
            {brand.name} teaches how money works. It isn&apos;t personal financial, tax or investment advice, and every
            person and paycheck in our lessons is made up.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-1 font-medium">
          <Link className="py-1.5 hover:underline" href="/learn">Learn</Link>
          <Link className="py-1.5 hover:underline" href="/simulations">Games and simulators</Link>
          <Link className="py-1.5 hover:underline" href="/curriculum">Curriculum</Link>
          <Link className="py-1.5 hover:underline" href="/educators">Educators</Link>
          <Link className="py-1.5 hover:underline" href="/about">About</Link>
        </nav>
      </div>
    </footer>
  );
}
