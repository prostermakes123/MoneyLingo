# MoneyLingo

Free, bite-sized financial literacy lessons for high school students. Next.js, TypeScript and Tailwind.

```
npm install
npm run dev     # http://localhost:3000
npm test        # curriculum, progress and simulator checks
npm run lint
npm run build
```

No environment variables are needed. To open every lesson on a test site, set `NEXT_PUBLIC_UNLOCK_ALL` to `1` and deploy again. Remove it before launch.

- `src/config/brand.ts`: name, tagline and description
- `src/content/units/`: one file per unit. Array order is lesson order.
- `src/content/simulators.ts`: simulator titles and assumptions. The maths is in `src/lib/finance.ts`.
  The college loan rate changes every July, so update it there and in `src/components/simulators/college.tsx`.
- Facts that change every year, and where they are:
  - Tax amounts (standard deduction, brackets, Social Security limit): `unit-5-section-1.ts` and `unit-5-section-2.ts`
  - Pell Grant maximum: `unit-6-section-1.ts`
  - Federal student loan rules: `unit-3-section-4.ts`
- `src/content/town.ts`: the jobs, homes, things to buy and surprises in Your town. Its rules are in `src/lib/town.ts`.
- `src/content/week.ts`: prices and events in the "First week on your own" simulation, a stop in Unit 1. Its rules are in `src/lib/week.ts`.
- `src/content/payday.ts`: pay, bills and events in the "Payday" simulation. Its rules are in `src/lib/payday.ts`.
- `src/content/case.ts`: the clues, statement and suspects in "The Missing $83", a stop in Unit 2. Its rules are in `src/lib/case.ts`.
- `src/content/debts.ts`: debts, offers and surprises in "Debt Monsters", a stop in Unit 3. Its rules are in `src/lib/debts.ts`.
- `src/content/month-events.ts`: the surprises in the Survive the Month game. Its rules are in `src/lib/month.ts`.
- `scripts/city.mjs`: draws `public/city.svg`, the city behind the lesson path. Run `node scripts/city.mjs` after changing it.
- `src/content/schema.ts`: the shape every lesson and question must have

Progress lives in the browser's local storage (`src/lib/progress.ts`), keyed by lesson slug, so don't change a slug after release.

To add a lesson, give its record a `content` object. It then unlocks on the path by itself. `unit-1-section-1.ts` is the example to follow.
