# Technical SEO Validation: Software Development Pillar (3 December 2026)

Method: `next build` and `next start` on a local production build, then a crawl of 161 URLs (the audit inventory plus the sitemap), compared with the crawl taken just before these changes.

| Check | Result |
|---|---|
| Unique title | ✅ "Software Development Services UK \| ClickMasters" (unchanged; 0 duplicate titles site-wide) |
| Meta description | ✅ New, unique, 156 characters |
| One H1 | ✅ Exactly 1: "Software Development Services for UK Businesses, From First Idea to Long-Term Support" |
| H2/H3 hierarchy | ✅ 12 H2s in logical order (scoping call, basics, services, build vs buy, **enterprise (new)**, industries, process, technologies, security, outcomes, FAQ, CTA); cards are H3 |
| Canonical | ✅ `https://clickmastersartificialintelligencecompany.co.uk/services/softwaredevelopment` (unchanged) |
| Robots | ✅ `index, follow`. No noindex introduced anywhere; site-wide counts unchanged (109 indexable, 14 noindex). |
| Sitemap | ✅ Included (109 URLs, unchanged) |
| Breadcrumbs | ✅ Parent: Home › Services › Software Development. The 4 children now show Home › Services › Software Development › <child> (microservices already did). Each page has exactly **1** BreadcrumbList. |
| Structured data | ✅ WebPage + BreadcrumbList + Service (catalogue of 7 services, all described on the page) + FAQPage (12 questions, each confirmed present in the visible HTML). All blocks parse as valid JSON. Not run through Google's Rich Results Test (needs a public URL). |
| Parent → child links (in `<main>`) | ✅ All 5 children |
| Child → parent links (in `<main>`, not just the header menu) | ✅ All 5 children |
| Broken links | ✅ 0 internal links to non-200 pages site-wide; all 50 implemented links checked against the build |
| Status / canonical / title changes on other URLs | ✅ None. The only rendered changes are content and breadcrumbs. |
| Image alt text | ✅ 22 images in `<main>`, 0 missing `alt` |
| Performance | ✅ `check-pages.mjs` against the production build: all 26 pages pass (status, >200 words, H1, response under 1 s). No new images or client-side JavaScript added; the new sections are server-rendered. |
| Mobile responsiveness | ⚠️ **Not visually tested in a browser.** New sections use the same Tailwind grid patterns as the rest of the page (1 column on mobile, 2–3 on larger screens; the nav strip wraps). Recommend a manual check at 375 px. |
| Build | ✅ `npm run build` exit 0 |
| ESLint | ✅ `npm run lint`: 0 errors, 9 warnings (same 9 as before, all in untouched files) |
| TypeScript | ✅ `npx tsc --noEmit` exit 0 |
| Tool tests | ✅ `npm run test:tools`: 34 passed, 0 failed |
