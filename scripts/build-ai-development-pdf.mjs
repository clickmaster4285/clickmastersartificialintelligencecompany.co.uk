#!/usr/bin/env node
/*
 * Builds the downloadable AI development overview from
 * app/services/ai-services/ai-development/content.ts.
 *
 *   npm run ai-development:pdf
 *
 * Writes public/assets/Services/ai-development/clickmasters-ai-development-services.pdf
 * (OVERVIEW_PDF.href), linked from /services/ai-services/ai-development. The page reads the
 * file size at build time, so the build fails if the PDF is missing. Re-run after
 * editing the page content.
 *
 * Needs Node 22.18+ (imports the .ts content file directly) and a local Chrome or
 * Edge, used headless to print the HTML. Set CHROME_PATH to override the browser.
 * `--html <file>` writes the HTML only (for review).
 */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

// content.ts imports "../../../lib/internal-links" without an extension (fine for Next,
// not for Node): resolve extensionless relative imports to their .ts file.
registerHooks({
  resolve(specifier, context, next) {
    if (/^\.\.?\//.test(specifier) && !/\.[a-z]+$/i.test(specifier)) {
      try {
        return next(`${specifier}.ts`, context);
      } catch { /* fall through */ }
    }
    return next(specifier, context);
  },
});

const ROOT = process.cwd();
const BASE = "https://clickmastersartificialintelligencecompany.co.uk";
const c = await import(pathToFileURL(join(ROOT, "app", "services", "ai-services", "ai-development", "content.ts")).href);
const {
  PATH, HERO, COVER, WHEN_TO_BUILD, SERVICES, COMPARISON, ARCHITECTURE, PROCESS, PROCESS_INTRO, OPERATE,
  SECURITY, PACKAGES, WHY, SERVICE_FAQS, FINAL_CTA, OVERVIEW_PDF,
} = c;
const PAGE_URL = `${BASE}${PATH}`;
const OUT = join(ROOT, "public", ...OVERVIEW_PDF.href.split("/").filter(Boolean));

const siteTs = readFileSync(join(ROOT, "app", "lib", "site.ts"), "utf8");
const EMAIL = siteTs.match(/email:\s*"([^"]+)"/)?.[1] ?? "";
const PHONE = siteTs.match(/countryCode:\s*"GB",\s*display:\s*"([^"]+)"/)?.[1] ?? "";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (href) => (/^https?:\/\//.test(href) ? href : `${BASE}${href}`);
/** [anchor](/path) → absolute link; everything else escaped. */
function rich(text) {
  let out = "";
  let last = 0;
  for (const m of String(text).matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    out += esc(text.slice(last, m.index)) + `<a href="${esc(abs(m[2]))}">${esc(m[1])}</a>`;
    last = m.index + m[0].length;
  }
  return out + esc(String(text).slice(last));
}
const logo = `data:image/png;base64,${readFileSync(join(ROOT, "public", "assets", "logo.png")).toString("base64")}`;
const today = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });
const cards = (items, cls = "") =>
  `<div class="grid ${cls}">${items.map((i) => `<div class="card"><h3>${esc(i.title)}</h3><p>${rich(i.text)}</p></div>`).join("")}</div>`;

const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>ClickMasters AI Development Services</title>
<style>
@page { size: A4; margin: 16mm 15mm 18mm; }
* { box-sizing: border-box; }
body { margin: 0; color: #1a1a1a; font: 10pt/1.55 "Segoe UI", system-ui, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
h1, h2, h3 { font-family: Garamond, Georgia, serif; margin: 0; }
a { color: #AF00E8; text-decoration: none; }
.cover { height: 262mm; display: flex; flex-direction: column; justify-content: space-between; padding: 16mm 14mm; border-radius: 6mm; color: #fff;
  background: linear-gradient(140deg, #2a0b3a, #1a0d24 55%, #0d0a12); page-break-after: always; }
.cover .logo { background: #fff; border-radius: 3mm; padding: 4mm 5mm; display: inline-block; }
.cover .logo img { height: 9mm; display: block; }
.cover .kicker { font-size: 9pt; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #e9c2ff; margin: 14mm 0 4mm; }
.cover h1 { font-size: 36pt; line-height: 1.08; }
.cover h1 em { color: #e9c2ff; font-weight: 400; }
.cover p.lead { font-size: 11.5pt; color: #d9d2e0; max-width: 160mm; margin-top: 7mm; }
.cover .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; }
.cover .stats div { border: .3mm solid rgba(255,255,255,.18); border-radius: 3mm; padding: 3.5mm; background: rgba(255,255,255,.04); }
.cover .stats b { display: block; font-size: 11pt; }
.cover .stats span { font-size: 8.5pt; color: #cfc4d8; }
.cover .foot { font-size: 9pt; color: #b9adc4; }
section { margin-bottom: 9mm; }
.eyebrow { font-size: 8pt; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #7a1fa2; margin: 0 0 1.5mm; }
h2 { font-size: 19pt; margin: 0 0 3.5mm; line-height: 1.15; }
h3 { font-size: 12pt; margin: 0 0 1mm; }
p { margin: 0 0 2.5mm; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; }
.grid.three { grid-template-columns: 1fr 1fr 1fr; }
.card { border: .3mm solid #eee; border-radius: 3mm; padding: 3.5mm 4mm; background: #faf9f7; break-inside: avoid; }
.card p { margin: 0; font-size: 9.2pt; color: #444; }
.svc { border-left: 1mm solid #AF00E8; padding: 1mm 0 1mm 4mm; margin-bottom: 4mm; break-inside: avoid; }
.svc p { font-size: 9.3pt; color: #444; margin: 0 0 1mm; }
.svc .k { font-weight: 700; color: #7a1fa2; }
ul { margin: 0 0 2mm; padding-left: 5mm; }
li { margin-bottom: 1mm; }
table { width: 100%; border-collapse: collapse; font-size: 8.6pt; break-inside: avoid; }
th, td { text-align: left; vertical-align: top; padding: 2mm 2.5mm; border-bottom: .3mm solid #e8e2ee; }
th { background: #1a1022; color: #fff; font-weight: 600; }
.note { background: #fffaeb; border-radius: 3mm; padding: 3.5mm 4mm; border: .3mm solid #f1dc9c; break-inside: avoid; }
.faq { margin-bottom: 3.5mm; break-inside: avoid; }
.faq h3 { font-size: 11pt; }
.faq p { font-size: 9.3pt; color: #444; }
.break { page-break-before: always; }
.cta { border-radius: 4mm; padding: 7mm 8mm; color: #fff; background: linear-gradient(140deg, #2a0b3a, #0d0a12); break-inside: avoid; }
.cta p { color: #ddd; }
.cta a { color: #e9c2ff; }
.small { font-size: 8.5pt; color: #666; }
</style></head><body>

<div class="cover">
  <div>
    <span class="logo"><img src="${logo}" alt="ClickMasters"></span>
    <p class="kicker">${esc(HERO.eyebrow)}</p>
    <h1>${esc(HERO.h1)} <em>${esc(HERO.h1Accent)}</em></h1>
    <p class="lead">${esc(HERO.lead)}</p>
  </div>
  <div>
    <div class="stats">${HERO.stats.map((s) => `<div><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}</div>
    <p class="foot" style="margin-top:6mm">Service overview · ${esc(today)} · <a href="${PAGE_URL}" style="color:#e9c2ff">${esc(PAGE_URL.replace(/^https:\/\//, ""))}</a></p>
  </div>
</div>

<section>
  <p class="eyebrow">The full lifecycle</p>
  <h2>What Our AI Development Services Cover</h2>
  ${COVER.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
  <p>${rich(COVER.parent)}</p>
  ${cards(COVER.outcomes)}
</section>

<section>
  <p class="eyebrow">Build or buy</p>
  <h2>${esc(WHEN_TO_BUILD.title)}</h2>
  <p>${esc(WHEN_TO_BUILD.intro)}</p>
  ${cards(WHEN_TO_BUILD.signals)}
  <div class="note" style="margin-top:3mm"><h3>${esc(WHEN_TO_BUILD.notYetTitle)}</h3><ul>${WHEN_TO_BUILD.notYet.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
</section>

<section class="break">
  <p class="eyebrow">${SERVICES.length} capabilities</p>
  <h2>Enterprise AI Development Services</h2>
  ${SERVICES.map((s) => `<div class="svc"><h3><a href="${esc(abs(`/services/ai-services/${s.page}`))}">${esc(s.title)}</a></h3>
    <p>${esc(s.intro)}</p>
    ${s.summaryOnly ? "" : `<p><span class="k">Problems it solves:</span> ${esc(s.problems)}</p>
    <p><span class="k">${esc(s.listLabel)}:</span> ${s.list.map(esc).join("; ")}.</p>
    ${s.tech.length ? `<p><span class="k">${esc(s.techLabel)}:</span> ${s.tech.map(esc).join(", ")}</p>` : ""}`}</div>`).join("")}
</section>

<section class="break">
  <p class="eyebrow">Choosing the right approach</p>
  <h2>Prompting, RAG, Fine-Tuning or Custom Machine Learning?</h2>
  <p>${esc(COMPARISON.intro)}</p>
  <table><thead><tr>${COMPARISON.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
  <tbody>${COMPARISON.rows.map((r) => `<tr>${r.map((x, i) => (i ? `<td>${esc(x)}</td>` : `<td><b>${esc(x)}</b></td>`)).join("")}</tr>`).join("")}</tbody></table>
</section>

<section>
  <p class="eyebrow">Seven layers</p>
  <h2>${esc(ARCHITECTURE.title)}</h2>
  <p>${esc(ARCHITECTURE.intro)}</p>
  ${cards(ARCHITECTURE.layers)}
  <h3 style="margin-top:5mm;font-size:14pt">${esc(ARCHITECTURE.selection.title)}</h3>
  <p>${esc(ARCHITECTURE.selection.intro)}</p>
  ${cards(ARCHITECTURE.selection.criteria, "three")}
  <p style="margin-top:3mm">${rich(ARCHITECTURE.selection.outro)}</p>
</section>

<section class="break">
  <p class="eyebrow">8 stages, 8 deliverables</p>
  <h2>Our AI Development Process</h2>
  <p>${esc(PROCESS_INTRO)}</p>
  <table><thead><tr><th>#</th><th>Stage</th><th>What happens</th><th>Deliverable</th></tr></thead>
  <tbody>${PROCESS.map((s, i) => `<tr><td>${i + 1}</td><td><b>${esc(s.title)}</b></td><td>${esc(s.text)}</td><td>${esc(s.deliverable)}</td></tr>`).join("")}</tbody></table>
</section>

<section>
  <p class="eyebrow">After launch</p>
  <h2>${esc(OPERATE.title)}</h2>
  <p>${esc(OPERATE.intro)}</p>
  ${cards(OPERATE.stages)}
  <h3 style="margin-top:5mm;font-size:14pt">${esc(OPERATE.qualitiesTitle)}</h3>
  ${cards(OPERATE.qualities)}
</section>

<section class="break">
  <p class="eyebrow">Security by design</p>
  <h2>Security, Privacy and Responsible AI</h2>
  ${cards(SECURITY)}
</section>

<section>
  <p class="eyebrow">Engagement levels</p>
  <h2>Three Engagement Levels for AI Projects</h2>
  <p>${esc(PACKAGES.intro)}</p>
  <div class="grid three">${PACKAGES.tiers.map((t) => `<div class="card"><h3>${esc(t.name)}</h3><p class="small">${esc(t.subtitle)} · ${esc(PACKAGES.quoteLabel)}</p><ul>${t.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div>`).join("")}</div>
</section>

<section>
  <p class="eyebrow">Why ClickMasters</p>
  <h2>Why Choose ClickMasters for AI Development?</h2>
  ${cards(WHY, "three")}
</section>

<section class="break">
  <p class="eyebrow">FAQ</p>
  <h2>AI Development Services: Frequently Asked Questions</h2>
  ${SERVICE_FAQS.map((f) => `<div class="faq"><h3>${esc(f.q)}</h3>${f.a.map((p) => `<p>${rich(p)}</p>`).join("")}</div>`).join("")}
</section>

<div class="cta">
  <h2>${esc(FINAL_CTA.title)}</h2>
  <p>${esc(FINAL_CTA.text)}</p>
  <p><b>${esc(FINAL_CTA.primary)}:</b> <a href="${BASE}/contact">${esc(`${BASE.replace(/^https:\/\//, "")}/contact`)}</a>${EMAIL ? ` · <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a>` : ""}${PHONE ? ` · ${esc(PHONE)}` : ""}</p>
</div>
<p class="small" style="margin-top:4mm">Online version, kept up to date: <a href="${PAGE_URL}">${esc(PAGE_URL)}</a>. Timelines and engagement contents are typical, not guaranteed; every project is quoted after discovery.</p>
</body></html>`;

const htmlOnly = process.argv.indexOf("--html");
if (htmlOnly > -1) {
  writeFileSync(process.argv[htmlOnly + 1], html);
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
const dir = mkdtempSync(join(tmpdir(), "cm-ai-dev-"));
const htmlPath = join(dir, "overview.html");
writeFileSync(htmlPath, html);
try {
  execFileSync(browser, [
    "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
    `--user-data-dir=${join(dir, "profile")}`, `--print-to-pdf=${OUT}`, pathToFileURL(htmlPath).href,
  ], { stdio: "ignore", timeout: 120000 });
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log(`AI development overview PDF: ${(statSync(OUT).size / 1024).toFixed(0)} KB -> ${OUT}`);
