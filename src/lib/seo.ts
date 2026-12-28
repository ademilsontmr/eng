import { author } from '../data/author';
import { site } from '../data/site';

export interface Question { q: string; a: string }
export const abs = (path: string) => new URL(path, site.url).href;

// The same @id on every page tells search engines that it is one organization and one person.
export const publisher = { '@type': 'Organization', '@id': abs('/#organization'), name: site.name, url: abs('/'), logo: { '@type': 'ImageObject', url: abs('/logo.png'), width: 512, height: 512 } };
export const person = { '@type': 'Person', '@id': abs('/about/#ademilson'), name: author.name, url: abs('/about/'), jobTitle: 'Electronic engineer', sameAs: [author.website, author.facebook, author.x, author.instagram, author.linkedin] };

/** schema.org breadcrumb. The last entry, the current page, needs no address. */
export const breadcrumb = (...items: [name: string, path?: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, ...(path && { item: abs(path) }) })),
});

/** schema.org data for a visible list of questions and answers. */
export const faqData = (items: Question[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') },
  })),
});
