import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const stages = [
  "discovery",
  "definition-strategy",
  "planning-prioritization",
  "build-execution",
  "launch-gtm",
  "growth-iteration",
] as const;

const skills = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/skills" }),
  schema: z.object({
    title: z.string(),
    stage: z.enum(stages),
    order: z.number().default(0),
    oneLiner: z.string(),
    status: z.enum(["available", "coming-soon"]),
    downloadFile: z.string().optional(),
  }),
});

export const collections = { skills };
