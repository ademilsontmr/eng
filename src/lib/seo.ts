export interface Question { q: string; a: string }

/** schema.org data for a visible list of questions and answers. */
export const faqData = (items: Question[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') },
  })),
});
