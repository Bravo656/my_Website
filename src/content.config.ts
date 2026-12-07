import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    slug: z.string(),
    domain: z.string(),
    category: z.enum([
      'Enterprise Data & BI',
      'M365 & Power Platform',
      'Cloud & Applied AI',
    ]),
    summary: z.string(),
    impactMetric: z.string(),
    featured: z.boolean().default(false),
    order: z.number().int(),
    role: z.string(),
    context: z.enum([
      'Enterprise (State of Illinois DoIT)',
      'Independent Production Engineering',
    ]),
    stack: z.array(z.string()),
    diagramId: z.enum([
      'doit-vista-writeback',
      'sharepoint-bulk-provisioning',
      'acended-inventory-platform',
      'nifty-draft-vision-pipeline',
      'edge-caddy-cloud-platform',
      'doit-project-charter-automation',
    ]),
    systemBadges: z
      .array(
        z.object({
          label: z.string(),
          kind: z.enum(['endpoint', 'repo', 'environment']),
        })
      )
      .default([]),
    screenshotNote: z.string().optional(),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
  }),
});

export const collections = { projects, notes };
