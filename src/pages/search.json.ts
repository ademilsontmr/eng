import { getCollection } from 'astro:content';
import { guide, guideTopic } from '../data/categories';
import { glossary, slugOf } from '../data/glossary';
import { formatDate, getArticles, placeOf, urlOf } from '../lib/articles';

/** Each distinct word of the body once, so search covers the full text in a small file. */
const wordsOf = (text = '') => [...new Set(text.toLowerCase().match(/[\p{L}\d-]{3,}/gu))].join(' ');

export async function GET() {
  const items = (await getArticles()).map((a) => {
    const { category, topic } = placeOf(a);
    return { url: urlOf(a), title: a.data.title, description: a.data.description, topic: topic.name, category: category.name, date: formatDate(a.data.pubDate), words: wordsOf(a.body) };
  });
  const pages = guide.topics.map((t) => ({ url: t.href, title: t.name, description: t.description, topic: guide.name, category: '', date: '', words: '' }));
  const degrees = (await getCollection('degrees')).map((d) => ({ url: `${guideTopic('engineering-degrees').href}${d.id}/`, title: `${d.data.name} Degree`, description: d.data.description, topic: 'Engineering Degrees', category: guide.name, date: '', words: wordsOf(d.body) }));
  const terms = glossary.map((t) => ({ url: `/guide/glossary/#${slugOf(t)}`, title: t.term, description: t.text, topic: 'Glossary', category: '', date: '', words: '' }));
  return Response.json([...items, ...pages, ...degrees, ...terms]);
}
