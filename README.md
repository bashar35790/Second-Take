# Second Take

**Second Take** is an editorial film-review web application built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Sanity v3** as the headless CMS. It presents a curated **Editor's Pick** showcase, a filterable and sortable **Discover films** directory, and dedicated film pages with multi-category ratings (`Story`, `Performances`, `Visuals`), aggregate scoring, and interactive spoiler controls.

All page compositions and film/review content are stored in Sanity as structured schemas and reusable page-builder blocks, so non-technical editors can update copy, swap featured films, and add films/reviews without code changes.

## Live preview

- **Deployed site:** <https://second-take-kohl.vercel.app>
- **Sanity Studio:** <https://second-take-kohl.vercel.app/studio>

---

## Tech stack

| Layer        | Choice                                                                |
| :----------- | :-------------------------------------------------------------------- |
| Framework    | Next.js 16 (App Router, React Server Components)                      |
| UI           | React 19 + TypeScript (strict)                                        |
| Headless CMS | Sanity v3 (`sanity`, `next-sanity`) with embedded Studio at `/studio` |
| Styling      | Tailwind CSS v4 + CSS design tokens                                   |
| Fonts        | `next/font/google` - Instrument Serif (display) + Geist (UI/body)     |
| Validation   | Zod                                                                   |
| Testing      | Vitest + React Testing Library                                        |
| Deployment   | Vercel + Sanity Cloud                                                 |

---

## Getting started (zero-config local review)

Public content is read without any token, and `.env.example` is pre-filled with the public Sanity project/dataset that already contains the sample content. A reviewer can see the live site in under two minutes.

**Prerequisites:** Node.js 20+ and npm.

```bash
cd second-take

# 1. Create your local env file from the pre-filled public defaults
cp .env.example .env.local          # Windows PowerShell: Copy-Item .env.example .env.local

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open:

- **Site:** <http://localhost:3000>
- **Films directory:** <http://localhost:3000/films>
- **Sanity Studio:** <http://localhost:3000/studio>

> No `SANITY_API_WRITE_TOKEN` is required just to browse the site. It is only needed if you want to re-run the seed script.

---

## Environment variables

`.env.example` is kept in sync with every variable the app and scripts read:

| Variable                         | Required        | Scope           | Purpose                                                                  |
| :------------------------------- | :-------------- | :-------------- | :----------------------------------------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | Yes             | Public          | Sanity project ID (pre-filled).                                          |
| `NEXT_PUBLIC_SANITY_DATASET`     | Yes             | Public          | Dataset name (`production`, pre-filled).                                 |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Yes             | Public          | GROQ API version date (`2026-01-01`).                                    |
| `SANITY_API_WRITE_TOKEN`         | Seed only       | **Server-only** | Editor token used by `npm run seed`. Leave blank for read-only review.   |
| `SANITY_REVALIDATE_SECRET`       | Production only | **Server-only** | Verifies the `/api/revalidate` webhook for on-demand cache revalidation. |

Never commit `.env.local` or any write tokens. `.gitignore` excludes all `.env*` files except `.env.example`.

---

## Available scripts

Run from `second-take/`:

| Command              | Description                                                                                                            |
| :------------------- | :--------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`        | Start the Next.js dev server at <http://localhost:3000>.                                                               |
| `npm run build`      | Production build.                                                                                                      |
| `npm start`          | Serve the production build.                                                                                            |
| `npm run lint`       | Run ESLint.                                                                                                            |
| `npm test`           | Run the Vitest unit + component test suites once.                                                                      |
| `npm run test:watch` | Run Vitest in watch mode.                                                                                              |
| `npm run seed`       | Idempotently seed sample genres, films, reviews, site settings, and the home page (requires `SANITY_API_WRITE_TOKEN`). |

---

## Content model & reusable blocks

**Document schemas** (`src/sanity/schemas/documents/`):

- `siteSettings` - global brand title, navigation items, default description.
- `page` - modular page document with an ordered `blocks` array.
- `film` - title, slug, release year, genre reference, runtime, synopsis, still image.
- `review` - film reference, reviewer name, headline, optional `Story`/`Performances`/`Visuals` ratings, optional overall override, body, optional spoiler content, publish date.
- `genre` - taxonomy document.

**Reusable page blocks** (`src/sanity/schemas/blocks/`):

- `featuredFilmBlock` - the Editor's Pick hero (eyebrow label, featured film reference, CTA label).
- `filmDiscoveryBlock` - the Discover films section (heading, filter/sort toggles, default sort).

`PageBuilder` (`src/components/blocks/PageBuilder.tsx`) renders any page by switching on each block's `_type`, so editors control section order and presence from the CMS rather than hardcoded JSX.

---

## Editing content in Sanity Studio

You have two options:

1. **Use the deployed Studio** - the reviewer is invited as a member of the Sanity project, so `/studio` on the deployed URL works out of the box.
2. **Use your own Sanity project** - create a project/dataset, put its IDs in `.env.local`, add an Editor write token, and run `npm run seed` to populate sample content. Add `http://localhost:3000` as a CORS origin (with credentials) in Sanity Manage.

> **Important:** edits in Studio must be **Published** (not left as drafts) to appear on the site.

### How CMS edits reflect on the site

- **Local development:** reads bypass the cache (`cache: 'no-store'`), so edits appear on the next page refresh with no webhook needed.
- **Production:** reads are cached with Next.js cache tags. A Sanity webhook (`POST /api/revalidate`, verified with `SANITY_REVALIDATE_SECRET`) calls `revalidateTag`/`revalidatePath` when content is created, updated, or deleted.

---

## Project structure

```text
fullStack/
├── src/
│   ├── app/
│   │   ├── (site)/                 # Public site shell (Header + main)
│   │   │   ├── page.tsx            # Home - renders CMS "home" page blocks
│   │   │   ├── films/page.tsx      # Films directory
│   │   │   ├── films/[slug]/       # Film detail + reviews (+ not-found)
│   │   │   ├── loading.tsx         # Editorial skeleton loading UI
│   │   │   └── error.tsx           # Route error boundary
│   │   ├── studio/[[...tool]]/     # Embedded Sanity Studio
│   │   └── api/revalidate/         # Sanity webhook revalidation route
│   ├── components/
│   │   ├── blocks/                 # PageBuilder + FeaturedFilmBlock + FilmDiscoveryBlock
│   │   ├── film/                   # Rows, detail hero, reviews, spoiler toggle, discovery client
│   │   ├── layout/                 # Header, Container
│   │   └── ui/                     # StarRating, Button, SelectField
│   ├── lib/                        # ratings, filters, formatting utils
│   ├── sanity/                     # env, client, image builder, queries, schemas
│   └── types/cms.ts                # Strict CMS/domain types
├── scripts/seed.ts                 # Idempotent sample data seed script
├── seed-assets/                    # Local still images uploaded by the seed script
├── tests/                          # Vitest unit + component tests
├── sanity.config.ts                # Sanity Studio config
├── next.config.ts                  # Next.js config (cdn.sanity.io images)
└── .env.example
```

---

## Routes

| Route             | Description                                                           |
| :---------------- | :-------------------------------------------------------------------- |
| `/`               | Home - Editor's Pick hero + Discover films (CMS blocks).              |
| `/films`          | Films directory with the same filter/sort discovery UI.               |
| `/films/[slug]`   | Film detail header + reviews card; unknown slugs render a custom 404. |
| `/studio`         | Embedded Sanity Studio.                                               |
| `/api/revalidate` | Sanity webhook handler for on-demand revalidation.                    |

Discovery filters (`genre`, `year`, `sort`) are synced to the URL search params so filtered views survive reloads and can be shared.

---

## Sample data

The seed script creates deterministic documents (safe to re-run) covering every UI state:

- **The Quiet Harbor** (2026 · Drama) - featured Editor's Pick, one review with half-star `Story` rating and spoiler content.
- **One Stop Away** (2025 · Comedy) - rated film.
- **When Morning Comes** (2024 · Drama) - **no scored reviews → "Unrated"**.
- **Salt & Static** (2023 · Thriller) - **two reviews** to exercise multi-review layout and averaging.
- **The Long Orbit** (2022 · Sci-Fi) and **A Minor Key** (2021 · Drama) - additional genre/year variety.

---

## Testing & quality checks

```bash
cd fullStack
npx tsc --noEmit   # type-check
npm run lint       # eslint
npm test           # vitest unit + component suites
npm run build      # production build
```

---

## Deployment (Vercel)

The production deployment is live at **<https://second-take-kohl.vercel.app>**.

This repository is already linked to a Vercel project (`second-take`). The Next.js app lives at the repository root, so no Root Directory override is needed. Production deploys run with `npx vercel deploy --prod` (or automatically on push to `main`).

To deploy a fresh copy:

1. Import the repository in Vercel (the app is at the repository root).
2. Add `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`, and `SANITY_REVALIDATE_SECRET` to the project's environment variables.
3. Add the deployed origin to Sanity **CORS origins** (with credentials) so `/studio` works.
4. Register a Sanity webhook to `https://<your-app>.vercel.app/api/revalidate` on create/update/delete, filtered to `_type in ["page","film","review","genre","siteSettings"]`, using the same secret.

---

Built for the Lemonhive Full Stack Developer technical assessment.
