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

export const collections = { articles };
