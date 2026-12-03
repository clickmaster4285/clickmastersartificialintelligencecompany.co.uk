# Files Modified: Blog Hub (3 December 2026)

Nothing was committed, pushed, published or deployed. Backups are in `_backup/*.bak`.

| File | Type | Change |
|---|---|---|
| `app/resources/blog/page.jsx` | Rewritten | Editorial hero with visible breadcrumb and topic panel; Featured Insights; Explore by Topic; Latest Articles with search and filter; From Research to a Project; existing "Articles In Preparation", email notify and CTA kept (restyled); ItemList added to the JSON-LD |
| `app/resources/blog/content.ts` | New | Categories (map existing guide clusters), featured slugs, article list derived from published guides, calculated reading time, hero and bridge copy |
| `app/resources/blog/BlogExplorer.jsx` | New | Client component: accessible search, category filter, live result count, empty state |
| `app/lib/seo-pages.ts` | Edited | `blog` title and description |
| `app/config/editorial.ts` | Edited | `LAST_REVIEWED["/resources/blog"] = "2026-12-03"` |

**Not changed:** navigation, header, footer, sitemap logic, guides data, guide pages, `/resources`, `app/lib/blog-topics.ts`, and every other route. `app/lib/internal-links.ts` was backed up as a precaution but not edited.

**New folder:** `blog-hub-seo-implementation-2026/` (8 deliverables and `_backup/`).
