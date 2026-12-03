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

## Update 2: article images and Latest Articles redesign (3 December 2026)
| File | Change |
|---|---|
| `public/assets/Blogs/<article-slug>.webp` (8 new) | One colourful topic image per published article, 1200×750 WebP, 25–90 KB each |
| `app/resources/blog/accents.js` | New: colour accent per category (purple, pink, amber, teal), shared by page and explorer |
| `app/resources/blog/content.ts` | Image map with alt text and photographer credit; `image` field on each article |
| `app/resources/blog/BlogExplorer.jsx` | Cards redesigned: image with hover zoom, category pill, reading-time badge, colour bar, serif title, "Read" button; coloured filter dots; rounded search |
| `app/resources/blog/page.jsx` | Featured lead card uses its image as background; side cards and topic lists get thumbnails; topic cards get colour bars; Latest Articles section gets a soft colourful gradient background and article count badge |

## Update 3: homepage guide cards (3 December 2026, requested by the owner)
| File | Change |
|---|---|
| `app/Components/BlogPreview.jsx` | The homepage "Practical AI and Software Development Guides" cards now use the same article data as the blog (image, category, type, reading time) in the same card style. Same 3 guides; the "coming soon" list and links are unchanged. Backup: `_backup/app_Components_BlogPreview.jsx.bak`. |
