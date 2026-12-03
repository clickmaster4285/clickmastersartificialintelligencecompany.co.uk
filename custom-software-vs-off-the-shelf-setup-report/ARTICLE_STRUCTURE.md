# Article Structure (draft, no final copy)

Data: `app/resources/guides/_data/articles.ts` → key `custom-software-vs-off-the-shelf-software`.
Layout: the existing guide layout `app/resources/guides/[slug]/page.jsx`, extended with optional blocks (used only by articles that supply them, so the 8 published guides render identically).

| # | Block (requested) | Implementation | Placeholder field to replace |
|---|---|---|---|
| 1 | Article hero | Existing guide header: type chip "Comparison", cluster chip, gradient background | - |
| 2 | Breadcrumb | Home › Resources › Guides › Custom Software vs Off-the-Shelf Software (existing `Breadcrumbs` component) | - |
| 3 | Title | H1 from entry H73 | - |
| 4 | Introduction | `intro` (empty) → dashed placeholder from `introPlaceholder` | `intro` |
| 5 | Table of contents | Existing sticky "On this page" nav; now also lists FAQ and Related services | auto |
| 6 | Main content container | 7 H2 sections with stable anchors: `#definitions`, `#comparison`, `#when-off-the-shelf`, `#when-custom`, `#costs`, `#hybrid`, `#decision-checklist` | each section's `md` (headings are working titles, editable) |
| 7 | Comparison table container | Section `#comparison`: write as a Markdown pipe table (supported by `LibraryMarkdown`) | `md` |
| 8 | Decision checklist container | Section `#decision-checklist`: write as a `- [ ]` task list (supported) | `md` |
| 9 | FAQ section | New optional `faqs` block, `#faq`, rendered as `<details>`; FAQPage JSON-LD emitted automatically **only when published and answers exist** | `faqs`, then delete `faqPlaceholder` |
| 10 | Related articles | New: "More in Software Development", 3 published articles from the same blog category, with their blog images (automatic) | auto |
| 11 | Related services | New optional `relatedServices` block, `#related-services`: 4 cards | done (verified routes) |
| 12 | Related resources | Existing block: related guides, tools and case studies; unpublished guides are hidden automatically | done |
| 13 | Final CTA | Existing `FinalCta` from `cta.text`: "Not sure whether to build or buy?" → `/contact` (provisional wording) | `cta` (optional) |

Also: `audience` is empty (the "Written for" line is hidden until it is filled), `notes`, `references` and `footnotes` are empty, and no publication date is shown.

Placeholders render **only** in draft preview, as dashed amber boxes labelled "Content placeholder · <section>". There are 9 in total.

**To publish:**
1. Fill `intro`, `audience`, each section `md` and `faqs`.
2. Delete the `*Placeholder` / `placeholder` fields.
3. Optionally add a card image to `IMAGES` in `app/resources/blog/content.ts`.
4. Set H73 `status: "published"` with real dates.
