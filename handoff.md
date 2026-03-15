# HANDOFF.md — CYBERBABY Next.js 15 Migration

## Tech Stack

| Layer | Before | After |
|-------|--------|-------|
| Framework | Vanilla JS + Vite | **Next.js 15 + React 19** |
| Animation (scroll) | GSAP + ScrollTrigger | **GSAP 3 + ScrollTrigger** (unchanged) |
| Animation (UI) | — | **Framer Motion 11** (drag, spring, FLIP) |
| Smooth Scroll | — | **Lenis** (`infinite: true`) |
| 3D | Three.js (raw) | **React Three Fiber v9 + Drei** |
| DB/Auth | Supabase (browser only) | **Supabase SSR** (`@supabase/ssr` + `cookies()`) |
| Styling | Plain CSS | **Plain CSS** (CSS variables, no Tailwind) |
| Deploy | Vercel | **Vercel** (unchanged) |

## Animation Separation Rules

| Engine | Scope | DOM Nodes |
|--------|-------|-----------|
| **GSAP** | Scroll-driven parallax, ScrollTrigger reveals, timeline sequences | `.g-item` inner elements, `.scroll-reveal` |
| **Framer Motion** | Drag physics, spring hover, FLIP viewer transitions, `AnimatePresence` | `motion.div` wrappers in `GalleryItem`, `ImageViewer` overlay |
| **Rule** | NEVER apply both engines to the same DOM node | — |

## Z-Index Architecture

```
Orb (0) → Content (1) → Gallery Items (10) → Nav (100) →
Viewer (1000) → Toast (2000) → Grain (5000) → Loader (8000) → Admin (9000)
```

Defined as CSS variables in `app/globals.css` `:root`.

## Scattered Gallery Layout

- **Algorithm**: `lib/scatter.ts` — 5-column virtual grid, snake-pattern traversal
- **Deterministic**: `mulberry32` seeded PRNG from `seedFromIds(work.id[])` — prevents hydration mismatch between server/client
- **Jitter**: ±4vw horizontal, ±80px vertical per item
- **Sizes**: Random from `[16, 20, 24, 28, 34, 40]` vw
- **Collision**: 40px minimum gap, up to 20 retry shifts downward
- **Infinite scroll**: Two duplicate sets rendered; second set offset by `totalHeight` — Lenis `infinite: true` creates seamless tiling
- **Mobile (<=680px)**: Falls back to single-column flow layout (no scatter)

## Data Layer & Security

### Server/Client Split

| Context | Module | Function |
|---------|--------|----------|
| Server Components | `lib/supabase.ts → createServer()` | Uses `@supabase/ssr` + `cookies()` (Next.js 15 async) |
| Client Components | `lib/supabase.ts → createClient()` | Uses `createBrowserClient` |
| Mutations | `lib/actions.ts` (`"use server"`) | `getWorks`, `createWork`, `editWork`, `removeWork`, `toggleWorkVisibility`, `getSettings`, `updateSettings` |

### Admin Auth Flow

1. User navigates to `/admin` → `middleware.ts` checks `admin_session` cookie
2. No cookie → redirect to `/login?redirect=/admin`
3. Login form POSTs to `/api/admin/auth/route.ts` → validates against `ADM_PASS`
4. Success → sets `httpOnly` + `secure` cookie (24h TTL) → redirect to `/admin`
5. Logout → DELETE `/api/admin/auth` → clears cookie

**Previous approach** (client-side `ADM_PASS` visible in DevTools) is eliminated.

## Theme Engine

- **Default**: B&W dark (`DEFAULT_COLORS` in `lib/constants.ts`)
- **Light**: Cream (`LIGHT_COLORS` in `lib/constants.ts`)
- **Custom**: Any colors via admin color pickers
- **Mechanism**: `applySettings()` writes CSS variables to `:root`, adds/removes `.theme-light` class
- **Persistence**: `settings.colors` + `settings.theme` saved to Supabase `settings` table (id=1)
- **Orb sync**: OrbShader uniforms (`uBgColor`, `uLightColor`, `uNoiseVal`) update reactively via `useEffect`

## File Map

```
app/
  layout.tsx          ← Root layout (SmoothScroll + Toast)
  page.tsx            ← SSR: fetchWorks + fetchSettings → Gallery, Hero, About, Footer
  globals.css         ← All CSS variables, theme classes, component styles
  login/page.tsx      ← Password form (Suspense-wrapped useSearchParams)
  admin/page.tsx      ← SSR: getWorks + getSettings → AdminPanel
  api/admin/auth/
    route.ts          ← POST (login) / DELETE (logout)
middleware.ts         ← Protects /admin/* routes

components/
  SmoothScroll.tsx    ← Lenis infinite + GSAP ticker sync + LenisContext
  Gallery.tsx         ← Scattered layout + infinite scroll (dual-set rendering)
  GalleryItem.tsx     ← Framer Motion drag + magnetic hover + layoutId FLIP
  ImageViewer.tsx     ← FLIP viewer + progressive hi-res loading + keyboard/swipe
  ScrollReveal.tsx    ← useGSAP + ScrollTrigger wrapper
  OrbShader.tsx       ← R3F Canvas + GLSL simplex noise (1:1 port from main.js)
  OrbBackground.tsx   ← dynamic(import OrbShader, { ssr: false })
  AdminPanel.tsx      ← Full CRUD + color pickers + theme switch + random palette
  Toast.tsx           ← Global showToast() via module-level ref

lib/
  types.ts            ← Work, Settings, Colors, DbWork, DbSettings interfaces
  constants.ts        ← DEFAULT_COLORS, LIGHT_COLORS, DEFAULT_NOISE, ADM_PASS
  supabase.ts         ← createServer(), createClient(), mappers, SSR fetchers
  actions.ts          ← "use server" mutations with revalidatePath('/')
  scatter.ts          ← mulberry32 PRNG + calculateScatter() algorithm
```

## Known Issues

1. **No automated tests** — manual verification only
2. **Gallery images in `public/gallery/`** (~30MB WebP) tracked by git — consider git-lfs or Supabase Storage migration
3. **THREE.Clock deprecated** in v0.183 — OrbShader uses `useFrame` clock instead (resolved by R3F migration)
4. **Base64 in Supabase `image` column** — old rows removed, new system uses `/gallery/` URLs
5. **Admin font color inline style** — persists after settings reset (inherited from original codebase)
6. **Framer Motion `layoutId` FLIP** — requires `AnimatePresence` parent and matching IDs between GalleryItem ↔ ImageViewer; if IDs don't match, falls back to fade

## What Changed (git diff summary)

### New Files (Next.js migration)
- `app/layout.tsx`, `app/page.tsx`, `app/globals.css`
- `app/login/page.tsx`, `app/admin/page.tsx`
- `app/api/admin/auth/route.ts`
- `middleware.ts`
- `next.config.ts`, `tsconfig.json`
- `components/`: SmoothScroll, Gallery, GalleryItem, ImageViewer, ScrollReveal, OrbShader, OrbBackground, AdminPanel, Toast
- `lib/`: types.ts, constants.ts, supabase.ts, actions.ts, scatter.ts

### Modified Files
- `package.json` — scripts changed to `next dev`/`next build`, new deps added
- `.env` — `VITE_*` → `NEXT_PUBLIC_*`
- `CLAUDE.md` — added Figma MCP design system rules

### Preserved (not migrated yet)
- `main.js` — original vanilla JS (archived reference)
- `styles.css` — original CSS (superseded by `globals.css`)
- `supabase.js` — original data layer (superseded by `lib/supabase.ts`)

---

**Next Phase**: Hero section, Nav, Footer, Cursor components (Phase 8-10 from plan)
