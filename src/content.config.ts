import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Project case studies: one Markdown file per project in src/content/projects. */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      category: z.enum(['Web', 'Mobile', 'Games', 'AI']),
      stack: z.array(z.string()).min(1),
      role: z.string().optional(),
      website: z.url().optional(),
      live: z.url().optional(),
      source: z.url().optional(),
      publication: z.string().optional(),
      paperUrl: z.url().optional(),
      cover: image().optional(),
      featured: z.boolean().default(false),
      order: z.number().int(),
      status: z.enum(['live', 'in-progress', 'archived']).default('live'),
    }),
});

export const collections = { projects };
