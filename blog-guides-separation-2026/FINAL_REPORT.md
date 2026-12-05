# Blog and Guides Separation — Final Report (3 December 2026)

Nothing was committed, pushed or deployed. Backups of every modified file are in `_backup/` (`.bak`).

## 1. Files inspected
- `app/resources/blog/page.jsx`, `content.ts`, `BlogExplorer.jsx`, `accents.js`
- `app/resources/guides/page.jsx`, `[slug]/page.jsx`, `_data/entries.ts`, `_data/articles.ts`
- `app/Components/BlogPreview.jsx`, `Navbar.jsx`, `ServicePageSections.jsx`, `icons.tsx`
- `app/config/navigation.ts`, `app/lib/seo-pages.ts`, `app/lib/site.ts`, `app/lib/blog-topics.ts`
- `app/resources/content.ts`, `app/sitemap.ts`

## 2. Files created
| File | Purpose |
|---|---|
| `app/lib/content-cards.ts` | Content type system: `ContentType = "blog" \| "guide"`, `ContentCard`, `ContentCategory`, `formatLongDate` |
| `app/resources/blog/_data/posts.ts` | Blog-only registry: `BLOG_POSTS` (empty), 4 editorial `BLOG_CATEGORIES`, `FEATURED_POSTS`; documents how to add the first post |
| `app/resources/guides/_data/cards.ts` | Guide cards (moved from the blog): `GUIDE_CARDS`, `GUIDE_CATEGORIES`, `FEATURED_GUIDES`, `GUIDE_CATEGORY_SECTIONS`, `guideCategoryOf`; reading time calculated from text |
| `app/Components/ContentExplorer.jsx` | Generalised from `blog/BlogExplorer.jsx` (moved): configurable noun, button label, placeholder and empty-state links |
| `app/Components/contentAccents.js` | Moved from `blog/accents.js`; added accents for the blog categories |

## 3. Files modified
| File | Change |
|---|---|
| `app/resources/blog/content.ts` | Rewritten: blog copy only (hero, empty state, guides callout, coverage, service links); no guide data |
| `app/resources/blog/page.jsx` | Rebuilt as a blog-only hub with an honest empty state; featured, latest, search and filters render only when blog posts exist |
| `app/resources/guides/page.jsx` | New H1, UK intro, featured guides, image-card explorer with "Read Guide", labelled blog callout, extra related links, new title and description, empty state |
| `app/resources/guides/[slug]/page.jsx` | Related cards and hero image now come from `GUIDE_CARDS`; heading is "More {category} Guides". The other session's TOC, download and hero-image work is preserved. |
| `app/Components/BlogPreview.jsx` | Homepage guide cards read `GUIDE_CARDS` |
| `app/lib/seo-pages.ts` | Blog title and description no longer imply articles exist |
| `app/config/navigation.ts` | Resources `activePaths` adds `/resources/guides`; "Guides & Whitepapers" renamed "Guides"; Blog and Guides descriptions differentiated; footer gains a Guides link |

## 4. Articles classified as blog
**None.** No published item is editorial commentary. The six `UPCOMING_TOPICS` (for example "How LLMs are reshaping customer experience") are unpublished blog topics. They are listed unlinked under "Articles In Preparation".

## 5. Articles classified as guide (9, all at `/resources/guides/<slug>`)
| Slug | Classification |
|---|---|
| how-to-build-a-rag-application | how-to |
| software-requirements-specification-guide | how-to |
| rest-api-design-guide | technical |
| how-to-publish-an-app | how-to |
| how-to-build-a-saas-mvp | how-to |
| postgresql-database-design | technical |
| monolith-vs-microservices | comparison |
| how-to-prepare-for-ai-adoption | how-to |
| custom-software-vs-off-the-shelf-software | comparison / decision |

## 6. Unclear classifications
- **how-to-prepare-for-ai-adoption:** it is partly strategic, but it is structured as an actionable how-to (readiness steps), so it stays a guide.
- **custom-software-vs-off-the-shelf-software:** decision content, so it is a guide. This change did not write its text. The other session completed it during this work, so it is now indexable, in the sitemap and in the guides ItemList. Its content report is in `custom-software-vs-off-the-shelf-content-report/`.

## 7. Blog hub (`/resources/blog`)
- **Headings:** H1 "Software Development, AI and Business Technology Blog" (one H1).
- **Listing:** zero guide cards and zero links to guide detail pages, verified in production HTML.
- **Hero:** an editorial intro, plus a labelled "Looking for practical guidance?" callout linking `/resources/guides`.
- **Empty state:** "No blog articles have been published yet", with links to the guides and an email notification.
- **Other sections:** "What the Blog Will Cover" (4 editorial themes, each marked "First articles in preparation"); Articles In Preparation; 4 contextual service links; CTA.
- **When posts are added:** featured, latest, search and filters use the same `ContentExplorer` and appear automatically once `BLOG_POSTS` has entries.
- **No new routes:** no `/resources/blog/[slug]` route was created, because it would have no pages. `/resources/blog/how-to-build-a-saas-mvp` returns 404, as before.

## 8. Guides hub (`/resources/guides`)
- **Headings and intro:** H1 "Software Development and AI Guides" and a UK intro.
- **Featured Guides:** 3 image cards showing category, date, reading time and "Read Guide".
- **Topics:** the Topics section is kept. Each topic card now carries the `#<cluster>` anchor that guide pages link to.
- **All Guides (`#all-guides`):** search and category filters across 9 image cards, each with title, description, category, type, date, reading time and "Read Guide".
- **Other sections:** labelled blog callout; Whitepapers (none yet, stated honestly); related links; CTA; empty state if no guides exist.
- **Reading time:** words ÷ 200, calculated from the published text. All 9 guides are complete, so no estimates are shown.

## 9. Navigation changes
- Resources dropdown, desktop and mobile (both read `navigation.ts`):
  - Blog: "Editorial articles on AI trends and business technology"
  - Guides: "Step-by-step software development and AI guides"
- Resources is highlighted on `/resources/guides` (added to `activePaths`). On the guides page the Guides link has `aria-current="page"`.
- Footer: Guides added after Blog.
- Hubs link to each other: blog → guides in the hero, callout and empty state; guides → blog in the callout, related links and empty-search suggestions.

## 10. SEO and sitemap
| | Blog | Guides |
|---|---|---|
| Title | Software Development, AI & Business Technology Blog \| ClickMasters | Software Development and AI Guides for UK Businesses \| ClickMasters |
| Canonical | self | self |
| Robots | index, follow | index, follow |
| JSON-LD | CollectionPage + BreadcrumbList (no ItemList: no posts) | CollectionPage + BreadcrumbList + ItemList (9 complete guides) |

- **Sitemap:** 110 URLs (it was 109; the +1 is the completed custom-software guide). It includes both hubs and all 9 guides. There are no blog article URLs to list.
- **Drafts:** draft guides are still generated only in `next dev` and stay noindex. Nothing was published automatically.

## 11. URLs preserved
- All 9 guide URLs return 200 with the same slugs.
- `/resources/blog` and `/resources/guides` are unchanged as URLs.
- No redirects and no new routes.
- Crawl of 162 inventory paths compared with the previous snapshot: no status changes. The only new URL is the custom-software guide. The 36 404s were already present (planned URLs in the inventory).
- No internal link points to a non-existent blog URL.

## 12. Lint
`npm run lint`: 0 errors, 9 warnings. All 9 warnings existed before this change.

## 13. TypeScript
`npx tsc --noEmit -p .`: passed, no output.

## 14. Build
`npm run build`: compiled successfully; 220/220 static pages generated.

Also run:
- `npm run test:tools`: 34 pass, 0 fail.
- `node scripts/check-pages.mjs`: "All pages passed."
- Headless Chrome on `/resources/guides`:
  - search and filters: "saas" → 1, "api design" → 1, no-match → empty state, clear resets to 9
  - category filters: 4 / 1 / 2 / 2
  - combined filter and search: 1
  - layout: no horizontal overflow at 375 and 768 px
  - images: 0 broken of 12
  - console: 0 errors

## 15. Remaining issues
1. **Blog is empty.** The hub is honest but has no posts. The first editorial article needs a `/resources/blog/[slug]` route (steps are in `blog/_data/posts.ts`) and a sitemap entry.
2. **Image folder.** Guide card images still live in `public/assets/Blogs/`. They were left in place so no asset URL changes; they could move to `public/assets/guides/` later.
3. **`/resources` hub card.** It is still titled "Guides & Whitepapers" in `app/resources/content.ts`. This is accurate, since whitepapers are mentioned as not yet published, and was left unchanged.
4. **Keyboard focus check.** The headless check cannot trigger `:focus-visible` from a script, so the focus outline was not verified automatically. The styles are unchanged from the earlier explorer.

---

## Update 2: section images on the custom-software guide (3 December 2026)
User request: after every two sections of `/resources/guides/custom-software-vs-off-the-shelf-software`, add a good downloaded image.

- **New optional field:** `image` on a guide section, in `app/resources/guides/_data/articles.ts`: `{ src, alt, caption?, credit }`.
- **Rendering:** `app/resources/guides/[slug]/page.jsx` renders a 16:9 `<figure>` with `next/image` and a caption after any section that has an image. This uses `aspect-[16/9]`, because `aspect-video` is not generated in this project.
- **Images:** 6 added in `_data/custom-software-vs-off-the-shelf.ts`, after sections 2, 4, 6, 8, 10 and 12. The 13th section is the last before the FAQ.
- **Files:** `public/assets/guides/custom-software-vs-off-the-shelf/*.webp`, each 1200×675, 41–67 KB.
- **Source:** all from Unsplash, downloaded through the official download endpoint. Each one's page was listed as "Free to use under the Unsplash License" (not Unsplash+). Credits are stored in the data.

| After section | File | Unsplash photo |
|---|---|---|
| What is off-the-shelf software? | build-your-own.webp | v-jFS1AsHXo (code on screens) |
| Advantages of custom software | plan-together.webp | euNzbqwIIUI (Vitaly Gariev) |
| Advantages of off-the-shelf | ready-made-dashboards.webp | JKUTrJ4vK00 (Luke Chesser) |
| Which is better? | weighing-the-options.webp | qlLIFT8cceo (Vitaly Gariev) |
| Security and data | security-and-data.webp | QP7RBa5r8HM (Sasun Bughdaryan) |
| How to choose | choosing-a-partner.webp | RdEFWm0N84o (Ngital) |

- **Checks run:**
  - tsc passes; lint is at the baseline; build passes (220 pages).
  - On the dev server, all 6 images return 200 and render at 768×432 on desktop.
  - No horizontal overflow at desktop or mobile width.
- **Not changed:** the downloadable PDF (`scripts/build-guide-pdf.mjs`) does not include these images.
- **Backups:** `_backup/*.step2.bak` and `_backup/app_resources_guides__data_custom-software-vs-off-the-shelf.ts.bak`.

---

## Update 3: three blog articles published on the blog hub (3 December 2026)

### Files
- **Registry:** `app/resources/blog/_data/articles.ts` holds the single record for each article. The first article's text was later moved into its own module by another session.
- **Cards:** `_data/posts.ts` derives the hub cards, with reading time calculated from the text.
- **Route:** `app/resources/blog/[slug]/page.jsx` is a static route with `dynamicParams = false`; unknown slugs return 404.
- **Structured data and sitemap:** each article has BlogPosting and BreadcrumbList JSON-LD. Articles were added to `app/sitemap.ts`, which now has 113 URLs.
- **Other changes:**
  - The `/resources` blog card status changed to "available".
  - Hub cards use "Read Article".

### Routes (all return 200; only `/resources/blog/<slug>` exists for these articles)
- `/resources/blog/why-uk-businesses-invest-in-custom-software-development`
- `/resources/blog/hidden-cost-of-disconnected-business-systems`
- `/resources/blog/from-spreadsheets-to-smart-business-software`

### Separation from guides
- None of the three articles appears on `/resources/guides` or in any guide data.
- Guides are linked from the articles only under the separate heading "From the guides library".

### Images
All are 1200×675 WebP in `public/assets/blog/`, downloaded from Unsplash and marked "free to use under the Unsplash License" (not Unsplash+).
- Cover photos: 7WlarfPrpb8, fMXC9nAWv3w, iDqNlr1Y1_w.
- In-article photos: 2K1CdpU5ABo, zMrGQu21qcU, fz8jz2ZtgLw.
- Added later to the "Why UK businesses" article: pqzRfBhd9r0, lISkvdgfLEk, ip7GFn5JqX8, shown after sections 4, 6 and 8.

### Checks
- **Static checks:** tsc passes; lint is at the baseline; build generates 223 pages.
- **Headless Chrome:**
  - Clicking each card's image opens the correct article, on desktop and at 390 px.
  - 0 console errors; no horizontal overflow.
  - All 5 images on the "Why UK businesses" article load, verified on the production server.
- **Dev server:** the dev server on port 3000 kept serving a stale copy of that article after the change. Restart `npm run dev` to see the update.

---

## Update 4: home page enquiry form, delivered by email without SMTP (3 December 2026)

### New files
- `app/api/enquiry/route.ts`: POST route that does the following.
  - Validates on the server: required name, email and message; length limits.
  - Filters spam:
    - a hidden "honeypot" field that only bots fill in;
    - a minimum fill time of 3 s;
    - a limit of 5 submissions per 10 minutes per IP address.
  - Forwards the enquiry to FormSubmit (formsubmit.co/ajax/<CONTACT.email>). Optionally, the `ENQUIRY_FORWARD_TO` environment variable can hold FormSubmit's alias for the inbox instead.
  - Returns 503 with an email fallback if FormSubmit is not yet activated.
- `app/lib/submit-enquiry.js`: client helper shared by all forms.
- `app/Components/EnquiryForm.jsx`:
  - fields: name, work email, phone, company, service chips, budget and message
  - labels that float above the fields
  - inline errors that receive focus
  - a "Thank you" state
- `app/Components/HomeContactSection.jsx`: dark gradient section (`#enquiry`) with three "what happens next" steps, email and phone, and the form card.

### Modified files
- `app/page.tsx`: the section is added before the final call to action.
- `app/contact/page.jsx`: the form posts to the same route instead of opening a `mailto:` link, and now shows its own status messages.
- `app/privacy-policy/page.tsx`:
  - the enquiry paragraph and the sharing list now name FormSubmit;
  - "last updated" changed to 3 December 2026.

### Unchanged
The Content-Security-Policy is unchanged (`connect-src 'self'`): the browser only contacts this site.

### Checks run
- **Static checks:** tsc passes; lint is at the baseline; build generates 224 pages and includes `ƒ /api/enquiry`.
- **API:**
  - non-JSON request → 400; missing fields → 400; bad email → 400; short message → 400
  - honeypot or too-fast submission → 200 without forwarding
  - GET → 405
- **Headless Chrome, home page:**
  - empty submit shows 3 errors with focus on the name field;
  - the service chip toggles;
  - the success screen appears (tested via the honeypot path, which sends nothing);
  - no overflow at 1366 or 390 px; 0 console errors.
- **Headless Chrome, `/contact`:** the form stays on the page and shows the success message.

### Not yet verified
A real end-to-end email has not been sent. The first real submission makes FormSubmit send an "Activate Form" email to the sales inbox. Someone must click it before enquiries are delivered.

### Backups
`_backup/app_page.tsx.bak`, `app_contact_page.jsx.bak`, `app_privacy-policy_page.tsx.bak`.
