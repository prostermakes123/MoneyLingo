# MoneyLingo

Free, bite-sized financial literacy lessons for high school students. Next.js, TypeScript and Tailwind.

```
npm install
npm run dev     # http://localhost:3000
npm test        # curriculum checks
npm run lint
npm run build
```

No environment variables are needed.

- `src/config/brand.ts`: name, tagline and description
- `src/content/units/`: one file per unit. Array order is lesson order.
- `src/content/schema.ts`: the shape every lesson and question must have

Progress lives in the browser's local storage (`src/lib/progress.ts`), keyed by lesson slug, so don't change a slug after release.

To add a lesson, give its record a `content` object. It then unlocks on the path by itself. `unit-1-section-1.ts` is the example to follow.
