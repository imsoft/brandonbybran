import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import csp from "./src/lib/csp.mjs";

// El sitemap lleva la fecha de cada recurso para que los buscadores sepan qué es nuevo.
function conFecha(pagina) {
  const id = pagina.url.match(/\/recursos\/([^/]+)$/)?.[1];
  if (id) pagina.lastmod = readFileSync(`src/content/recursos/${id}.mdx`, "utf8").match(/^fecha: (\S+)/m)[1];
  return pagina;
}

export default defineConfig({
  site: "https://brandonbybran.com",
  trailingSlash: "never",
  integrations: [react(), mdx(), sitemap({ serialize: conFecha }), csp()],
  vite: { plugins: [tailwindcss()] },
});
