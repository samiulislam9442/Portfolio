# Creative Developer Portfolio

Next.js (App Router) portfolio with a local-first admin dashboard. No authentication, no external database.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

- Public site: `/`
- Dashboard: `/dashboard`
- Preview your local edits on the public site: `/?preview=local`

## How data works (important)

| Mode | Source | Used by |
| --- | --- | --- |
| Admin | IndexedDB in *your* browser (Dexie) | `/dashboard`, `/?preview=local` |
| Public | `public/data/portfolio.json` + `public/images/*` | everyone else |

1. Edit content in `/dashboard`.
2. `Dashboard → Data → Download snapshot`.
3. Unzip it into the project root (fills `public/data` and `public/images`), commit, redeploy.

Edits do not update the deployed site automatically, IndexedDB data is per browser and does not sync across devices,
and contact messages are saved locally only (never emailed, never part of a snapshot). Export a backup regularly.

## Structure

```
src/app/(public)        public page
src/app/dashboard       dashboard routes ([section] is driven by lib/dashboard/config.tsx)
src/components/portfolio  public sections
src/components/effects    cursor, fire + lightning canvas
src/components/three      lazy-loaded R3F hero scene
src/components/dashboard  CRUD manager, forms, data tools
src/lib/db                Dexie schema (+ migration notes), seed
src/lib/services          CRUD, images (Blob), backup/restore, snapshot
src/lib/validations       Zod schemas (types are inferred from them)
src/lib/animations        GSAP registration, Lenis helper, fire/lightning engines
```

## Extending

- New dashboard module: add an entry to `SECTIONS` in `src/lib/dashboard/config.tsx` and a Zod schema.
- Schema change: add `this.version(n)` in `src/lib/db/index.ts` (never edit an old version).

## Notes

- Starter content is neutral placeholder text. Replace it in the dashboard.
- Effects (cursor, fire, lightning, 3D) are off on touch devices / reduced motion and configurable in Dashboard → Theme.
- Particles are drawn by a small original canvas engine, so `tsParticles` was intentionally not added (it would duplicate it).
- shadcn/ui is not installed through its CLI; the UI primitives in `src/components/ui` follow the same pattern (cva + tailwind-merge).
