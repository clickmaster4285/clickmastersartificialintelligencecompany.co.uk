#!/usr/bin/env node
/*
 * Builds the downloadable PDF of a case study from its article data.
 * (Same approach as build-blog-pdf.mjs; keep the Markdown helpers in step with it.)
 *
 *   npm run case-study:pdf
 *
 * Currently: /resources/case-studies/replace-spreadsheets-with-software
 * → public/resources/case-studies/files/replace-spreadsheets-with-software.pdf
 * (linked from the page; the page reads the file size at build time and the build
 * fails if the file is missing). Re-run after editing the case study.
 *
 * Needs Node 22.18+ (imports the .ts content file directly) and a local Chrome or
 * Edge, used headless to print the HTML. Set CHROME_PATH to override the browser.
 * `--html <file>` writes the HTML only (for review).
 */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const BASE = "https://clickmastersartificialintelligencecompany.co.uk";
const SLUG = "replace-spreadsheets-with-software";
const DATA = join(ROOT, "app", "resources", "case-studies", "_data");
const A = (await import(pathToFileURL(join(DATA, `${SLUG}.ts`)).href)).REPLACE_SPREADSHEETS;
const ENTRIES = (await import(pathToFileURL(join(DATA, "entries.ts")).href)).ENTRIES;
const E = ENTRIES.find((e) => e.slug === SLUG);
const PAGE_URL = `${BASE}/resources/case-studies/${SLUG}`;
const OUT = join(ROOT, "public", ...A.download.href.split("/").filter(Boolean));

const siteTs = readFileSync(join(ROOT, "app", "lib", "site.ts"), "utf8");
const EMAIL = siteTs.match(/email:\s*"([^"]+)"/)?.[1] ?? "";
const PHONE = siteTs.match(/countryCode:\s*"GB",\s*display:\s*"([^"]+)"/)?.[1] ?? "";

/* ---------- the Markdown subset used by app/Components/LibraryMarkdown.jsx ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (href) => (/^https?:\/\//.test(href) ? href : `${BASE}${href}`);
function inline(text) {
  let out = "";
  let last = 0;
  for (const m of text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|`([^`]+)`/g)) {
    out += esc(text.slice(last, m.index));
    if (m[1]) out += `<a href="${esc(abs(m[2]))}">${esc(m[1])}</a>`;
    else if (m[3]) out += `<strong>${inline(m[3])}</strong>`;
    else out += `<code>${esc(m[4])}</code>`;
    last = m.index + m[0].length;
  }
  return out + esc(text.slice(last));
}
const cells = (line) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
function md(src) {
  const html = [];
  let para = [];
  let list = null;
  const flush = () => { if (para.length) html.push(`<p>${inline(para.join(" "))}</p>`); para = []; };
  const closeList = () => { if (list) html.push(`</${list.tag}>`); list = null; };
  const lines = src.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) { flush(); closeList(); continue; }
    const check = line.match(/^- \[[ x]\] (.*)/);
    const ul = !check && line.match(/^- (.*)/);
    const ol = line.match(/^\d+\. (.*)/);
    if (check || ul || ol) {
      flush();
      const kind = check ? "check" : ul ? "ul" : "ol";
      if (list?.kind !== kind) { closeList(); list = { kind, tag: kind === "ol" ? "ol" : "ul" }; html.push(`<${list.tag}${kind === "check" ? ' class="check"' : ""}>`); }
      html.push(`<li>${kind === "check" ? '<span class="box"></span>' : ""}${inline((check || ul || ol)[1])}</li>`);
      continue;
    }
    flush(); closeList();
    if (line.startsWith("### ")) { html.push(`<h3>${inline(line.slice(4))}</h3>`); continue; }
    if (line.startsWith("> ")) {
      const q = [];
      while (i < lines.length && lines[i].startsWith("> ")) q.push(lines[i++].slice(2));
      i--;
      html.push(`<div class="callout">${inline(q.join(" "))}</div>`);
      continue;
    }
    if (line.startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(cells(lines[i++]));
      i--;
      const [head, , ...body] = rows;
      html.push(`<table><thead><tr>${head.map((h) => `<th>${inline(h)}</th>`).join("")}</tr></thead><tbody>${
        body.map((r) => `<tr>${r.map((c, k) => (k === 0 ? `<th>${inline(c)}</th>` : `<td>${inline(c)}</td>`)).join("")}</tr>`).join("")
      }</tbody></table>`);
      continue;
    }
    para.push(line.trim());
  }
  flush(); closeList();
  return html.join("\n");
}

/* ---------- section extras (cards, steps, diagram) ---------- */
const cardsHtml = (cards, tone) =>
  `<div class="cards${tone === "problem" ? " problem" : ""}">${cards.map((c) => `<div class="card"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join("")}</div>`;
const stepsHtml = (steps) =>
  `<ol class="steps">${steps.map((s, i) => `<li><span class="n">${i + 1}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join("")}</ol>`;
const diagramHtml = () => `<div class="diagram">
  <div class="chips">${["Sales", "Operations", "Finance", "Managers"].map((r) => `<span>${r}</span>`).join("")}</div><div class="arrow">&darr;</div>
  <div class="layer"><b>Frontend web application</b><br>Fast tables, structured forms, dashboards and search in the browser</div><div class="arrow">&darr;</div>
  <div class="layer"><b>Secure API and business logic</b><br>Sign-in and roles · Validation · Pricing and rules · Workflow and approvals · Notifications · Audit log</div><div class="arrow">&darr;</div>
  <div class="row"><div class="layer"><b>Import</b><br>Spreadsheet and CSV data, checked and transformed</div><div class="layer db"><b>Central database</b><br>One record per customer, product and order, with tested backups</div><div class="layer"><b>Integrations</b><br>Accounting, CRM, ERP and email, through their APIs</div></div>
  <p class="cap">How a spreadsheet replacement application fits together.</p>
</div>`;
const BREAK_BEFORE = new Set([1, 3, 6, 8, 9, 11]);

/* ---------- document ---------- */
const logo = `data:image/png;base64,${readFileSync(join(ROOT, "public", "assets", "logo.png")).toString("base64")}`;
const today = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });

const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${esc(E.title)} | ClickMasters</title>
<style>
@page { size: A4; margin: 16mm 15mm 18mm; }
* { box-sizing: border-box; }
body { margin: 0; color: #1a1a1a; font: 10.2pt/1.6 "Segoe UI", system-ui, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
h1, h2 { font-family: Garamond, Georgia, serif; margin: 0; }
a { color: #7a1fa2; text-decoration: underline; text-decoration-color: #d7a6f0; }
.cover { height: 262mm; display: flex; flex-direction: column; justify-content: space-between; padding: 16mm 14mm; border-radius: 6mm; color: #fff;
  background: linear-gradient(140deg, #2a0b3a, #1a0d24 55%, #0d0a12); page-break-after: always; }
.cover .logo { background: #fff; border-radius: 3mm; padding: 4mm 5mm; display: inline-block; }
.cover .logo img { height: 9mm; display: block; }
.cover .kicker { font-size: 9pt; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #e9c2ff; margin: 16mm 0 4mm; }
.cover h1 { font-size: 30pt; line-height: 1.1; }
.cover p.lead { font-size: 11.5pt; color: #d9d2e0; max-width: 155mm; margin-top: 7mm; }
.cover .note { font-size: 9pt; color: #f3dca0; border: .3mm solid rgba(243,220,160,.4); border-radius: 2.5mm; padding: 3mm 4mm; margin-top: 6mm; max-width: 155mm; }
.cover .toc { columns: 2; column-gap: 8mm; font-size: 9pt; color: #e6dfee; padding: 0; margin: 0; list-style: decimal inside; }
.cover .toc li { margin-bottom: 1.6mm; break-inside: avoid; }
.cover .foot { font-size: 8.8pt; color: #b9adc4; border-top: .3mm solid rgba(255,255,255,.18); padding-top: 4mm; }
.cover .foot a { color: #e9c2ff; text-decoration: none; }
.intro p { font-size: 10.8pt; }
.glance { display: grid; grid-template-columns: 1fr 1fr; gap: 2mm 6mm; border: .3mm solid #ead6f6; background: #faf5fd; border-radius: 3mm; padding: 4mm 5mm; margin: 4mm 0; font-size: 9pt; }
.glance b { display: block; font-size: 7.5pt; letter-spacing: .12em; text-transform: uppercase; color: #7a1fa2; }
section { margin-top: 9mm; }
section.break { page-break-before: always; margin-top: 0; }
section.hl { background: #faf5fd; border: .3mm solid #ead6f6; border-radius: 4mm; padding: 6mm; }
.eyebrow { font-size: 7.8pt; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #AF00E8; margin: 0 0 1.5mm; }
h2 { font-size: 18pt; line-height: 1.15; margin-bottom: 4mm; page-break-after: avoid; }
h3 { font-size: 10.8pt; margin: 4mm 0 1.5mm; page-break-after: avoid; }
p { margin: 0 0 3mm; }
ul, ol { margin: 0 0 3.5mm; padding-left: 6mm; }
li { margin-bottom: 1.4mm; }
ul.check { list-style: none; padding: 4mm 5mm; border: .3mm solid #e5e5e5; border-radius: 3mm; background: #faf9f7; }
ul.check li { display: flex; gap: 3mm; }
ul.check .box { flex: none; width: 3.6mm; height: 3.6mm; margin-top: .9mm; border: .4mm solid #AF00E8; border-radius: .8mm; }
.callout { border-left: 1.2mm solid #AF00E8; background: #faf5fd; padding: 3.5mm 4.5mm; border-radius: 2mm; margin: 0 0 4mm; page-break-inside: avoid; }
table { width: 100%; border-collapse: collapse; font-size: 8.4pt; margin: 2mm 0 4mm; }
th, td { text-align: left; vertical-align: top; padding: 1.8mm 2.3mm; border-bottom: .3mm solid #ececec; }
thead th { background: #f3e8fa; }
tbody th { font-weight: 600; width: 24%; }
tr { page-break-inside: avoid; }
.cards { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; margin: 4mm 0; }
.card { border: .3mm solid #e5e5e5; border-top: 1mm solid #AF00E8; border-radius: 2.5mm; padding: 3mm 4mm; page-break-inside: avoid; }
.cards.problem .card { border-top-color: #E3A600; }
.card h3 { margin: 0 0 1mm; font-size: 10pt; }
.card p { margin: 0; font-size: 9pt; color: #444; }
.steps { list-style: none; padding: 0; margin: 4mm 0; }
.steps li { display: flex; gap: 4mm; margin-bottom: 3mm; page-break-inside: avoid; }
.steps .n { flex: none; width: 7mm; height: 7mm; border-radius: 50%; background: #AF00E8; color: #fff; font-weight: 700; font-size: 9pt; display: flex; align-items: center; justify-content: center; }
.steps h3 { margin: .6mm 0 .5mm; }
.steps p { margin: 0; font-size: 9.4pt; color: #444; }
.diagram { border: .3mm solid #e5e5e5; background: #faf9f7; border-radius: 3mm; padding: 4mm; margin: 4mm 0; text-align: center; font-size: 8.8pt; page-break-inside: avoid; }
.diagram .chips span { display: inline-block; border: .3mm solid #ddd; background: #fff; border-radius: 4mm; padding: .6mm 3mm; margin: 0 1mm; }
.diagram .arrow { color: #AF00E8; font-size: 12pt; line-height: 1.2; }
.diagram .layer { background: #fff; border: .3mm solid #e2c6f3; border-radius: 2.5mm; padding: 2.5mm 3mm; color: #444; }
.diagram .layer b { color: #1a1a1a; }
.diagram .row { display: grid; grid-template-columns: 1fr 1.3fr 1fr; gap: 2.5mm; }
.diagram .db { background: #2a0b3a; color: #ddd3e6; border-color: #2a0b3a; }
.diagram .db b { color: #fff; }
.diagram .cap { margin: 3mm 0 0; font-size: 8pt; color: #666; }
.faq h3 { margin-top: 4mm; }
.end { margin-top: 10mm; padding: 7mm; border-radius: 4mm; color: #fff; background: linear-gradient(140deg, #2a0b3a, #1a0d24); page-break-inside: avoid; }
.end h2 { font-size: 16pt; }
.end p { color: #ddd3e6; }
.end a { color: #e9c2ff; }
.small { font-size: 8.4pt; color: #666; }
</style></head><body>
<div class="cover">
  <div>
    <span class="logo"><img src="${logo}" alt="ClickMasters"></span>
    <p class="kicker">ClickMasters Case Studies · Illustrative case study · ${today}</p>
    <h1>${esc(E.title)}</h1>
    <p class="lead">${esc(E.description)}</p>
    <p class="note"><strong>Illustrative scenario.</strong> ${esc(A.banner)}</p>
  </div>
  <div>
    <p class="kicker" style="margin-top:0">Contents</p>
    <ol class="toc">${A.sections.map((s) => `<li>${esc(s.toc ?? s.title)}</li>`).join("")}<li>Frequently asked questions</li></ol>
  </div>
  <div class="foot">ClickMasters Artificial Intelligence Company · <a href="${PAGE_URL}">Read online</a>${EMAIL ? ` · ${esc(EMAIL)}` : ""}${PHONE ? ` · ${esc(PHONE)}` : ""}</div>
</div>

<div class="intro">${md(A.intro)}</div>
<div class="glance">${A.glance.map((g) => `<div><b>${esc(g.label)}</b>${esc(g.value)}</div>`).join("")}</div>

${A.sections.map((s, i) => `<section class="${[BREAK_BEFORE.has(i) ? "break" : "", s.variant === "highlight" ? "hl" : ""].join(" ").trim()}">
  <p class="eyebrow">Section ${i + 1}</p>
  <h2>${esc(s.title)}</h2>
  ${md(s.md)}
  ${s.cards ? cardsHtml(s.cards, s.tone) : ""}
  ${s.steps ? stepsHtml(s.steps) : ""}
  ${s.diagram === "architecture" ? diagramHtml() : ""}
  ${s.after ? md(s.after) : ""}
</section>`).join("\n")}

<section class="faq break">
  <p class="eyebrow">FAQ</p>
  <h2>Frequently asked questions</h2>
  ${A.faqs.map((f) => `<h3>${esc(f.q)}</h3>${f.a.map((p) => `<p>${inline(p)}</p>`).join("")}`).join("\n")}
</section>

<div class="end">
  <h2>Is your business running on spreadsheets?</h2>
  <p>Tell us how your workbooks are used today, and we will give you an honest view of whether custom software, an off-the-shelf product or better spreadsheets is the right next step.</p>
  <p><a href="${BASE}/contact">Discuss your project</a> · <a href="${BASE}/services/softwaredevelopment/custom-software-development">Custom software development</a> · <a href="${PAGE_URL}">Read this case study online</a></p>
</div>
<p class="small" style="margin-top:6mm">This is an illustrative case study. It does not describe a specific client engagement, and the benefits described are expected benefits, not measured results. General information for planning purposes, not legal or financial advice. © ClickMasters Artificial Intelligence Company. Online version: ${esc(PAGE_URL)}</p>
</body></html>`;

const htmlArg = process.argv.indexOf("--html");
if (htmlArg > -1) {
  writeFileSync(process.argv[htmlArg + 1], html);
  console.log(`HTML written to ${process.argv[htmlArg + 1]}`);
  process.exit(0);
}

const CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const browser = CANDIDATES.find((p) => existsSync(p));
if (!browser) {
  console.error("No Chrome or Edge found. Set CHROME_PATH.");
  process.exit(1);
}

mkdirSync(dirname(OUT), { recursive: true });
const dir = mkdtempSync(join(tmpdir(), "cm-case-study-"));
const htmlPath = join(dir, "case-study.html");
writeFileSync(htmlPath, html);
try {
  execFileSync(browser, [
    "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
    `--user-data-dir=${join(dir, "profile")}`, `--print-to-pdf=${OUT}`, pathToFileURL(htmlPath).href,
  ], { stdio: "ignore", timeout: 120000 });
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log(`case study PDF: ${(statSync(OUT).size / 1024).toFixed(0)} KB -> ${OUT}`);
