import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const foundations = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/foundations" }),
  schema: z.object({
    title: z.string(),
    number: z.string(),
    summary: z.string(),
    thinkers: z.array(z.string()),
    keyWorks: z.array(
      z.object({
        title: z.string(),
        author: z.string(),
        year: z.string(),
        link: z.string(),
      }),
    ),
    relatedStudies: z.array(z.string()),
  }),
});

const studies = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/studies" }),
  schema: z.object({
    title: z.string(),
    object: z.string(),
    number: z.string(),
    question: z.string(),
    date: z.string(),
    lens: z.string(),
    image: z.string().optional(),
    closingQuestion: z.string().optional(),
  }),
});

export const collections = { foundations, studies };
