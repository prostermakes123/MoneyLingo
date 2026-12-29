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

Lesson slugs will be the key for saved progress, so don't change one after release.
