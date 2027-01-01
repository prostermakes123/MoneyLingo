# Pennywood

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
- `src/content/units/`: one file per unit, plus one per section. The order students see comes from `units` in `src/content/index.ts`.
- `src/content/simulators.ts`: simulator titles and assumptions. The maths is in `src/lib/finance.ts`.
  The college loan rate changes every July, so update it there and in `src/components/simulators/college.tsx`.
- Facts that change every year, and where they are:
  - Tax amounts (standard deduction, brackets, Social Security limit): `tax-time-section-1.ts`, and `get-paid-section-2.ts` for the Social Security limit
  - Retirement account limits: `grow-it-section-3.ts`
  - Pay by education, minimum wage and tipped wage: `get-paid-section-1.ts`
  - Pell Grant maximum: `after-graduation-section-1.ts`
  - Federal student loan rules: `after-graduation-section-1.ts`
- `src/content/town.ts`: the jobs, homes, things to buy and surprises in Your town. Its rules are in `src/lib/town.ts`.
- `src/content/week.ts`: prices and events in the "First week on your own" simulation, a stop in "Make It Last". Its rules are in `src/lib/week.ts`.
- `src/content/payday.ts`: pay, bills and events in the "Payday" simulation. Its rules are in `src/lib/payday.ts`.
- `src/content/case.ts`: the clues, statement and suspects in "The Missing $83", a stop in "Bank It". Its rules are in `src/lib/case.ts`.
- `src/content/desk.ts`: the people, papers and 2026 tax numbers in "The Tax Desk", a stop in "Tax Time". Its rules are in `src/lib/desk.ts`.
- `src/content/time-machine.ts`: the accounts, prices and ages in "Time Machine", a stop in "Set Some Aside". Its rules are in `src/lib/time-machine.ts`.
- `src/content/credit-climb.ts`: the holds, credit report and ledges in "Credit Climb", a stop in "Borrow Smart". Its rules are in `src/lib/credit-climb.ts`.
- `src/content/debts.ts`: debts, offers and surprises in "Debt Monsters", a stop in "Borrow Smart". Its rules are in `src/lib/debts.ts`.
- `src/content/storm-season.ts`: the coverage, prices and events in "Storm Season", a stop in "Protect It". Its rules are in `src/lib/storm-season.ts`.
- `src/content/dont-panic.ts`: the market, funds and headlines in "Don't Panic", a stop in "Grow It". Its rules are in `src/lib/dont-panic.ts`.
- `src/content/two-lives.ts`: the schools, awards and lenders in "Two Lives", a stop in "After Graduation". Its rules are in `src/lib/two-lives.ts`.
- `src/content/move-in.ts`: the apartments, lease, room and prices in "Move-In Day", a stop in "A Place of Your Own". Its rules are in `src/lib/move-in.ts`.
- `src/content/open-market.ts`: the companies, news and orders in "Open the Market", a stop in "Grow It". Its rules are in `src/lib/open-market.ts`.
- `src/content/month-events.ts`: the surprises in the Survive the Month game. Its rules are in `src/lib/month.ts`.
- `scripts/city.mjs`: draws `public/city.svg`, the city behind the lesson path. Run `node scripts/city.mjs` after changing it.
- `src/content/schema.ts`: the shape every lesson and question must have

Progress lives in the browser's local storage (`src/lib/progress.ts`), keyed by lesson slug, so don't change a slug after release.

To add a lesson, give its record a `content` object. It then unlocks on the path by itself. `get-paid-section-1.ts` is the example to follow.
