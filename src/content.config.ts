import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topicSlugs } from './data/categories';

const articles = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(70),
      description: z.string().min(50).max(165),
      topic: z.enum(topicSlugs as [string, ...string[]]),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      // Also lists the article under Guide > How Things Work.
      guide: z.boolean().default(false),
      // Also lists the article under Guide > Science.
      science: z.boolean().default(false),
      draft: z.boolean().default(false),
      // Listed under the article, primary sources first.
      sources: z.array(z.object({ title: z.string(), url: z.url().optional() })).default([]),
      // Shown in a box above the text.
      keyPoints: z.array(z.string()).default([]),
      // Shown under the text and in the page's structured data.
      faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      // Without an image, the article uses its topic's illustration.
      image: z
        .object({
          src: image(),
          alt: z.string().min(10),
          // Only for third-party photos: shown under the image, as most free licenses require.
          credit: z.object({ author: z.string(), license: z.string(), licenseUrl: z.url().optional(), source: z.url() }).optional(),
        })
        .optional(),
    }),
});

// Pages under Guide > Engineering Degrees.
const degrees = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/degrees' }),
  schema: z.object({
    name: z.string(),
    description: z.string().min(50).max(165),
    order: z.number(),
    icon: z.string(),
    // US Bureau of Labor Statistics: median pay in May 2025 and projected growth from 2025 to 2035.
    pay: z.number(),
    growth: z.number(),
    occupation: z.string(),
    sources: z.array(z.object({ title: z.string(), url: z.url() })),
    keyPoints: z.array(z.string()),
    faq: z.array(z.object({ q: z.string(), a: z.string() })),
  }),
});

export const collections = { articles, degrees };
