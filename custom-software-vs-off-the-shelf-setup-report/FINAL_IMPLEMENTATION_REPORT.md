# Final Implementation Report: Custom Software vs Off-the-Shelf Software (setup only)

**Date:** 3 December 2026 · **Status:** DRAFT, structure only. Not published, not committed, pushed or deployed. No article copy was written.

## Result
- **Article URL:** `/resources/guides/custom-software-vs-off-the-shelf-software`. This follows the existing convention, because all blog articles are guides; see `ARTICLE_ROUTE.md`.
- **Inventory entry:** H73, retargeted from the planned, never-published "Build vs Buy Software" (B17 was already merged into it), so the site will not have two competing articles.
- **Category:** Software Development.
- **Preview:** under `next dev` at http://localhost:3000/resources/guides/custom-software-vs-off-the-shelf-software. Production returns 404 until published.

## What was built
- **Draft status** in the existing guide system: never listed and noindex, and preview-only in development.
- **Page structure** with all 13 requested blocks, and 9 clearly labelled placeholders for the writing phase (`ARTICLE_STRUCTURE.md`).
- **SEO fields** prepared: canonical, Open Graph, robots, breadcrumb, and Article and FAQ schema, both gated on publication (`SEO_CONFIGURATION.md`).
- **Links:** related services (4 verified routes), related resources, and automatic related articles (`INTERNAL_LINK_DESTINATIONS.md`).

## Test results (all actually run)
| Check | Result |
|---|---|
| `npm run build` | ✅ exit 0; `[slug]` generates the same 8 published paths |
| `npm run lint` | ✅ 0 errors, 9 warnings (unchanged baseline) |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npm run test:tools` | ✅ 34 pass, 0 fail |
| Draft URL, production | ✅ 404 |
| Draft URL, `next dev` | ✅ 200: 1 H1, `noindex, nofollow`, self canonical, draft banner, 9 placeholders, no Article/FAQ JSON-LD, no date, no author |
| Blog hub / guides hub / sitemap | ✅ draft not listed; HTML identical to before |
| Existing 8 guide pages | ✅ main HTML, head and JSON-LD identical to before |
| Link destinations | ✅ all 200 except the planned budget guide, which stays hidden |
| Layout (headless Chrome, 1366 px and 375 px) | ✅ no horizontal overflow; screenshot reviewed |

## Before publishing (content phase)
1. Write the intro, the 7 sections, FAQs and the audience line; place 3–4 contextual links.
2. Consider a shorter `seoTitle` (the current one renders at 91 characters).
3. Optionally add a card image (same process as the other 8 articles).
4. Set H73 `status: "published"` with real `published` and `updated` dates. Blog, sitemap, schema and related links then update automatically.

**Note:** the first request to the dev server after the change returned a stale 404 until it recompiled. If the preview shows "Page Not Found", reload once.

## Update 2: listed on the blog hub (owner request, 3 December 2026)
The owner asked for the article to appear on the blog hub as a card like the others, with today's date and a reading time, and to open when clicked.

| Item | Now |
|---|---|
| Status | H73 `published`, dated **3 December 2026** (published and updated) |
| Blog hub card | First in Latest Articles (newest first), Software Development pill, image, "3 December 2026", "8 min read". Topic counts: Software Development 4, total 9. |
| Card image | `public/assets/Blogs/custom-software-vs-off-the-shelf-software.webp`, a team around a laptop (Vitaly Gariev, Unsplash License, `yd_RKGH_RH4`) |
| Reading time | **8 min is an estimate** (`estimatedReadingMinutes` in `articles.ts`), because no text exists yet. It is replaced automatically by the calculated time once the article is written. |
| Click | Opens `/resources/guides/custom-software-vs-off-the-shelf-software` (200 in production; verified by a real click in headless Chrome) |
| What visitors see | Hero, title, date, a short "This article is being written" note with a link to custom software development, related services, related resources and related articles. **No placeholder boxes in production**; they show only under `next dev`. |
| SEO safeguards while the text is missing (automatic via `isGuideArticleComplete`) | `noindex, follow`; not in `sitemap.xml` (still 109 URLs); no Article/FAQ JSON-LD; left out of the blog and guides ItemList schema. All lift automatically once the intro and every section have text. |
| Also now visible | Guides hub listing; the "Related guides" link on the SRS guide |

**Before deploying:** this page is a stub. Deploying now would put a visible but noindexed "being written" page on the live site. Write the content (next command) first, or accept the stub.

**Re-tested:**
- Build (9 guide paths), lint (0 errors), `tsc`, `test:tools` (34/34) and `check-pages` all pass.
- Production checks are listed in the table above.

Extra files changed: `app/resources/blog/content.ts`, `app/resources/blog/page.jsx` (ItemList filter), `app/sitemap.ts`, `app/resources/guides/page.jsx` (ItemList filter), plus the new image. Backups are in `_backup/`.
