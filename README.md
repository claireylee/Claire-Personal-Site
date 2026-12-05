# Claire personal site

<!-- Portfolio blueprint for product engineering roles. Structure and placeholder copy only — design is yours to evolve.

## Quick start

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| URL | Purpose |
| --- | --- |
| `/` | Welcome page (first thing visitors see) |
| `/about` | About me |
| `/work` | Projects / work |
| `/hobbies` | Personal interests |
| `/contact` | Email and links |

Header nav appears on every page and links between these routes.

## What's here

| Piece | Path | Purpose |
| --- | --- | --- |
| Copy / links | `src/data/content.ts` | Name, nav, welcome, projects, bio, hobbies, contact |
| Shared chrome | `src/app/layout.tsx` | Header + footer around all pages |
| Page routes | `src/app/*/page.tsx` | One file per page |
| Components | `src/components/` | Welcome, About, Work, Hobbies, Contact, Header, Footer |
| Styles | `src/app/globals.css` | Minimal layout tokens + structure |

## Suggested build order

1. Replace placeholders in `content.ts` with real copy and links.
2. Redesign in `globals.css` (or move styles into components) — fonts, color, motion, layout.
3. Turn each project into a case study route under `src/app/work/[slug]/` when you're ready.
4. Add a resume PDF to `public/` and link it from `content.ts`.

## Scripts

- `npm run dev` — local server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint
