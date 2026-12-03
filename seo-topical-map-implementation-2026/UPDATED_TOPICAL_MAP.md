# Updated Topical Map: ClickMasters (3 December 2026)

Hierarchy: **PILLAR → CHILD PAGES → SUPPORTING CONTENT**. Every URL below was checked in the repository and returns 200 in the production build unless it is marked **PROPOSED** (does not exist) or **noindex**.

Key: ✅ good / live, 🟠 needs improvement, 🟣 proposed (not built), 🔒 noindex by design.
Keyword volumes, difficulty and rankings are **NOT VERIFIED** (no keyword tool or Search Console access). The "primary keyword" is the planning keyword from `navigation.ts` and the audit's keyword map.

The full row-level map, with live state and whether each pillar and child link to each other, is in `PILLAR_AND_CHILD_PAGE_MAPPING.csv`.

---

## T1 Custom Software Development ✅
- **Pillar:** `/services/custom-software-development`: "custom software development UK" (commercial)
- **Children:** `/services/microservices-architecture` ✅, `/services/database-design` ✅
- **Overview hub (overlap pair, decision pending):** `/services/softwaredevelopment` 🟠
- **Supporting:** guides: SRS ✅, monolith vs microservices ✅, PostgreSQL design ✅; case studies (illustrative): replace spreadsheets ✅, document management ✅; tools: cost calculator ✅, requirements generator ✅; templates: SRS, scope, architecture, test case ✅
- **Proposed:** custom software development guide 🟣, build vs buy 🟣, legacy modernisation guide 🟣, how to budget a software project 🟣
- **Links now:** pillar → microservices, database design, SRS and monolith guides, PostgreSQL guide, two case studies; microservices → pillar ✅

## T2 Artificial Intelligence Development ✅ 🟠
- **Pillar:** `/services/ai-development`: "AI development services UK"
- **Children:** RAG, LLM fine-tuning, AI agents, generative AI, AI automation, machine learning, custom AI, NLP, computer vision, predictive analytics, AI consulting ✅; `/services/ai-chatbots` 🔒 placeholder
- **Overlap (decision pending):** `/services/aiservices` 🟠
- **Supporting:** RAG guide ✅, AI adoption guide ✅, RAG case study ✅, AI templates ✅, AI ROI and readiness tools ✅, glossary ✅ (new)
- **Proposed:** AI development cost UK 🟣, how to build AI agents 🟣, AI agent vs chatbot vs automation 🟣, LLM integration 🟣, AI governance and UK GDPR 🟣
- **Links now:** every AI child page links back to the pillar (related-links row, or the template row for the 5 AiServicePage pages)

## T3 Web Application Development ✅
- **Pillar:** `/services/web-application-development`
- **Supporting:** REST API guide ✅, customer portal case study ✅, replace spreadsheets case study ✅, `/technologies/nextjs` ✅
- **Proposed:** web app development guide 🟣, PWA guide 🟣, web app security 🟣

## T4 Mobile Application Development ✅
- **Pillar:** `/services/mobile-app-development`
- **Supporting:** publish an app guide ✅, offline inspection app case study ✅, `/technologies/flutter` ✅, mobile cost calculator ✅
- **Proposed:** mobile development guide 🟣, mobile security 🟣, mobile testing 🟣

## T5 SaaS and MVP Development ✅
- **Pillar:** `/services/mvp-saas-development` (`/solutions/saas-platform` 301s here)
- **Related:** `/industries/enterprise-saas` ✅ (now linked both ways)
- **Supporting:** SaaS MVP guide ✅, multi-tenant case study ✅, MVP template ✅, SaaS pricing calculator ✅, MRR/ARR calculator ✅
- **Proposed:** SaaS product development guide 🟣, SaaS security 🟣

## T6 Enterprise Cloud, DevOps and Architecture ✅ 🟠
- **Pillar:** `/services/cloud-devops`
- **Overlap (decision pending):** `/services/enterprise-cloud` 🟠
- **Related:** `/services/database-design` ✅, `/services/microservices-architecture` ✅, `/technologies/aws-cloud` ✅
- **Supporting:** on-premise → AWS case study ✅, PostgreSQL guide ✅, monolith guide ✅, cloud hosting cost planner ✅
- **Proposed:** cloud migration plan 🟣, DevOps implementation guide 🟣

## T7 ERP, CRM and Business Systems ✅
- **Pillar:** `/services/erp-crm-development`
- **Children:** `/solutions/erp-software`, `/solutions/crm-software`, `/solutions/inventory-management` ✅ (all now link back to the pillar)
- **Related solutions:** `/solutions/lms-development`, `/solutions/fleet-management` ✅
- **Proposed:** ERP implementation guide 🟣, how to build a CRM 🟣

## T8 Industry-Specific Software ✅ (improved)
- **Pillar:** `/industries`: "industry software development UK". **Rebuilt:** 8 sector sections, each linking to its child page plus relevant services, solutions and case studies
- **Children:** healthcare, finance, ecommerce, edtech, real-estate, logistics, enterprise-saas, manufacturing ✅. Each now links back to the pillar and to two related sectors.

## T9 Software Development Technologies ✅ (new)
- **Pillar:** `/technologies`: "software development technologies". **Was a noindex placeholder; now indexable.**
- **Children:** react, nextjs, nodejs, python-ai, laravel, flutter, aws-cloud ✅ (their breadcrumbs already pointed to `/technologies`)
- **Proposed:** how to choose a tech stack guide 🟣, MongoDB vs PostgreSQL 🟣

## T10 Developer Hiring ✅
- **Pillar:** `/hire`
- **Children:** ai-developers, dedicated-team, react, nodejs, flutter, staff-augmentation ✅. Each now links back to the hub, to one sibling and to the matching technology page.

## T11 Software Development Education ✅ 🟠
- **Pillar:** `/resources/guides` (8 published, 49 approved but unpublished)
- **Related hubs:** templates, free tools, glossary ✅ (now linked)
- **Blog:** `/resources/blog` 🟠, no articles yet. Now honest: correct H1, links to published guides.

## T12 AI Education and Resources ✅ (new)
- **Pillar:** `/resources/glossary`, **now indexable**, 31 terms, each linking to a service, technology or guide
- **Supporting:** AI guides ✅, AI case study ✅, AI templates ✅, AI tools ✅

## T13 UK Location Coverage 🟠
- **Pillar:** `/locations` (improved: UK nations section, links to services and industries)
- **Children:** 12 city pages 🔒 noindex placeholders. Kept noindex: they hold no city-specific content, and no local offices exist to describe.

## T14 Company Expertise and Trust 🟠
- **Pillar:** `/about`; children `/about/who-we-are`, `/about/mission-vision`, `/contact` ✅; `/portfolio` 🔒 hidden
- **Gap:** legal name, company number, address, founding date and named reviewer are all empty in `app/lib/site.ts` / `app/config/editorial.ts`. **Owner input needed.**

---

## Good areas and areas needing improvement

| ✅ Good | 🟠 Needs improvement |
|---|---|
| Deep, unique service, solution, technology and industry child pages | Three overlap pairs await a consolidation decision backed by Search Console data |
| Technologies, Industries and Glossary pillars now real and linked | 49 approved guides and 72 planned case studies unpublished |
| Every child page links to its pillar | Blog has no articles |
| Sitemap, canonicals and robots consistent | Trust facts (legal entity, reviewer) missing |
| All internal links resolve to 200 pages | City pages are placeholders in the main menu |
