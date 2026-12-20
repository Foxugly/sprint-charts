// npm ci && node build.mjs: writes the whole site in _site/. The documentation comes from the README files and
// the tutorial from tutorial/, so nothing is written twice. All links between pages are relative.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { Marked } from "marked";
import { UI } from "../tutorial/locales/ui.mjs";
import { TEXTS } from "./texts.mjs";

const SITE = "https://agile.foxugly.com/", REPOSITORY = "https://github.com/Foxugly/sprint-charts";
const root = new URL("../", import.meta.url), out = new URL("_site/", root);
const read = (f) => readFileSync(new URL(f, root), "utf8").replace(/\r\n/g, "\n");
const write = (f, text) => { const u = new URL(f, out); mkdirSync(new URL("./", u), { recursive: true }); writeFileSync(u, text); };
const copy = (from, to) => cpSync(new URL(from, root), new URL(to, out), { recursive: true });

const base = (language) => (language === "en" ? "" : language + "/");
const readme = (language) => (language === "en" ? "README.md" : `README.${language}.md`);

function page(language, path, title, body) {
  const t = TEXTS[language], esc = (s) => UI[language].typography(s.replace(/&/g, "&amp;").replace(/"/g, "&quot;"));
  const depth = (base(language) + path).split("/").length - 1, top = "../".repeat(depth) || "./";
  const address = (code) => SITE + base(code) + path;
  const link = (href, text, active) => `<li class="nav-item"><a class="nav-link${active ? " active" : ""}" href="${href}"${active ? ' aria-current="page"' : ""}>${esc(text)}</a></li>`;
  const languages = Object.keys(TEXTS).map((code) =>
    `<a class="btn btn-sm ${code === language ? "btn-secondary" : "btn-outline-secondary"}" href="${top}${base(code)}${path}" lang="${code}" hreflang="${code}" title="${UI[code].name}"${code === language ? ' aria-current="true"' : ""}>${code.toUpperCase()}</a>`).join("");
  return `<!DOCTYPE html>
<html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${address(language)}">
${Object.keys(TEXTS).map((code) => `<link rel="alternate" hreflang="${code}" href="${address(code)}">`).join("")}
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${address(language)}"><meta property="og:image" content="${SITE}examples/sprint.${language}.png">
<link rel="icon" href="${top}assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${top}assets/bootstrap.min.css"><link rel="stylesheet" href="${top}assets/style.css"></head>
<body><a class="skip" href="#main">${esc(t.contents)}</a>
<header class="bg-white border-bottom"><div class="container-xl py-2 d-flex flex-wrap gap-2 align-items-center">
<a class="h5 mb-0 me-3 text-decoration-none text-body" href="${top}${base(language)}">Sprint charts</a>
<nav class="me-auto"><ul class="nav nav-underline">${link(`${top}${base(language)}`, t.home, path === "")}${link(`${top}${base(language)}doc/`, t.doc, path === "doc/")}${link(`${top}tutorial/${UI[language].file}`, t.tutorial)}<li class="nav-item"><a class="nav-link" href="${REPOSITORY}">GitHub</a></li></ul></nav>
<div class="btn-group">${languages}</div></div></header>
<main id="main" class="container-xl py-4">${body(top, esc)}</main>
<footer class="border-top bg-white"><div class="container-xl py-3 small text-secondary d-flex flex-wrap gap-3 justify-content-between"><span><a href="${REPOSITORY}/blob/main/LICENSE">${esc(t.license)}</a></span><span><a href="${REPOSITORY}">${esc(t.code)}</a> · <a href="https://foxugly.com">Foxugly</a></span></div></footer>
</body></html>
`;
}

function home(language) {
  const t = TEXTS[language];
  return page(language, "", t.title, (top, esc) => {
    const chart = (title, text, file) => `<div class="col-lg-6"><div class="card shadow-sm h-100"><a href="${top}examples/${file}"><img class="card-img-top p-2" src="${top}examples/${file}" alt="${esc(title)}" loading="lazy"></a><div class="card-body"><h3 class="h5">${esc(title)}</h3><p class="mb-0">${esc(text)}</p></div></div></div>`;
    const tutorial = `${top}tutorial/${UI[language].file}`;
    return `<section class="py-4"><h1 class="display-5 fw-semibold">${esc(t.heading)}</h1><p class="lead">${esc(t.lead)}</p>
<p class="d-flex flex-wrap gap-2"><a class="btn btn-primary btn-lg" href="${tutorial}">${esc(t.startTutorial)}</a><a class="btn btn-outline-primary btn-lg" href="${top}${base(language)}doc/">${esc(t.readDoc)}</a></p></section>
<section class="mb-5"><h2 class="h3 mb-3">${esc(t.chartsTitle)}</h2><div class="row g-3">${chart(t.sankeyTitle, t.sankey, `sprint.${language}.png`)}${chart(t.matrixTitle, t.matrix, `sprint.${language}.matrix.png`)}</div></section>
<section class="mb-5"><h2 class="h3 mb-3">${esc(t.stepsTitle)}</h2><ol class="row g-3 list-unstyled">${t.steps.map(([title, text], i) => `<li class="col-md-4"><h3 class="h5">${i + 1}. ${esc(title)}</h3><p class="mb-0">${esc(text)}</p></li>`).join("")}</ol>
<pre><code>pip install git+${REPOSITORY}
python -m sprint_charts sprint.json
python -m sprint_charts sprint.json --chart matrix</code></pre></section>
<section class="card shadow-sm mb-3"><div class="card-body p-4"><h2 class="h3">${esc(t.tutorialTitle)}</h2><p class="lead fs-6">${esc(t.tutorialText)}</p><a class="btn btn-primary" href="${tutorial}">${esc(t.startTutorial)}</a> <a class="btn btn-link" href="${top}tutorial/sankey-tutorial.${language}.pdf">${esc(t.pdf)}</a></div></section>`;
  });
}

function documentation(language) {
  const t = TEXTS[language], ids = new Set(), contents = [];
  return page(language, "doc/", `${t.doc} - Sprint charts`, (top, esc) => {
    // Links of the README: pages and pictures of the site when they exist there, else the repository.
    const target = (href) => {
      if (/^(https?:|#)/.test(href)) return href;
      if (href === "tutorial/") return `${top}tutorial/${UI[language].file}`;
      if (/^(examples\/.*\.png|tutorial\/.*\.pdf)$/.test(href)) return top + href;
      read(href); // fails on a dead link
      return `${REPOSITORY}/blob/main/${href}`;
    };
    const marked = new Marked({
      walkTokens(token) { if (token.type === "link" || token.type === "image") token.href = target(token.href); },
      renderer: {
        heading({ tokens, depth, text }) {
          const plain = text.replace(/[`*]/g, "");
          const id = plain.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          if (ids.has(id)) throw Error(`${language}: two headings give #${id}`);
          ids.add(id);
          if (depth === 2) contents.push([id, plain]);
          return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
        },
      },
    });
    // The site has its own title and language links.
    const source = read(readme(language)).replace(/^# .*\n\n.*README.*\n/, "");
    if (source.startsWith("# ")) throw Error(`${language}: unexpected beginning of the README`);
    const html = marked.parse(source);
    return `<div class="row"><aside class="col-lg-3 mb-3"><nav class="toc card shadow-sm" aria-label="${esc(t.contents)}"><div class="card-body"><p class="fw-semibold mb-2">${esc(t.contents)}</p><ul class="list-unstyled mb-0">${contents.map(([id, text]) => `<li class="mb-1"><a class="text-decoration-none" href="#${id}">${esc(text)}</a></li>`).join("")}</ul></div></nav></aside>
<article class="doc col-lg-9"><div class="card shadow-sm"><div class="card-body p-4"><h1>${esc(t.doc)}</h1>${html}</div></div></article></div>`;
  });
}

rmSync(out, { recursive: true, force: true });
for (const language of Object.keys(TEXTS)) {
  write(base(language) + "index.html", home(language));
  write(base(language) + "doc/index.html", documentation(language));
  const { file } = UI[language], tutorial = read("tutorial/" + file);
  if (!tutorial.includes("<!--site-->")) throw Error(`${file}: the place of the link to the site is missing`);
  write("tutorial/" + file, tutorial.replace("<!--site-->", () => `<a class="btn btn-sm btn-outline-secondary" href="../${base(language)}">← ${TEXTS[language].home}</a>`));
  copy(`tutorial/sankey-tutorial.${language}.pdf`, `tutorial/sankey-tutorial.${language}.pdf`);
  for (const kind of ["", ".matrix"]) copy(`examples/sprint.${language}${kind}.png`, `examples/sprint.${language}${kind}.png`);
}
copy("tutorial/vendor/bootstrap.min.css", "assets/bootstrap.min.css");
copy("tutorial/vendor/bootstrap.LICENSE", "assets/bootstrap.LICENSE");
copy("site/style.css", "assets/style.css");
copy("site/icon.svg", "assets/icon.svg");
console.log("site written in _site/");
