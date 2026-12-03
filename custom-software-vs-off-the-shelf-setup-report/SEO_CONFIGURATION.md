# SEO Configuration

| Field | Value | Where |
|---|---|---|
| Title (H1) | Custom Software vs Off-the-Shelf Software: Which Is Right for Your Business? | H73 `title` |
| SEO title | Same as the H1. Rendered `<title>` adds " \| ClickMasters" (91 characters, so likely truncated in search results; a shorter `seoTitle` such as "Custom Software vs Off-the-Shelf: Which Is Right?" is recommended before publishing) | H73 `seoTitle` |
| Meta description | Compare custom software and off-the-shelf solutions to understand the differences in cost, flexibility, scalability and business suitability. (145 characters) | H73 `description` |
| Primary keyword | custom software vs off-the-shelf software (planning only; no volume researched) | H73 `primaryKeyword` (new optional field) |
| Search intent | Commercial investigation / buying decision | H73 `searchIntent` (new optional field) |
| Category | Software Development (guide cluster `custom-software` → blog category "Software Development") | H73 `cluster` (changed from `business-technology`) |
| Canonical | `https://clickmastersartificialintelligencecompany.co.uk/resources/guides/custom-software-vs-off-the-shelf-software` (self-referencing; verified in draft preview) | `detailPageMetadata` |
| Open Graph / Twitter | og:title, og:description and og:url from the same fields (verified) | `detailPageMetadata` |
| Robots | **Draft:** `noindex, nofollow`, and the `<title>` is prefixed "[Draft]". **Published:** `index, follow` (shared default). | `generateMetadata` |
| Breadcrumbs | Visible; BreadcrumbList JSON-LD is emitted with the Article schema when published | existing |
| Article schema | `Article` JSON-LD (`caseStudyJsonLd`) **only when published**; not emitted for the draft (verified: only Organization + WebSite) | `page.jsx` |
| FAQPage schema | Only when published **and** `faqs` has answers | `page.jsx` |
| Sitemap | Added automatically when published (`app/sitemap.ts` reads `PUBLISHED_GUIDES`); draft absent (verified: sitemap byte-identical) | existing |
| Blog hub / guides hub | Listed automatically when published (both read `PUBLISHED_GUIDES`); draft absent (verified) | existing |
| Author / dates | None. `REVIEWER` is null, and the draft has no `published` date, so no date is shown. | - |

**Overlap note:** `/services/custom-software-development` has a commercial comparison section and `/services/softwaredevelopment` has a build-vs-buy table. When writing, keep this article informational and decision-focused, and link to those pages rather than repeating their tables.
