import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One folder per project: src/content/projects/<slug>/index.md (+ images next to it).
 * Adding a folder adds the project to the listing, its category filter,
 * the journey timeline and (if featured) the homepage automatically.
 */
const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Short name used in compact lists (skills page, timeline) */
      shortTitle: z.string(),
      summary: z.string(),
      /** First entry is the primary category. Keys come from src/data/site.ts → categories */
      categories: z.array(z.enum(['vlsi', 'digital', 'hardware', 'software'])).min(1),
      featured: z.boolean().default(false),
      /** Lower numbers appear first among featured projects */
      featuredOrder: z.number().default(99),
      /** Display text, e.g. "Oct 2026" */
      period: z.string(),
      /** Sort key, YYYY-MM (end of project) */
      date: z.string().regex(/^\d{4}-\d{2}$/),
      context: z.string(),
      team: z.string(),
      contribution: z.string(),
      technologies: z.array(z.string()),
      repo: z.url(),
      sourceRepo: z.url().optional(),
      thumbnail: image().optional(),
      thumbnailAlt: z.string().optional(),
      /** Caption shown under the lead figure on the case-study page */
      thumbnailCaption: z.string().optional(),
      /** Headline numbers shown at the top of the case study */
      keyResults: z
        .array(z.object({ value: z.string(), label: z.string(), evidence: z.enum(['reproduced', 'report', 'tool', 'model']) }))
        .default([]),
      /** Simple left-to-right block diagram, rendered as accessible HTML */
      pipeline: z.array(z.object({ label: z.string(), detail: z.string().optional() })).optional(),
      pipelineCaption: z.string().optional(),
    }),
});

export const collections = { projects };
