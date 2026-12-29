# brandonbybran.com

Sitio personal de @brandonbybran: recursos de los videos, contacto de imSoft y tres minijuegos. Hecho con Astro; los juegos son islas de React.

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm check    # tipos
pnpm test     # compila y revisa enlaces, páginas y la calculadora
```

## Agregar un recurso

Crea `src/content/recursos/mi-recurso.mdx`:

```mdx
---
titulo: "Título de la página"
corto: "Título corto para la tarjeta"
resumen: "Una o dos frases."
buscador:           # así sale en Google
  titulo: "Con las palabras que alguien buscaría (máx. 60)"
  descripcion: "Qué se lleva quien entra (máx. 160)"
tema: ia            # ia | software | dinero | emprender | contratar
tipo: "Prompt"
fecha: 2026-12-11
video: https://www.tiktok.com/@brandonbybran/video/...   # opcional
---

Texto normal en Markdown.
```

Componentes que puedes usar adentro sin importarlos: `<Prompt>`, `<Lista>` y `<Calculadora />`.

## Publicar

La página es estática y está lista para Cloudflare Workers (`wrangler.jsonc`). Compilación: `pnpm build`. Publicación: `npx wrangler deploy`.

`pnpm cloudflare` la corre en tu computadora igual que en Cloudflare.

Los encabezados de seguridad están en `public/_headers`. La CSP se arma sola en cada build (`src/lib/csp.mjs`) con la huella de los scripts en línea. Si una página va a cargar algo de otro dominio, como un video incrustado, hay que autorizarlo ahí.
