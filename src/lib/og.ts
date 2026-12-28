// Pictures that social networks and chats show for a link: one per page, with its title,
// a drawing on its subject and the logo. Written to /og/<address of the page>.jpg by src/pages/og/.
import { readFileSync } from 'node:fs';
import { getCollection } from 'astro:content';
import satori from 'satori';
import sharp from 'sharp';
import { categories, guide } from '../data/categories';
import { site } from '../data/site';
import { getArticles, placeOf } from './articles';

export interface Card { path: string; label: string; title: string; /** File under src/assets */ art: string }

/** Where a page's picture is. Pages 2, 3… of a list share the first one's. */
export const ogPath = (pathname: string) => `/og/${pathname.replace(/\/\d+\/$/, '/').replace(/^\/|\/$/g, '') || 'home'}.jpg`;

const topic = (slug: string) => `illustrations/topics/${slug}.webp`;
const drawn = (slug: string) => `illustrations/articles/${slug}.webp`;
const degree = (slug: string) => `illustrations/degrees/${slug}.webp`;

export async function getCards(): Promise<Card[]> {
  const articles = await getArticles();
  // An article's picture is found through the file it names, since the image module only gives its final address.
  const own = (id: string) => {
    const file = readFileSync(`src/content/articles/${id}.md`, 'utf8').match(/^\s+src: .*\/assets\/(\S+)$/m)?.[1];
    if (!file) throw new Error(`${id}: the share image needs the picture of the article`);
    return file;
  };
  const cover: Record<string, string> = { engineering: drawn('how-gear-ratios-work'), technology: topic('semiconductors'), 'robotics-automation': topic('industrial-robotics'), 'engineering-software': topic('cad-software'), energy: topic('solar-power') };
  return [
    { path: '/', label: site.name, title: site.tagline.replace(/\.$/, ''), art: 'illustrations/home.webp' },
    { path: '/news/', label: 'News', title: 'Engineering and Tech News', art: 'illustrations/home.webp' },
    { path: '/about/', label: 'About', title: 'Who writes EngiScope', art: 'authors/ademilson-ramos.webp' },
    { path: '/contact/', label: 'Contact', title: 'Write to EngiScope', art: 'illustrations/home.webp' },
    { path: '/how-we-work/', label: 'About', title: 'How We Work', art: 'illustrations/home.webp' },
    { path: '/privacy/', label: 'About', title: 'Privacy', art: 'illustrations/home.webp' },
    ...categories.flatMap((c) => [
      { path: c.href, label: 'Articles', title: c.name, art: cover[c.slug] },
      ...c.topics.map((t) => ({ path: t.href, label: c.name, title: t.name, art: topic(t.slug) })),
    ]),
    { path: guide.href, label: 'Guide', title: 'The Engineering Guide', art: topic('how-things-work') },
    ...guide.topics.map((t) => ({ path: t.href, label: 'Guide', title: t.name, art: topic(t.slug) })),
    ...(await getCollection('degrees')).map((d) => ({ path: `/guide/engineering-degrees/${d.id}/`, label: 'Engineering Degrees', title: `${d.data.name} Degree`, art: degree(d.id) })),
    ...articles.map((a) => ({ path: `/${a.id}/`, label: placeOf(a).topic.name, title: a.data.title, art: own(a.id) })),
  ];
}

const W = 1200, H = 630;
const fonts = ([600, 800] as const).map((weight) => ({ name: 'Montserrat', weight, style: 'normal' as const, data: readFileSync(`src/assets/fonts/montserrat-${weight}.ttf`) }));
const logo = readFileSync('src/components/Logo.astro', 'utf8').match(/<svg[\s\S]*<\/svg>/)![0]
  .replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="276" height="50"').replace('class="text"', 'fill="#fff"').replace('class="accent"', 'fill="#9cc0f5"');

// These fill their canvas from side to side, so they are drawn smaller to leave room for the title.
const wide = new Set(['illustrations/home.webp', ...['cad-software', 'glossary', 'unit-converter', 'engineering-tools', 'semiconductors', 'factory-automation', 'solar-power', 'batteries-storage', 'nuclear-energy', 'electric-vehicles'].map(topic)]);

// Degree drawings do too, and so do article drawings, except these.
const narrow = new Set(['how-the-webb-telescope-works', 'how-fast-ev-charging-works', 'molten-salt-solar-plant-china', 'ai-vs-machine-learning-vs-deep-learning'].map(drawn));
const isWide = (file: string) => wide.has(file) || file.startsWith('illustrations/degrees/') || (file.startsWith('illustrations/articles/') && !narrow.has(file));

/** The drawing, faded into the card's background at its edges. */
const art = new Map<string, Promise<Buffer>>();
function artLayer(file: string) {
  if (!art.has(file)) art.set(file, (async () => {
    const photo = file.startsWith('authors/');
    const [w, h] = photo ? [430, 430] : isWide(file) ? [672, 420] : [800, 500];
    const mask = photo
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><circle cx="215" cy="215" r="215"/></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><radialGradient id="g"><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/></svg>`;
    return sharp(`src/assets/${file}`).resize(w, h).ensureAlpha().composite([{ input: Buffer.from(mask), blend: 'dest-in' }]).png().toBuffer();
  })());
  return art.get(file)!;
}

export async function drawCard({ label, title, art: file }: Card) {
  const small = isWide(file);
  const size = small ? (title.length > 24 ? 43 : title.length > 17 ? 46 : 52) : title.length > 58 ? 44 : title.length > 40 ? 50 : title.length > 24 ? 56 : 62;
  const div = (style: object, children: unknown) => ({ type: 'div', props: { style, children } });
  const text = await satori(div({ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: small ? 535 : 560, height: H, paddingLeft: 64, paddingTop: 40, fontFamily: 'Montserrat' }, [
    div({ fontSize: 24, fontWeight: 600, color: '#9cc0f5', marginBottom: 18 }, label),
    div({ fontSize: size, fontWeight: 800, color: '#fff', lineHeight: 1.12, letterSpacing: '-0.02em', textWrap: 'balance' }, title),
  ]) as never, { width: W, height: H, fonts });
  const photo = file.startsWith('authors/');
  const back = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="b" gradientUnits="userSpaceOnUse" cx="860" cy="300" r="760"><stop offset="0" stop-color="#15417f"/><stop offset="1" stop-color="#0a2850"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#b)"/></svg>`;
  return sharp(Buffer.from(back)).composite([
    { input: await artLayer(file), left: photo ? 690 : small ? 526 : 460, top: photo || small ? 105 : 65 },
    { input: Buffer.from(text), left: 0, top: 0 },
    { input: Buffer.from(logo), left: 64, top: 52 },
  ]).flatten({ background: '#0a2850' }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
}
