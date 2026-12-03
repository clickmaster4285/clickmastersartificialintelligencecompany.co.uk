# Pending Approvals and Owner Input

These items were **not** implemented because they need evidence or a business decision I cannot supply. Each lists what is needed and the exact change to make once it is provided.

## A. Decisions that need Google Search Console evidence

| # | Item | Why it is pending | What to do once approved |
|---|---|---|---|
| A1 | `/services/ai-development` vs `/services/aiservices` | The two pages may compete for "AI services/development UK". Titles and H1s already differ. Merging or redirecting without query data could lose rankings. | Export 3 months of Search Console queries for both URLs. If both rank for the same queries, pick one owner and 301 the other via `next.config.ts` `redirects()`, then update `navigation.ts` (the AI Services column heading links to `/services/aiservices`). |
| A2 | `/services/custom-software-development` vs `/services/softwaredevelopment` | **RESOLVED 3 Dec 2026** by the owner's pillar brief: both pages kept; `softwaredevelopment` is the parent pillar ("software development services UK"), the child owns custom/bespoke intent and links back. See `software-development-pillar-improvement-2026/`. | Monitor both URLs in Search Console. |
| A3 | `/services/enterprise-cloud` vs `/services/cloud-devops` (and `/technologies/aws-cloud`) | Overlapping cloud intent. | As A1. |
| A4 | Links between the two pages of each pair | The audit marks them "Hold: pending consolidation decision". I added none. | After A1–A3, add the child → overview links to `RELATED_LINKS` in `app/lib/internal-links.ts` (the pairs are listed in the comment above it). |
| A5 | Re-run the cannibalisation check (roadmap R27) | Needs Search Console data. | Repeat in 60–90 days. |

## B. Company facts (trust signals)

Nothing below was invented. Fill in the fields and the pages and JSON-LD will use them automatically.

| # | Field | File | Status |
|---|---|---|---|
| B1 | Registered legal name | `app/lib/site.ts` → `ORG_FACTS.legalName` | `null` |
| B2 | Companies House number | `ORG_FACTS.companyNumber` | `null` |
| B3 | Founding date | `ORG_FACTS.foundingDate` | `null` |
| B4 | Registered / trading address | `ORG_FACTS.address` | `null` (no office is claimed anywhere) |
| B5 | Named content reviewer (real person, job title, profile URL) | `app/config/editorial.ts` → `REVIEWER` | `null` |
| B6 | Google Business Profile / Companies House links | `SOCIAL_LINKS` in `app/lib/site.ts` | not supplied |
| B7 | `/portfolio` | Hidden from the sitemap, set to "planned" in the footer | Verify every claim on the page, then set it to live and remove it from `HIDDEN` in `app/sitemap.ts` |

## C. Content that needs to be written and fact-checked

| # | Item | Notes |
|---|---|---|
| C1 | 49 approved guides (`app/resources/guides/_data/entries.ts`, status `planned`) | Highest priority: AI development cost UK, how to build AI agents, legacy modernisation, ERP implementation, build vs buy, custom software development guide. Publish by adding text to `articles.ts` and setting status `published`; the sitemap, hub and related links update automatically. |
| C2 | 72 planned case studies | Keep them illustrative unless a real client gives written permission. Never add invented results. |
| C3 | Blog articles | 6 topics are listed as "in preparation" (`app/lib/blog-topics.ts`). Publish at `/resources/blog/<slug>`, then set `href` in `BlogPreview.jsx`. |
| C4 | `/services/ai-chatbots` | Still a noindex placeholder linked from the menu (`inMenu: false`). Build it or remove the nav entry. |

## D. Navigation decisions

| # | Item | Recommendation |
|---|---|---|
| D1 | 12 city placeholder pages in the Locations menu (roadmap R24) | Keep them noindex. Consider removing them from the main menu, since they are thin. Build a city page only if you have genuinely local evidence (clients, events, staff). |
| D2 | Removing two sectors from `/industries` (Energy & Utilities, Public Sector) | Removed because neither has a page and the old copy made unverified claims. The new FAQ says the same approach applies to other sectors. Approve, or ask for pages to be built. |

## E. Medium-priority audit links not added

26 audit "Add" recommendations (almost all **medium** priority links from service pillars to individual templates and tools, plus 4 sibling links between AI template pages) are listed as `NOT ADDED (pending)` in `INTERNAL_LINKING_CHANGES.csv`. They were held back to keep each page to seven related links or fewer. Approve and add any that matter via `RELATED_LINKS` in `app/lib/internal-links.ts`.
