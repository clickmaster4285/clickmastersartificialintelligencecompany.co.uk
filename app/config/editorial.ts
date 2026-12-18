/*
 * Editorial provenance for the long-form service and solution pages
 * (audit D-09): the "Last reviewed" line under each page intro and the
 * matching WebPage `dateModified` / `reviewedBy` JSON-LD fields.
 *
 * When you materially revise a page, update its date here (ISO yyyy-mm-dd).
 *
 * TODO (owner): add a named reviewer — a real person at ClickMasters who
 * checks these pages — with a short bio page or LinkedIn profile, e.g.
 *   { name: "Jane Smith", jobTitle: "Head of Engineering", url: "/about#jane-smith" }
 * Until then the pages say they were reviewed by the ClickMasters engineering
 * team and the schema names the Organization, which is accurate. Never add an
 * invented person.
 */

export type Reviewer = { name: string; jobTitle: string; url: string };

export const REVIEWER: Reviewer | null = null;

/*
 * Named article authors (audit PF-05) for blog posts, guides and case studies.
 *
 * EMPTY ON PURPOSE: no verified author has been supplied. Add a person only with
 * owner approval and only with details that are real and verifiable:
 *   - name: the person's real full name
 *   - jobTitle: their actual role at ClickMasters
 *   - bio: a short biography the person and owner have approved (optional)
 *   - url: an existing profile page on this site, e.g. "/about#jane-smith" (optional)
 *   - sameAs: genuine public profiles such as their LinkedIn URL (optional)
 * Then set `author: "<key>"` on the article record (blog _data, guides entries.ts,
 * case-studies entries.ts). Pages without a known author keep the accurate default:
 * "By the ClickMasters team" on the page and the Organization as schema author.
 * Never add an invented person, role, credential or profile.
 */
export type Author = { name: string; jobTitle: string; bio?: string; url?: string; sameAs?: string[] };

export const AUTHORS: Record<string, Author> = {};

/** The verified author for a record's `author` key, or null (unknown keys too). */
export function findAuthor(key?: string): Author | null {
  return (key && AUTHORS[key]) || null;
}

/** Date the 25 Nov 2026 audit fixes (titles, H1s, keyword coverage) went live. */
const AUDIT_REVISION = "2026-11-26";

export const LAST_REVIEWED: Record<string, string> = {
  "/services/software-development/custom-software-development": AUDIT_REVISION,
  "/services/software-development/web-application-development": AUDIT_REVISION,
  "/services/software-development/mobile-app-development": AUDIT_REVISION,
  "/services/software-development/mvp-saas-development": AUDIT_REVISION,
  // AI Development page SEO audit (ai-development-page-seo-2026/).
  "/services/ai-services/ai-development": "2026-12-16",
  "/services/ai-services/rag-development": AUDIT_REVISION,
  "/services/ai-services/llm-development-fine-tuning": AUDIT_REVISION,
  // AI Agent Development page SEO audit (seo-reports/ai-agent-development/).
  "/services/ai-services/ai-agent-development": "2026-12-09",
  "/services/ai-services/generative-ai-development": AUDIT_REVISION,
  // AI Automation page SEO audit (ai-automation-page-seo-2026/).
  "/services/ai-services/ai-automation": "2026-12-09",
  "/services/ai-services/machine-learning": AUDIT_REVISION,
  // AI Consultancy SEO audit, ticket CAU-03 (16 Dec 2026 audit).
  "/services/ai-services/ai-consulting-strategy": "2026-12-18",
  "/services/enterprise-cloud/erp-crm-development": AUDIT_REVISION,
  "/services/enterprise-cloud/cloud-devops": AUDIT_REVISION,
  "/services/enterprise-cloud/database-design": AUDIT_REVISION,
  "/services/software-development/microservices-architecture": "2026-11-30",
  // SEO topical map implementation (3 Dec 2026): hub pages rebuilt.
  "/technologies": "2026-12-03",
  "/services/software-development": "2026-12-03",
  "/resources/blog": "2026-12-03",
  "/industries": "2026-12-03",
  "/resources/glossary": "2026-12-03",
  "/locations": "2026-12-16",
  "/technologies/react": "2026-12-01",
  "/technologies/nextjs": "2026-12-01",
  "/technologies/nodejs": "2026-12-01",
  "/technologies/python-ai": "2026-12-01",
  "/technologies/laravel": "2026-12-01",
  "/technologies/flutter": "2026-12-01",
  "/technologies/aws-cloud": "2026-12-01",
  "/hire": "2026-12-02",
  "/hire/ai-developers": "2026-12-02",
  "/hire/dedicated-team": "2026-12-02",
  "/hire/react-developers": "2026-12-02",
  "/hire/nodejs-developers": "2026-12-02",
  "/hire/flutter-developers": "2026-12-02",
  "/hire/staff-augmentation": "2026-12-02",
  "/resources": "2026-12-02",
  "/resources/case-studies": "2026-12-02",
  "/resources/guides": "2026-12-02",
  "/resources/free-tools": "2026-12-17",
  "/resources/templates": "2026-12-02",
  "/about/who-we-are": AUDIT_REVISION,
  "/about/mission-vision": AUDIT_REVISION,
  "/solutions/erp-software": AUDIT_REVISION,
  "/solutions/crm-software": AUDIT_REVISION,
  "/industries/healthcare": "2026-11-27",
  "/industries/finance": "2026-11-27",
  "/industries/ecommerce": "2026-11-27",
  "/industries/edtech": "2026-11-27",
  "/industries/real-estate": "2026-11-27",
  "/industries/logistics": "2026-11-27",
  "/industries/enterprise-saas": "2026-11-27",
  "/industries/manufacturing": "2026-11-27",
  "/solutions/lms-development": AUDIT_REVISION,
  "/solutions/inventory-management": AUDIT_REVISION,
  "/solutions/fleet-management": AUDIT_REVISION,
};

/** "2026-11-26" -> "26 November 2026" (en-GB, timezone-independent). */
export function formatReviewDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}

/**
 * Proof strip shown in the scoping-call block on every service and solution
 * page: working commitments already stated in the pages' FAQs.
 * TODO (owner): confirm each line is true for every engagement, or replace
 * with verifiable proof (client logos, Clutch rating, case-study figures)
 * once you have written permission. Never add invented clients or numbers.
 */
export const PROOF_POINTS: { title: string; text: string }[] = [
  { title: "NDA before you share details", text: "Ask for an NDA and it is signed before you share commercial or technical details." },
  { title: "Ownership agreed up front", text: "Who owns the code and IP is written into the contract before work starts." },
  { title: "Weekly progress reviews", text: "Two-week sprints with working software reviewed every week, so progress is never a guess." },
];
