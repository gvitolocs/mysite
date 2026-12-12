# Agent notes

Astro 7 static site. All UI components are SolidJS (`.tsx`, `jsxImportSource: solid-js`) under `src/components/`.

- Solid, not React: use `class` (not `className`), `onClick`, `<For>`/`<Show>` or `.map`, no `key` props,
  CSS variables in `style={{ "--d": "0.1s" }}`. Icons come from `lucide-solid` and `simple-icons`.
- Components rendered from `src/pages/index.astro` WITHOUT a `client:*` directive become static HTML with zero JS.
  Only true islands get a directive: `Navbar` (`client:load`) and `HeroField` (`client:idle`). Keep it that way.
- Images live in `src/assets/` and are optimized at build time with `getImage` from `astro:assets` in `index.astro`,
  then passed to Solid components as props (`src`, `srcset`, `width`, `height`).
- Motion is GSAP (`gsap` + `ScrollTrigger`), initialized from `src/scripts/motion.ts` via the page `<script>` in
  `index.astro`. It is progressive enhancement only: static HTML must stay fully visible without JS, and every
  tween lives inside `gsap.matchMedia()` / `gsap.context()` so reduced motion, Save-Data and coarse pointers
  skip it. Nothing may hide content before that module runs (no inline head script, no `.motion-ok` CSS):
  the hero entrance is a `gsap.from()` inside `motion.ts`, so a slow, blocked or missing bundle leaves it readable.
- Ambient CSS animation (marquee, diagram flows, scroll-progress bar, bar-grow) stays in `src/styles/global.css`
  behind `prefers-reduced-motion: no-preference`. No scroll hijacking, no pinned sequences on mobile.
- Production domain is `gvitolo.me`; `site` in `astro.config.mjs` drives canonical/OG and must stay correct.
- Copy and links live in `src/data/content.ts`; facts there are verified, so never invent numbers or features.
- Run npm commands on nezopt (Linux node_modules): `ssh nezopt 'cd ~/Projects/mysite-revamp && npm run build'`.
  Type check: `npm run check`.
- `poko/` is a separate project (Poko Genesis: SolidJS + Vite + three.js) served at `/poko/`. It has its own
  `package.json`, `AGENTS.md` and tests; the root `npm run build` builds it into `dist/poko/`.
