import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

// _drafts 폴더의 글은 개발 서버에서만 보입니다.
const blog = defineCollection({
  loader: glob({
    pattern: import.meta.env.DEV ? "**/*.mdx" : ["**/*.mdx", "!_drafts/**"],
    base: "./content",
    generateId: ({ entry }) => entry,
  }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    createdAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    updatedAt: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog };
