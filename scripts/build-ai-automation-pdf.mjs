#!/usr/bin/env node
/*
 * Builds the downloadable AI automation overview from
 * app/services/aiservices/ai-automation/content.ts.
 *
 *   npm run ai-automation:pdf
 *
 * Writes public/assets/Services/ai-automation/clickmasters-ai-automation-services.pdf
 * (OVERVIEW_PDF.href), linked from /services/aiservices/ai-automation. The page reads the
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
const c = await import(pathToFileURL(join(ROOT, "app", "services", "aiservices", "ai-automation", "content.ts")).href);
const {
  PATH, HERO, WHAT_IS, COMPARE, HOW, SERVICES, SERVICES_NOTE, PROCESSES, INDUSTRIES, INTEGRATIONS, ENTERPRISE,
  PROCESS, PROCESS_OUTRO, SECURITY, WHY, FAQS, FINAL_CTA, OVERVIEW_PDF, IMAGES,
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
/** { text, link? } with a [[link]] placeholder. */
const linked = (v) => {
  if (!v.link) return rich(v.text);
  const [a, b] = v.text.split("[[link]]");
  return `${rich(a)}<a href="${esc(abs(v.link.href))}">${esc(v.link.anchor)}</a>${rich(b ?? "")}`;
};
const img = (i) => `<img class="diagram" alt="${esc(i.alt)}" src="data:image/png;base64,${readFileSync(join(ROOT, "public", ...i.src.split("/").filter(Boolean))).toString("base64")}">`;
const logo = `data:image/png;base64,${readFileSync(join(ROOT, "public", "assets", "logo.png")).toString("base64")}`;
const today = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });
const cards = (items, cls = "") =>
  `<div class="grid ${cls}">${items.map((i) => `<div class="card"><h3>${esc(i.title)}</h3><p>${rich(i.text)}</p></div>`).join("")}</div>`;
const terms = (items, ordered = false) =>
  `<${ordered ? "ol" : "ul"}>${items.map(([t, x]) => `<li><strong>${esc(t)}</strong> ${rich(x)}</li>`).join("")}</${ordered ? "ol" : "ul"}>`;
const table = (headers, rows) =>
  `<table><thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x, i) => `<td>${i ? esc(x) : `<b>${esc(x)}</b>`}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>ClickMasters AI Automation Services</title>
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
  <h2>What AI Automation Is</h2>
  <p>${rich(WHAT_IS.p1)}</p>
  <p>${rich(WHAT_IS.parent)}</p>
  <p>${esc(WHAT_IS.p2)}</p>
  ${terms(WHAT_IS.steps, true)}
  <div class="grid three">
    <div class="card"><h3>${esc(WHAT_IS.helpsTitle)}</h3><p>${esc(WHAT_IS.helpsIntro)}</p>${terms(WHAT_IS.helps)}</div>
    <div class="card"><h3>${esc(WHAT_IS.notTitle)}</h3><p>${esc(WHAT_IS.not)}</p></div>
    <div class="card"><h3>${esc(WHAT_IS.loopTitle)}</h3><p>${esc(WHAT_IS.loop)}</p></div>
  </div>
</section>

<section class="break">
  <p class="eyebrow">AI automation vs RPA</p>
  <h2>Rule-Based Automation, RPA, AI Automation and Agents Compared</h2>
  ${img(IMAGES.approaches)}
  ${table(COMPARE.headers, COMPARE.rows)}
  <p style="margin-top:3mm">${linked(COMPARE.outro)}</p>
</section>

<section class="break">
  <p class="eyebrow">Ten steps, AI at two of them</p>
  <h2>How AI Workflow Automation Works</h2>
  <p>${esc(HOW.intro)}</p>
  ${img(IMAGES.architecture)}
  ${terms(HOW.steps, true)}
  <h3 style="margin-top:4mm;font-size:14pt">${esc(HOW.techniquesTitle)}</h3>
  <p>${esc(HOW.techniquesIntro)}</p>
  ${cards(HOW.techniques)}
  <p style="margin-top:3mm">${esc(HOW.techniquesOutro)}</p>
</section>

<section class="break">
  <p class="eyebrow">AI automation development</p>
  <h2>Our AI Automation Services</h2>
  ${cards(SERVICES)}
  <p class="small" style="margin-top:3mm">${esc(SERVICES_NOTE)}</p>
</section>

<section class="break">
  <p class="eyebrow">Automated business workflows</p>
  <h2>Business Process Automation: Workflows We Can Automate</h2>
  <p class="small"><em>${esc(PROCESSES.note)}</em></p>
  ${PROCESSES.items.map((u) => `<div class="uc"><h3>${esc(u.title)}</h3>
    <p><span class="k">Problem:</span> ${esc(u.problem)}</p>
    <p><span class="k">Workflow:</span> ${esc(u.workflow)}</p>
    <p><span class="k">Where AI helps:</span> ${esc(u.ai)}</p>
    <p><span class="k">Systems:</span> ${linked(u.systems)}</p>
    <p><span class="k">Human oversight:</span> ${esc(u.oversight)}</p></div>`).join("")}
</section>

<section class="break">
  <p class="eyebrow">Opportunities and risks</p>
  <h2>AI Automation Across Industries</h2>
  <p class="small"><em>${esc(INDUSTRIES.note)}</em></p>
  <div class="grid three">${INDUSTRIES.items.map((i) => `<div class="card"><h3>${esc(i.title)}</h3><p>${esc(i.text)}${i.risk ? `<br><b>Risk:</b> ${esc(i.risk)}` : ""}</p></div>`).join("")}</div>
</section>

<section>
  <p class="eyebrow">AI integration services</p>
  <h2>Business Software and API Integrations</h2>
  <p>${esc(INTEGRATIONS.intro)}</p>
  <h3>${esc(INTEGRATIONS.reliableTitle)}</h3>
  ${terms(INTEGRATIONS.reliable)}
</section>

<section class="break">
  <p class="eyebrow">From one workflow to many</p>
  <h2>Enterprise AI Automation</h2>
  <p>${esc(ENTERPRISE.intro)}</p>
  ${cards(ENTERPRISE.items, "three")}
  <h3 style="margin-top:4mm;font-size:14pt">${esc(ENTERPRISE.chooseTitle)}</h3>
  <p>${esc(ENTERPRISE.chooseIntro)}</p>
  ${terms(ENTERPRISE.factors, true)}
  <p>${esc(ENTERPRISE.chooseOutro)}</p>
</section>

<section>
  <p class="eyebrow">11 steps, two-week sprints</p>
  <h2>Our AI Automation Development Process</h2>
  <table><thead><tr><th>#</th><th>Stage</th><th>What happens</th></tr></thead>
  <tbody>${PROCESS.map((s, i) => `<tr><td>${i + 1}</td><td><b>${esc(s.title)}</b></td><td>${esc(s.text)}</td></tr>`).join("")}</tbody></table>
  <p style="margin-top:3mm">${esc(PROCESS_OUTRO)}</p>
</section>

<section class="break">
  <p class="eyebrow">Safe in production</p>
  <h2>Enterprise Security and Reliability</h2>
  <p>${esc(SECURITY.intro)}</p>
  ${cards(SECURITY.items)}
  <p class="small" style="margin-top:3mm">${esc(SECURITY.note)}</p>
</section>

<section>
  <p class="eyebrow">AI automation company</p>
  <h2>AI Automation for Businesses: When Custom Makes Sense</h2>
  <p>${esc(WHY.intro)}</p>
  <div class="note"><h3>${esc(WHY.whenTitle)}</h3><ul>${WHY.when.map((w) => `<li>${esc(w)}</li>`).join("")}</ul></div>
</section>

<section class="break">
  <p class="eyebrow">FAQ</p>
  <h2>AI Automation Services: Frequently Asked Questions</h2>
  ${FAQS.map((f) => `<div class="faq"><h3>${esc(f.q)}</h3>${f.a.map((p) => `<p>${rich(p)}</p>`).join("")}${f.table ? table(f.table.headers, f.table.rows) : ""}</div>`).join("")}
</section>

<div class="cta">
  <h2>${esc(FINAL_CTA.title)} ${esc(FINAL_CTA.titleAccent)}</h2>
  <p>${esc(FINAL_CTA.body.text)}</p>
  <p><b>Discuss a process to automate:</b> <a href="${BASE}/contact">${esc(`${BASE.replace(/^https:\/\//, "")}/contact`)}</a>${EMAIL ? ` · <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a>` : ""}${PHONE ? ` · ${esc(PHONE)}` : ""}</p>
</div>
<p class="small" style="margin-top:4mm">Online version, kept up to date: <a href="${PAGE_URL}">${esc(PAGE_URL)}</a>. Workflows shown are illustrative, not client case studies; every project is scoped and estimated after discovery.</p>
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
const dir = mkdtempSync(join(tmpdir(), "cm-ai-auto-"));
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
console.log(`AI automation overview PDF: ${(statSync(OUT).size / 1024).toFixed(0)} KB -> ${OUT}`);
