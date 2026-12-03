# Files Modified

Nothing was committed, pushed, published or deployed. Backups are in `_backup/*.bak`.

| File | Change |
|---|---|
| `app/resources/guides/_data/entries.ts` | `status` type gains `"draft"`; optional `primaryKeyword` and `searchIntent` fields; publishing-rules comment; **H73 retargeted** (title, slug, SEO title, description, cluster `custom-software`, keyword, intent, status `draft`); B17 decision text updated; new `DRAFT_GUIDES` and `findDraftGuide` |
| `app/resources/guides/_data/articles.ts` | `GuideArticle` type gains optional `placeholder`, `id`, `introPlaceholder`, `faqs`, `faqPlaceholder` and `relatedServices`; new draft entry `custom-software-vs-off-the-shelf-software` (structure and placeholders only); the hidden related link in the SRS guide repointed from `build-vs-buy-software` to the new slug |
| `app/resources/guides/[slug]/page.jsx` | Draft preview in `next dev` only (404 in production); draft metadata (`noindex`, "[Draft]" title); draft banner; placeholder boxes; Article JSON-LD only when published; optional FAQ block with FAQPage JSON-LD; optional Related services; optional "More in <category>" related articles (with blog images); intro, audience and date lines only when data exists |
| `blog-hub-seo-implementation-2026/SOFTWARE_DEVELOPMENT_EDITORIAL_ROADMAP.csv` | Row 1 notes the retargeted slug and draft status |

**Unchanged (verified by HTML diff):** the 8 published guide pages (main content, head and JSON-LD), `/resources/blog`, `/resources/guides` and `sitemap.xml`.
