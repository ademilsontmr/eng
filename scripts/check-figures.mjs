// Compares the pay, job growth and graduate earnings of every engineering degree with the official figures (docs/automation.md):
//   node scripts/check-figures.mjs [file]      writes the result that the Control Center shows
// - Pay: public data service of the US Bureau of Labor Statistics, median annual wage (OEWS).
// - Graduate earnings: national medians in the College Scorecard file of the US Department of Education.
// - Growth: the bureau has no data service for it, so scripts/official-figures.json keeps the percentages of its table 1.2
//   (https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm), new every September.
// It never changes the site: a person decides, because the texts around the numbers may need to change too.
import { execFileSync, spawn } from 'node:child_process';
import { globSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const usd = (n) => `$${Number(n).toLocaleString('en-US')}`;
const SCORECARD = 'https://collegescorecard.ed.gov/data/';

/** One line of a CSV file, with quoted fields. */
export function csv(line) {
  const out = [];
  let field = '', quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') quoted && line[i + 1] === '"' ? (field += c, i++) : (quoted = !quoted);
    else if (c === ',' && !quoted) out.push(field), (field = '');
    else field += c;
  }
  return [...out, field];
}

/** Median annual wage of each occupation in the newest year: { 172011: { year: 2025, value: 134960 } }. */
export async function officialPay(codes, year, fetcher = fetch) {
  const id = (soc) => `OEUN0000000000000${soc}13`, out = {};
  const r = await fetcher('https://api.bls.gov/publicAPI/v2/timeseries/data/', {
    method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(40000),
    body: JSON.stringify({ seriesid: codes.map(id), startyear: String(year - 2), endyear: String(year) }),
  });
  const data = await r.json();
  if (data.status !== 'REQUEST_SUCCEEDED') throw new Error(`BLS: ${data.message?.[0] ?? data.status}`);
  for (const s of data.Results.series) {
    const last = s.data.sort((a, b) => b.year - a.year)[0];
    if (last) out[s.seriesID.slice(17, 23)] = { year: Number(last.year), value: Number(last.value) };
  }
  if (!Object.keys(out).length) throw new Error('BLS: no figures in the answer');
  return out;
}

/** National medians by field of study, one and five years after a bachelor's degree: { 1402: { 1: 87000, 5: 102411 } }. */
async function officialEarnings() {
  const page = await fetch(SCORECARD, { signal: AbortSignal.timeout(30000) }).then((r) => r.text());
  const url = page.match(/https:\/\/[^"]+\/Most-Recent-Cohorts-Field-of-Study_\d+\.zip/)?.[0];
  if (!url) throw new Error('College Scorecard: the file is no longer on its page');
  const dir = mkdtempSync(join(tmpdir(), 'scorecard-')), out = {};
  try {
    execFileSync('curl', ['-sSf', '--max-time', '300', '-o', join(dir, 'file.zip'), url]);
    const unzip = spawn('unzip', ['-p', join(dir, 'file.zip')]);
    let at;
    for await (const line of createInterface({ input: unzip.stdout })) {
      const row = csv(line);
      if (!at) {
        at = Object.fromEntries(['CIPCODE', 'CREDLEV', 'EARN_MDN_1YR_NAT', 'EARN_MDN_5YR_NAT'].map((k) => [k, row.findIndex((x) => x.replace('\uFEFF', '') === k)]));
        if (Object.values(at).includes(-1)) throw new Error('College Scorecard: the columns of the file changed');
      } else if (row[at.CREDLEV] === '3') {
        const field = (out[row[at.CIPCODE].padStart(4, '0')] ??= {});
        for (const y of [1, 5]) if (Number(row[at[`EARN_MDN_${y}YR_NAT`]])) field[y] = Number(row[at[`EARN_MDN_${y}YR_NAT`]]);
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  return { file: basename(url), fields: out };
}

export const degreePages = () => globSync('src/content/degrees/*.md').sort().map((f) => {
  const text = readFileSync(f, 'utf8');
  return { id: basename(f, '.md'), text, ...parse(text.match(/^---\n([\s\S]*?)\n---\n/)[1]) };
});

/** What differs from the official figures (in Portuguese, for the panel) and what is new at the source. */
export function compare(degrees, known, pay, earnings, now = new Date()) {
  const differences = [], news = [], checked = { pay: 0, growth: 0, graduates: 0 };
  for (const d of degrees) {
    const { soc, cip } = known.degrees[d.id] ?? {};
    const say = (what, site, right) => differences.push({ page: `/guide/engineering-degrees/${d.id}/`, name: d.name, what, site, official: right });
    if (d.pay && pay) {
      const o = pay[soc];
      if (!o) say('salário mediano', usd(d.pay), 'sem número na fonte');
      else {
        checked.pay++;
        if (o.value !== d.pay) say(`salário mediano${o.year > known.payYear ? ` (dados novos, de ${o.year})` : ''}`, usd(d.pay), usd(o.value));
      }
    }
    if (d.growth !== undefined) {
      checked.growth++;
      if (Math.round(known.growth[soc]) !== d.growth) say('crescimento do emprego', `${d.growth}%`, known.growth[soc] === undefined ? 'sem número guardado' : `${Math.round(known.growth[soc])}%`);
    }
    if (d.graduatePay && earnings) {
      const y = d.graduateYears ?? 5, o = earnings[cip]?.[y];
      if (o) checked.graduates++;
      if (o !== d.graduatePay) say(`renda ${y === 1 ? '1 ano' : `${y} anos`} depois do curso`, usd(d.graduatePay), o ? usd(o) : 'sem número na fonte');
      else if (y === 1 && earnings[cip][5]) news.push(`${d.name}: já existe a renda 5 anos depois do curso, ${usd(earnings[cip][5])}.`);
    }
  }
  const year = Math.max(0, ...Object.values(pay ?? {}).map((x) => x.year));
  if (year > known.payYear) news.push(`O BLS publicou os salários de maio de ${year}. O site ainda diz maio de ${known.payYear}.`);
  if (now >= new Date(Date.UTC(known.growthYears[0] + 2, 8, 15))) news.push(`O BLS já deve ter publicado o crescimento de ${known.growthYears.map((y) => y + 1).join(' a ')}. O site usa ${known.growthYears.join(' a ')}.`);
  return { checked, differences, news };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const known = JSON.parse(readFileSync('scripts/official-figures.json', 'utf8')), degrees = degreePages(), errors = [];
  const attempt = (work) => work.catch((e) => (errors.push(e.message), null));
  const codes = [...new Set(Object.values(known.degrees).flatMap((d) => d.soc ?? []))];
  const [pay, earnings] = await Promise.all([attempt(officialPay(codes, new Date().getUTCFullYear())), attempt(officialEarnings())]);
  const result = { t: new Date().toISOString(), degrees: degrees.length, file: earnings?.file ?? null, errors, ...compare(degrees, known, pay, earnings?.fields) };
  console.log(JSON.stringify(result, null, 1));
  if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(result, null, 1) + '\n');
}
