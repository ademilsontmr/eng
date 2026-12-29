// Read-only Control Center (docs/automation.md). It shows the reports on the panel-status, indexnow-status and figures-status branches and tests the site when opened.
import { panel } from "./panel.js";

const PLAIN = {
  "content-type": "text/plain; charset=utf-8",
  "cache-control": "no-store",
  "x-robots-tag": "noindex",
  "x-content-type-options": "nosniff",
};
const HEAD = {
  ...PLAIN,
  "content-type": "text/html; charset=utf-8",
  "x-frame-options": "DENY",
  "referrer-policy": "no-referrer",
  "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
};

const digest = async (s) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));

/** Basic sign-in: the user "admin" (in any case) with the ADMIN_PASSWORD secret. Compares hashes in constant time. */
async function allowed(header, password) {
  let given;
  try {
    given = new TextDecoder().decode(Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0)));
  } catch {
    return false;
  }
  const colon = given.indexOf(":");
  const [a, b] = await Promise.all([digest(given.slice(0, colon).toLowerCase() + given.slice(colon)), digest(`admin:${password}`)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function read(repo, file) {
  const r = await fetch(`https://raw.githubusercontent.com/${repo}/${file}`, { cf: { cacheTtl: 60 }, signal: AbortSignal.timeout(8000) });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

/** Status of one address of the site, 0 when it does not answer. */
const test = (url) =>
  fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) }).then(
    async (r) => (await r.body?.cancel(), r.status),
    () => 0,
  );

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/") return new Response("Not found", { status: 404, headers: PLAIN });
    // Closed by default: without the secret nobody gets in, instead of everybody.
    if ((env.ADMIN_PASSWORD ?? "").length < 12)
      return new Response("Painel fechado: cadastre a senha ADMIN_PASSWORD com pelo menos 12 caracteres.", { status: 503, headers: PLAIN });
    const header = request.headers.get("authorization") ?? "";
    const tried = header.startsWith("Basic ");
    if (!tried || !(await allowed(header, env.ADMIN_PASSWORD))) {
      const free = !tried || (await env.ATTEMPTS.limit({ key: request.headers.get("cf-connecting-ip") ?? "none" })).success;
      if (!free) return new Response("Muitas tentativas. Espere um minuto.", { status: 429, headers: { ...PLAIN, "retry-after": "60" } });
      return new Response("Acesso restrito", { status: 401, headers: { ...PLAIN, "www-authenticate": 'Basic realm="EngiScope Control Center", charset="UTF-8"' } });
    }
    let report = null, error;
    try {
      report = await read(env.REPO, "panel-status/report.json");
    } catch (e) {
      error = e.message;
    }
    const [indexnow, figures, home, newest] = await Promise.all([
      read(env.REPO, "indexnow-status/status.json").catch(() => null),
      read(env.REPO, "figures-status/status.json").catch((e) => ({ unread: e.message })),
      test(`${env.SITE}/`),
      report?.last ? test(env.SITE + report.last.path) : null,
    ]);
    return new Response(panel({ report, error, indexnow, figures, home, newest, repo: env.REPO, site: env.SITE, now: Date.now() }), { headers: HEAD });
  },
};
