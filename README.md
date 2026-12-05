# OB Consulting Group website

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui · Framer Motion · React Three Fiber + drei · Lenis.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
```

## Where things live

| Path | What |
| --- | --- |
| `content/i18n/en.ts` | All interface copy (nav, headings, form labels and errors…) |
| `content/i18n/config.ts` | Locales, RTL map, `pick()` helper |
| `content/services.ts` | Services + the 4 hero showcase screens |
| `content/process.ts` / `projects.ts` / `stats.ts` / `why.ts` / `tech.ts` | Section content |
| `content/site.ts` | Email, LinkedIn, domain (**placeholders: replace before launch**) |
| `components/three/` | 3D hero: desk, monitor + HTML screens, agent, floor, camera rig, static poster |
| `components/sections/` | Page sections |
| `components/ui/` | shadcn primitives + Magnetic, TiltCard, Reveal, Backdrop, SmoothScroll |

## Before going live (search the code for `TODO`)

- `content/site.ts`: real email, LinkedIn URL, production domain.
- `content/stats.ts`: three stats are **placeholders** (shown with a "Placeholder value" tag).
- `content/projects.ts`: confirm each problem / solution with the client; results are **placeholders**.
  Add screenshots to `/public/work/` and set `image: "/work/name.webp"`.
- `components/sections/contact.tsx`: the form validates with zod and currently opens the
  visitor's email app (mailto). Replace with `app/api/contact/route.ts` + Resend.
- `content/tech.ts`: optional real logos in `/public/logos/`.

## 3D hero notes

- Built only from primitives: no models, textures or HDR files are downloaded.
- Loaded lazily (`next/dynamic`, `ssr: false`); the static SVG poster shows while it loads.
- The poster replaces the live scene on screens < 900 px, low-power / data-saver devices,
  missing WebGL, and when `prefers-reduced-motion` is set (`hooks/use-can-3d.ts`).
- `dpr` is capped at `[1, 2]` and drops to 1.25 if the frame rate falls; rendering pauses
  when the hero is off screen.
- Camera keyframes and stage timing: `components/three/stages.ts`.
- To use a `.glb` agent (Spline, Sketchfab, Blender), follow the note at the top of
  `components/three/agent.tsx`. Keep the file under 2 MB (Draco: `npx gltf-transform optimize`).

## Adding French and Arabic

1. Copy `content/i18n/en.ts` to `fr.ts` / `ar.ts`, typed as `Dictionary`, and register them in `content/i18n/index.ts`.
2. Fill the optional `fr` / `ar` keys in `content/*.ts`.
3. Move `app/page.tsx` to `app/[locale]/page.tsx` and pass the locale down; `<html dir>` already follows `localeDir` (Arabic = RTL).
4. Add an Arabic font in `app/layout.tsx` (Noto Kufi Arabic pairs with Unbounded).

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com: **Add New → Project**, import the repository.
   If the repository root is the parent folder, set **Root Directory** to `ob-consulting-group`.
3. Framework preset: Next.js (auto-detected). No environment variables needed yet.
4. Deploy, then add your domain in **Settings → Domains** and update `site.url` in `content/site.ts`.

Or from the terminal: `npm i -g vercel`, then `vercel` (preview) and `vercel --prod` inside this folder.
