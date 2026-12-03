# Technical SEO Validation (3 December 2026)

**Method.** I built the site in production mode (`next build`) and ran it locally (`next start`). A script crawled 161 paths (every URL in the audit inventory, every sitemap URL, plus `/technologies`, `/resources/glossary`, `/services/ai-chatbots`, `/solutions/saas-platform` and `/about-us`), once **before** any change and once **after** the final change. The live site was not touched or re-crawled.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Titles and meta descriptions | ✅ Unique. **0 duplicate titles** across 123 pages that return 200. New titles: `/technologies` "Software Development Technologies & Tech Stack \| ClickMasters" (59 chars), `/industries` "Industry Software Development & AI Solutions \| ClickMasters" (59), `/resources/glossary` "Software & AI Glossary: Key Terms Explained \| ClickMasters" (57). | `BEFORE_AFTER_URL_INVENTORY.csv` |
| 2 | H1 uniqueness | ✅ Every 200 page has exactly **one H1**, before and after. | crawl `h1` count |
| 3 | Heading hierarchy | ✅ New pages use H1 → H2 (sections) → H3 (cards). The homepage's "Coming soon" label is an H3 under the section H2. | source review |
| 4 | Canonicals | ✅ **0 mismatches.** Every indexable page's canonical points to itself. The new pages use `detailPageMetadata` / `pageMetadata`, the same helpers as the rest of the site. | crawl |
| 5 | Robots directives | ✅ Only two changes, both intended: `/technologies` and `/resources/glossary` went from `noindex, follow` to `index, follow`. 14 noindex pages remain, all unchanged: 12 city pages, `/services/ai-chatbots` and `/portfolio`. No conflicting directives. | crawl diff |
| 6 | XML sitemap | ✅ 107 → **109** URLs (the two pages above added automatically). No noindex or redirecting URL appears in it. | `/sitemap.xml` |
| 7 | robots.txt | ✅ Unchanged: `Disallow: /api/`, sitemap declared. | `/robots.txt` |
| 8 | Breadcrumbs | ✅ Visible breadcrumbs plus BreadcrumbList JSON-LD on all three new or rebuilt hubs, with exactly one BreadcrumbList per page (hero breadcrumbs use `schema={false}` where the page JSON-LD already contains one). | JSON-LD parse |
| 9 | Structured data | ✅ All JSON-LD blocks on changed pages parse as valid JSON. Types: `/technologies` CollectionPage, BreadcrumbList, ItemList, FAQPage; `/industries` CollectionPage, ItemList, BreadcrumbList, FAQPage; `/resources/glossary` DefinedTermSet, BreadcrumbList. FAQPage text is built from the same array the page renders. Not run through Google's Rich Results Test (needs a public URL). | JSON-LD parse |
| 10 | Internal links | ✅ **0 links to 404 or redirecting URLs** across all crawled pages. 342 links added on 54 source pages; every target returns 200. | `INTERNAL_LINKING_CHANGES.csv` |
| 11 | Broken links / missing routes | ✅ No existing route removed. `app/technologies/page.tsx` was replaced by `page.jsx` at the same URL. The 36 URLs returning 404 are the audit's PROPOSED pages, unchanged from the baseline. | crawl |
| 12 | Redirects | ✅ Unchanged: `/about-us` → `/about`, `/solutions/saas-platform` → `/services/mvp-saas-development`, plus all `next.config.ts` rules. | crawl diff |
| 13 | Mobile responsiveness | ⚠️ **Not visually tested in a browser.** New pages reuse the existing responsive components (`ServiceHero`, `IconCardGrid`, `ComparisonTable` with horizontal scroll, `FaqSection`, `FinalCta`) and Tailwind breakpoints, so they should behave like existing pages. Recommend a manual check at 375 px and 768 px. | source review |
| 14 | Image alt text | ✅ The only new image (`/industries` hero) is decorative, so `alt=""` and the sector list carries the meaning. Icons are `aria-hidden`. No existing alt text changed. | rendered HTML |
| 15 | Build, lint, types, tests | ✅ `npm run build` exit 0; `npm run lint` 0 errors / 9 warnings (identical to the baseline; all 9 are in untouched files); `tsc --noEmit` exit 0; `npm run test:tools` 34 passed / 0 failed; `scripts/check-pages.mjs` all 26 pages pass against the new build. | see below |

## Downloads and tools (Phase 7E)

All 14 template download files and both PDFs return HTTP 200 with non-empty bodies. The 10 free tools return 200 and their calculation tests (`npm run test:tools`) pass. No download or tool links were added or changed.

## Notes on test runs

- `npm run check:pages` defaults to `http://localhost:3000`, where another server was already running (probably `next dev`). Against that server, 9 pages failed **only** the 1-second response-time limit, which reflects dev-mode speed, not this change. Run against the production build on port 3456, all pages passed in 0.02–0.11 s.
- During the work, one build failed because TypeScript checked the backup copies in `_backup/`. The backups were renamed to `.bak` and every later build passed. Nothing in `app/` was affected.
