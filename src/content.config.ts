import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/projects",
  }),

  schema: z.object({
    number: z.string(),
    name: z.string(),
    category: z.string(),
    description: z.string(),
    image: z.string(),
    alt: z.string(),
    liveUrl: z.string().url(),
  }),
});

export const collections = { projects };
