import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const articulos = defineCollection({
  loader: glob({
    base: "./src/content/articulos",
    pattern: "**/*.md",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    tag: z.string().optional(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
    cover: z.string().optional(),
    visual: z.string().optional(),
  }),
});

export const collections = { articulos };
