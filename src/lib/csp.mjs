import { createHash } from "node:crypto";
import { globSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Política de seguridad del contenido (CSP): el navegador solo ejecuta los
// scripts del sitio. Los que van dentro del HTML se autorizan por su huella,
// que se calcula en cada build, así que no hay que mantener ninguna lista.
export const huellas = (html) =>
  [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter(([, atributos, codigo]) => codigo.trim() && !/type="application\/ld\+json"|\ssrc=/.test(atributos))
    .map(([, , codigo]) => `'sha256-${createHash("sha256").update(codigo).digest("base64")}'`);

export function politica(paginas) {
  const scripts = [...new Set(paginas.flatMap(huellas))].sort();
  return [
    "default-src 'self'",
    // cloudflareinsights es la analítica de Cloudflare, que se inyecta sola.
    `script-src 'self' https://static.cloudflareinsights.com ${scripts.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self' data:",
    "connect-src 'self' https://cloudflareinsights.com",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
}

export default function csp() {
  return {
    name: "csp",
    hooks: {
      "astro:build:done": ({ dir }) => {
        const dist = fileURLToPath(dir);
        const paginas = globSync("**/*.html", { cwd: dist }).map((p) => readFileSync(join(dist, p), "utf8"));
        const linea = `  Content-Security-Policy: ${politica(paginas)}`;
        // Cloudflare ignora las líneas de _headers de más de 2,000 caracteres.
        if (linea.length > 2000) throw new Error(`La CSP mide ${linea.length} caracteres; el máximo es 2000.`);
        const ruta = join(dist, "_headers");
        const antes = readFileSync(ruta, "utf8");
        if (!antes.includes("  # CSP")) throw new Error("Falta la marca # CSP en public/_headers");
        writeFileSync(ruta, antes.replace("  # CSP", () => linea));
      },
    },
  };
}
