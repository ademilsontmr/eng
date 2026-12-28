// Checks the finished site in dist/: links, anchors, headings, structured data, share images and sitemap.
import { existsSync, globSync, readFileSync } from 'node:fs';
import { site } from '../src/data/site.ts';

const pages = new Map(globSync('dist/**/*.html').map((f) => ['/' + f.replaceAll('\\', '/').slice(5).replace(/index\.html$/, ''), readFileSync(f, 'utf8')]));
const problems = [], bad = (page, text) => problems.push(`${page}: ${text}`);
const plain = (s) => s.replaceAll('&amp;', '&').replaceAll('&#38;', '&');
const titles = new Map();
for (const [url, html] of pages) {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) bad(url, 'repeated id');
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) bad(url, 'needs exactly one h1');
  const title = html.match(/<title>([^<]+)/)?.[1];
  if (!title) bad(url, 'no title'); else if (titles.has(title)) bad(url, `same title as ${titles.get(title)}`); else titles.set(title, url);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) try { JSON.parse(json); } catch { bad(url, 'broken structured data'); }
  const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  if (!image || !existsSync('dist' + new URL(image).pathname)) bad(url, `share image missing (${image})`);
  for (const [tag, href] of html.matchAll(/<a\s[^>]*href="(https?:\/\/[^"]+)"[^>]*>/g))
    if (!href.startsWith(site.url) && !tag.includes('target="_blank"')) bad(url, `outside link must open in a new tab: ${href}`);
  for (const [, raw] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const [path, anchor] = plain(raw).split('#'), page = path.split('?')[0];
    if (pages.has(page)) { if (anchor && !pages.get(page).includes(`id="${anchor}"`)) bad(url, `no such place on the page: ${raw}`); }
    else if (!existsSync('dist' + page) || page.endsWith('/')) bad(url, `broken link ${raw}`);
  }
}
const listed = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)/g)].map((m) => m[1].replace(site.url, ''));
for (const l of listed) if (!pages.has(l) || pages.get(l).includes('noindex')) bad(l, 'should not be in the sitemap');
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
console.log(`OK: ${pages.size} pages, ${listed.length} in the sitemap`);
