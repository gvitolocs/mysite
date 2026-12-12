# Giuseppe Vitolo's portfolio

Live site: https://gvitolo.me/ · Poko Genesis, the 3D voxel experiment: https://gvitolo.me/poko/

Static [Astro](https://astro.build) site whose UI is written in [SolidJS](https://www.solidjs.com). Shared copy and project links are in `src/data/content.ts`.

- Components render to plain HTML at build time. Only two Solid islands ship hydration JavaScript: `Navbar` (scroll state, mobile menu, active section) and `HeroField` (about 14 KB of JS in total), plus one bundled module script for the motion system below.
- The hero background is a particle field written in Rust (`wasm/hero-field`): simulation and pixels run as WebAssembly, and JavaScript only copies each frame to a canvas. It loads when the page is idle and stays off for `prefers-reduced-motion` and Save-Data.
- Page motion is [GSAP](https://gsap.com) (`gsap` + `ScrollTrigger`, initialized in `src/scripts/motion.ts`): a staggered hero entrance, scroll-triggered section reveals and gentle screenshot parallax. Everything is progressive enhancement — the static HTML is fully visible without JS — and `gsap.matchMedia()`/`gsap.context()` keep reduced-motion, Save-Data and coarse-pointer visitors free of animation.
- Ambient CSS animation (marquee, SVG flows, scroll-progress bar, metric bars) sits behind `prefers-reduced-motion: no-preference`.
- Project screenshots are real captures of the live sites (`src/assets/projects`), converted to AVIF at build time. Projects without a public screenshot show a diagram labelled as an architecture diagram, built only from the facts below.
- Technology logos come from [simple-icons](https://simpleicons.org) through one cached sprite (`/icons.svg`); UI icons come from [lucide](https://lucide.dev).

## Local development

```sh
npm ci
npm run cv:sync
npm run dev
```

Before publishing:

```sh
npm run check
npm run build
```

`npm run build` also builds [Poko Genesis](poko/README.md) (`poko/`, its own SolidJS + Vite + three.js project) with `BASE_PATH=/poko/` and copies it to `dist/poko/`. `vercel.json` caches its hashed assets as immutable.

`npm run wasm:build` rebuilds `public/wasm/hero_field.wasm`. It needs Rust with the `wasm32-unknown-unknown` target and uses `wasm-opt` when available. The built file is committed, so Vercel builds the site without a Rust toolchain.

`npm run cv:sync` downloads `Giuseppe_Vitolo_EN.pdf` from the resume repository and validates the PDF header before replacing `public/cv.pdf`. The portrait is `src/assets/giuseppe-vitolo.jpg` (also in `public/` for the Open Graph image), taken from an existing CV.

The existing Vercel project is `mysite` (`prj_RvC32Suxq8gRmV5mvKbrvjQOppus`) in `giuseppevitolo17s-projects`; `vercel.json` selects the Astro preset. Production is served on the custom domain `gvitolo.me`; `site` in `astro.config.mjs` is `https://gvitolo.me`, which drives the canonical link and Open Graph URL. Keep the DNS and the existing `vercel.json` redirects/cache headers untouched.

## Project figures

Pokoin home-feed measurements compare the direct Pi API baseline with the optimized serving path through the cached edge: September 29, 2026, eight concurrent requests. They describe end-to-end results rather than a Rust-only speedup. The documented Rust production migration covers autocomplete.

Historical price imports comprise 52,940,443 English/Japanese Pokemon observations, 951 archives and 32 monthly PostgreSQL partitions. The September 30 snapshot contains 624,798 product/variant rows and 510,593 distinct products. Dataset rows are not sales or user counts.

CardRails is marked as in development; the prduct DPP assessment is a sprint prototype. The prduct internship uses the year 2026 because precise months and the formal role title have not yet been confirmed.
