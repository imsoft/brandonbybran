# brandonbybran.com

Sitio estático en Astro. Para dueños de negocio en México, en español y de tú.

- Cada recurso es un archivo `.mdx` en `src/content/recursos/`. El esquema está en `src/content.config.ts`.
- Enlaces, WhatsApp y temas viven en `src/lib/sitio.ts`.
- Los estilos del sitio están en `src/styles/sitio.css`. `juegos.css` (Tailwind) solo lo cargan los minijuegos.
- Marca: logo con la palabra resaltada, como en los subtítulos de los videos. Fondo papel (#f4f4f1), tarjetas blancas, texto en tinta #15172b. El color principal rota entre azul, morado, rojo y verde en cada visita o recarga (`data-tema` en `<html>`, script en `Base.astro`); el amarillo no entra porque a Brandon le pareció chillante, solo queda en el tema Emprender. Colores siempre planos, sin degradados, emojis ni dibujos de personas.
- Letra: Montserrat 900 en títulos y Figtree en texto. El resaltador (`<mark class="resalta">`) va una sola vez por título; en los recursos se elige con `resalta` en el `.mdx`.
- Cada tema tiene su color (`data-tema`): `--c` para bloques, `--sobre` para el texto encima y `--letra` para texto sobre fondo claro. El logo de la cabecera toma el color del tema.
- Íconos: `<Icono nombre="…" />` en línea junto a texto, con `bloque` para destacar. Los SVG están en `src/assets/iconos/`.
- Las animaciones de entrada se declaran en `src/lib/entradas.ts` (qué se anima) y al final de `sitio.css` (cómo). Se apagan con `prefers-reduced-motion`.
- `buscador` en cada `.mdx` es lo que sale en Google (título y descripción); los datos para buscadores e IA (schema.org) están en `src/lib/datos.ts`.
- No inventar casos, cifras ni testimonios. Los casos reales van en `src/lib/casos.ts` y solo cuentan lo que ya está publicado en el portafolio de imSoft.
- Antes de subir: `pnpm check && pnpm test`.
