// Content collections: the use-case pages and the blog. A file that breaks this schema fails the build.
// The shared article schema is in the kit (site_kit/content/schema.mjs); this site adds its own front-matter fields.
import { existsSync, readdirSync } from "node:fs";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { articleSchema } from "site_kit/content/schema.mjs";

const article = articleSchema({
  extra: {
    key: z.string().max(28).optional(),   // the short label of the home page's link to this page (a use case); otherwise the title up to its first ":" or "?"
  },
});

// A collection exists only once its folder has a page: while both are empty, Astro has nothing to warn about
// (content.ts never asks for an empty collection either).
const hasPages = (dir: string) => existsSync(dir) && readdirSync(dir).some((f) => f.endsWith(".md"));

export const collections = {
  ...(hasPages("./src/content/use-cases") && { useCases: defineCollection({ loader: glob({ pattern: "*.md", base: "./src/content/use-cases" }), schema: article }) }),
  ...(hasPages("./src/content/blog") && { blog: defineCollection({ loader: glob({ pattern: "*.md", base: "./src/content/blog" }), schema: article }) }),
};
