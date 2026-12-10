import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const required = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const paths = defineCollection({
  loader: glob({ base: "./src/content/paths", pattern: "*.md" }),
  schema: z.object({
    title: required,
    summary: required,
    audience: required,
    level: required,
    prerequisites: z.array(required),
    outcomes: z.array(required).min(1),
    capstone: required,
    order: z.number().int().positive(),
  }),
});

const modules = defineCollection({
  loader: glob({ base: "./src/content/modules", pattern: "*.md" }),
  schema: z.object({
    title: required,
    path: reference("paths"),
    summary: required,
    order: z.number().int().positive(),
  }),
});

const lessons = defineCollection({
  loader: glob({ base: "./src/content/lessons", pattern: "*.mdx" }),
  schema: z.object({
    title: required,
    summary: required,
    module: reference("modules"),
    order: z.number().int().positive(),
    level: z.enum(["L0", "L1", "L2", "L3", "L4", "L5"]),
    objectives: z.array(required).min(1).max(4),
    prerequisites: z.array(required),
    concepts: z.array(slug).min(1),
    estimatedMinutes: z.number().int().min(10).max(25),
    sources: z.array(z.object({ title: required, url: z.string().url() })).min(1),
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
  }).and(z.discriminatedUnion("status", [
    z.object({ status: z.literal("preview") }),
    z.object({
      status: z.literal("reviewed"),
      lastReviewed: z.string().date(),
      reviewers: z.array(required).min(1),
    }),
  ])),
});

export const collections = { paths, modules, lessons };
