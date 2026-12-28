import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { categories, type Category } from '../data/categories';

export type Article = CollectionEntry<'articles'>;

/** An article's id is "<category>/<slug>", which is also its URL. */
export const urlOf = (a: Article) => `/${a.id}/`;

export function placeOf(a: Article): { category: Category; topic: Category['topics'][number] } {
  const folder = a.id.split('/')[0];
  const category = categories.find((c) => c.slug === folder);
  if (!category) throw new Error(`${a.id}: "${folder}" is not a category in src/data/categories.ts`);
  const topic = category.topics.find((t) => t.slug === a.data.topic);
  if (!topic) throw new Error(`${a.id}: topic "${a.data.topic}" does not belong to ${category.name}`);
  return { category, topic };
}

/** Newest first. Drafts show in `npm run dev` only. */
export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('articles', (a) => import.meta.env.DEV || !a.data.draft);
  const pictures = new Map<string, string>();
  for (const a of all) {
    const { category } = placeOf(a), twin = pictures.get(a.data.image.src.src);
    if (twin) throw new Error(`${a.id}: uses the same picture as ${twin}. Each article needs its own, on the subject of its title`);
    pictures.set(a.data.image.src.src, a.id);
    if (category.topics.some((t) => `${category.slug}/${t.slug}` === a.id)) throw new Error(`${a.id}: this address belongs to a topic`);
  }
  return all.sort((a, b) => +b.data.pubDate - +a.data.pubDate || a.id.localeCompare(b.id));
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/New_York' });

/** "Dec 28, 2026", for places with little room. */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'America/New_York' });

export const wordCount = (a: Article) =>
  [a.body ?? '', ...a.data.faq.flatMap((f) => [f.q, f.a])].join(' ').split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;

export const readingMinutes = (a: Article) => Math.max(1, Math.round(wordCount(a) / 220));

const topicArt = import.meta.glob<ImageMetadata>('../assets/illustrations/topics/*.webp', { eager: true, import: 'default' });

export function artOf(topic: string): ImageMetadata {
  const art = topicArt[`../assets/illustrations/topics/${topic}.webp`];
  if (!art) throw new Error(`No illustration for "${topic}". Add it to scripts/illustrations/build.mjs`);
  return art;
}

/** The article's own picture. */
export const imageOf = (a: Article) => a.data.image;
