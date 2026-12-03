# SEO Topical Map Implementation 2026: Summary

**Site:** https://clickmastersartificialintelligencecompany.co.uk
**Date:** 3 December 2026
**Input:** `seo-topical-map-audit-2026/` (audit of 2 December 2026)
**Scope:** changes to the existing Next.js 16 App Router codebase. Nothing was committed, pushed, published or deployed.

## 1. Baseline (before any change)

I checked the audit's findings against the repository and a local production build (`next build` + `next start`). Every URL in the audit inventory plus the sitemap was crawled (161 paths).

| Measure | Audit (2 Dec) | Baseline crawl (3 Dec) | Confirmed? |
|---|---|---|---|
| 200 + indexable (all in XML sitemap) | 107 | 107 | Yes |
| 200 + noindex placeholders | 16 | 16 | Yes |
| Redirects | 1 (+ `/about-us`) | 2 (`/about-us`, `/solutions/saas-platform`) | Yes |
| Proposed URLs returning 404 | 36 | 36 | Yes, these are pages that do not exist yet |
| Pages with exactly one H1 | all 200 pages | all 200 pages | Yes |
| `/technologies` | noindex placeholder | noindex placeholder (`app/technologies/page.tsx`) | Yes |
| `/resources/glossary` | noindex placeholder | noindex placeholder (`app/resources/[slug]`) | Yes |
| `/industries` | thin, no links to sector pages | ~340 words, 0 links to the 8 sector pages, unverified "HIPAA-compliant" and "SOC2-secure" wording | Yes |
| Homepage "Latest Insights" | shows unpublished articles | 3 unpublished titles under a "Latest Insights" heading | Yes |
| Blog hub | empty | H1 "Latest Articles…" with none published; "Featured Whitepapers" offering 3 documents that do not exist | Yes, worse than the audit noted |
| Free-tools hub keyword | calculator keyword | `navigation.ts` keyword "software development cost calculator UK" | Yes (planning field only; rendered titles were already distinct) |
| Legal entity / reviewer | empty | `ORG_FACTS` all `null`, `REVIEWER = null` | Yes |
| Build / lint | n/a | build passes; lint 0 errors, 9 warnings | n/a |

## 2. What was changed

| Area | Change |
|---|---|
| **Technologies pillar** | New indexable `/technologies` page (`app/technologies/page.jsx` + `content.ts`) replaces the placeholder. It covers stack selection criteria, all 7 technology child pages, architecture patterns, a decision table, integration and security points, related guides, tools and templates, an FAQ, and CollectionPage, ItemList, Breadcrumb and FAQPage JSON-LD. Navigation status changed to `live`, so it now appears in the sitemap. |
| **Industries pillar** | `/industries` rebuilt (`app/industries/page.jsx` + `content.ts`). Each of the 8 sectors has its own challenge, suitable software, use cases and related services, solutions and case studies, and links to its child page. Removed the unverified HIPAA/SOC 2 wording and two sectors that have no page. New title and description, `CollectionPage` + `ItemList` + FAQPage JSON-LD. |
| **Glossary** | New indexable `/resources/glossary` with 31 terms in 4 categories. Each term has a definition, why it matters and a link to the page that covers it. A–Z and category navigation are plain anchor links, so no JavaScript is needed. DefinedTermSet JSON-LD. Navigation status changed to `live`. The Resources hub now links to it. |
| **Internal linking** | Added a central `RELATED_LINKS` map in `app/lib/internal-links.ts`, rendered through the existing `FinalCta` `links` row on 40 pages and through the `AiServicePage` template on 5 more. Added contextual links on About, Contact, Locations, Blog and the homepage. In total: **342 links on 54 source pages**, fulfilling **98 audit "Add" recommendations (66 high priority)**. Every target returns 200. |
| **Overlap pairs** | All three pairs kept separate and URLs unchanged. No links added between the two pages of a pair, as the audit's "Hold" requires. See `KEYWORD_INTENT_OVERLAP_REPORT.csv`. |
| **Free-tools overlap** | Hub keyword in `navigation.ts` changed to "free software development tools". |
| **Homepage** | "Latest Insights" replaced by three real, published guides; the planned articles are listed under "Coming soon to the blog (not yet published)" with no links. |
| **Blog hub** | H1 corrected to "AI and Software Development Blog". The fake "Featured Whitepapers" block is replaced by links to all 8 published guides plus the glossary. |
| **Locations hub** | The service and industry bullet lists now link to their pages. New "Across the UK" section covering the four nations, with no offices or local teams claimed. City pages left noindex. |
| **Trust** | `/about` now links to `/industries` and the case studies; `/contact` links to `/about` and the case studies. No company facts were added because none have been supplied. |
| **Editorial dates** | `LAST_REVIEWED` set to 2026-12-03 for the four rebuilt hubs. |

## 3. What was deliberately **not** changed

- No URL was deleted, renamed, merged or redirected.
- No city page was made indexable; `/portfolio` stays hidden from the sitemap.
- No new guides or case studies were written. The 49 approved-but-unpublished guides need authored, fact-checked text (see `MISSING_CONTENT_OPPORTUNITIES.csv`).
- No company number, address, founding date, reviewer, testimonial, award or metric was added.
- No global design or navigation structure was changed.

## 4. Results

| Check | Result |
|---|---|
| `npm run build` | Passes (exit 0) |
| `npm run lint` | 0 errors, 9 warnings, identical to the baseline |
| `npm run test:tools` | 34 passed, 0 failed |
| `scripts/check-pages.mjs` against the new build | All 26 pages pass |
| Indexable + in sitemap | 107 → **109** (`/technologies`, `/resources/glossary`) |
| noindex | 16 → **14** |
| URLs whose status, canonical or robots changed unintentionally | **0** |
| Internal links pointing to a 404 or redirect | **0** |
| Duplicate `<title>` values | **0** |
| Invalid JSON-LD on changed pages | **0** |

Full detail: `TECHNICAL_SEO_VALIDATION.md`, `BEFORE_AFTER_URL_INVENTORY.csv`, `FINAL_IMPLEMENTATION_REPORT.md`.

## 5. Backups

Pre-change copies of substantially rewritten files are in `_backup/` with a `.bak` suffix, so the TypeScript build ignores them. Git history also holds every original file, because nothing was committed.
