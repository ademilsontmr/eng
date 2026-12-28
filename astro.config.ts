import { copyFileSync, globSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { topicSlugs } from './src/data/categories';
import { site } from './src/data/site';

// Topics that already have a published article. The others exist as pages,
// but stay out of the sitemap (and are noindex) until their first article.
const published = new Set(
  globSync('src/content/articles/*/*.md')
    .map((file) => readFileSync(file, 'utf8'))
    .filter((text) => !/^draft:\s*true/m.test(text))
    .map((text) => text.match(/^topic:\s*(\S+)/m)?.[1]),
);

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' }, // saves a round trip before the first paint
  devToolbar: { enabled: false }, // it covers the phone shortcut bar
  integrations: [
    sitemap({
      filter: (page) => {
        const topic = new URL(page).pathname.split('/')[2];
        return !page.endsWith('/search/') && (!topicSlugs.includes(topic) || published.has(topic));
      },
    }),
    // The same list at the usual address, without an index in between
    { name: 'sitemap-xml', hooks: { 'astro:build:done': ({ dir }) => copyFileSync(new URL('sitemap-0.xml', dir), new URL('sitemap.xml', dir)) } },
  ],
});
