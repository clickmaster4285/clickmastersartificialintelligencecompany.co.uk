# SEO Audit and On-Page Optimisation: AI Development Services Page

**Date:** 9 December 2026
**Page:** `/services/aiservices/ai-development`, improved in place. The URL is unchanged.
**Parent pillar:** `/services/aiservices`
**Primary keyword:** AI development services (UK, British English)
**Status:** in the working tree and verified on a local production build. **Not committed, pushed or deployed.**

---

## 1. Issues identified

| # | Issue | Severity | Evidence |
|---|---|---|---|
| 1 | Parent and child were not linked in either direction in the body. The pillar's only links to the child were the mega menu and the breadcrumb. The child linked back only through the breadcrumb. | High | `internal-links.ts` marked the pair "Hold" (no new links while consolidation was pending). There was no contextual link in either `content.ts`. |
| 2 | The title and the hero used "Custom AI", the target keyword of the sibling page `/services/aiservices/custom-ai-development`. | Medium | Old title: "AI Development Services UK \| Custom AI & LLM". The hero said "custom AI development company". |
| 3 | The pillar and the child both asked the same FAQ, "How much do AI development services cost in the UK?". This split the primary keyword's question between two URLs. | Medium | `aiservices/content.ts` FAQ 9 and `ai-development/content.ts` FAQ 1 |
| 4 | Brief topics were missing or thin: when a business needs custom AI, how the architecture fits together, how models are selected, deployment and monitoring after launch, and scalability and maintainability. | Medium | No section covered these. The process list mentioned them in one line each. |
| 5 | No FAQ answered the head question "What do AI development services include?". | Low | `SERVICE_FAQS` |
| 6 | The Open Graph and Twitter title and description were the same as the SEO title. No social-specific copy was set. | Low | `SEO` had no `ogTitle` or `ogDescription`. |
| 7 | The Service schema had no `isRelatedTo` link to the pillar and only one `serviceType`. | Low | `SCHEMA_SERVICE` |
| 8 | Conversion: one CTA label ("Book an AI discovery call") was repeated, there was no CTA in the long middle of the page, the final secondary CTA went to the generic `/services` hub, and there was no download option. | Medium | `page.jsx` |
| 9 | `dateModified` was still 26 Nov 2026. | Low | `config/editorial.ts` |

**Checked and found healthy (no change needed):** a single H1, a logical H2–H4 hierarchy, a self-referencing canonical, `index, follow` robots, the page is in the sitemap, BreadcrumbList JSON-LD matches the visible breadcrumbs, the one raster image has a descriptive alt, decorative SVGs are `aria-hidden`, every service card links to an existing child page, and FAQPage JSON-LD matches the visible FAQ text.

## 2. Files modified

| File | Change |
|---|---|
| `app/services/aiservices/ai-development/content.ts` | SEO, OG and schema; new `WHEN_TO_BUILD`, `ARCHITECTURE`, `OPERATE`, `MID_CTA` and `OVERVIEW_PDF`; pillar back-link (`COVER.parent`); new FAQ; CTA labels; keyword-ownership comment |
| `app/services/aiservices/ai-development/page.jsx` | Renders the 3 new sections, the mid-page CTA, the download section, the hero download link and the new CTA labels. The PDF file size is read at build time, so the build fails if the PDF is missing. |
| `app/services/aiservices/content.ts` (pillar) | Contextual link to the child in the services intro. The cost FAQ is reworded to "How much do AI **services** cost in the UK?" and links to the child. |
| `app/services/aiservices/page.jsx` (pillar) | The services intro is rendered with `RichText`, so its link works. |
| `app/lib/internal-links.ts` | The ai-development / aiservices "Hold" is resolved and documented. "Generative AI development" is added to the child's related links. |
| `app/config/editorial.ts` | `dateModified` for the page set to 2026-12-09 |
| `package.json` | New script: `npm run ai-development:pdf` |
| **New:** `scripts/build-ai-development-pdf.mjs` | Builds the downloadable PDF from `content.ts`, the same way as the About and Portfolio PDFs |
| **New:** `public/assets/Services/ai-development/clickmasters-ai-development-services.pdf` | The downloadable overview (339 KB) |

Backups of every edited file are in `_backup/`.

## 3. SEO improvements implemented

**New sections**, in page order:

1. **When Does a Business Need Custom AI Development?** (H2). It lists 6 signals that justify a build (H3 each) and a "When it is probably too early" panel. It links to custom AI development and to AI consulting and strategy.
2. **AI Software Architecture: How a Production System Fits Together** (H2). It describes 7 layers (H3) and has a sub-section, **How We Select and Develop the Model** (H3), with 6 selection criteria (H4). It links to RAG, LLM fine-tuning, machine learning, AI agents and generative AI.
3. **AI Deployment, Monitoring and Ongoing Support** (H2). It covers 5 post-launch stages and a **Built to Scale and to Maintain** block (scalability, maintainability, cost control, portability). It links to AI automation.

**Other changes:**

- **Download section:** "Take the AI Development Overview With You" (H2), plus a download link in the hero.
- **New FAQ:** "What do AI development services include?", which also appears in the FAQPage schema.

Together these cover every topic in the brief: what the services include, how custom AI is developed, when businesses need it, the lifecycle, architecture and integrations, model selection, enterprise applications, security, scalability and maintainability, and deployment, monitoring and support. The page now has about 6,300 words in `<main>` (measured on the production build). The exact phrase "AI development services" appears 10 times, so there is no stuffing.

## 4. Keyword targeting decisions

| Keyword | Owner URL | Decision |
|---|---|---|
| AI development services (primary) | this page | Title, H1, eyebrow, H2s, FAQ heading, new FAQ |
| AI development company | this page | Hero lead ("an AI development company for UK businesses") and an existing FAQ |
| AI software development | this page | Body copy and schema `alternateName` |
| Enterprise AI development | this page | Title suffix "Enterprise AI", the services H2 and schema `serviceType` |
| AI application development | this page | Custom AI card and schema `serviceType` |
| AI solutions for businesses | this page | Final CTA secondary label ("Explore AI solutions for your business") |
| **Custom AI development** | `/services/aiservices/custom-ai-development` | **Not** in this page's title or hero, to avoid cannibalising the sibling. It is used only in the "when do you need it" H2, as the brief asks, and that section links to the sibling. |
| AI services / artificial intelligence services | `/services/aiservices` (pillar) | Left to the pillar. The pillar's cost FAQ was reworded so it no longer duplicates the child's. |

No search volumes, difficulty scores, rankings or traffic figures were researched or invented.

## 5. Internal links added or updated

See `INTERNAL_LINKING_CHANGES.csv`. In summary:

- **Parent to child:** 2 new contextual links. One is in the pillar services intro ("AI development services"). The other is in the pillar cost FAQ, with the varied anchor "what drives the cost of building AI software".
- **Child to parent:** 3 new links. They are in the cover paragraph ("AI services for UK businesses"), the new FAQ ("AI services overview") and the final CTA button ("Explore AI solutions for your business"). The breadcrumb link was already there.
- **Child to siblings:** 9 new contextual links. They go to custom AI, AI consulting, RAG, LLM fine-tuning, machine learning, AI agents, generative AI and AI automation, plus a related link to generative AI. All 11 existing "Learn more" card links are kept.
- **Verification:** all 92 internal links on the child and all 85 on the pillar return HTTP 200 on the production build.

## 6. Metadata and schema changes

| Field | Before | After |
|---|---|---|
| `<title>` | AI Development Services UK \| Custom AI & LLM \| ClickMasters (59) | **AI Development Services UK \| Enterprise AI \| ClickMasters** (57) |
| Meta description | Custom AI development services for UK businesses: LLM fine-tuning, RAG, … | **AI development services for UK businesses: AI software, LLMs, RAG and machine learning, built on your data, integrated with your systems and supported live.** (156) |
| og:title / twitter:title | same as the title | **AI Development Services UK \| ClickMasters** |
| og:description / twitter:description | same as the description | **From discovery and data preparation to model development, integration, deployment and monitoring: AI software built for UK businesses and run in production.** |
| Canonical | `https://clickmastersartificialintelligencecompany.co.uk/services/aiservices/ai-development` | unchanged ✅ |
| Robots | index, follow | unchanged ✅ |
| Service JSON-LD | 1 serviceType, no relation | 3 serviceTypes, `alternateName` "AI software development", `isRelatedTo` → the pillar's `#service`, and an 11-item OfferCatalog (unchanged) |
| BreadcrumbList | Home › Services › AI Services › AI Development | unchanged (verified) |
| FAQPage | 12 Q&As | 13 Q&As, all present in the visible HTML |
| WebPage `dateModified` | 2026-11-26 | 2026-12-09 |

Every schema field describes content that is visible on the page. There are no ratings, reviews, prices or invented entities.

## 7. Conversion changes

- **Hero:** the primary button now reads "Discuss your AI development project" (→ `/contact`, the working enquiry form). The secondary "Compare engagement levels" is kept. A download link now shows the PDF and its size.
- **Mid-page CTA (new):** "Get a Custom AI Development Consultation" banner (→ `/contact`), placed after the deployment section.
- **Download section (new):** a downloadable PDF overview, 339 KB. It is generated from the page content, so the two never drift apart. Rebuild it with `npm run ai-development:pdf` after editing `content.ts`.
- **Final CTA:** primary "Discuss your AI development project" (→ `/contact`); secondary "Explore AI solutions for your business" (→ `/services/aiservices`, replacing the generic `/services`).
- The existing ScopingCallBlock (phone and scoping call) is unchanged. No dummy forms or dead buttons were added.

## 8. Build and testing results (all actually run)

| Check | Result |
|---|---|
| `npm run build` (run twice, the second after the final edits) | ✅ exit 0 |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx eslint` (whole project) | ✅ 0 errors. The 9 warnings are all in files this work did not touch (Navbar, Footer, hero and others). |
| `npm run test:tools` | ✅ 34 pass, 0 fail |
| `scripts/check-pages.mjs` against the production build | ✅ "All pages passed" |
| Target page: status, title, canonical, robots, OG, Twitter | ✅ 200; values as in section 6 |
| H1 count, image alts | ✅ 1 H1; 0 images missing alt |
| JSON-LD (Service, BreadcrumbList, FAQPage, WebPage) | ✅ parsed; 13 of 13 FAQ questions and answers are in the visible HTML |
| Internal links (child and pillar) | ✅ 92 and 85 links, 0 returned anything other than 200 |
| PDF download URL | ✅ 200, `application/pdf` |
| Sitemap | ✅ the page is listed |
| Visual check, desktop 1440 px (headless Chrome screenshots) | ✅ the new sections render in the site's existing style |
| Visual check, mobile | ⚠️ Partial. Headless Chrome screenshots at 390 px crop the right edge of every section, including the existing header, which suggests a screenshot quirk rather than a page bug. The new sections use the same responsive grid classes as the existing ones, but **please check them on a real phone or in DevTools at 375 px.** |

Not done: the Google Rich Results Test and Search Console checks, because both need a deployed URL.

## 9. Remaining recommendations

1. **Owner verification (VERIFY comments, carried over from the original pack).** Confirm "6–8 weeks" MVP pilots, "8 sectors" and the full tech stack. The pillar already removed "6–8 weeks" until it is confirmed. The new sections only describe engineering practices; please confirm they match how projects are actually run.
2. **Watch the pillar timeline FAQ.** The pillar asks "How long does it take to develop a custom AI solution?" and the child asks "How long does it take to build a custom AI solution?". After deployment, check Search Console; if the queries split, reword the pillar version to "How long does an AI project take?".
3. **After deployment,** request reindexing of the child and the pillar in Search Console, run the Rich Results Test, and compare queries for "AI development services" vs "AI services" after 60–90 days.
4. **Add proof when available.** `TrustSection` stays empty until real logos, testimonials or metrics are added to `app/config/trust.ts`. Nothing was fabricated.
5. **Supporting content.** Publish the proposed guide `/resources/guides/ai-development-cost-uk` (already in the topical map) and link it from the cost FAQ.
6. **Name a reviewer.** Add one in `config/editorial.ts` (E-E-A-T); the schema currently names the Organisation.
