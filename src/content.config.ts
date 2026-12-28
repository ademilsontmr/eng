import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topicSlugs } from './data/categories';
import { degreeGroups } from './data/degrees';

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
      // Also lists the article on the News page.
      news: z.boolean().default(false),
      draft: z.boolean().default(false),
      // Listed under the article, primary sources first.
      sources: z.array(z.object({ title: z.string(), url: z.url().optional() })).default([]),
      // Shown in a box above the text.
      keyPoints: z.array(z.string()).default([]),
      // Shown under the text and in the page's structured data.
      faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      // Every article needs a picture of the subject in its title (README.md, Illustrations).
      image: z.object({
        src: image(),
        alt: z.string().min(40),
        // Only for third-party photos: shown under the image, as most free licenses require.
        credit: z.object({ author: z.string(), license: z.string(), licenseUrl: z.url().optional(), source: z.url() }).optional(),
      }),
    }),
});

// Pages under Guide > Engineering Degrees.
const degrees = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/degrees' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    description: z.string().min(50).max(165),
    order: z.number(),
    // The first fifty came out together.
    published: z.coerce.date().default(new Date('2026-12-27T12:00:00Z')),
    // Section of the index page, from src/data/degrees.ts.
    group: z.enum(degreeGroups.map((g) => g.id) as [string, ...string[]]),
    icon: z.string(),
    // Its own drawing, from scripts/illustrations/degrees/.
    image: z.object({ src: image(), alt: z.string().min(40) }),
    // US Bureau of Labor Statistics: median pay in May 2025 and projected growth from 2025 to 2035.
    // Only where the bureau publishes figures for that occupation.
    pay: z.number().optional(),
    growth: z.number().optional(),
    occupation: z.string().optional(),
    // US Department of Education, College Scorecard: national median earnings of people with a
    // bachelor's degree in this field, this many years after finishing it.
    graduatePay: z.number().optional(),
    graduateYears: z.number().default(5),
    sources: z.array(z.object({ title: z.string(), url: z.url() })),
    keyPoints: z.array(z.string()),
    faq: z.array(z.object({ q: z.string(), a: z.string() })),
  }).refine((d) => d.graduatePay || (d.pay && d.growth !== undefined && d.occupation), 'Every degree needs an official pay figure'),
});

export const collections = { articles, degrees };
