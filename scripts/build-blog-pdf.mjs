#!/usr/bin/env node
/*
 * Builds the downloadable PDF of a blog post from its article data.
 * (Same approach as build-guide-pdf.mjs; keep the Markdown helpers in step with it.)
 *
 *   npm run blog:pdf
 *
 * Posts are listed in POSTS below; each builds to public/resources/blog/files/<slug>.pdf
 * (linked from the post; the page reads the file size at build time and the build
 * fails if the file is missing). Re-run after editing a post. Pass a slug to build one.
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
// Posts with a downloadable PDF: slug -> [data module, export name, service link for the closing box].
const POSTS = {
  "why-uk-businesses-invest-in-custom-software-development": ["why-uk-businesses-invest-in-custom-software-development.ts", "WHY_UK_BUSINESSES_ARTICLE", { label: "Custom software development", href: "/services/software-development/custom-software-development" }, [["GOV.UK: Software Security Code of Practice", "https://www.gov.uk/government/publications/software-security-code-of-practice"]]],
  "from-ai-pilot-to-production-ai-implementation-for-uk-businesses": ["from-ai-pilot-to-production.ts", "AI_PILOT_TO_PRODUCTION_ARTICLE", { label: "AI development services", href: "/services/ai-services/ai-development" }, []],
  "choose-the-right-ai-model-for-your-business": ["choose-the-right-ai-model-for-your-business.ts", "CHOOSE_AI_MODEL_ARTICLE", { label: "AI development services", href: "/services/ai-services/ai-development" }, []],
  "ai-integration-for-businesses-erp-crm": ["ai-integration-for-businesses-erp-crm.ts", "AI_INTEGRATION_ARTICLE", { label: "AI development services", href: "/services/ai-services/ai-development" }, []],
  "ai-governance-for-uk-businesses": ["ai-governance-for-uk-businesses.ts", "AI_GOVERNANCE_ARTICLE", { label: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy" }, []],
  "custom-ai-software-vs-off-the-shelf-ai-tools": ["custom-ai-software-vs-off-the-shelf-ai-tools.ts", "CUSTOM_VS_OFF_THE_SHELF_AI_ARTICLE", { label: "Custom AI development", href: "/services/ai-services/custom-ai-development" }, []],
};
// `node scripts/build-blog-pdf.mjs [slug]`; with no slug, every post above is built in turn.
const slugArg = process.argv.slice(2).find((a) => !a.startsWith("--") && POSTS[a]);
if (!slugArg && !process.argv.includes("--html")) {
  for (const s of Object.keys(POSTS)) execFileSync(process.execPath, [process.argv[1], s], { stdio: "inherit" });
  process.exit(0);
}
const [MODULE, EXPORT_NAME, SERVICE, EXTRA_READING] = POSTS[slugArg ?? Object.keys(POSTS)[0]];
const mod = await import(pathToFileURL(join(ROOT, "app", "resources", "blog", "_data", MODULE)).href);
const A = mod[EXPORT_NAME];
const PAGE_URL = `${BASE}/resources/blog/${A.slug}`;
const cover = `data:image/webp;base64,${readFileSync(join(ROOT, "public", ...A.image.src.split("/").filter(Boolean))).toString("base64")}`;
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

/* ---------- document ---------- */
const logo = `data:image/png;base64,${readFileSync(join(ROOT, "public", "assets", "logo.png")).toString("base64")}`;
const today = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });

const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${esc(A.title)} | ClickMasters</title>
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
.cover h1 { font-size: 34pt; line-height: 1.08; }
.cover p.lead { font-size: 11.5pt; color: #d9d2e0; max-width: 150mm; margin-top: 7mm; }
.cover .toc { columns: 2; column-gap: 8mm; font-size: 9pt; color: #e6dfee; padding: 0; margin: 0; list-style: decimal inside; }
.cover .toc li { margin-bottom: 1.6mm; break-inside: avoid; }
.cover .foot { font-size: 8.8pt; color: #b9adc4; border-top: .3mm solid rgba(255,255,255,.18); padding-top: 4mm; }
.cover .foot a { color: #e9c2ff; text-decoration: none; }
.intro p { font-size: 10.8pt; }
section { margin-top: 9mm; }
section.break { page-break-before: always; margin-top: 0; }
.eyebrow { font-size: 7.8pt; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #AF00E8; margin: 0 0 1.5mm; }
h2 { font-size: 19pt; line-height: 1.15; margin-bottom: 4mm; page-break-after: avoid; }
h3 { font-size: 11.5pt; margin: 5mm 0 2mm; page-break-after: avoid; }
p { margin: 0 0 3mm; }
ul, ol { margin: 0 0 3.5mm; padding-left: 6mm; }
li { margin-bottom: 1.4mm; }
ul.check { list-style: none; padding: 4mm 5mm; border: .3mm solid #e5e5e5; border-radius: 3mm; background: #faf9f7; }
ul.check li { display: flex; gap: 3mm; }
ul.check .box { flex: none; width: 3.6mm; height: 3.6mm; margin-top: .9mm; border: .4mm solid #AF00E8; border-radius: .8mm; }
.callout { border-left: 1.2mm solid #AF00E8; background: #faf5fd; padding: 3.5mm 4.5mm; border-radius: 2mm; margin: 0 0 4mm; page-break-inside: avoid; }
table { width: 100%; border-collapse: collapse; font-size: 8.6pt; margin: 0 0 4mm; }
th, td { text-align: left; vertical-align: top; padding: 2mm 2.5mm; border-bottom: .3mm solid #ececec; }
thead th { background: #f3e8fa; }
tbody th { font-weight: 600; width: 26%; }
tr { page-break-inside: avoid; }
.faq h3 { margin-top: 4mm; }
.end { margin-top: 10mm; padding: 7mm; border-radius: 4mm; color: #fff; background: linear-gradient(140deg, #2a0b3a, #1a0d24); page-break-inside: avoid; }
.end h2 { font-size: 16pt; }
.end p { color: #ddd3e6; }
.end a { color: #e9c2ff; }
.small { font-size: 8.4pt; color: #666; }
.photo { width: 100%; height: 62mm; object-fit: cover; border-radius: 3mm; margin-top: 6mm; display: block; }
.brief { border: .3mm solid #ead6f6; background: #faf5fd; border-radius: 3mm; padding: 4mm 5mm; margin: 4mm 0 2mm; page-break-inside: avoid; }
.brief .eyebrow { margin-bottom: 2mm; }
</style></head><body>
<div class="cover">
  <div>
    <span class="logo"><img src="${logo}" alt="ClickMasters"></span>
    <p class="kicker">ClickMasters Blog · ${esc(A.typeLabel)} · ${today}</p>
    <h1>${esc(A.title)}</h1>
    <p class="lead">${esc(A.excerpt)}</p>
    <img class="photo" src="${cover}" alt="${esc(A.image.alt)}">
  </div>
  <div>
    <p class="kicker" style="margin-top:0">Contents</p>
    <ol class="toc">${A.sections.map((s) => `<li>${esc(s.toc ?? s.title)}</li>`).join("")}<li>Frequently asked questions</li></ol>
  </div>
  <div class="foot">ClickMasters Artificial Intelligence Company · <a href="${PAGE_URL}">Read online</a>${EMAIL ? ` · ${esc(EMAIL)}` : ""}${PHONE ? ` · ${esc(PHONE)}` : ""}</div>
</div>

<div class="intro">${md(A.intro)}</div>
<div class="brief"><p class="eyebrow">In brief</p><ul>${A.summary.map((t) => `<li>${inline(t)}</li>`).join("")}</ul></div>

${A.sections.map((s, i) => `<section${(A.sections.length <= 8 ? [1, 3, 6] : [1, 3, 4, 7, 9]).includes(i) ? ' class="break"' : ""}>
  <p class="eyebrow">Section ${i + 1}</p>
  <h2>${esc(s.title)}</h2>
  ${md(s.md)}
</section>`).join("\n")}

<section class="faq break">
  <p class="eyebrow">FAQ</p>
  <h2>Frequently asked questions</h2>
  ${A.faqs.map((f) => `<h3>${esc(f.q)}</h3>${f.a.map((p) => `<p>${inline(p)}</p>`).join("")}`).join("\n")}
</section>

<div class="end">
  <h2>Thinking about what this means for your business?</h2>
  <p>${esc(A.cta.text)}</p>
  <p><a href="${BASE}/contact">Discuss your project</a> · <a href="${BASE}${SERVICE.href}">${esc(SERVICE.label)}</a> · <a href="${PAGE_URL}">Read this article online</a></p>
</div>
<p class="small" style="margin-top:6mm">Further reading: ${A.relatedGuides.map((g) => `<a href="${BASE}${g.href}">${esc(g.label)}</a>`).join(" · ")}${EXTRA_READING.map(([l, h]) => ` · <a href="${h}">${esc(l)}</a>`).join("")} · <a href="https://ico.org.uk/">Information Commissioner's Office</a>. Cover image: ${esc(A.image.credit)}.</p>
<p class="small">General information for planning purposes, not legal or financial advice. © ClickMasters Artificial Intelligence Company. Online version: ${esc(PAGE_URL)}</p>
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
const dir = mkdtempSync(join(tmpdir(), "cm-blog-"));
const htmlPath = join(dir, "guide.html");
writeFileSync(htmlPath, html);
try {
  execFileSync(browser, [
    "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
    `--user-data-dir=${join(dir, "profile")}`, `--print-to-pdf=${OUT}`, pathToFileURL(htmlPath).href,
  ], { stdio: "ignore", timeout: 120000 });
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log(`blog PDF: ${(statSync(OUT).size / 1024).toFixed(0)} KB -> ${OUT}`);
