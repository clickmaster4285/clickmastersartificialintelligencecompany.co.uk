# SEO Metadata

| Field | Value | Source |
|---|---|---|
| H1 | Custom Software vs Off-the-Shelf Software: Which Is Right for Your Business? | entries.ts H73 `title` (one H1 only) |
| SEO title | Custom Software vs Off-the-Shelf Software: 2026 UK Guide | H73 `seoTitle` → rendered `<title>` adds " \| ClickMasters" (71 chars). Previous value was 91 chars rendered. |
| Meta description | Custom software vs off-the-shelf software compared: costs, total cost of ownership, integration, security and scalability, with a checklist for UK businesses. (158 chars) | H73 `description` |
| Canonical | https://clickmastersartificialintelligencecompany.co.uk/resources/guides/custom-software-vs-off-the-shelf-software | `detailPageMetadata` (self-referencing) |
| Open Graph / Twitter | og:title, og:description, og:url from the same fields | `detailPageMetadata` |
| Robots | index, follow once the article is complete (intro + every section has text, which is now true) | `generateMetadata` + `isGuideArticleComplete` |
| Article schema | `caseStudyJsonLd` (Article + BreadcrumbList) with datePublished 2026-12-03 / dateModified 2026-12-03 | existing page logic, emitted once complete |
| FAQPage schema | 10 questions, emitted automatically (published + answers present) | existing page logic |
| Breadcrumbs | Home › Resources › Guides › Custom Software vs Off-the-Shelf Software | existing |
| Sitemap | Included automatically (published + complete) | `app/sitemap.ts` |
| Dates | Published / updated 3 December 2026: these were already set on H73 before this work and were not invented here | entries.ts |
| Author | None shown (no author data exists; none invented) | - |
| Images | Hero uses the existing blog card image `/assets/Blogs/custom-software-vs-off-the-shelf-software.webp` (WebP, 1200×750, next/image, `priority`), alt: "Team gathered around a laptop in a bright office, weighing up a software decision together" | blog/guide card data |

**Primary keyword:** custom software vs off-the-shelf software.
**Search intent definition:** a decision-maker comparing two procurement routes before committing budget; they want trade-offs, costs, risks and a way to decide, not a sales pitch.
No search volumes, difficulty, CPC or ranking data were used or invented.
