import { getCollection, type CollectionEntry } from 'astro:content';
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
  all.forEach(placeOf);
  return all.sort((a, b) => +b.data.pubDate - +a.data.pubDate || a.id.localeCompare(b.id));
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const readingMinutes = (a: Article) =>
  Math.max(1, Math.round((a.body ?? '').split(/\s+/).length / 220));
