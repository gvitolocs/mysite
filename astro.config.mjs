// @ts-check
import { defineConfig } from "astro/config";
import solid from "@astrojs/solid-js";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Production domain is gvitolo.me (the Vercel project serves it); canonical/OG must match.
  site: "https://gvitolo.me",
  integrations: [solid()],
  vite: { plugins: [tailwindcss()] },
  // One page: inlining the CSS removes the only render-blocking request.
  build: { inlineStylesheets: "always" },
});
