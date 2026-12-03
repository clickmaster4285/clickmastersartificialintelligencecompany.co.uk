# Final Implementation Report: Blog Hub `/resources/blog`

**Date:** 3 December 2026 · **Status:** implemented in the working tree, verified on a local production build. **Not committed, pushed or deployed.**

## Existing content (kept)
- 8 published guides (`/resources/guides/<slug>`, published 2 December 2026). These are the only real articles on the site and are now the blog's article source.
- The "Articles In Preparation" list (6 unlinked topics), email notify, CTA and hero image, all kept and restyled.

## Actual published articles shown
How to Build a RAG Application · How to Write a Software Requirements Specification (SRS) · REST API Design Guide · How to Publish an App on the App Store and Google Play · How to Build a SaaS MVP · PostgreSQL Database Design Guide · Monolith vs Microservices · How to Prepare Your Business for AI Adoption. All return 200.

## New functionality
- **Search:** keyword search over title, excerpt, topic and type; multi-word; accent-insensitive.
- **Topic filter:** 4 categories with real counts; combines with search.
- **Results:** live result count for screen readers; empty state with a reset button.
- **No JavaScript needed to read:** the full list is server-rendered, so it works and is crawlable without JavaScript.
- **Automatic updates:** publishing a guide adds it to the blog automatically; empty categories hide themselves.

## New design improvements
- Editorial hero with visible breadcrumb and a "Browse by topic" panel.
- Featured Insights (1 large dark card + 2 cards).
- Topic sections.
- Article cards with category, type, date and calculated reading time.
- A dark "From Research to a Project" band linking 12 service pages by topic.
- Uses the site's `WRAP`, `SectionHeading`, icon tiles, purple palette and Garamond headings. Header and footer are untouched.

## SEO
- **Title:** "Software, AI & Business Technology Blog \| ClickMasters".
- **H1:** "Software Development, AI and Business Technology Insights".
- **Description:** new; it no longer promises articles that don't exist.
- **Schema:** CollectionPage + ItemList (8) + BreadcrumbList. No Article schema on the hub.
- **Unchanged:** canonical, robots and sitemap.

## Planned future articles (not published, no routes created)
These are the 4 Software Development roadmap articles, each mapped to an existing approved inventory entry:

| Roadmap article | Inventory entry |
|---|---|
| Custom vs off-the-shelf | `build-vs-buy-software` (H73) |
| UK software development cost | `how-to-budget-a-software-project` (B20) |
| Software development process | `software-development-life-cycle` (B14) |
| When to invest in custom software | `custom-software-development-guide` (B11) |

Details are in `SOFTWARE_DEVELOPMENT_EDITORIAL_ROADMAP.csv`. To publish one, add its text to `guides/_data/articles.ts` and set `status: "published"`; it then appears on the blog.

## Verified routes
All 8 article URLs and all 12 service and support links from the page return 200. A site crawl of 161 URLs found 0 broken links and 0 duplicate titles. The only change outside the page body is this page's title.

## Test results (all actually run)
| Command / test | Result |
|---|---|
| `npm run build` | ✅ exit 0 (`/resources/blog` static) |
| `npm run lint` | ✅ 0 errors, 9 warnings (unchanged baseline, untouched files) |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npm run test:tools` | ✅ 34 pass, 0 fail |
| `scripts/check-pages.mjs` | ✅ all pages passed |
| Headless Chrome: search, filters, combined, empty state, reset | ✅ all correct (see `TECHNICAL_SEO_VALIDATION.md`) |
| Horizontal overflow at 375 px and 768 px | ✅ none |
| Console errors | ✅ none |

## Unresolved issues and recommendations
1. **Blog and guides hub overlap.** Both list the same 8 items. Their intent, titles and H1s are now distinct, but if the owner wants a single hub, decide which one to consolidate (no change made).
2. **`/resources` still labels the blog "preparing".** The blog now shows 8 published articles, so this wording on `/resources` should be updated. It was not changed here because it is a separate page.
3. **No back-links from guides to the hub.** Published guides link to `/resources/guides`, not the blog. Optional.
4. **No authors.** No authors are recorded, so none are shown; add a reviewer (`REVIEWER`) when one is available. Article images were added in Update 2 below.
5. **Categories will need splitting.** Split them, and only then consider category routes, once sub-topics reach about 3 published articles each.
6. **Checks not done.** No Lighthouse/Core Web Vitals run, no manual keyboard pass, and no Rich Results Test.
7. **Navigation keyword field.** `navigation.ts` still has the planning keyword "AI software development blog" for the menu item. It is harmless and not rendered, so it was left unchanged rather than editing global navigation.

## Update 2: images and Latest Articles design (requested by the owner)
Each of the 8 articles now has a colourful, topic-matched photo shown in the Featured, Topic and Latest Articles sections. All photos were downloaded from Unsplash's official download links under the free **Unsplash License** (not Unsplash+), resized to 1200×750 WebP and stored locally.

| Article | Photo | Credit |
|---|---|---|
| How to Build a RAG Application | Iridescent geometric AI illustration | Google DeepMind (`_wG-sQ40_H4`) |
| How to Prepare Your Business for AI Adoption | Orange/pink abstract AI artwork | Google DeepMind (`pLh_n9pnRhw`) |
| Software Requirements Specification | Writing on colourful sticky notes | Vitaly Gariev (`PAYitTwkMwQ`) |
| REST API Design Guide | Colourful code on a laptop | Vishnu Kalanad (`evzHeMgbKOg`) |
| How to Publish an App | Phone with colourful app icons | Georgiy Lyamin (`aV1aWHIWtY0`) |
| How to Build a SaaS MVP | Founder at laptop, chalkboard of sketches | Vitaly Gariev (`Q3xWisdE54Q`) |
| PostgreSQL Database Design | Abstract purple/green 3D blocks | Google DeepMind (`D_YZmKGSyic`) |
| Monolith vs Microservices | Colourful building bricks | Declan Sun (`-YFh5WKV6ao`) |

The images are illustrative and are not client work. Attribution is not required by the licence; the credits are recorded in `content.ts`.

**Re-tested after the update:**
- Build, lint (0 errors, 9 warnings unchanged) and the TypeScript check pass.
- `check-pages`: all pages pass.
- Headless Chrome: search and filter results are identical to before; 20 images in the page body, 0 broken; no overflow at 375 px or 768 px; no console errors.
- Every card image has descriptive alt text. Topic-list thumbnails use `alt=""` because the article title sits right next to them.
