// Tells Bing and the other IndexNow engines which pages are new or changed (docs/automation.md):
//   node scripts/indexnow.mjs <status.json> [--dry-run]
// The status file remembers what was already sent. The key is public by design: it is the name of a file in public/.
import { createHash } from 'node:crypto';
import { existsSync, globSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';
import { site } from '../src/data/site.ts';

const [file, mode] = process.argv.slice(2);
const at = (path) => new URL(path, site.url).href;
const key = readdirSync('public').find((f) => /^[a-f0-9]{32}\.txt$/.test(f)).replace('.txt', '');
const hash = (...parts) => createHash('sha256').update(parts.join('\n')).digest('hex').slice(0, 16);
const source = (...files) => hash(...files.map((f) => readFileSync(f, 'utf8')));

// One signature per address. It changes when the page's text or its list of articles changes, not with the layout.
const signs = {};
const articles = globSync('src/content/articles/*/*.md').sort().map((f) => {
  const text = readFileSync(f, 'utf8'), id = f.split(/[\\/]/).slice(-2).join('/').replace('.md', '');
  signs[`/${id}/`] = hash(text.replace(/^(pubDate|updatedDate|topic|guide|science|news): .*\n/gm, ''));
  return { id, category: id.split('/')[0], ...parse(text.split(/^---$/m)[1]) };
}).filter((a) => !a.draft);
for (const f of globSync('src/content/degrees/*.md')) signs[`/guide/engineering-degrees/${f.split(/[\\/]/).pop().replace('.md', '')}/`] = source(f);
const list = (path, test = () => true) => { signs[path] = hash(...articles.filter(test).map((a) => `${a.id} ${a.title}`)); };
list('/');
list('/guide/how-things-work/', (a) => a.guide);
list('/guide/science/', (a) => a.science);
const news = articles.filter((a) => a.news).sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate)).slice(0, 10);
list('/news/', (a) => news.includes(a));
for (const a of articles) {
  list(`/${a.category}/`, (b) => b.category === a.category);
  list(`/${a.category}/${a.topic}/`, (b) => b.topic === a.topic);
}
signs['/about/'] = source('src/pages/about.astro', 'src/data/author.ts');
for (const page of ['contact', 'how-we-work', 'privacy']) signs[`/${page}/`] = source(`src/pages/${page}.astro`);
signs['/guide/glossary/'] = source('src/data/glossary.ts');
signs['/guide/unit-converter/'] = source('src/data/units.ts', 'src/pages/guide/unit-converter.astro');

const status = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { log: [], sent: {} };
const get = (url) => fetch(url, { signal: AbortSignal.timeout(20000), headers: { 'cache-control': 'no-cache' } });
// Only addresses that are in the sitemap on the air. The second and later pages of a list are left out.
const live = [...(await (await get(at(`/sitemap-0.xml?t=${Date.now()}`))).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname).filter((p) => !/\/\d+\/$/.test(p));
if (!live.length) throw new Error('The sitemap on the air is empty');
const changed = live.filter((path) => status.sent[path] !== (signs[path] ?? 'page'));
const urls = [];
for (let i = 0; i < changed.length; i += 8)
  urls.push(...(await Promise.all(changed.slice(i, i + 8).map(async (path) => ((await get(at(path)).catch(() => ({}))).status === 200 ? path : (console.log(`Not on the air yet: ${path}`), null))))).filter(Boolean));

console.log(`${live.length} pages in the sitemap, ${urls.length} new or changed since the last notice`);
console.log(urls.slice(0, 30).join('\n'));
if (mode === '--dry-run' || !urls.length) process.exit(0);

const keyLocation = at(`/${key}.txt`);
if ((await (await get(keyLocation)).text()).trim() !== key) throw new Error('The key file is not on the air yet');
let result = 'erro', answer = '';
// The engines share what they receive, so the first one that accepts is enough
for (const endpoint of ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow', 'https://yandex.com/indexnow']) {
  try {
    const r = await fetch(endpoint, {
      method: 'POST', signal: AbortSignal.timeout(30000), headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(site.url).host, key, keyLocation, urlList: urls.map(at) }),
    });
    answer = `${new URL(endpoint).host}: ${r.status}`;
    if (r.status === 200 || r.status === 202) result = 'ok';
  } catch (e) {
    answer = `${new URL(endpoint).host}: ${e.message}`;
  }
  console.log(answer);
  if (result === 'ok') break;
}
if (result === 'ok') for (const path of urls) status.sent[path] = signs[path] ?? 'page';
status.log = [{ t: new Date().toISOString(), result, answer, count: urls.length, pages: urls.slice(0, 12) }, ...status.log].slice(0, 40);
writeFileSync(file, JSON.stringify(status, null, 1) + '\n');
