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

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    oneLiner: z.string(),
    techStack: z.array(z.string()),
    status: z.enum(["shipped", "experimenting"]),
    dateBuilt: z.string(),
    links: z
      .object({
        repo: z.string().url().optional(),
        demo: z.string().url().optional(),
      })
      .optional(),
  }),
});

export const collections = { skills, projects };
export const stageOrder = stages;

export const stageLabels: Record<(typeof stages)[number], string> = {
  discovery: "Discovery",
  "definition-strategy": "Definition & Strategy",
  "planning-prioritization": "Planning & Prioritization",
  "build-execution": "Build & Execution",
  "launch-gtm": "Launch & GTM",
  "growth-iteration": "Growth & Iteration",
};
