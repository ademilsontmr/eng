import { DAY, HOUR, clock, date, e, link, longDay, newYorkClock, plural, startsToday } from "./tools.js";

/** The first day with seven articles. */
const FIRST = Date.parse("2026-12-28T05:00:00Z");
/** The writer has an hour and a half to deliver. */
const LIMIT = 1.5 * HOUR;
const MARK = { done: ["✓", "Feito"], doing: ["…", "Em andamento"], wait: ["○", "Previsto"], bad: ["!", "Falhou"] };

/** The steps of one article, each with its state and what is known about it. */
function steps({ slot, run, now, r, indexnow, newest, site }) {
  const x = run ?? {};
  const arrived = Boolean(run), late = !run && now > slot + LIMIT, working = !run && now >= slot && !late;
  // The cloud session is out of sight: its steps are confirmed when the article arrives
  const writer = arrived ? "done" : working ? "doing" : "wait";
  const published = x.result === "publicado", refused = arrived && !published && x.result !== "em andamento";
  const end = arrived && x.seconds != null ? Date.parse(x.t) + x.seconds * 1000 : 0;
  const sent = published && Boolean(indexnow?.sent?.[x.path]);
  const notice = sent && indexnow.log.filter((n) => n.result === "ok" && n.pages.includes(x.path)).at(-1);
  // The notice only goes out after the page has opened
  const onAir = sent || (published && x.path === r.last.path && newest === 200);
  const after = (ok, minutes) => (ok ? "done" : refused || late || !arrived ? "wait" : published && now - end > minutes * 6e4 ? "bad" : "doing");
  const sources = x.sources?.length
    ? `<details><summary>${plural(x.sources.length, "fonte", "fontes")}</summary><ul>${x.sources.map(([title, url]) => `<li>${link(url, title)}</li>`).join("")}</ul></details>`
    : "Abre as páginas originais, de pelo menos dois sites, e confirma cada número.";
  return [
    [writer, "O robô começa", "Baixa a versão atual do site e vê o que já foi publicado hoje.", clock(slot)],
    [writer, "Escolhe o assunto", x.topic ? `Subcategoria: <b>${e(x.topic)}</b>` : "Pega uma das 5 subcategorias com menos artigos e uma pergunta que as pessoas pesquisam."],
    [writer, "Pesquisa os fatos", sources],
    [writer, "Escreve o artigo", x.words ? `${x.words} palavras, ${plural(x.faq, "pergunta respondida", "perguntas respondidas")} e ${plural(x.links, "link interno", "links internos")}` : "De 900 a 1.300 palavras em inglês (até 2.000 no How Things Work aprofundado do dia), com exemplo, perguntas e links para outras páginas."],
    [late ? "bad" : writer, "Revisa e entrega", late ? "O artigo não chegou no prazo." : arrived ? "Releu os fatos e enviou o artigo ao GitHub." : "Relê cada fato, refaz as contas e envia ao GitHub.", arrived && clock(x.t)],
    [published ? "done" : refused ? "bad" : arrived ? "doing" : "wait", "Conferência automática", refused ? `${e(x.why || "Cancelada")} ${link(x.url, "Ver no GitHub")}` : `Tamanho, fontes, links, frases repetidas e o site inteiro montado com o artigo. ${published ? `Aprovado em ${x.seconds} s. ${link(x.url, "Ver no GitHub")}` : ""}`, end && clock(end)],
    [after(onAir, 20), "Publica no site", onAir ? `No ar: ${link(site + x.path, x.path)}` : "O Cloudflare coloca a página no ar."],
    [after(sent, 40), "Avisa os buscadores", notice ? `Bing e outros receberam ${plural(notice.count, "página", "páginas")} pelo IndexNow.` : sent ? "Bing e outros já receberam a página." : "Manda a página nova e as listas ao IndexNow. O Google usa o sitemap.", notice && clock(notice.t)],
    [after(end && Date.parse(r.t) >= end, 20), "Atualiza este painel", "Refaz o relatório com o resultado."],
  ];
}

function slotBox(data, open) {
  const { slot, run, now } = data;
  const list = steps(data);
  const failed = list.some(([s]) => s === "bad"), done = list.filter(([s]) => s === "done").length;
  const [kind, text] = failed ? ["red", run ? (run.result === "publicado" ? "Verificar" : "Recusado") : "Não chegou"] : done === list.length ? ["new", "Completo"] : now >= slot ? ["upd", "Em andamento"] : ["", "Agendado"];
  return `<details class="slot"${open ? " open" : ""}><summary><b>${clock(slot)}</b><span class="what">${run ? e(run.title) : "Artigo novo"}<small>${newYorkClock.format(slot)} em Nova York · ${done} de ${list.length} etapas</small></span><span class="tag ${kind}">${text}</span></summary><ol class="steps">${list
    .map(([state, name, note, time]) => `<li class="${state}"><i role="img" aria-label="${MARK[state][1]}">${MARK[state][0]}</i><div><b>${name}</b><div>${note}</div></div><time>${time || ""}</time></li>`)
    .join("")}</ol></details>`;
}

/** Everything the site does by itself each day: the seven articles, step by step, and the fixed checks. */
export function tasksSection({ report: r, indexnow, newest, site, now }) {
  const day = (t) => {
    const slots = startsToday(t);
    const inSlot = slots.map((slot, i) => (r.runs ?? []).filter((x) => Date.parse(x.t) >= slot && Date.parse(x.t) < (slots[i + 1] ?? slot + 8 * HOUR)));
    // With more than one delivery at the same hour, the published one counts
    return { t, slots: slots.map((slot, i) => ({ slot, run: inSlot[i].find((x) => x.result === "publicado") ?? inSlot[i][0], now, r, indexnow, newest, site })) };
  };
  const today = day(now), over = now > today.slots.at(-1).slot + LIMIT;
  const days = [(over || now < FIRST) && day(now + DAY), today, day(now - DAY), day(now - 2 * DAY)].filter((d) => d && d.slots[0].slot >= FIRST);
  const current = today.slots.findLast((s) => s.slot <= now)?.slot;
  const reports = [[10, 40], [13, 10]].map(([h, m]) => new Date(now).setUTCHours(h, m, 0, 0));
  const fixed = [
    ...reports.map((t) => [Date.parse(r.t) >= t ? "done" : now > t + 2 * HOUR ? "bad" : "wait", "Relatório do painel", "O GitHub confere artigos, páginas e subcategorias. Pode atrasar alguns minutos.", clock(t)]),
    ["done", "Teste do site", "Feito agora, e de novo cada vez que você abre este painel.", clock(now)],
  ];
  return `<h2 id="tarefas">Tarefas do dia, passo a passo</h2><p class="sub">Abra um horário para ver cada etapa. As cinco primeiras acontecem na nuvem do Claude e são confirmadas quando o artigo chega.</p>${days
    .map((d, i) => {
      const name = d.t > now ? "Amanhã" : d === today ? "Hoje" : longDay(d.t).split(",")[0], made = d.slots.filter((s) => s.run?.result === "publicado").length;
      return `<details class="box day"${i ? "" : " open"}><summary><b>${e(name)}, ${date(d.slots[0].slot)}</b><span>${d.t > now ? `${d.slots.length} artigos agendados` : `${made} de ${d.slots.length} publicados`}</span></summary>${d.slots.map((s) => slotBox(s, d === today && s.slot === current)).join("")}</details>`;
    })
    .join("")}
<details class="box day"><summary><b>Outras tarefas de todo dia</b><span>${fixed.filter(([s]) => s === "done").length} de ${fixed.length} feitas</span></summary><ol class="steps">${fixed
    .map(([state, name, note, time]) => `<li class="${state}"><i role="img" aria-label="${MARK[state][1]}">${MARK[state][0]}</i><div><b>${name}</b><div>${note}</div></div><time>${time}</time></li>`)
    .join("")}</ol></details>`;
}
