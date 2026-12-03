# Technical SEO Validation (3 Dec 2026)

All results below were actually run. "Built HTML" = `.next/server/app/resources/guides/custom-software-vs-off-the-shelf-software.html` from the production build of 11:26–11:27, which includes every change in this report.

| Check | Result | How |
|---|---|---|
| Production build (`npm run build`) | Pass (220 pages). **Run by the parallel session ukk-e7** after its blog/guides refactor. I did not rebuild, to avoid overwriting `.next` while that session was validating. Earlier, my own build attempt failed only because that refactor was half-finished (`app/resources/blog/page.jsx`: missing `./accents`, `./BlogExplorer`), which was unrelated to this guide | build output + artefact timestamps |
| ESLint (whole project) | 0 errors, 9 warnings (pre-existing baseline, none in changed files) | `npx eslint` |
| ESLint (changed files) | Clean | `npx eslint app/resources/guides app/Components/LibraryMarkdown.jsx app/lib/internal-links.ts scripts/build-guide-pdf.mjs` |
| TypeScript | Clean | `npx tsc --noEmit` |
| `<title>` | Custom Software vs Off-the-Shelf Software: 2026 UK Guide \| ClickMasters | built HTML |
| Meta description | Present, 158 chars, unique | built HTML |
| H1 | Exactly 1 | built HTML |
| H2 / H3 | 19 H2 (13 sections, download box, FAQ, related services, related resources, more guides, CTA) / 26 H3 (section sub-headings + cards) | built HTML |
| Canonical | https://clickmastersartificialintelligencecompany.co.uk/resources/guides/custom-software-vs-off-the-shelf-software | built HTML |
| Robots | `index, follow` (draft/incomplete noindex removed automatically now the text is complete) | built HTML |
| Open Graph | og:title, og:type, og:url present; og:url = canonical | built HTML |
| JSON-LD | Organization, WebSite, Article, BreadcrumbList, FAQPage: each once, all parse as JSON, no duplicates | built HTML |
| Draft / placeholder leftovers | 0 placeholder boxes, no "being written" notice, no draft banner | built HTML |
| Route | 200 | `curl localhost:3000` |
| Internal link targets | 200: /services/softwaredevelopment, /services/custom-software-development, /services/web-application-development, /services/mvp-saas-development, /resources/free-tools/software-development-cost-calculator, /resources/guides/software-requirements-specification-guide, /resources/guides/monolith-vs-microservices, /resources/case-studies/replace-spreadsheets-with-software, /contact | `curl` |
| Unpublished link | /resources/guides/how-to-budget-a-software-project (planned) is hidden automatically, so there is no broken link | existing `isLive` filter |
| PDF download | 200, `application/pdf`, 410 KB; 3 download controls with `download` attribute | `curl` + built HTML |
| Sitemap | Guide URL present once in /sitemap.xml | `curl` |
| Pillar inbound link | /services/softwaredevelopment links to the guide | `curl` |
| Mobile review | Headless Chrome at 390 px: hero, buttons, image and collapsible TOC stack correctly; tables scroll horizontally inside their own container (`overflow-x-auto`, min-width 560 px). Headless Chrome renders at about 500 px and crops, so the right edge looks clipped; an untouched guide shows the same crop. **Check once on a real phone.** | screenshots |
| Desktop review | 1440 px: hero with image, sticky TOC with short labels and PDF link, body, callouts | screenshot |
| Images | Hero image: existing WebP, next/image, `priority`, `sizes`, descriptive alt | built HTML |
| External links | NCSC and GOV.UK verified 200; ICO returns 403 to bots (verify manually) | web fetch |

Not run: Lighthouse, external schema validator (Rich Results Test needs the public URL), real-device testing.
