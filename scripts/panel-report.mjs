// Writes the report that the Control Center shows (docs/automation.md):
//   node scripts/panel-report.mjs <file>
// It needs the full git history and the gh command, signed in. Everything in it is already public in the repository.
import { execFileSync } from 'node:child_process';
import { existsSync, globSync, readFileSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';
import { categories } from '../src/data/categories.ts';

const run = (command, ...args) => execFileSync(command, args, { encoding: 'utf8', maxBuffer: 64e6, stdio: ['ignore', 'pipe', 'pipe'] });
const git = (...args) => run('git', ...args);
const now = Date.now(), DAYS = 9;
const repo = process.env.GITHUB_REPOSITORY ?? 'ademilsontmr/eng';

const pathOf = (file) => file.replace('src/content/articles/', '/').replace('src/content/degrees/', '/guide/engineering-degrees/').replace(/\.md$/, '/');
const isPage = (file) => /^src\/content\/(articles\/[a-z-]+|degrees)\/[a-z0-9-]+\.md$/.test(file);
const head = (text) => parse(text.match(/^---\n([\s\S]*?)\n---\n/)[1]);
const textOf = (text) => text.replace(/^---\n[\s\S]*?\n---\n/, '');
const pageOf = (file) => {
  const h = head(readFileSync(file, 'utf8'));
  return [pathOf(file), h.title ?? h.name];
};
// What the panel tells about an article that the robot wrote
const detail = (file) => {
  const source = readFileSync(file, 'utf8'), h = head(source), text = textOf(source), faq = h.faq ?? [];
  return {
    topic: categories.flatMap((c) => c.topics).find((t) => t.slug === h.topic)?.name,
    words: [text, ...faq.flatMap((f) => [f.q, f.a])].join(' ').split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length,
    faq: faq.length,
    links: new Set([...text.matchAll(/\]\((\/[^)#\s]*)/g)].map((m) => m[1])).size,
    sources: (h.sources ?? []).map((s) => [s.title, s.url]),
  };
};
const robot = (author) => author === 'github-actions[bot]';

// Pages created or changed, from the newest commit to the oldest. A page that moved later is shown at its present address.
const present = new Map(), events = [];
const commits = git('log', '--first-parent', `--since=${DAYS} days ago`, '--format=%H%x09%cI%x09%an%x09%s').trim().split('\n').filter(Boolean);
for (const line of commits) {
  const [sha, t, author, note] = line.split('\t');
  const groups = { new: [], updated: [] };
  const moved = [];
  for (const change of git('diff-tree', '-r', '--root', '--no-commit-id', '-M', '--name-status', sha, '--', 'src/content').trim().split('\n').filter(Boolean)) {
    const [kind, before, after = before] = change.split('\t');
    if (!isPage(after) || kind === 'D') continue;
    const file = present.get(after) ?? after;
    if (after !== before) moved.push([before, file]);
    if (!existsSync(file)) continue;
    if (kind === 'A') groups.new.push(file);
    // Only a new title or text counts: not a new address, topic or picture
    else {
      const [a, b] = [git('show', `${sha}^:${before}`), git('show', `${sha}:${after}`)];
      if (textOf(a) !== textOf(b) || head(a).title !== head(b).title) groups.updated.push(file);
    }
  }
  for (const [from, to] of moved) present.set(from, to);
  const reason = git('show', '-s', '--format=%b', sha).match(/^Motivo: (.+)$/m)?.[1];
  for (const [kind, files] of Object.entries(groups))
    if (files.length)
      events.push({
        t: new Date(t).toISOString(), sha: sha.slice(0, 7), robot: robot(author), note, new: kind === 'new', pages: files.map(pageOf),
        why: reason ?? (robot(author) ? 'Artigo do robô' : kind === 'new' ? 'Página nova, publicada à mão' : 'Texto revisado à mão'),
      });
}

const articles = globSync('src/content/articles/*/*.md').map((file) => ({ file, path: pathOf(file), ...head(readFileSync(file, 'utf8')) })).filter((a) => !a.draft);
const newest = articles.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate))[0];
// What the writer sees: the topics with fewer articles come first
const topics = categories.flatMap((c) => c.topics.map((t) => {
  const own = articles.filter((a) => a.topic === t.slug);
  return { category: c.name, name: t.name, path: t.href, count: own.length, last: own[0] ? new Date(own[0].pubDate).toISOString() : null };
}));

// Every article that arrived from the cloud task, accepted or not
const byRobot = git('log', '--first-parent', '-60', '--author=github-actions', '--diff-filter=A', '--format=%x00%cI', '--name-only', '--', 'src/content/articles').split('\0').slice(1).map((x) => {
  const [t, , file] = x.trim().split('\n');
  return { t: +new Date(t), file };
});
const { workflow_runs: list } = JSON.parse(run('gh', 'api', `repos/${repo}/actions/workflows/articles.yml/runs?per_page=30`));
const runs = list.map((r) => {
  const [start, end] = [Date.parse(r.run_started_at), Date.parse(r.updated_at)];
  const out = { t: r.run_started_at, title: r.display_title.replace(/^\[CF-Pages-Skip\] */, ''), url: r.html_url, seconds: Math.round((end - start) / 1000) };
  if (r.status !== 'completed') return { ...out, result: 'em andamento', seconds: null };
  if (r.conclusion === 'success') {
    const made = byRobot.find((x) => x.t >= start && x.t <= end + 6e4 && existsSync(x.file));
    const [path, title] = made ? pageOf(made.file) : [];
    return { ...out, result: 'publicado', ...(made && { path, title, ...detail(made.file) }) };
  }
  let why = '';
  try {
    const log = run('gh', 'run', 'view', String(r.id), '--repo', repo, '--log-failed').split('\n').map((l) => l.split('\t').at(-1).replace(/^\uFEFF?\S+Z /, ''));
    why = log.filter((l) => /^- /.test(l)).map((l) => l.slice(2)).join(' · ') || log.find((l) => /^The (branch|change)|^This article is|error/i.test(l)) || '';
  } catch {}
  return { ...out, result: r.conclusion === 'cancelled' ? 'cancelado' : 'recusado', why: why.slice(0, 600) || 'Veja o motivo no GitHub' };
});

const month = new Date(now).toISOString().slice(0, 7);
writeFileSync(process.argv[2], JSON.stringify({
  t: new Date(now).toISOString(),
  last: { path: newest.path, title: newest.title, t: new Date(newest.pubDate).toISOString() },
  lastRobot: byRobot[0] ? new Date(byRobot[0].t).toISOString() : null,
  articles: articles.length,
  degrees: globSync('src/content/degrees/*.md').length,
  monthly: articles.filter((a) => new Date(a.pubDate).toISOString().startsWith(month)).length,
  topics, runs, events,
}, null, 1) + '\n');
