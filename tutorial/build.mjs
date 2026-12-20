// node build.mjs: checks the cases and their translations, then writes one self-contained page per language.
import { readFileSync, writeFileSync } from "node:fs";
import { CASES, STATUSES } from "./cases.mjs";
import { UI } from "./locales/ui.mjs";

const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const TEXTS = {};
for (const language of Object.keys(UI)) TEXTS[language] = (await import(`./locales/cases.${language}.mjs`)).default;

const COLORS = { P: "#2f7de1", A: "#f0a202", d: "#2e9d5b", n: "#e07a1f", todo: "#8a94a6", doing: "#4a8fe0", done: "#2e9d5b" };
const ORDER = [Object.keys(STATUSES), ["P", "A"], ["d", "n"], ["DN", "AC", "TS", "RV", "BL", "IP", "TD", "BA"]];
const EXAMPLE = [["TD","P","d","DN",8],["IP","P","d","DN",2],["TD","P","n","IP",3],["TD","P","n","TD",2],["TD","A","d","DN",3],["TD","A","n","TS",2]];
const isMiddle = (c) => c === 1 || c === 2;
const color = (c, k) => COLORS[isMiddle(c) ? k : STATUSES[k][1]];
const sum = (groups, keep = () => true) => groups.filter(keep).reduce((t, g) => t + g[4], 0);

function caseNumber(id) {
  const i = CASES.findIndex((c) => c.id === id);
  if (i < 0) throw Error("unknown case: " + id);
  return i + 1;
}

function checkCases() {
  for (const c of CASES) {
    for (const [entry, origin, outcome, end, n] of c.groups) {
      if (!STATUSES[entry] || !STATUSES[end] || !["P", "A"].includes(origin) || !["d", "n", "r"].includes(outcome) || !(n > 0)) throw Error("invalid group: " + c.id);
      if ((outcome === "d") !== (end === "DN")) throw Error("completed but not Done, or the reverse: " + c.id);
    }
    caseNumber(c.compare);
  }
}

// Every language must have the same cases and fields, as many items in each list, and the same figures.
function checkTexts() {
  const figures = (x) => (String(x).match(/\d+/g) || []).sort().join(" ");
  const keys = (x) => Object.keys(x).sort().join();
  for (const [language, texts] of Object.entries(TEXTS)) {
    if (keys(texts) !== CASES.map((c) => c.id).sort().join()) throw Error(`${language}: the cases differ from cases.mjs`);
    for (const [id, fields] of Object.entries(TEXTS.en)) {
      if (keys(fields) !== keys(texts[id])) throw Error(`${language}, ${id}: different fields`);
      for (const [field, value] of Object.entries(fields)) {
        const a = [value].flat(), b = [texts[id][field]].flat();
        if (a.length !== b.length) throw Error(`${language}, ${id}.${field}: different number of items`);
        a.forEach((x, i) => { if (figures(x) !== figures(b[i])) throw Error(`${language}, ${id}.${field}[${i}]: different figures`); });
      }
    }
  }
}

// Totals of each case, to proofread the texts.
function printTotals() {
  const percent = (a, b) => (b ? Math.round((100 * a) / b) + "%" : "-");
  for (const c of CASES) {
    const g = c.groups, total = sum(g), done = sum(g, (x) => x[2] === "d");
    const rate = (k) => { const a = sum(g, (x) => x[1] === k && x[2] === "d"), b = sum(g, (x) => x[1] === k); return `${k} ${a}/${b} (${percent(a, b)})`; };
    const by = (i) => Object.keys(STATUSES).map((k) => [k, sum(g, (x) => x[i] === k)]).filter((x) => x[1]).map((x) => x.join("")).join(" ");
    console.log(`${caseNumber(c.id)} ${c.id}: done ${done}/${total} (${percent(done, total)}) | ${rate("P")} | ${rate("A")}, share added ${percent(sum(g, (x) => x[1] === "A"), total)} | not done ${total - done} | entry ${by(0)} | end ${by(3)} | removed ${sum(g, (x) => x[2] === "r")}`);
  }
}

function flowsOf(groups) {
  const m = new Map();
  for (const [entry, origin, outcome, end, n] of groups) {
    const path = [entry, origin, outcome === "r" ? "n" : outcome, end];
    for (let c = 0; c < 3; c++) {
      const k = [c, path[c], path[c + 1]].join("|");
      m.set(k, (m.get(k) || 0) + n);
    }
  }
  const rank = (c, k) => ORDER[c].indexOf(k);
  return [...m].map(([k, n]) => { const [c, a, b] = k.split("|"); return { c: +c, a, b, n }; })
    .sort((p, q) => p.c - q.c || rank(p.c, p.a) - rank(q.c, q.a) || rank(p.c + 1, p.b) - rank(q.c + 1, q.b));
}

function buildPage(language) {
  const ui = UI[language], texts = TEXTS[language];
  const esc = (s) => ui.typography(String(s)
    .replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]));
  const colon = esc(ui.colon);
  const label = (c, k) => (isMiddle(c) ? ui.nodes[k] : STATUSES[k][0]);

  function sankey(groups, name) {
    const W = 1040, H = 400, TOP = 34, NW = 14, PAD = 24, X = [214, 426, 636, 806], room = H - TOP - 10;
    const flows = flowsOf(groups), total = sum(groups), r = (v) => v.toFixed(1);
    const nodes = ORDER.map((keys, c) => keys.map((k) => {
      const n = flows.filter((f) => (c < 3 ? f.c === c && f.a === k : f.c === 2 && f.b === k)).reduce((t, f) => t + f.n, 0);
      return { c, k, n, out: 0, in: 0 };
    }).filter((x) => x.n));
    const scale = (room - PAD * (Math.max(...nodes.map((l) => l.length)) - 1)) / total;
    for (const column of nodes) {
      let y = TOP + (room - total * scale - PAD * (column.length - 1)) / 2;
      for (const node of column) { node.y = y; node.h = node.n * scale; y += node.h + PAD; }
    }
    const find = (c, k) => nodes[c].find((x) => x.k === k);
    let defs = "", paths = "";
    flows.forEach((f, i) => {
      const s = find(f.c, f.a), t = find(f.c + 1, f.b), h = f.n * scale;
      const x0 = X[f.c] + NW, x1 = X[f.c + 1], m = (x0 + x1) / 2, y0 = s.y + s.out, y1 = t.y + t.in;
      s.out += h; t.in += h;
      const id = `g-${name}-${i}`;
      const tip = `${label(f.c, f.a)} → ${label(f.c + 1, f.b)}${ui.colon} ${ui.tickets(f.n)}`;
      defs += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x0}" x2="${x1}" y1="0" y2="0"><stop stop-color="${color(f.c, f.a)}"/><stop offset="1" stop-color="${color(f.c + 1, f.b)}"/></linearGradient>`;
      paths += `<path fill="url(#${id})" data-tip="${esc(tip)}" d="M${x0} ${r(y0)}C${m} ${r(y0)} ${m} ${r(y1)} ${x1} ${r(y1)}V${r(y1 + h)}C${m} ${r(y1 + h)} ${m} ${r(y0 + h)} ${x0} ${r(y0 + h)}Z"/>`;
    });
    const rects = nodes.flat().map((n) => {
      const left = n.c === 0;
      return `<rect x="${X[n.c]}" y="${r(n.y)}" width="${NW}" height="${r(n.h)}" rx="2" fill="${color(n.c, n.k)}"/>` +
        `<text x="${left ? X[0] - 8 : X[n.c] + NW + 8}" y="${r(n.y + n.h / 2 + 5)}"${left ? ' text-anchor="end"' : ""}>${esc(label(n.c, n.k))} (${n.n})</text>`;
    }).join("");
    const headings = ui.headings.map((t, c) => `<text class="heading" x="${c ? X[c] : X[0] + NW}" y="14"${c ? "" : ' text-anchor="end"'}>${esc(t)}</text>`).join("");
    return `<div class="sankey"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(ui.diagram)}, ${ui.tickets(total)}"><defs>${defs}</defs>${paths}${rects}${headings}</svg></div>`;
  }

  // Entry statuses in rows, end statuses in columns, as sprint_charts.py draws them.
  function matrix(groups) {
    const used = Object.keys(STATUSES).filter((k) => groups.some((g) => g[0] === k || g[3] === k));
    const count = (entry, end) => sum(groups, (g) => (!entry || g[0] === entry) && (!end || g[3] === end));
    const largest = Math.max(...used.flatMap((a) => used.map((b) => count(a, b))));
    const cell = (entry, end) => {
      const n = count(entry, end), diagonal = entry === end;
      const rgb = diagonal && entry !== "DN" ? "200,71,90" : "46,157,91";
      return `<td${diagonal ? ' class="diagonal"' : ""}${n ? ` style="background:rgba(${rgb},${(0.15 + (0.6 * n) / largest).toFixed(2)})"` : ""}>${n || '<span class="text-secondary">·</span>'}</td>`;
    };
    const name = (k) => esc(STATUSES[k][0]);
    return `<div class="table-responsive"><table class="matrix"><caption>${esc(ui.matrix)}</caption>
<thead><tr><th rowspan="2" scope="col">${esc(ui.headings[0])}</th><th colspan="${used.length}" scope="colgroup">${esc(ui.headings[3])}</th><th rowspan="2" class="total" scope="col">${esc(ui.sum)}</th></tr>
<tr>${used.map((k) => `<th scope="col" class="status">${name(k)}</th>`).join("")}</tr></thead>
<tbody>${used.map((a) => `<tr><th scope="row" class="status">${name(a)}</th>${used.map((b) => cell(a, b)).join("")}<td class="total">${count(a)}</td></tr>`).join("")}
<tr class="total"><th scope="row">${esc(ui.sum)}</th>${used.map((b) => `<td>${count(null, b)}</td>`).join("")}<td>${sum(groups)}</td></tr></tbody></table></div>`;
  }

  const table = (groups) => `<details class="screen-only small mt-2"><summary>${esc(ui.showTable)}</summary>
<table class="table table-sm mt-2 mb-0"><thead><tr><th>${ui.from}</th><th>${ui.to}</th><th class="text-end">${ui.count}</th></tr></thead><tbody>${
    flowsOf(groups).map((f) => `<tr><td>${esc(label(f.c, f.a))}</td><td>${esc(label(f.c + 1, f.b))}</td><td class="text-end">${f.n}</td></tr>`).join("")
  }</tbody></table></details>`;
  const list = (title, items) => `<h3 class="h6 fw-bold mt-3">${esc(title)}</h3><ul class="mb-0">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const points = (tag, items) => `<${tag} class="mb-0">${items.map((x) => (Array.isArray(x) ? `<li><strong>${esc(x[0])}${colon}</strong> ${esc(x[1])}</li>` : `<li>${esc(x)}</li>`)).join("")}</${tag}>`;
  const grade = (value, style) => `<button type="button" class="btn btn-outline-${style}" data-grade="${value}">${esc(ui[value])}</button>`;

  const card = (c, i) => {
    const n = i + 1, t = texts[c.id], other = caseNumber(c.compare);
    return `<article class="view case" id="case-${n}">
<div class="card shadow-sm mb-3"><div class="card-body">
<h2 class="h4">${ui.case} ${n}</h2>
<p class="mb-1"><strong>${esc(ui.team)}${colon}</strong> ${esc(t.team)}</p>
<p><strong>${esc(ui.fact)}${colon}</strong> ${esc(t.fact)}</p>
${sankey(c.groups, n)}
<p class="small text-secondary mb-0">${esc(ui.total(sum(c.groups), sum(c.groups, (g) => g[2] === "r")))}</p>
${table(c.groups)}
${matrix(c.groups)}
<div class="print-only mt-2"><strong>${esc(ui.diagnosis)}${colon}</strong><div class="write-line"></div><div class="write-line"></div></div>
<div class="screen-only mt-3"><label class="form-label fw-semibold" for="answer-${n}">${esc(ui.question)}</label>
<textarea class="form-control" id="answer-${n}" rows="3" placeholder="${esc(ui.placeholder)}"></textarea>
<details class="mt-3"><summary>${esc(ui.hint)}</summary><p class="mt-2 mb-0">${esc(t.hint)}</p></details>
<button type="button" class="btn btn-primary mt-3" data-solution aria-expanded="false" aria-controls="solution-${n}">${esc(ui.client.showSolution)}</button></div>
</div></div>
<section class="solution card shadow-sm mb-3" id="solution-${n}"><div class="card-body">
<p class="text-secondary mb-1">${ui.case} ${n}, ${ui.solution}</p><h2 class="h4">${esc(t.title)}</h2>
<p class="mb-0">${esc(t.context)}</p>
<div class="row"><div class="col-md-6">${list(ui.proves, t.proves)}${list(ui.suggests, t.suggests)}${list(ui.check, t.check)}</div>
<div class="col-md-6">${list(ui.questions, t.questions)}${list(ui.actions, t.actions)}</div></div>
<div class="alert alert-light border mt-3 mb-0"><strong>${esc(ui.compare)} <a href="#case-${other}">${ui.case.toLowerCase()} ${other}</a>${colon}</strong> ${esc(t.compare)}</div>
<div class="screen-only mt-3"><span class="me-2">${esc(ui.found)}</span><div class="btn-group" role="group" aria-label="${esc(ui.found)}">
${grade("yes", "success")}${grade("partly", "secondary")}${grade("no", "danger")}</div></div>
</div></section>
<nav class="screen-only d-flex justify-content-between mb-4" aria-label="${esc(ui.navigation)}"><a class="btn btn-outline-secondary" href="#${i ? "case-" + i : "intro"}">${esc(ui.previous)}</a>${
      CASES[i + 1] ? `<a class="btn btn-outline-primary" href="#case-${n + 1}">${esc(ui.next)}</a>` : `<a class="btn btn-outline-primary" href="#intro">${esc(ui.back)}</a>`}</nav>
</article>`;
  };

  const intro = `<article class="view" id="intro"><div class="card shadow-sm mb-4"><div class="card-body">
<h1 class="h3">${esc(ui.pageTitle)}</h1>
<p>${esc(ui.intro.lead(CASES.length))}</p>
${sankey(EXAMPLE, "intro")}
<div class="row"><div class="col-md-7">${matrix(EXAMPLE)}</div><div class="col-md-5"><h2 class="h5 mt-3">${esc(ui.intro.matrixTitle)}</h2><p class="mb-0">${esc(ui.intro.matrix)}</p></div></div>
<div class="row"><div class="col-md-6"><h2 class="h5 mt-3">${esc(ui.intro.columnsTitle)}</h2>${points("ol", ui.intro.columns)}
<p class="mt-2 mb-0">${esc(ui.intro.statuses)}</p></div>
<div class="col-md-6"><h2 class="h5 mt-3">${esc(ui.intro.methodTitle)}</h2>${points("ol", ui.intro.method)}</div></div>
<h2 class="h5 mt-3">${esc(ui.intro.limitsTitle)}</h2>${points("ul", ui.intro.limits)}
<a class="screen-only btn btn-primary mt-3" href="#case-1">${esc(ui.intro.start)}</a>
</div></div></article>`;

  const languages = Object.entries(UI).map(([code, other]) =>
    `<a class="btn btn-sm ${code === language ? "btn-secondary" : "btn-outline-secondary"}" href="${other.file}" lang="${code}" title="${other.name}" data-language${code === language ? ' aria-current="true"' : ""}>${code.toUpperCase()}</a>`).join("");

  return `<!DOCTYPE html>
<html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(ui.pageTitle)}</title>
<style>${read("vendor/bootstrap.min.css").replace(/\/\*# sourceMappingURL.*?\*\//, "")}</style>
<style>${read("style.css")}</style></head><body>
<header class="screen-only bg-white border-bottom mb-4"><div class="container-xl py-3 d-flex flex-wrap gap-2 align-items-center justify-content-between">
<!--site--><a class="h5 mb-0 text-decoration-none text-body" href="#intro">${esc(ui.pageTitle)}</a>
<div class="d-flex flex-wrap gap-2"><div class="btn-group">${languages}</div><button type="button" class="btn btn-outline-secondary btn-sm" id="clear">${esc(ui.clear)}</button><button type="button" class="btn btn-outline-primary btn-sm" id="print">${esc(ui.print)}</button></div></div></header>
<div class="container-xl"><div class="row"><aside class="col-lg-3 mb-3"><div id="sidebar"><p class="small mb-1" id="score"></p><div class="progress mb-3" style="height:6px"><div class="progress-bar" id="score-bar"></div></div>
<nav class="list-group" id="menu" aria-label="${esc(ui.menu)}"><a class="list-group-item list-group-item-action py-1" href="#intro">${esc(ui.introduction)}</a>${
    CASES.map((c, i) => `<a class="list-group-item list-group-item-action py-1" href="#case-${i + 1}"><span>${ui.case} ${i + 1}</span><span data-mark="case-${i + 1}"></span></a>`).join("")}</nav></div></aside>
<main class="col-lg-9">${intro}${CASES.map(card).join("\n")}</main></div></div>
<div id="tip" class="bg-dark text-white rounded px-2 py-1 small" hidden></div>
<script type="application/json" id="texts">${JSON.stringify(ui.client).replace(/</g, "\\u003c")}</script>
<script>${read("app.js")}</script></body></html>
`;
}

checkCases();
checkTexts();
printTotals();
for (const [language, ui] of Object.entries(UI)) writeFileSync(new URL(ui.file, import.meta.url), buildPage(language));
