import { CSS } from "./style.js";

const TZ = "America/Sao_Paulo";
const HOUR = 36e5, DAY = 24 * HOUR;
const e = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const link = (u, text) => (/^https:\/\//.test(u ?? "") ? `<a href="${e(u)}" target="_blank" rel="noopener noreferrer">${e(text)}</a>` : e(text));
const format = (options) => {
  const f = new Intl.DateTimeFormat("pt-BR", { timeZone: TZ, ...options });
  return (t) => f.format(new Date(t));
};
const clock = format({ hour: "2-digit", minute: "2-digit" });
const date = format({ day: "2-digit", month: "2-digit" });
const weekday = format({ weekday: "short" });
const longDay = format({ weekday: "long", day: "numeric", month: "long" });
const when = (t) => (t ? `${date(t)}, ${clock(t)}` : "Nunca");
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const ROUTINES = "https://claude.ai/code/routines";

/** "há 3 h", "em 40 min". */
function relative(t, now) {
  const minutes = Math.round(Math.abs(now - t) / 6e4);
  const text = minutes < 60 ? `${minutes} min` : minutes < 48 * 60 ? `${Math.round(minutes / 60)} h` : `${Math.round(minutes / 1440)} dias`;
  return t > now ? `em ${text}` : `há ${text}`;
}

/** The writer starts at these hours in New York, also in daylight saving time. */
const SLOTS = [7, 9, 11, 13, 15, 17, 19];
const newYork = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", hourCycle: "h23" });
const start = (t, step) => {
  while (!SLOTS.includes(Number(newYork.format(t)))) t += step;
  return t;
};
const hourOf = (now) => Math.floor(now / HOUR) * HOUR;
export const nextRun = (now) => start(hourOf(now) + HOUR, HOUR);
export const lastRun = (now) => start(hourOf(now), -HOUR);
const newYorkDay = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", dateStyle: "short" });
const newYorkClock = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/New_York", hour: "2-digit", minute: "2-digit" });
/** Every start of the present day in New York. */
export const startsToday = (now) =>
  Array.from({ length: 49 }, (_, i) => hourOf(now) + (i - 24) * HOUR).filter((t) => newYorkDay.format(t) === newYorkDay.format(now) && SLOTS.includes(Number(newYork.format(t))));

const table = (head, rows, empty) =>
  rows.length
    ? `<div class="box scroll"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows
        .map((cells) => `<tr>${cells.map((c, i) => `<td data-label="${head[i]}">${c}</td>`).join("")}</tr>`)
        .join("")}</tbody></table></div>`
    : `<p class="box empty">${empty}</p>`;

const RESULT = { publicado: ["new", "Publicado"], recusado: ["red", "Recusado"], "em andamento": ["upd", "Em andamento"], cancelado: ["", "Cancelado"] };
const tag = (result) => `<span class="tag ${RESULT[result]?.[0] ?? ""}">${e(RESULT[result]?.[1] ?? result)}</span>`;

/** Pages created or updated in the last 7 days, by day, with the reason. */
function pagesSection({ events, repo, site, now }) {
  const total = (list, isNew) => list.filter((x) => x.new === isNew).reduce((n, x) => n + x.pages.length, 0);
  const days = Array.from({ length: 7 }, (_, i) => now - (6 - i) * DAY).map((t) => ({ t, key: date(t), events: events.filter((x) => date(x.t) === date(t)) }));
  const most = Math.max(1, ...days.map((d) => total(d.events, true) + total(d.events, false)));
  const chart = days
    .map(({ t, key, events: list }) => {
      const [a, b] = [total(list, true), total(list, false)];
      const bar = (n, kind) => (n ? `<i class="${kind}" style="height:${Math.max(4, Math.round((n / most) * 72))}px"></i>` : "");
      const body = `<b>${a + b}</b><span class="bars">${bar(a, "new")}${bar(b, "upd")}</span><small>${e(weekday(t).replace(".", ""))}<br>${key}</small>`;
      const label = `${key}: ${plural(a, "página nova", "páginas novas")}, ${plural(b, "atualização", "atualizações")}`;
      return a + b ? `<a href="#d${key.replace("/", "-")}" aria-label="${label}">${body}</a>` : `<span role="img" aria-label="${label}">${body}</span>`;
    })
    .join("");
  const page = ([path, title]) => `<li>${link(site + path, title)}<small>${e(path)}</small></li>`;
  const row = (x) => {
    const pages = `<ul>${x.pages.map(page).join("")}</ul>`;
    return `<li class="ev ${x.new ? "is-new" : "is-upd"}"><span class="tag ${x.new ? "new" : "upd"}">${x.new ? "Nova" : "Atualizada"}</span><div class="why"><small>Motivo</small>${e(x.why)}</div><div class="pages">${
      x.pages.length > 3 ? `<details><summary>${x.pages.length} páginas</summary>${pages}</details>` : pages
    }</div></li>`;
  };
  const list = [...days]
    .reverse()
    .filter((d) => d.events.length)
    .map((d, i) => {
      const commits = [...new Set(d.events.map((x) => x.sha))].map((sha) => d.events.filter((x) => x.sha === sha));
      const [a, b] = [total(d.events, true), total(d.events, false)];
      return `<details class="box day" id="d${d.key.replace("/", "-")}"${i ? "" : " open"}><summary><b>${e(longDay(d.t))}</b><span>${[a && plural(a, "nova", "novas"), b && plural(b, "atualizada", "atualizadas")].filter(Boolean).join(" · ")}</span></summary>${commits
        .map((c) => {
          const { t, sha, robot, note } = c[0];
          return `<section><p class="commit"><b>${clock(t)}</b> ${robot ? "Publicação do robô" : "Publicação manual"}: <span>${e(note)}</span> ${link(`https://github.com/${repo}/commit/${sha}`, "Ver no GitHub")}</p><ul class="evs">${c.map(row).join("")}</ul></section>`;
        })
        .join("")}</details>`;
    })
    .join("");
  const [a, b] = [true, false].map((isNew) => days.reduce((n, d) => n + total(d.events, isNew), 0));
  return `<h2 id="paginas">Páginas dos últimos 7 dias</h2><p class="sub">${plural(a, "página nova", "páginas novas")} e ${plural(b, "atualização", "atualizações")} de artigos e cursos. Uma página pode mudar mais de uma vez. Mudanças só de layout não entram na lista.</p>
<div class="box"><p class="legend"><i class="new"></i>Novas <i class="upd"></i>Atualizadas</p><div class="chart">${chart}</div></div>
${a + b ? `<fieldset class="filter"><legend>Mostrar</legend><label><input type="radio" name="f" id="f-all" checked>Todas</label><label><input type="radio" name="f" id="f-new">Novas</label><label><input type="radio" name="f" id="f-upd">Atualizadas</label></fieldset>${list}` : '<p class="box empty">Nenhuma página criada ou atualizada nos últimos 7 dias.</p>'}`;
}

export function panel({ report: r, error, indexnow, home, newest, repo, site, now }) {
  const report = `https://github.com/${repo}/actions/workflows/panel.yml`;
  const runs = r?.runs ?? [];
  const notices = indexnow?.log ?? [];
  const lastRobot = r?.lastRobot ? Date.parse(r.lastRobot) : 0;
  // A refused article matters until the robot publishes the next one
  const refused = runs.filter((x) => x.result === "recusado" && Date.parse(x.t) > lastRobot);
  // The writer has an hour and a half to deliver
  const late = r && lastRobot < lastRun(now - 1.5 * HOUR) && !refused.length;
  const made = (r?.events ?? []).filter((x) => x.robot && x.new && date(x.t) === date(now)).reduce((n, x) => n + x.pages.length, 0);
  // Cloudflare needs a few minutes after each publication
  const unpublished = r && home === 200 && newest !== 200 && now - Date.parse(r.last.t) > 20 * 6e4;
  const alerts = [
    home !== 200 && `O site não abriu agora (${home ? `erro ${home}` : "sem resposta"}). ${link(site, "Testar")}`,
    error && `Não consegui ler o relatório: ${e(error)}`,
    !r && !error && "O primeiro relatório ainda não foi feito.",
    r && now - Date.parse(r.t) > 27 * HOUR && `O relatório está atrasado, de ${when(r.t)}. ${link(report, "Ver no GitHub")}`,
    unpublished && `O artigo mais novo ainda não está no site. Veja a publicação no Cloudflare: “${e(r.last.title)}”`,
    late && `O artigo das ${clock(lastRun(now - 1.5 * HOUR))} não chegou. ${lastRobot ? `O último foi em ${when(lastRobot)}.` : "Nenhum foi publicado ainda."} ${link(ROUTINES, "Ver a rotina")}`,
    notices[0] && notices[0].result !== "ok" && `O último aviso ao IndexNow falhou, em ${when(notices[0].t)} (${e(notices[0].answer)}). O próximo envio tenta de novo.`,
    ...refused.map((x) => `O artigo “${e(x.title)}” não foi publicado: ${e(x.why)} ${link(x.url, "Ver no GitHub")}`),
  ].filter(Boolean);
  const kpi = (label, value, note, bad) => `<div${bad ? ' class="bad"' : ""}><span>${label}</span><b>${value}</b><small>${note}</small></div>`;
  const next = nextRun(now);
  const topics = [...(r?.topics ?? [])].sort((a, b) => a.count - b.count || (a.last ?? "").localeCompare(b.last ?? ""));

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>EngiScope Control Center</title><style>${CSS}</style></head>
<body><header><div class="in"><div><h1>EngiScope Control Center</h1><p>Agora no Brasil: <b>${clock(now)}</b>, ${e(longDay(now))}. Em Nova York: ${newYorkClock.format(now)}.<br>Todos os horários do painel são de Brasília.</p></div><nav>${link(site, "Abrir o site")}${link(ROUTINES, "Rotina")}${link(report, "Atualizar")}</nav></div></header><main>
<div class="state${alerts.length ? " bad" : ""}" role="status">${alerts.length ? `Precisa de atenção<ul>${alerts.map((a) => `<li>${a}</li>`).join("")}</ul>` : "Tudo em dia. O site está no ar e nada precisa da sua revisão."}</div>
<div class="box kpis">${kpi("Site", home === 200 ? "No ar" : "Fora do ar", "Testado agora", home !== 200)}${kpi("Último artigo do robô", lastRobot ? relative(lastRobot, now) : "Nenhum", lastRobot ? `${when(lastRobot)}. Hoje: ${made} de ${SLOTS.length}` : "Ainda não publicou")}${kpi("Próximo artigo", relative(next, now), `${when(next)}. São ${SLOTS.length} por dia`)}${kpi("Artigos no site", r?.articles ?? "–", r ? `${r.monthly} neste mês, mais ${plural(r.degrees, "curso", "cursos")}` : "Sem relatório ainda")}</div>
${r ? pagesSection({ events: r.events, repo, site, now }) : ""}
<h2 id="robo">Robô de artigos</h2><p class="sub">Horários de hoje em Brasília: ${startsToday(now).map(clock).join(", ")}. Seguem o relógio de Nova York.</p>${table(
    ["Quando", "Artigo", "Resultado", "Motivo"],
    runs.map((x) => [when(x.t), x.path ? link(site + x.path, x.title) : `<b>${e(x.title)}</b>`, tag(x.result), x.result === "recusado" ? `${e(x.why)} ${link(x.url, "Ver no GitHub")}` : link(x.url, "Ver a conferência")]),
    "Nenhum artigo ainda.",
  )}
<h2 id="indexnow">Avisos ao IndexNow</h2><p class="sub">Páginas novas ou com texto alterado, enviadas ao Bing e aos outros buscadores do IndexNow depois de irem ao ar. O Google não participa e usa o sitemap.</p>${table(
    ["Quando", "Páginas", "Resultado", "Quais"],
    notices.slice(0, 10).map((x) => [
      when(x.t),
      x.count,
      x.result === "ok" ? '<span class="tag new">Recebido</span>' : `<span class="tag red">Falhou</span> ${e(x.answer)}`,
      `<details><summary>Ver</summary><ul>${x.pages.map((p) => `<li>${link(site + p, p)}</li>`).join("")}${x.count > x.pages.length ? `<li>e mais ${x.count - x.pages.length}</li>` : ""}</ul></details>`,
    ]),
    "Nenhum aviso ainda.",
  )}
<h2 id="assuntos">Artigos por subcategoria</h2><p class="sub">O robô começa pelas que têm menos artigos, na ordem desta lista.</p>${table(
    ["Subcategoria", "Categoria", "Artigos", "Último"],
    topics.map((t) => [link(site + t.path, t.name), e(t.category), t.count, t.last ? when(t.last) : "Nenhum"]),
    "Aparece depois do primeiro relatório.",
  )}
<footer>${r ? `Relatório de ${when(r.t)}, refeito depois de cada artigo e duas vezes por dia.` : "Sem relatório ainda."}</footer></main></body></html>`;
}
