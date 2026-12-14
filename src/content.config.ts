import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(10).max(120),
    description: z.string().min(40).max(175),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    category: z.enum([
      'Stratégie & Business',
      'Personal Branding & Posture',
      'Vie de dirigeant',
    ]),
    rubric: z.string().default('Olive You'),
    accent: z.enum(['emeraude', 'cerise']).default('emeraude'),
    keyTakeaway: z.string().optional(),
    tags: z.array(z.string()).default([]),
    readingTime: z.number().int().positive().default(3),
    lang: z.enum(['fr', 'en']).default('fr'),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

const etudesDeCas = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/etudes-de-cas' }),
  schema: z.object({
    title: z.string().min(10).max(120),
    description: z.string().min(40).max(175),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    client: z.string(),
    sector: z.string(),
    territory: z.enum(['Your Business', 'Yourself', 'Your Business & Yourself']),
    duration: z.string(),
    metrics: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
        })
      )
      .min(1)
      .max(3),
    tags: z.array(z.string()).default([]),
    lang: z.enum(['fr', 'en']).default('fr'),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

export const collections = {
  blog,
  etudesDeCas,
};
