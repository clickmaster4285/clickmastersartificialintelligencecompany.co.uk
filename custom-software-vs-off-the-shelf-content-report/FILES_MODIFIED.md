# Files Modified

Nothing was committed, pushed, published or deployed. Backups of every pre-existing file are in `_backup/`.

| File | Change |
|---|---|
| `app/resources/guides/_data/custom-software-vs-off-the-shelf.ts` | **New.** Full article text (intro, 13 sections, 10 FAQs), related services, related resources, references, CTA, and PDF download descriptor |
| `app/resources/guides/_data/articles.ts` | `GuideArticle` type gains optional `toc`, `heroImage`, `mobileToc`, `download`, `cta.link`; the draft/placeholder entry for this slug is replaced by the imported article |
| `app/resources/guides/_data/entries.ts` | H73 `seoTitle` shortened and `description` rewritten. Status/dates were already set and are unchanged |
| `app/resources/guides/[slug]/page.jsx` | Optional per-article extras: short TOC labels, mobile collapsible TOC, hero image, PDF download (hero button, sidebar link, "Take this guide with you" box; file size read at build time), CTA inline link. Guides without these fields render as before. (The parallel session later switched this file's card imports to `../_data/cards`; my changes are preserved) |
| `app/Components/LibraryMarkdown.jsx` | Adds `### ` → `<h3>` and `> ` → callout box. No existing text used either syntax, so other guides and case studies are unchanged |
| `app/lib/internal-links.ts` | Pillar `/services/softwaredevelopment` related-links row: + link to this guide |
| `scripts/build-guide-pdf.mjs` | **New.** Builds the PDF from the article data with headless Chrome (same approach as `build-about-pdf.mjs`) |
| `package.json` | + script `"guide:pdf": "node scripts/build-guide-pdf.mjs"` |
| `public/resources/guides/files/custom-software-vs-off-the-shelf-software.pdf` | **New.** Generated PDF (410 KB) |
| `seo-topical-map-implementation-2026/INTERNAL_LINKING_CHANGES.csv` | + 1 row for the pillar → guide link |
| `custom-software-vs-off-the-shelf-content-report/` | **New.** This report |

Not changed: the service pages' content, titles, metadata and keyword ownership; other guides' text.
