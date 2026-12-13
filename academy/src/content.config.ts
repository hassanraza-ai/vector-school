import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { curriculumId } from "./lib/curriculum-validation";
import { isSourceId, type SourceId } from "./lib/source-register";

const required = z.string().trim().min(1);
const citation = z.object({
  id: z.custom<SourceId>(value => typeof value === "string" && isSourceId(value), "Register the source ID first."),
  use: required,
});
const citations = z.array(citation).min(1)
  .refine(entries => new Set(entries.map(entry => entry.id)).size === entries.length, "Cite each source once per page.");
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const paths = defineCollection({
  loader: glob({ base: "./src/content/paths", pattern: "*.md", generateId: curriculumId }),
  schema: z.object({
    title: required,
    summary: required,
    audience: required,
    specializationOf: reference("paths").optional(),
    level: required,
    prerequisites: z.array(required),
    outcomes: z.array(required).min(1),
    capstone: required,
    evidence: z.array(required).min(1),
    beyondPreview: required,
    sources: citations,
    order: z.number().int().positive(),
  }),
});

const modules = defineCollection({
  loader: glob({ base: "./src/content/modules", pattern: "*.md", generateId: curriculumId }),
  schema: z.object({
    title: required,
    path: reference("paths"),
    summary: required,
    order: z.number().int().positive(),
  }),
});

const lessons = defineCollection({
  loader: glob({ base: "./src/content/lessons", pattern: "*.mdx", generateId: curriculumId }),
  schema: z.object({
    title: required,
    summary: required,
    module: reference("modules"),
    priorLessons: z.array(reference("lessons"))
      .refine(refs => new Set(refs.map(ref => ref.id)).size === refs.length, "List each prerequisite once.")
      .default([]),
    project: reference("projects").optional(),
    order: z.number().int().positive(),
    level: z.enum(["L0", "L1", "L2", "L3", "L4", "L5"]),
    objectives: z.array(required).min(1).max(4),
    prerequisites: z.array(required),
    concepts: z.array(slug).min(1),
    estimatedMinutes: z.number().int().min(10).max(25),
    lab: z.object({
      title: required,
      objective: slug,
      transferItem: slug,
      fallback: required,
    }).optional(),
    sources: citations,
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
  }).and(z.discriminatedUnion("status", [
    z.object({ status: z.literal("preview") }),
    z.object({
      status: z.literal("reviewed"),
      lastReviewed: z.iso.date(),
      reviewers: z.array(required).min(1),
    }),
  ])),
});

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.mdx", generateId: curriculumId }),
  schema: z.object({
    title: required,
    path: reference("paths"),
    summary: required,
    hours: z.tuple([z.number().positive(), z.number().positive()])
      .refine(([min, max]) => min <= max, { error: "The maximum hours must be at least the minimum." }),
    starter: z.string().regex(/^[a-z0-9-]+\.(csv|md|zip)$/),
    rubric: z.array(z.object({
      id: slug,
      criterion: required,
      emerging: required,
      developing: required,
      proficient: required,
      exemplary: required,
    })).min(1),
  }),
});

export const collections = { paths, modules, lessons, projects };
