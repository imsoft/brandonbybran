import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import test from "node:test";
import { costoDeNoTenerlo } from "../src/lib/costo.mjs";
import { huellas } from "../src/lib/csp.mjs";

const paginas = globSync("dist/**/*.html");
const leer = (ruta) => readFileSync(join("dist", ruta), "utf8");

test("la calculadora saca mes, año y meses para recuperar", () => {
  assert.deepEqual(costoDeNoTenerlo(5, 800), { mes: 4000, anio: 48000, meses: null });
  assert.equal(costoDeNoTenerlo(5, 800, 30000).meses, 8);
  assert.deepEqual(costoDeNoTenerlo(NaN, 800, 100), { mes: 0, anio: 0, meses: null });
});

test("cada recurso tiene su página", () => {
  for (const f of globSync("src/content/recursos/*.mdx"))
    assert.ok(existsSync(join("dist/recursos", basename(f, ".mdx"), "index.html")), f);
});

test("las direcciones de los juegos siguen vivas", () => {
  for (const j of ["clicker", "pingpong", "laser"]) assert.match(leer(`${j}/index.html`), /astro-island/);
});

test("ningún enlace interno está roto", () => {
  for (const p of paginas)
    for (const [, href] of readFileSync(p, "utf8").matchAll(/<a[^>]+href="(\/[^"#]*)/g))
      assert.ok(existsSync(join("dist", href, "index.html")), `${p} apunta a ${href}`);
});

test("el inicio lleva a WhatsApp", () => {
  assert.match(leer("index.html"), /https:\/\/wa\.me\/523325365558\?text=/);
});

test("el color de la visita rota sin amarillo y los recursos conservan el suyo", async () => {
  const { readFile } = await import("node:fs/promises");
  const inicio = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
  const colores = JSON.parse(inicio.match(/const colores = (\[.*?\])/)[1]);
  assert.deepEqual([...colores].sort(), ["contratar", "dinero", "ia", "software"]);
  assert.doesNotMatch(inicio.match(/<html[^>]*>/)[0], /data-fijo/);
  const recurso = await readFile(new URL("../dist/recursos/cuanto-te-cuesta-no-tenerlo/index.html", import.meta.url), "utf8");
  assert.match(recurso.match(/<html[^>]*>/)[0], /data-tema="emprender"[^>]*data-fijo/);
});

test("los encabezados de seguridad autorizan todos los scripts de las páginas", () => {
  const encabezados = leer("_headers");
  assert.match(encabezados, /^  Strict-Transport-Security: max-age=31536000$/m);
  const csp = encabezados.match(/^  Content-Security-Policy: (.+)$/m)[1];
  assert.doesNotMatch(csp.match(/script-src[^;]*/)[0], /unsafe/);
  for (const p of paginas)
    for (const h of huellas(readFileSync(p, "utf8"))) assert.ok(csp.includes(h), `${p}: falta ${h}`);
});
