# brandonbybran.com

Sitio estático en Astro. Para dueños de negocio en México, en español y de tú.

- Cada recurso es un archivo `.mdx` en `src/content/recursos/`. El esquema está en `src/content.config.ts`.
- Enlaces, WhatsApp y temas viven en `src/lib/sitio.ts`.
- Los estilos del sitio están en `src/styles/sitio.css`. `juegos.css` (Tailwind) solo lo cargan los minijuegos.
- Diseño minimalista: blanco y negro, una tipografía, líneas finas. Sin calcomanías, ilustraciones ni bloques de color.
- No inventar casos, cifras ni testimonios. Los casos reales van en `src/lib/casos.ts`; mientras esté vacío, la sección no sale en producción.
- Antes de subir: `pnpm check && pnpm test`.
