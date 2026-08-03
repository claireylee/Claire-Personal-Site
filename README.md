# Claire personal site

Portfolio blueprint for product engineering roles. Structure and placeholder copy only — design is yours to evolve.

## Quick start

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What's here

| Piece | Path | Purpose |
| --- | --- | --- |
| Copy / links | `src/data/content.ts` | Name, projects, bio, contact — edit first |
| Page shell | `src/app/page.tsx` | Assembles sections |
| Sections | `src/components/` | Header, Hero, Work, About, Contact, Footer |
| Styles | `src/app/globals.css` | Minimal layout tokens + structure |

## Suggested build order

1. Replace placeholders in `content.ts` with real name, links, and project blurbs.
2. Redesign in `globals.css` (or move styles into components) — fonts, color, motion, layout.
3. Turn each project into a case study route under `src/app/work/[slug]/` when you're ready.
4. Add a resume PDF to `public/` and link it from `content.ts`.

## Scripts

- `npm run dev` — local server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint
