# Blog Hub Audit: `/resources/blog` (before changes, 3 December 2026)

## What existed
| Area | Finding |
|---|---|
| Route | `app/resources/blog/page.jsx` (190 lines, server component). **No nested routes**: there is no `/resources/blog/[slug]` and there are no blog posts. |
| Editorial content | The only published editorial content on the site is **8 guides** under `/resources/guides/<slug>` (one per guide cluster, all published 2 December 2026), from `app/resources/guides/_data/entries.ts` and `articles.ts`. The inventory holds 49 more approved guides with status `planned`. |
| Page sections | Hero with H1 "AI and Software Development Blog", decorative image, and "Articles In Preparation" (6 topics from `app/lib/blog-topics.ts`, unlinked); email "Notify me"; a dark list of the 8 published guides; CTA. |
| SEO | Title "AI & Software Development Blog"; CollectionPage + BreadcrumbList JSON-LD via `jsonLdFor("blog")`; canonical self-referencing; indexable; in the sitemap (weekly). |
| Navigation | Resources mega menu and footer link to the blog (`navigation.ts`, status `live`). `/resources` describes the blog as "preparing". |
| Components | `ServicePageUI` (`WRAP`, `SectionHeading`, `IconTile`), the icon sprite, `JsonLd`. Guides have **no images**; they use cluster icons. |

## What worked
- Accurate since the previous fix: no fake posts or whitepapers; planned topics clearly unlinked.
- Correct canonical, robots, sitemap and breadcrumb schema.

## What was incomplete or missing
- No visible breadcrumb; no featured content; no topic navigation; no search or filter.
- Article listing gave only the title and description: no category, type, date or reading time.
- ItemList schema missing, although the page is a collection of real items.
- No bridge from informational reading to the relevant service pages.
- Styling (plain `max-w-6xl`, `bg-gray-50`, square buttons) did not match the newer pages (`WRAP`, rounded cards, `SectionHeading`).
- Meta description promised "agile delivery, security and GDPR compliance" articles that do not exist.

## Duplication risk
- `/resources/guides` ("Software Development & AI Guides") lists the same 8 items. **Decision:** the blog is the editorial discovery layer (topics, featured, search) and the guides hub is the reference library. Their titles, H1s and intent are kept distinct; no content is copied (both read the same data source).

## Constraints that shaped the build
- 8 published articles, 1–3 per topic, so only 4 categories have content. Proposed categories with no articles (AI agents, ERP/CRM, comparisons and others) were not created.
- No authors are recorded (`REVIEWER = null`), so no author is shown. Dates come from the data. Reading time is calculated from the published text (200 words per minute).
- No guide images exist, so cards are typographic. No stock images were attached to articles as if they were article images.
