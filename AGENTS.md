# AGENTS.md — affiliate-website

## Commands

```bash
npm run dev        # dev server (localhost:3000)
npm run build      # production build (includes typecheck)
npm run lint       # ESLint (next/core-web-vitals + typescript configs)
npm run seed       # prisma db seed (runs prisma/seed.ts via tsx)
```

No test framework is configured.

## Architecture

- **Next.js 16.2.12** — App Router (`src/app/`). No `pages/` directory.
- **Prisma 5.22.0 + SQLite** — downgraded from 7.x for Node v20.13.1 compatibility.
- **Tailwind CSS v4** — uses `@theme inline` syntax in `globals.css`.
- **Path alias**: `@/*` → `./src/*`.

## Prisma

- Schema at `prisma/schema.prisma` — models: `Category`, `Product`, `Click`.
- `.env` with `DATABASE_URL="file:./dev.db"` is gitignored.
- After schema changes: `npx prisma db push` (no migrations — SQLite).
- Seed: `tsx prisma/seed.ts` — upserts 6 categories + 15 products.
- Client generated to `node_modules/@prisma/client`.

## Pages & data fetching

| Route | Type | Notes |
|---|---|---|
| `/` | Static | Home with featured + latest products |
| `/products` | Static | Full catalog |
| `/products/[slug]` | SSG | Uses `generateStaticParams` |
| `/categories` | Static | Category listing |
| `/categories/[slug]` | SSG | Filtered product list |
| `/search` | Dynamic | Reads `searchParams.q` |

All server components read Prisma directly — no API routes.

## Conventions

- **No comments** in source files unless necessary.
- **ESLint warnings** about `<img>` should be fixed by using `next/image` + `next.config.ts` `remotePatterns`.
- **`src/components/layout/`** for Header/Footer, **`src/components/ui/`** for reusable UI.
- **`src/lib/`** for Prisma client, types, and utilities.
- Images from external URLs must be added to `next.config.ts` `images.remotePatterns`.
