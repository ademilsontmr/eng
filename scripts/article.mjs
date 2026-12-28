// Tools for the daily article (docs/article-routine.md):
//   node scripts/article.mjs next          what the site has, and which topic comes next
//   node scripts/article.mjs check <file>  every rule that the build does not check itself
//   node scripts/article.mjs stamp <file>  sets the publication time to now and prints the title
import { existsSync, globSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { parse } from 'yaml';
import { categories, guide } from '../src/data/categories.ts';

const FOLDER = 'src/content/articles/';
const idOf = (file) => file.replaceAll('\\', '/').replace(FOLDER, '').replace(/\.md$/, '');
function read(file) {
  const [, head, body] = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  if (!head) throw new Error(`${file}: the file must begin with a block between --- lines`);
  return { id: idOf(file), head, body, ...parse(head) };
}
const wordsOf = (a) => [a.body, ...(a.faq ?? []).flatMap((f) => [f.q, f.a])].join(' ').split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
/** The deep How Things Work of the day is told apart by its length. */
const DEEP = 1500, isDeep = (a) => Boolean(a.guide) && wordsOf(a) >= DEEP;
/** The article on Formula 1 circuits, every five days, is told apart by its address. */
const isCircuit = (a) => a.id.split('/')[1].startsWith('f1-'), EVERY = 5;
const all = () => globSync(FOLDER + '*/*.md').map(read);
const stem = (t) => new Set(t.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => (w.length > 2 || /\d/.test(w)) && !/^(how|the|and|why|what|for|from|with|works?|are|explained|inside|does|into|its|you|your|one|two|before|after|that|this|which)$/.test(w)).map((w) => w.slice(0, 5)));
const ART = 'src/assets/illustrations/';
/** How different two pictures are, from 0 (the same) upwards. */
const small = (f) => sharp(f).resize(64, 40, { fit: 'fill' }).removeAlpha().raw().toBuffer();
const distance = (a, b) => a.reduce((sum, v, i) => sum + Math.abs(v - b[i]), 0) / a.length;
/** The picture must be the article's own, drawn for its title: not the one of the topic or of another article. */
async function pictureProblems(a) {
  const slug = a.id.split('/')[1], webp = `${ART}articles/${slug}.webp`, drawing = `scripts/illustrations/drawings/${slug}.mjs`, bad = [];
  const { src, alt, ...rest } = a.image ?? {};
  if (!a.image) return [`The article has no picture of its own. Draw the subject of the title in ${drawing} and add "image" (section 5 of docs/article-routine.md)`];
  if (src !== `../../../assets/illustrations/articles/${slug}.webp`) bad.push(`image.src must be ../../../assets/illustrations/articles/${slug}.webp, a drawing made for this article`);
  if (Object.keys(rest).length) bad.push('image takes only src and alt');
  if (typeof alt !== 'string' || alt.length < 40 || alt.length > 140) bad.push(`image.alt must have 40 to 140 characters (${alt?.length ?? 0})`);
  else {
    if (/^(an? |the )?(illustration|image|picture|drawing)\b/i.test(alt)) bad.push('image.alt must say what the picture shows, without "Illustration of"');
    const words = stem(alt);
    if (![...stem(a.title)].some((w) => [...words].some((o) => o.startsWith(w) || w.startsWith(o)))) bad.push('image.alt has no word of the title. The picture must show the subject of the title, and alt must name it');
  }
  if (!existsSync(drawing)) bad.push(`The drawing is missing: ${drawing}`);
  else {
    const code = readFileSync(drawing, 'utf8');
    if (!/^export default function/m.test(code)) bad.push(`${drawing} must have "export default function ()"`);
    if ([...code.matchAll(/\bfrom\s*['"]([^'"]+)['"]/g)].some((m) => !/^\.\.\/[a-z]+\.mjs$/.test(m[1])) || /\bimport\s*(\(|['"])|\b(process|globalThis|require|eval|Function|fetch|constructor)\b/.test(code)) bad.push(`${drawing} may only draw: import from ../iso.mjs, ../parts.mjs and the other drawing files, and nothing else`);
    if (/<text|<image/i.test(code)) bad.push('No words and no photos inside the drawing');
  }
  if (!existsSync(webp)) return [...bad, `The picture is missing: run npm run illustrations -- ${slug}`];
  const { format, width, height } = await sharp(webp).metadata();
  if (format !== 'webp' || width !== 1600 || height !== 1000 || statSync(webp).size > 600e3) bad.push(`${webp} must be the file that npm run illustrations writes: WebP, 1600 x 1000`);
  const mine = await small(webp);
  for (const other of globSync(`${ART}**/*.webp`).map((f) => f.replaceAll('\\', '/')).filter((f) => f !== webp))
    if (distance(mine, await small(other)) < SAME) bad.push(`The picture is almost the same as ${other}. Draw the subject of this title`);
  return bad;
}
// The two closest of the first 63 drawings are 12 apart
const SAME = 6;
const [command, file] = process.argv.slice(2);

if (command === 'next') {
  const articles = all().sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
  const topics = categories.flatMap((c) => c.topics.map((t) => {
    const own = articles.filter((a) => a.topic === t.slug);
    return { category: c.slug, topic: t.slug, count: own.length, last: own[0] ? +new Date(own[0].pubDate) : 0 };
  })).sort((a, b) => a.count - b.count || a.last - b.last);
  // The day in New York, like the task's schedule
  const day = (t) => new Date(t).toLocaleDateString('sv-SE', { timeZone: 'America/New_York' });
  const today = day(Date.now());
  console.log(`Today (New York): ${today}`);
  console.log(`Articles published today: ${articles.filter((a) => day(a.pubDate) === today).length}`);
  const now = articles.filter((a) => day(a.pubDate) === today), deep = now.filter(isDeep).length, news = now.filter((a) => a.news).length;
  console.log(`Deep How Things Work today: ${deep} of 1`);
  const circuit = articles.find(isCircuit), since = circuit ? Math.round((Date.parse(today) - Date.parse(day(circuit.pubDate))) / 864e5) : EVERY;
  console.log(`Formula 1 circuit: ${circuit ? `last one ${since} days ago (/${circuit.id}/), ` : 'none yet, '}${since >= EVERY ? 'due now' : `next in ${EVERY - since} days`}`);
  console.log(`News today: ${news} of 1 or 2`);
  console.log(`This run: ${!deep ? 'write the deep How Things Work (section 2.1)' : since >= EVERY ? 'write the Formula 1 circuit (section 2.2)' : !news ? 'look for news first' : 'an article that stays useful for years'}`);
  console.log('\nTopics, the ones that need an article first:');
  for (const t of topics) console.log(`  ${t.category} / ${t.topic}: ${t.count}`);
  console.log('\nArticles on the site, newest first:');
  for (const a of articles) console.log(`  /${a.id}/ [${a.topic}] ${a.title}`);
} else if (command === 'check') {
  const problems = [], bad = (text) => problems.push(text);
  if (!/^src\/content\/articles\/[a-z-]+\/[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(file ?? '')) bad('The file must be src/content/articles/<category>/<slug>.md, in lowercase letters, numbers and hyphens');
  const a = read(file), text = a.body.trim(), others = all().filter((o) => o.id !== a.id);
  const [folder, slug] = a.id.split('/');
  const category = categories.find((c) => c.slug === folder);
  if (!category) bad(`"${folder}" is not a category`);
  else if (!category.topics.some((t) => t.slug === a.topic)) bad(`topic "${a.topic}" does not belong to ${folder}`);
  if (slug.length > 60) bad('The slug is longer than 60 characters');

  // Only these keys: a draft needs the owner
  const known = ['title', 'description', 'topic', 'pubDate', 'guide', 'science', 'news', 'image', 'sources', 'keyPoints', 'faq'];
  for (const k of Object.keys(parse(a.head))) if (!known.includes(k)) bad(`The key "${k}" is not allowed here`);
  if (!a.title || a.title.length < 20 || a.title.length > 65) bad(`The title must have 20 to 65 characters (${a.title?.length})`);
  if (!a.description || a.description.length < 110 || a.description.length > 160) bad(`The description must have 110 to 160 characters (${a.description?.length})`);
  if (a.keyPoints?.length !== 3) bad('keyPoints needs exactly three sentences');
  if (!(a.faq?.length >= 3 && a.faq.length <= 5) || a.faq.some((f) => !f.q?.endsWith('?') || !f.a)) bad('faq needs three to five questions with q (ending in a question mark) and a');
  const hosts = new Set((a.sources ?? []).map((s) => URL.canParse(s.url) && new URL(s.url).protocol === 'https:' ? new URL(s.url).hostname.replace(/^www\./, '') : bad(`Source without a valid https address: ${s.title}`)));
  if (!(a.sources?.length >= 2 && a.sources.length <= 8) || hosts.size < 2) bad('sources needs two to eight pages, from at least two different sites');

  for (const p of await pictureProblems(a)) bad(p);

  const words = wordsOf(a), most = a.guide ? 2200 : 1600;
  if (words < 800 || words > most) bad(`The article must have 800 to ${most} words, counting the questions and answers (${words})`);
  if (isDeep(a) && a.sources?.length < 3) bad('A deep How Things Work needs at least three sources');
  if (isCircuit(a) && !(a.sources?.length >= 3 && a.sources.some((s) => s.url?.startsWith('https://gridandlap.com/circuits/')))) bad('An article on a Formula 1 circuit needs at least three sources, one of them the page on https://gridandlap.com/circuits/');
  const headings = [...text.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  if (headings.length < 5) bad(`The text needs at least five ## headings (${headings.length})`);
  if (new Set(headings).size !== headings.length) bad('Two headings are equal');
  if (/^# /m.test(text)) bad('Do not use a # heading: the title is already the h1');
  if (/<\/?[a-z!]/i.test(a.head + text)) bad('HTML is not allowed, only Markdown');
  if (/!\[/.test(text)) bad('No images in the text: the only one goes in "image"');
  const everything = a.head + '\n' + text;
  if (/[—–]/.test(everything)) bad('Do not use long dashes. Write a comma, a period or "to"');
  if (/\b(as an ai|language model|this article was (written|generated)|in conclusion|delve|game.changer|ever-evolving|in today's (fast|world))\b/i.test(everything)) bad('The text has a filler phrase or talks about how it was written');

  const pages = new Set(['/', '/about/', '/contact/', '/how-we-work/', '/privacy/', '/news/', guide.href, ...guide.topics.map((t) => t.href), ...categories.flatMap((c) => [c.href, ...c.topics.map((t) => t.href)]),
    ...others.map((o) => `/${o.id}/`), ...globSync('src/content/degrees/*.md').map((f) => `/guide/engineering-degrees/${f.split(/[\\/]/).pop().replace('.md', '')}/`)]);
  const links = [...text.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]), internal = new Set();
  for (const link of links) {
    if (!link.startsWith('/')) { bad(`Outside links go in "sources", not in the text: ${link}`); continue; }
    const page = link.split('#')[0];
    if (pages.has(page)) internal.add(page); else bad(`There is no page ${page}`);
  }
  if (internal.size < 2) bad('The text needs links to at least two other pages of the site');

  // Too close to something that is already there
  const bag = (t) => new Set(t.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !/^(how|the|and|why|what|for|from|with|works?|are|explained|inside|does|into|its|you|your)$/.test(w)));
  const mine = bag(a.title);
  for (const o of others) {
    const theirs = bag(o.title), same = [...mine].filter((w) => theirs.has(w)).length;
    if (o.id.split('/')[1] === slug || (same > 1 && same / Math.min(mine.size, theirs.size) >= 0.75)) bad(`Too similar to /${o.id}/ (${o.title})`);
  }
  const sentences = new Set(others.flatMap((o) => o.body.split(/(?<=[.?!])\s+/)).filter((s) => s.length > 70));
  for (const s of text.split(/(?<=[.?!])\s+/)) if (sentences.has(s)) bad(`This sentence is already in another article: ${s}`);

  // A source that does not exist stops the article. One that only refuses robots does not.
  await Promise.all((a.sources ?? []).filter((s) => URL.canParse(s.url)).map(async (s) => {
    try {
      const { status } = await fetch(s.url, { signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; link check)' } });
      if (status === 404 || status === 410) bad(`Source not found (${status}): ${s.url}`);
    } catch (e) {
      if (e.cause?.code === 'ENOTFOUND') bad(`The site of this source does not exist: ${s.url}`);
      else console.log(`Could not test ${s.url}`);
    }
  }));
  if (problems.length) { console.log(problems.map((p) => `- ${p}`).join('\n')); process.exit(1); }
  console.log(`OK: ${words} words, ${internal.size} internal links, ${a.sources.length} sources`);
} else if (command === 'stamp') {
  if (!existsSync(file)) throw new Error(`${file} does not exist`);
  const source = readFileSync(file, 'utf8'), now = new Date().toISOString().slice(0, 19) + 'Z';
  if (!/^pubDate: .+$/m.test(source)) throw new Error('The article has no pubDate');
  writeFileSync(file, source.replace(/^pubDate: .+$/m, `pubDate: ${now}`));
  console.log(read(file).title.replace(/[\r\n]+/g, ' '));
} else {
  console.log('Use: next, check <file> or stamp <file>');
  process.exit(1);
}
