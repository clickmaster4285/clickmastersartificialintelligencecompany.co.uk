#!/usr/bin/env node
/*
 * Builds the downloadable Word (.docx) version of a case study from its article data.
 *
 *   npm run case-study:docx
 *
 * Currently: /resources/case-studies/rag-internal-knowledge-assistant and
 * /resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows and
 * /resources/case-studies/customer-portal-development, offline-inspection-app,
 * multi-tenant-saas-architecture and clinic-management-software
 * → public/resources/case-studies/files/<slug>.docx
 * (linked from the page; the page reads the file size at build time and the build
 * fails if the file is missing). Re-run after editing the case study.
 *
 * Needs Node 22.18+ (imports the .ts content file directly) and Python 3 with
 * python-docx (pip install python-docx). The layout lives in case-study-docx.py.
 */
import { mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const DATA = join(ROOT, "app", "resources", "case-studies", "_data");
const JOBS = [
  { slug: "rag-internal-knowledge-assistant", file: "rag-internal-knowledge-assistant.ts", exportName: "RAG_KNOWLEDGE_ASSISTANT" },
  { slug: "ai-chatbots-and-intelligent-agents-support-workflows", file: "ai-chatbots-support-workflows.ts", exportName: "AI_CHATBOTS_SUPPORT" },
  { slug: "customer-portal-development", file: "customer-portal-development.ts", exportName: "CUSTOMER_PORTAL" },
  { slug: "offline-inspection-app", file: "offline-inspection-app.ts", exportName: "OFFLINE_INSPECTION_APP" },
  { slug: "multi-tenant-saas-architecture", file: "multi-tenant-saas-architecture.ts", exportName: "MULTI_TENANT_SAAS" },
  { slug: "clinic-management-software", file: "clinic-management-software.ts", exportName: "CLINIC_MANAGEMENT" },
  { slug: "on-premise-to-aws-migration", file: "on-premise-to-aws-migration.ts", exportName: "ON_PREMISE_TO_AWS" },
  { slug: "document-management-system", file: "document-management-system.ts", exportName: "DOCUMENT_MANAGEMENT" },
];
// Optional slug arguments build only those case studies: npm run case-study:docx -- on-premise-to-aws-migration
const ONLY = process.argv.slice(2);
const UNKNOWN = ONLY.filter((s) => !JOBS.some((j) => j.slug === s));
if (UNKNOWN.length) throw new Error(`Unknown case study slug(s): ${UNKNOWN.join(", ")}`);

const { ENTRIES } = await import(pathToFileURL(join(DATA, "entries.ts")).href);
const python = process.env.PYTHON || (process.platform === "win32" ? "python" : "python3");

for (const job of JOBS.filter((j) => ONLY.length === 0 || ONLY.includes(j.slug))) {
  const article = (await import(pathToFileURL(join(DATA, job.file)).href))[job.exportName];
  const entry = ENTRIES.find((e) => e.slug === job.slug);
  const out = join(ROOT, "public", ...article.download.href.split("/").filter(Boolean));
  const dir = mkdtempSync(join(tmpdir(), "cm-docx-"));
  const json = join(dir, "case-study.json");
  writeFileSync(json, JSON.stringify({
    article, entry,
    pageUrl: `https://clickmastersartificialintelligencecompany.co.uk/resources/case-studies/${job.slug}`,
    logo: join(ROOT, "public", "assets", "logo.png"),
  }));
  try {
    execFileSync(python, [join(ROOT, "scripts", "case-study-docx.py"), json, out], { stdio: "inherit" });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  console.log(`case study DOCX: ${(statSync(out).size / 1024).toFixed(0)} KB -> ${out}`);
}
