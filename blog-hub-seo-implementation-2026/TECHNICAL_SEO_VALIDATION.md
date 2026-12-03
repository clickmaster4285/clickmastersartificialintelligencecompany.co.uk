# Technical SEO, Performance and Accessibility Validation: `/resources/blog`

Run on 3 December 2026 against a local production build (`next build` + `next start -p 3456`). Interactive tests used headless Chrome driven through the DevTools protocol (script in the session scratchpad; no packages added to the project).

## SEO
| Check | Result |
|---|---|
| Title | ✅ "Software, AI & Business Technology Blog \| ClickMasters"; 0 duplicate titles across 161 crawled URLs |
| Description | ✅ unique, describes only content that exists |
| H1 | ✅ exactly 1 |
| Heading order | ✅ h1 → h2 → h3, 0 skipped levels |
| Canonical | ✅ `https://clickmastersartificialintelligencecompany.co.uk/resources/blog` |
| Robots | ✅ `index, follow` |
| Open Graph | ✅ og:title, og:description, og:url set (from the shared helper) |
| Breadcrumb | ✅ visible (Home / Resources / Blog) + BreadcrumbList JSON-LD (Home > Resources > Blog) |
| Structured data | ✅ CollectionPage + ItemList (8 items, one per published article) + BreadcrumbList; JSON parses. **No Article/BlogPosting schema on the hub.** |
| Crawlable links | ✅ every article is a server-rendered `<a href>`; filters only hide cards after hydration |
| Article links | ✅ 8 unique article URLs, all 200 |
| Broken links site-wide | ✅ 0 |
| Sitemap | ✅ included (109 URLs, unchanged) |
| Pagination | Not implemented (8 articles), so no pagination SEO is needed |
| Other URLs | ✅ crawl diff: the only change across 161 URLs is this page's title |

## Functionality (headless Chrome, 1366 px)
| Test | Result |
|---|---|
| Initial state | ✅ "Showing 8 of 8 articles", 8 cards |
| Search "saas" | ✅ 1 result: how-to-build-a-saas-mvp |
| Search "api design" (multi-word) | ✅ 1 result: rest-api-design-guide |
| Search with no match | ✅ 0 results, empty state shown |
| "Clear search and filters" | ✅ back to 8, input emptied |
| Filter Software Development / AI / Business Technology / Engineering | ✅ 3 / 1 / 2 / 2 correct articles; exactly one `aria-pressed="true"` button each time |
| Filter + search combined (Business Technology + "ai") | ✅ 1 result: how-to-prepare-for-ai-adoption |
| Console errors | ✅ none |

## Responsive, performance and accessibility
| Check | Result |
|---|---|
| Layout at 375 px and 768 px | ✅ no horizontal overflow (measured); screenshots reviewed at 375 px and 1366 px |
| Images | ✅ 1 image (existing), `next/image`, lazy-loaded, alt text present, serves 200 |
| Client JavaScript | One small client component (`BlogExplorer.jsx`, React state only, no dependencies) |
| Static rendering | ✅ route builds as static (○) |
| Search input | ✅ `<label>` (screen-reader only), `role="search"`, results count in a `role="status"` live region |
| Filters | ✅ native `<button>`s in a labelled `role="group"` with `aria-pressed`; visible `focus-visible` outline |
| Cards | ✅ whole card is clickable via one real link (no nested interactive elements); `focus-within` ring |
| Contrast | Body text uses gray-600/700 on white; purple `#7a1fa2`/`#AF00E8` link colours match the existing site. No automated contrast tool was run. |
| `check-pages.mjs` | ✅ all pages passed |

Not done: keyboard-only navigation by a real user (programmatic focus does not trigger `:focus-visible`), Lighthouse/Core Web Vitals measurement, and Google Rich Results Test (needs a deployed URL).
