# Asmaa Design Kitchen

Site for a kitchen manufacturer in New Cairo: the workshop's work, its materials, a price estimate, and a way to leave a phone number.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero, services, process, gallery preview, testimonials, map, newsletter, consultation form |
| `/about`, `/services`, `/gallery`, `/offers` | The workshop, what it builds, finished kitchens, current offers |
| `/blog`, `/blog/[slug]` | Articles |
| `/calculator` | Price-per-square-metre kitchen calculator: length, width, material, countertop and accessories produce an estimate |
| `/contact` | Contact form and map |

## API routes

- `POST /api/calculator` — stores a calculator lead (dimensions, material, options, estimate).
- `POST /api/contact`, `POST /api/newsletter` — contact and newsletter submissions.
- `GET /api/order-tracking` — order status lookup.
- `GET /api/health` — health check.

`src/app/robots.ts` and `src/app/sitemap.ts` generate SEO files at build time.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, Framer Motion, Lucide icons |
| Database | PostgreSQL via Drizzle ORM (`drizzle-kit` for schema pushes) |

## Run locally

```bash
npm install
# set DATABASE_URL in .env
npx drizzle-kit push      # create tables
npm run dev
```

Production build: `npm run build && npm start`. `npm run lint` and `npm run typecheck` are wired to ESLint and `tsc --noEmit`.
