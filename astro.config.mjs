import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import csp from "./src/lib/csp.mjs";

export default defineConfig({
  site: "https://brandonbybran.com",
  trailingSlash: "never",
  integrations: [react(), mdx(), sitemap(), csp()],
  vite: { plugins: [tailwindcss()] },
});
