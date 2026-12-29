import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const recursos = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/recursos" }),
  schema: z.object({
    titulo: z.string(),
    resalta: z.string().optional(),
    corto: z.string(),
    resumen: z.string(),
    // Cómo sale en Google: con las palabras que alguien escribiría al buscarlo.
    buscador: z.object({ titulo: z.string().max(60), descripcion: z.string().max(160) }),
    tema: z.enum(["ia", "software", "dinero", "emprender", "contratar"]),
    tipo: z.string(),
    fecha: z.coerce.date(),
    video: z.url().optional(),
  }),
});

export const collections = { recursos };
