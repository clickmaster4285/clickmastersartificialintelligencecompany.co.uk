#!/usr/bin/env node
/*
 * Builds the downloadable AI agent development overview from
 * app/services/aiservices/ai-agent-development/content.ts.
 *
 *   npm run ai-agent-development:pdf
 *
 * Writes public/assets/Services/ai-agents/clickmasters-ai-agent-development-services.pdf
 * (OVERVIEW_PDF.href), linked from /services/aiservices/ai-agent-development. The page reads the
 * file size at build time, so the build fails if the PDF is missing. Re-run after
 * editing the page content.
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
const c = await import(pathToFileURL(join(ROOT, "app", "services", "aiservices", "ai-agent-development", "content.ts")).href);
const {
  PATH, HERO, WHAT_IS, HOW, AUTONOMY, SERVICES, COMPARE, TECH, USE_CASES, INDUSTRIES, SECURITY, PROCESS,
  PROCESS_OUTRO, EVALUATION, READY_MADE, FAQS, FINAL_CTA, OVERVIEW_PDF, IMAGES,
} = c;
const PAGE_URL = `${BASE}${PATH}`;
const OUT = join(ROOT, "public", ...OVERVIEW_PDF.href.split("/").filter(Boolean));

const siteTs = readFileSync(join(ROOT, "app", "lib", "site.ts"), "utf8");
const EMAIL = siteTs.match(/email:\s*"([^"]+)"/)?.[1] ?? "";
const PHONE = siteTs.match(/countryCode:\s*"GB",\s*display:\s*"([^"]+)"/)?.[1] ?? "";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (href) => (/^https?:\/\//.test(href) ? href : `${BASE}${href}`);
/** [anchor](/path) links and **bold**; everything else escaped. */
function rich(text) {
  let out = "";
  let last = 0;
  const t = String(text);
  for (const m of t.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*/g)) {
    out += esc(t.slice(last, m.index));
    out += m[1] ? `<a href="${esc(abs(m[2]))}">${esc(m[1])}</a>` : `<strong>${esc(m[3])}</strong>`;
    last = m.index + m[0].length;
  }
  return out + esc(t.slice(last));
}
const img = (i) => `<img class="diagram" alt="${esc(i.alt)}" src="data:image/png;base64,${readFileSync(join(ROOT, "public", ...i.src.split("/").filter(Boolean))).toString("base64")}">`;
const logo = `data:image/png;base64,${readFileSync(join(ROOT, "public", "assets", "logo.png")).toString("base64")}`;
const today = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });
const cards = (items, cls = "") =>
  `<div class="grid ${cls}">${items.map((i) => `<div class="card"><h3>${esc(i.title)}</h3><p>${rich(i.text)}</p></div>`).join("")}</div>`;
const terms = (items, ordered = false) =>
  `<${ordered ? "ol" : "ul"}>${items.map(([t, x]) => `<li><strong>${esc(t)}</strong> ${rich(x)}</li>`).join("")}</${ordered ? "ol" : "ul"}>`;
const table = (headers, rows) =>
  `<table><thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x, i) => `<td>${i ? esc(x) : `<b>${esc(x)}</b>`}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>ClickMasters AI Agent Development Services</title>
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
.cover h1 { font-size: 34pt; line-height: 1.08; }
.cover h1 em { color: #e9c2ff; font-weight: 400; }
.cover p.lead { font-size: 11pt; color: #d9d2e0; max-width: 165mm; margin-top: 6mm; }
.cover .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; }
.cover .stats div { border: .3mm solid rgba(255,255,255,.18); border-radius: 3mm; padding: 3.5mm; background: rgba(255,255,255,.04); }
.cover .stats b { display: block; font-size: 10.5pt; }
.cover .stats span { font-size: 8.3pt; color: #cfc4d8; }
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
.uc { border-left: 1mm solid #AF00E8; padding: 1mm 0 1mm 4mm; margin-bottom: 3.5mm; break-inside: avoid; font-size: 9.2pt; color: #444; }
.uc p { margin: 0 0 .6mm; }
.uc .k { font-weight: 700; color: #7a1fa2; }
ul, ol { margin: 0 0 2mm; padding-left: 5mm; }
li { margin-bottom: 1mm; }
table { width: 100%; border-collapse: collapse; font-size: 8.6pt; }
tr { break-inside: avoid; }
th, td { text-align: left; vertical-align: top; padding: 2mm 2.5mm; border-bottom: .3mm solid #e8e2ee; }
th { background: #1a1022; color: #fff; font-weight: 600; }
.diagram { width: 100%; border: .3mm solid #eee; border-radius: 3mm; margin: 2mm 0 4mm; break-inside: avoid; }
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
    <h1>${esc(HERO.title)} <em>${esc(HERO.titleAccent)}</em></h1>
    <p class="lead">${esc(HERO.lead)}</p>
  </div>
  <div>
    <div class="stats">${HERO.stats.map((s) => `<div><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}</div>
    <p class="foot" style="margin-top:6mm">Service overview · ${esc(today)} · <a href="${PAGE_URL}" style="color:#e9c2ff">${esc(PAGE_URL.replace(/^https:\/\//, ""))}</a></p>
  </div>
</div>

<section>
  <p class="eyebrow">The basics</p>
  <h2>What AI Agents Are</h2>
  <p>${rich(WHAT_IS.p1)}</p>
  <p>${rich(WHAT_IS.parent)}</p>
  <p>${esc(WHAT_IS.p2)}</p>
  <div class="grid three">${WHAT_IS.sub.map((s) => `<div class="card"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("")}</div>
</section>

<section class="break">
  <p class="eyebrow">A loop with guardrails</p>
  <h2>How AI Agents Work</h2>
  <p>${esc(HOW.intro)}</p>
  ${img(IMAGES.architecture)}
  ${terms(HOW.steps, true)}
  <p class="note">${rich(HOW.principle)}</p>
  <div style="break-inside:avoid">
  <h3 style="margin-top:5mm;font-size:14pt">${esc(HOW.patternsTitle)}</h3>
  <p>${esc(HOW.patternsIntro)}</p>
  ${cards(HOW.patterns, "three")}
  </div>
  <p style="margin-top:3mm">${rich(HOW.patternsOutro)}</p>
</section>

<section class="break">
  <p class="eyebrow">Set per action, not per agent</p>
  <h2>Autonomous AI Agents: Matching Autonomy to Risk</h2>
  <p>${esc(AUTONOMY.intro)}</p>
  ${img(IMAGES.autonomy)}
  ${table(AUTONOMY.headers, AUTONOMY.rows)}
  <p style="margin-top:3mm">${esc(AUTONOMY.outro)}</p>
</section>

<section>
  <p class="eyebrow">Choosing the approach</p>
  <h2>Agents, RAG, Fine-Tuning and Automation: How They Differ</h2>
  ${img(IMAGES.compare)}
  ${table(COMPARE.headers.map((h) => h || "Approach"), COMPARE.rows)}
  <p style="margin-top:3mm">${rich(COMPARE.outro)}</p>
</section>

<section class="break">
  <p class="eyebrow">AI agent development solutions</p>
  <h2>Our AI Agent Development Services</h2>
  ${cards(SERVICES)}
</section>

<section class="break">
  <p class="eyebrow">Integration-first engineering</p>
  <h2>AI Agents Architecture and Technologies</h2>
  <p>${esc(TECH.intro)}</p>
  ${cards(TECH.items)}
  <div style="break-inside:avoid">
  <h3 style="margin-top:4mm;font-size:14pt">${esc(TECH.stackTitle)}</h3>
  ${table(["Layer", "Technologies"], TECH.stack)}
  </div>
</section>

<section>
  <p class="eyebrow">Illustrative, not case studies</p>
  <h2>AI Agents for Business: Use Cases</h2>
  <p class="small"><em>${esc(USE_CASES.note)}</em></p>
  ${USE_CASES.items.map((u) => `<div class="uc"><h3>${esc(u.title)}</h3>
    <p><span class="k">Problem:</span> ${esc(u.problem)}</p>
    <p><span class="k">How an agent helps:</span> ${rich(u.how)}</p>
    <p><span class="k">Human oversight:</span> ${esc(u.oversight)}</p></div>`).join("")}
</section>

<section>
  <p class="eyebrow">Sector fit</p>
  <h2>Industry Applications</h2>
  <p class="small"><em>${esc(INDUSTRIES.note)}</em></p>
  ${terms(INDUSTRIES.items)}
</section>

<section class="break">
  <p class="eyebrow">Safety in the architecture</p>
  <h2>Security, Governance and Reliability</h2>
  <p>${esc(SECURITY.intro)}</p>
  ${img(IMAGES.guardrails)}
  ${cards(SECURITY.items)}
</section>

<section class="break">
  <p class="eyebrow">9 stages, narrow first</p>
  <h2>How to Build AI Agents: Our Process</h2>
  <table><thead><tr><th>#</th><th>Stage</th><th>What happens</th></tr></thead>
  <tbody>${PROCESS.map((s, i) => `<tr><td>${i + 1}</td><td><b>${esc(s.title)}</b></td><td>${esc(s.text)}</td></tr>`).join("")}</tbody></table>
  <p style="margin-top:3mm">${esc(PROCESS_OUTRO)}</p>
</section>

<section>
  <p class="eyebrow">Measured, not assumed</p>
  <h2>How We Evaluate an AI Agent</h2>
  ${terms(EVALUATION.metrics)}
  ${img(IMAGES.evaluation)}
  <p>${esc(EVALUATION.outro)}</p>
</section>

<section>
  <p class="eyebrow">An honest comparison</p>
  <h2>Custom AI Agents vs Ready-Made AI Agents Platforms</h2>
  <p>${esc(READY_MADE.intro)}</p>
  <div class="grid">
    <div class="note"><h3>A ready-made tool may be enough when…</h3><ul>${READY_MADE.enough.map((w) => `<li>${esc(w)}</li>`).join("")}</ul></div>
    <div class="card"><h3>Custom development makes sense when…</h3><ul>${READY_MADE.custom.map((w) => `<li>${esc(w)}</li>`).join("")}</ul></div>
  </div>
</section>

<section class="break">
  <p class="eyebrow">FAQ</p>
  <h2>AI Agent Development: Frequently Asked Questions</h2>
  ${FAQS.map((f) => `<div class="faq"><h3>${esc(f.q)}</h3>${f.a.map((p) => `<p>${rich(p)}</p>`).join("")}${f.table ? table(f.table.headers, f.table.rows) : ""}</div>`).join("")}
</section>

<div class="cta">
  <h2>${esc(FINAL_CTA.title)} ${esc(FINAL_CTA.titleAccent)}</h2>
  <p>${esc(FINAL_CTA.body.text)}</p>
  <p><b>Discuss your AI agent project:</b> <a href="${BASE}/contact">${esc(`${BASE.replace(/^https:\/\//, "")}/contact`)}</a>${EMAIL ? ` · <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a>` : ""}${PHONE ? ` · ${esc(PHONE)}` : ""}</p>
</div>
<p class="small" style="margin-top:4mm">Online version, kept up to date: <a href="${PAGE_URL}">${esc(PAGE_URL)}</a>. Use cases shown are illustrative, not client case studies; every project is scoped and estimated after discovery.</p>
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
const dir = mkdtempSync(join(tmpdir(), "cm-ai-agent-"));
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
console.log(`AI agent development overview PDF: ${(statSync(OUT).size / 1024).toFixed(0)} KB -> ${OUT}`);
