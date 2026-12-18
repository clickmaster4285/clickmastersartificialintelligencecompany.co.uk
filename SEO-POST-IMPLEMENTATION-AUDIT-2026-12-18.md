# SEO Post-Implementation Audit & Verification

**Site:** https://clickmastersartificialintelligencecompany.co.uk/
**Audit date:** 18 December 2026
**Baseline:** CAU SEO audit, 16 December 2026
**Scope:** the repository working tree on branch `claude/give-seo-report-web-page-20261120-165432-c255`, plus read-only checks of the live production site.

---

## How this audit was done (read first)

There are two levels of verification, and they give different answers.

| Level | What was tested | How |
|---|---|---|
| **Code level (local)** | The current working tree: 173 modified, uncommitted files | Fresh `npm run build`. Every built HTML page was parsed (`.next/server/app`). A local production server (`next start`) was tested over HTTP, and headless Chrome was driven over the DevTools protocol. |
| **Production (live)** | https://clickmastersartificialintelligencecompany.co.uk/ | Plain public HTTP requests to 7 URLs plus `robots.txt` and `sitemap.xml`. No logged-in tools were used. |

**Key finding: production does not contain this work.** The live site is an older build. Examples:

| Check | Live | Local build |
|---|---|---|
| GTM tag in the page | None | Present |
| URLs in `sitemap.xml` | 145 | 152 |
| `/hire/ai-developers` title | 64 characters ("Hire AI Developers UK \| LLM, RAG & ML Engineers") | 59 characters |
| `/services/ai-services/ai-consulting-strategy` title | "AI Strategy Consulting Services UK" (pre-CAU-03) | "AI Consultancy UK: Strategy to Delivery" |
| Hero avatars | `alt="Team member avatar"`, full-size JPEGs | `alt=""`, resized |
| `rel="me"` on agency profile links | Present | Removed |

Every "Fixed" below is a **code-level** status. Nothing is fixed for users or search engines until the working tree is committed and deployed.

**Limits of this audit:**

- **No baseline document.** The 16 December audit report is not in the repository. Baseline figures below are taken from the audit ticket texts (for example "41 titles over 60 characters") and from measurements recorded when each ticket was worked. No baseline numbers were available for PF-02 or PF-03.
- **No account data.** There was no Google Search Console, GA4, GTM workspace or ranking-tool access. **No rankings, traffic, impressions or AI-search citations are reported.**
- **Lab numbers only.** Performance figures come from a local lab run, not field (CrUX) data. Lighthouse was not run, so there are no Lighthouse scores. INP is a lab stand-in from one synthetic tap, not field INP.
- **Scores.** The 16 December category scores (86, 52, 93, 50, 63, overall 67) cannot be recalculated, because the scoring method is not available. Section 8 reports N/A rather than invented scores.

---

## 1. Executive summary

- **Code level, done:** 8 of the 14 issues are fixed and verified locally (CAU-01, 03, 04, 05, 06, 07, 08, PF-04). CAU-06 has two minor leftovers. CAU-09's safe website fix is also done, but the issue itself is blocked on the owner.
- **Code level, open:** 4 issues are partly done, and each depends on the owner or on account access:
  - CAU-02: analytics.
  - PF-02: entity facts.
  - PF-05: named authors.
  - PF-06: verifiable proof.
- **Not worked:** PF-03 (HTML weight). The pages are still heavy (median 326 KB raw HTML), although none exceeds 100 KB gzipped.
- **Production:** none of the December work is live (see above). **Deployment is the single most important next step.**
- **Technical health of the local build:**
  - Sitemap and indexing: 152/152 sitemap URLs return HTTP 200 and are self-canonical. No sitemap URL is noindex, and no indexable page is missing from the sitemap.
  - Links: 0 broken internal links and 0 internal links that redirect.
  - Metadata: 0 duplicate titles, descriptions or H1s; every page has exactly one H1 and no heading-level skips.
  - Structured data: 0 JSON-LD parse errors.
  - Layout: mobile CLS is 0 on all 8 tested routes, and nothing overflows horizontally at 390 px.
- **New issues found in this audit:**
  1. A CRM API key is hard-coded in `app/api/enquiry/route.ts`.
  2. `/services/ai-chatbots` is a noindex placeholder, yet it is linked from the main menu and the homepage.
  3. The published GTM container has a GA4 configuration (`G-Y17BPNQNDB`) but no tags for the site's conversion events, and no Clarity tag.
  4. With no consent banner, `analytics_storage` is never granted, so GA4 cannot set cookies for any visitor.
  5. Throttled homepage Total Blocking Time is 413 ms.

---

## 2. Status of the 14 audit issues

**Statuses:** Fixed = independently verified in the local build · Partially Fixed · Not Fixed · Blocked = needs the owner or account access · Not Verifiable.

**Production:** "Not live" means the live site still shows the pre-fix state.

| ID | Area | Code-level status | Production | Evidence |
|---|---|---|---|---|
| CAU-01 | Homepage mobile hero and CLS | **Fixed** | Not live | **Mobile hero (375, 390, 414 px, throttled):** the H1 ends at 175 px and "Get a Free Quote" at 433–457 px, both in the first screen. CLS is 0.0001 or less, with no horizontal scroll. The audit's 0.309 is now 0.<br>**Desktop (pre-existing, not the audited issue):** the nav causes small shifts while it streams in (CLS ≈ 0.009–0.023). At 1366×768 the hero CTA sits below the fold (top at 755 px). |
| CAU-02 | Analytics and measurement | **Partially Fixed / Blocked** | **Not live:** no GTM on the production homepage | **In code:** GTM-N3RGR5B2 with Consent Mode v2 defaults set to denied.<br>**Browser test** (request intercepted, no real enquiry sent):<br>• Empty submit is blocked and focus moves to the first field.<br>• A valid submit pushes only `{event:"quote_form_submit", form_source:"contact page"}`.<br>• Footer phone and email clicks push `phone_click` / `email_click` with `link_area` only.<br>• Dummy name, email, phone and message text: none found in the dataLayer.<br>**Published container (public `gtm.js`):** contains GA4 `G-Y17BPNQNDB`, but no event tags for `quote_form_submit`, `phone_click` or `email_click`, and no Clarity tag.<br>**Consent:** there is no consent banner, so consent is never granted.<br>**Search Console:** the verification meta tag is present, both live and locally. |
| CAU-03 | AI Consultancy keyword cluster | **Fixed** | Not live (old title live) | `/services/ai-services/ai-consulting-strategy`:<br>• Title "AI Consultancy UK: Strategy to Delivery \| ClickMasters"; H1 "AI Consultancy for UK Businesses: Strategy to Delivery".<br>• 12 FAQPage questions; 3,776 words.<br>• Linked in content from 45 pages; top anchors "AI strategy consulting" (23), "AI consultancy" (21), "AI strategy session" (7).<br>• The only page whose title or H1 targets "AI consult…", so no cannibalisation. |
| PF-02 | Organization entity and brand identity | **Partially Fixed / Blocked** | `rel="me"` still live | **Organization entity:** one Organization on every page (`#organization`), named "ClickMasters Artificial Intelligence Company", with the correct URL and logo, 3 sales contact points and the email. `sameAs` is empty, deliberately, because no profile belongs to this company (CAU-09).<br>**Missing:** legal name, company number, address and founding date (`ORG_FACTS` is empty and needs the owner). |
| PF-03 | HTML weight and performance | **Not Fixed** (no remediation work done; baseline figures not available) | Live homepage 386 KB raw | **Size (152 indexable pages):** raw HTML median 326 KB, 90th percentile 514 KB, max 656 KB (`/industries/manufacturing`). 21 pages exceed 500 KB raw. Gzip median 47 KB, max 88 KB.<br>**Composition:** about 52–54% of each large page is inline script (the React Server Components payload, which repeats the page content).<br>**Homepage:** 383 KB raw / 53 KB gzip. |
| CAU-04 | Homepage keyword optimisation | **Fixed** | Title live; body changes not checked live | Title "AI Software Development Company UK \| ClickMasters"; H1 "AI Software Development Company in the UK".<br>Visible text uses "AI development company" ×3, "software development company" ×4 and "AI agency" ×1.<br>3,266 words; 8 FAQ questions. |
| CAU-05 | Existing ranking pages | **Fixed** | Not live (64-character title live) | **`/hire/ai-developers`:** title 59 characters, 18 FAQs, 17 in-content source pages.<br>**`/hire/nodejs-developers`:** title 58 characters, 19 FAQs, 13 in-content source pages.<br>**`/solutions/inventory-management`:** title 58 characters, 15 FAQs, 13 in-content source pages.<br>Anchors are varied. No ranking data was available. |
| PF-04 | Title, H1 and description lengths | **Fixed** | Not live | **Baseline:** 41 titles over 60 characters, 40 H1s over 70, 34 descriptions over 155.<br>**Now:** 0 / 0 / 0 across 152 indexable pages (100% compliant, against a 90% target). 0 duplicate titles, descriptions or H1s. |
| PF-05 | Named authors and Article schema | **Partially Fixed / Blocked** | Byline partly live | **Pages:** 40 article-type pages (16 BlogPosting, 24 Article), all parsing.<br>**Author:** Organization `@id` on every page, with a visible "By the ClickMasters team" byline.<br>**Named authors:** none. `AUTHORS` in `app/config/editorial.ts` is empty, because no verified people were supplied.<br>**Images:** case studies have no `image` / `og:image`. |
| PF-06 | Case studies and trust signals | **Partially Fixed / Blocked** | Not live (no "illustrative" label live) | **Case studies:** all 9 are labelled "Illustrative case study", with a notice that no client is named and benefits are expected, not measured.<br>**Previously reverted:** commit `a06c732` (5 Dec) removed earlier disclaimers, and this work restores them; the owner should confirm the labelling stays.<br>**Still open (owner):**<br>• `/portfolio` (noindex): 11 named clients, "1,500+" / "1,230+" figures, a CEO quote.<br>• Delivery timeline claims in about 20 places.<br>• The "within a few hours" response-time claim.<br>• No verifiable client evidence. |
| CAU-06 | URL hygiene | **Fixed** (2 minor leftovers) | Not checked live beyond 200s | **Clean:** 152/152 sitemap URLs 200 and self-canonical; 202 unique internal links, 0 problems. `index.html`, UTM-query and trailing-slash variants all resolve correctly. 63 of 72 redirect sources are a single hop to 200.<br>**Leftover 1, double hops:** `/blog/` → `/blog` → `/resources/blog` and `/case-studies/` likewise (308 then 301); the www host with a trailing slash also takes 2 hops.<br>**Leftover 2:** mixed-case deep URLs return 404 instead of redirecting (145 of 151 tested). |
| CAU-07 | Image SEO and dimensions | **Fixed** | Not live | **Images:** 1,103 images; 0 missing alt, 0 missing width/height, 0 broken source references.<br>**Hero avatars:** about 0.6 KB each, down from 24–58 KB.<br>**Throttled mobile test:** 8 routes, CLS 0 before and after full scroll.<br>**Lint:** 7 `<img>` warnings remain (non-blocking). |
| CAU-08 | Internal linking | **Fixed** | Not live | **Coverage:** 152 indexable pages; 0 orphans; 0 pages with fewer than 3 source pages (4 at baseline); 0 broken or redirecting links.<br>**Clusters:** the AI and Software Development pillars and children link both ways in content. The Enterprise & Cloud pillar now links to all 3 children; the children link back only through breadcrumbs.<br>**Remaining:** 14 pages have fewer than 3 in-content sources (city pages, about subpages, home, terms). All are in the main navigation. |
| CAU-09 | External brand profiles | **Blocked** (the safe website fix is done) | `rel="me"` still live | **Profiles:** 8 inspected. 2 are verified as the separate "Clickmasters Digital Marketing Agency UK" (LinkedIn, Clutch; both link to `clickmastersdigitalmarketing.co.uk`). 6 could not be read, 4 of which carry the agency name in their title. 0 belong to the AI company.<br>**Website:** `sameAs` is empty and `rel="me"` has been removed locally. The links remain on the homepage until the owner decides what to do with them. |

**Totals (code level):**

| Status | Count | Issues |
|---|---|---|
| Fixed | 8 | CAU-01, 03, 04, 05, 06, 07, 08, PF-04 |
| Partially Fixed / Blocked | 4 | CAU-02, PF-02, PF-05, PF-06 |
| Blocked | 1 | CAU-09 |
| Not Fixed | 1 | PF-03 |

**Production:** 0 of the 14 verified live.

---

## 3. Technical SEO verification (local production build)

| Check | Result | Status |
|---|---|---|
| Sitemap XML | 152 URLs, all HTTP 200, all self-canonical. 0 noindex URLs in the sitemap; 0 indexable routes missing from it. | Pass |
| Robots.txt | `User-Agent: *`, `Disallow: /api/`, absolute sitemap URL. Identical live (108 B). | Pass |
| Canonicals | Self-referencing on all 152. Unchanged from the CAU-07 baseline across CAU-08 and CAU-09. | Pass |
| Noindex | 2 routes:<br>• `/portfolio` (intended).<br>• `/services/ai-chatbots`, a placeholder linked from the nav and homepage (**see new issue N2**).<br>The 404 page is noindex. `/contact?service=…` sends `X-Robots-Tag: noindex, follow`. | Pass, with N2 |
| HTTP codes | Unknown URL returns 404. 72 redirect rules, of which 63 are a single hop to 200. | Pass, minor |
| Redirect chains and loops | No loops. 2-hop paths are listed under CAU-06. | Minor |
| Broken internal links | 0 of 202 unique targets | Pass |
| Duplicate pages / metadata | 0 duplicate titles, descriptions or H1s | Pass |
| Heading hierarchy | 152/152 have exactly one H1 as the first heading; 0 level skips | Pass |
| Structured data | 0 parse errors. Type counts (pages): Organization 154, WebSite 154, BreadcrumbList 153, WebPage 100, FAQPage 120, Service 51, Article 24, BlogPosting 16, CollectionPage 10, ItemList 10, DigitalDocument 14, AboutPage 1, ContactPage 1, DefinedTermSet 1. No duplicate top-level entities on a page. | Pass |
| Mobile responsiveness | 390 px: 0 px horizontal overflow on 8 routes. Menu button is 44×44 px; it opens, sets `aria-expanded="true"` and shows 16 items. Body copy is mostly 14–15 px, some 13 px. | Pass |
| Image optimisation | See CAU-07 | Pass |
| HTML document size | See PF-03 | Not fixed |
| Thin content (<300 words in `<main>`) | 4 free-tool pages:<br>• `/resources/free-tools/saas-pricing-calculator` (272 words).<br>• `/resources/free-tools/database-storage-estimator` (289 words).<br>• `/resources/free-tools/mrr-arr-calculator` (294 words).<br>• `/resources/free-tools/software-requirements-generator` (297 words).<br>The tool UIs carry the value. | Low |
| Section coverage (indexable) | /services 24, /resources 78, /locations 13, /industries 9, /technologies 8, /hire 7, /solutions 6, /about 3, plus home, contact, privacy, terms. All return 200 and are indexable. | Pass |

---

## 4. SEO content and keyword verification

- **Homepage:** targets "AI software development company UK" in the title and H1. Supporting phrases appear naturally (see CAU-04).
- **AI Consultancy:** verified under CAU-03. It is the only page that targets the term.
- **AI service cluster:** a pillar and 12 children, linked both ways in content, with varied anchors.
- **Hire AI Developers / Hire Node.js Developers / Inventory Management:** verified under CAU-05. `/technologies/nodejs` ("Node.js Development Services UK") and `/hire/nodejs-developers` ("Hire Node.js Developers UK") serve different intents (service versus hiring).
- **Possible cannibalisation (needs Search Console to confirm):**
  1. **ERP and CRM pages.** The service page `/services/enterprise-cloud/erp-crm-development` ("ERP and CRM Development Services UK") overlaps the product pages `/solutions/erp-software` ("Custom ERP Software Development UK") and `/solutions/crm-software` ("Custom CRM Software Development UK").
  2. **AI development pages.** `/services/ai-services/ai-development` ("AI Development Services UK") overlaps `/services/ai-services/custom-ai-development` ("Custom & Bespoke AI Development Company UK"), and also the guide `/resources/guides/custom-ai-development-planning-guide`.
  3. **City pages.** All 13 city pages use "AI Development Company in <City>". That is a local modifier, not a conflict.
- **Search intent:** service pages are commercial; guides and blog posts are informational, with service CTAs. There was no mismatch.
- **Gap:** no indexable page targets "AI chatbot development". The only chatbot service URL is the noindex placeholder (N2).
- **Rankings:** none claimed; no ranking or Search Console data was available.

---

## 5. Performance and mobile testing

**Method:**

- **Browser:** headless Chrome against the local production server.
- **Emulation:** 390×844 at device pixel ratio 3, touch, 4× CPU slowdown, 150 ms latency, 1.6 Mbps down and 0.75 Mbps up (close to Lighthouse's mobile profile).
- **Excluded:** cache disabled; GTM and analytics blocked.
- **Values:** one run per route, so treat them as indicative.

| Route | FCP | LCP (element) | CLS (load / after full scroll) | TBT | INP proxy* | HTML transfer | Total transfer | H1 in first screen | Main CTA in first screen |
|---|---:|---|---|---:|---:|---:|---:|---|---|
| `/` | 864 ms | 1,396 ms (intro paragraph) | 0 / 0 | **413 ms** | 96 ms | 54 KB | 1,479 KB | Yes | Yes (top 410 px) |
| `/services/ai-services/ai-consulting-strategy` | 1,260 ms | 1,660 ms (intro paragraph) | 0 / 0 | 35 ms | 128 ms | 44 KB | 1,101 KB | Yes | Yes (top 723 px) |
| `/hire/ai-developers` | 1,036 ms | 1,272 ms | 0 / 0 | 44 ms | 144 ms | 66 KB | 1,372 KB | Yes | No (top 897 px) |
| `/hire/nodejs-developers` | 1,228 ms | 1,596 ms | 0 / 0 | 108 ms | 168 ms | 69 KB | 1,191 KB | Yes | No (top 814 px) |
| `/solutions/inventory-management` | 1,088 ms | 1,288 ms | 0 / 0 | 42 ms | 120 ms | 55 KB | 850 KB | Yes | No (top 951 px) |
| `/contact` | 964 ms | 1,212 ms (H1) | 0 / 0 | 4 ms | 120 ms | 19 KB | 602 KB | Yes | Form below the fold (expected) |
| `/resources/blog/rag-vs-fine-tuning-business-guide` | 1,032 ms | 1,384 ms (hero image) | 0 / 0 | 1 ms | 216 ms | 50 KB | 904 KB | Yes | No (end-of-article CTA) |
| `/resources/case-studies/clinic-management-software` | 1,152 ms | 1,468 ms (H1) | 0 / 0 | 96 ms | 136 ms | 71 KB | 745 KB | Yes | Yes (top 713 px) |

\* **INP proxy:** the duration of one synthetic touch on the first FAQ toggle, or on the menu button where a page has no FAQ. It is not field INP, and 2 of the 8 readings (168 ms and 216 ms) are close to or above the 200 ms "good" threshold.

**Comparison with earlier measurements:**

- **CLS:** the CAU-01 audit reported a mobile CLS of 0.309; it is now 0 at 375, 390 and 414 px.
- **LCP:** CAU-07 recorded LCP of 156–360 ms without throttling. Those runs used different conditions, so the numbers are not directly comparable.
- **Field data:** no field data (CrUX or Search Console Core Web Vitals) was available.

---

## 6. AEO and GEO verification

- **Answers to business questions:**
  - Service pages open with a direct definition or answer paragraph; these are also the LCP elements, for example "An AI consultancy helps a business decide…".
  - 120 pages carry FAQPage markup generated from visible FAQ text.
- **Headings:** descriptive, with one H1 per page and no skipped levels.
- **Organization information:** accurate and limited to what is verified. There is no address, founder or `sameAs`, because none is verified.
- **Article and BlogPosting:** 40 pages with valid JSON-LD. The author is the Organization, matching the visible byline, and there are no invented people.
- **Brand consistency:**
  - **On the site:** the entity name is consistent throughout.
  - **Off the site:** the external profiles belong to the separate digital-marketing agency (CAU-09), and none represents the AI company. This weakens off-site entity signals, which matter for GEO.
- **Trustworthiness:** case studies are labelled illustrative. Some unverified claims remain (PF-06 list).
- **AI search visibility:** not measured, and no citations claimed.

---

## 7. CRO and user experience

| Element | Result |
|---|---|
| Homepage primary CTA | "Get a Free Quote" fully visible on mobile (top 410 px at 390×844). Below the fold at 1366×768 desktop (top 755 px, pre-existing). |
| Service page CTAs | Present on every tested page. On 3 key commercial pages the first CTA sits just below the mobile fold: hire AI developers (897 px), hire Node.js (814 px), inventory (951 px). |
| Contact form | Tested with the request intercepted in the browser, so no enquiry was sent:<br>• Empty submit is blocked, the 3 required fields are marked `aria-invalid`, and focus moves to Name.<br>• A valid submit shows "Thank you, message received…".<br>• Server-side validation was tested directly: an empty body returns 400; missing fields and an invalid email return clear messages. |
| Mobile navigation | Works; the menu button is 44×44 px and correctly labelled. |
| Readability | Body copy is mostly 14–15 px on mobile, with some 13 px blocks (homepage, hire pages). This is slightly small for long-form reading. |
| Trust information | Contact phones and email are consistent across the footer, contact page and schema. No certifications are claimed; the contact page explicitly says none are held. |
| Case studies | Clearly labelled as illustrative. No verified client results yet. |
| Broken interactive elements | None found. The FAQ toggles and the menu respond. |

---

## 8. Final comparison

| Category | Previous audit | Current verified result | Status |
|---|---:|---:|---|
| Technical SEO | 86/100 | N/A | Code level: sitemap, canonicals, links, headings and schema all pass. HTML weight is not addressed, and the work is not deployed. |
| SEO | 52/100 | N/A | Code level: the metadata, keyword-page and internal-linking issues are fixed. There is no ranking data, and the work is not deployed. |
| AEO | 93/100 | N/A | Maintained: FAQ and Article schema are valid. |
| GEO | 50/100 | N/A | Entity is accurate but has no verified external profiles (owner action). |
| CRO/UX | 63/100 | N/A | Mobile hero fixed and the form works. Some mobile CTAs sit below the fold, and proof is illustrative only. |
| Overall | 67/100 | N/A | No new score: the original scoring method is not available. |

---

## 9. Remaining issues and next sprint

Each item gives the issue, the affected URL, why it matters, the fix, its priority and how to verify it.

### Critical

1. **Work not deployed**
   - **Affected:** the whole site.
   - **Why it matters:** none of the December fixes reach users or Google. Production still serves the old titles and has no analytics.
   - **Fix:** review and commit the working tree (173 files), then deploy.
   - **Verify:** re-run the live checks in this report (GTM present, 152 sitemap URLs, `/hire/ai-developers` title at 59 characters, `rel="me"` gone).

2. **Hard-coded CRM API key in source (N1)**
   - **Affected:** `app/api/enquiry/route.ts`, the default value of `WEB_LEADS_KEY`, committed on 9 December (commit `29da54d`).
   - **Why it matters:** the key is in git history. Anyone with repository access can post leads to the CRM.
   - **Fix:** rotate the key, move it to an environment variable only, and remove the fallback.
   - **Verify:** `grep -r "wl_" app` finds nothing, and the form still reaches the CRM in staging.

### High

3. **Conversion events not wired in GTM (N3)**
   - **Affected:** GTM container GTM-N3RGR5B2.
   - **Why it matters:** the site pushes `quote_form_submit`, `phone_click` and `email_click`, but the published container has no tags for them, so GA4 records no conversions. There is also no Clarity tag.
   - **Fix:** in GTM, add GA4 event tags with custom-event triggers for the three events, mark them as key events in GA4, and add Clarity if it is wanted.
   - **Verify:** GTM Preview and GA4 DebugView. Needs GTM and GA4 access.

4. **No consent banner (N4)**
   - **Affected:** all pages.
   - **Why it matters:** consent defaults are "denied" and nothing ever grants them. GA4 therefore runs without cookies for every visitor, so reporting is modelled or incomplete, and Clarity (if added) cannot run.
   - **Fix:** add a consent banner (CMP) that calls `gtag('consent','update',…)`. This is an owner and legal decision.
   - **Verify:** the consent state in GTM Preview before and after accepting.

5. **Placeholder chatbot page in the main navigation (N2)**
   - **Affected:** `/services/ai-chatbots`, linked from `app/config/navigation.ts` and `app/lib/home-links.ts`.
   - **Why it matters:** a noindex, 247-word page sits in every page's menu, and no indexable page targets "AI chatbot development".
   - **Fix:** either build the real service page and make it indexable, or point the nav and homepage links at an existing page that covers chatbots (for example `/services/ai-services/ai-agent-development`) until it exists.
   - **Verify:** rebuild, then check the noindex list and the link graph.

### Medium

6. **HTML weight (PF-03)**
   - **Affected:** 21 pages over 500 KB raw, for example `/industries/manufacturing` (656 KB).
   - **Why it matters:** about 53% of each large page is inline RSC payload duplicating the content, which costs parse time on slow devices. Gzipped size is fine (88 KB or less).
   - **Fix:** move large static content arrays out of client components so they render as server-only HTML, and audit `"use client"` boundaries on long pages.
   - **Verify:** re-run the `final-static.mjs` size table and check that the median raw size falls.

7. **Homepage main-thread blocking**
   - **Affected:** `/`.
   - **Why it matters:** throttled TBT is 413 ms (other pages are 1–108 ms), which risks poor INP on low-end phones.
   - **Fix:** profile the hydration cost of homepage client components (carousels, animations) and defer non-critical ones.
   - **Verify:** the throttled lab run TBT falls below 200 ms; field INP in Search Console after deployment.

8. **Mobile CTAs below the fold**
   - **Affected:** `/hire/ai-developers`, `/hire/nodejs-developers`, `/solutions/inventory-management`.
   - **Why it matters:** the first conversion action needs a scroll on 390×844.
   - **Fix:** tighten the hero spacing, or move the CTA above the secondary hero text on mobile.
   - **Verify:** the CTA top is under 844 px in the lab script.

9. **Keyword overlap**
   - **Affected:** the ERP and CRM service page versus `/solutions/erp-software` and `/solutions/crm-software`; `/services/ai-services/ai-development` versus `/services/ai-services/custom-ai-development`.
   - **Why it matters:** these pages may compete for the same queries.
   - **Fix:** confirm with Search Console query and page data first, then differentiate the titles, H1s and intros, or consolidate.
   - **Verify:** in Search Console, check whether more than one page receives impressions for the same query.

10. **Enterprise & Cloud children have no in-content link back to the pillar**
    - **Affected:** `/services/enterprise-cloud/cloud-devops`, `/database-design`, `/erp-crm-development`.
    - **Why it matters:** the cluster is weaker than the other two pillars.
    - **Fix:** one natural in-text link on each page to `/services/enterprise-cloud`, within each page's existing link budget.
    - **Verify:** link graph.

### Low

11. **Double-hop redirects**
    - **Affected:** `/blog/`, `/case-studies/`, and the www host with a trailing slash.
    - **Fix:** add explicit trailing-slash redirect sources, or consider `skipTrailingSlashRedirect` with proxy handling.
    - **Verify:** `url-audit.mjs` reports single-hop redirects.

12. **Mixed-case URLs return 404**
    - **Affected:** for example `/Services/...`.
    - **Fix (optional):** add a lowercase redirect in `proxy.ts`.
    - **Verify:** HTTP test.

13. **City pages linked only from navigation**
    - **Affected:** 6 city pages with 1 in-content source; 4 with 2.
    - **Fix:** a "nearby locations" block with real geographic pairs.
    - **Verify:** link graph.

14. **Thin free-tool pages**
    - **Affected:** the 4 free-tool pages listed in Section 3.
    - **Fix:** add short "how to use / how it calculates" text.
    - **Verify:** the word count in `<main>` exceeds 300.

15. **Lint warnings**
    - **Affected:** 7 raw `<img>`, 1 unused expression, 1 unused import.
    - **Fix:** tidy these up.
    - **Verify:** `npm run lint`.

16. **Desktop hero CTA below the fold at 1366×768**
    - **Affected:** `/`.
    - **Fix:** reduce the desktop H1 size or spacing.
    - **Verify:** hero test.

### Needs a business-owner decision

- **Entity facts (PF-02):**
  - Legal name, company number, address and founding date for `ORG_FACTS`.
  - Whether the AI company and the digital-marketing agency are the same entity, sister brands or unrelated.
- **Agency profile links (CAU-09):** keep, relabel or remove the 8 agency profile links in the homepage hero. Create AI-company profiles (LinkedIn, Google Business Profile, Companies House) and add them to `SOCIAL_PROFILES`.
- **Named authors (PF-05):** real authors, with names, roles and profile URLs, for `AUTHORS`. Case-study images.
- **Proof and claims (PF-06):**
  - Verifiable client evidence and named, approved case studies.
  - `/portfolio` client names and statistics, including the "665M" figure.
  - The delivery timeline claims (about 20 places, including FAQ schema).
  - The "within a few hours" response-time claim, and the "clients across the US and Pakistan" wording.
- **Consent banner:** choice of tool (CMP) and the privacy-policy update.
- **Agency listings:** the Clutch profile is unclaimed and lists 50–249 staff, while LinkedIn says 11–50; the LinkedIn services heading has the typo "Didital Marketing Services".

### Needs Search Console or analytics access

- **Search Console:** confirm property verification (the tag is present). After deployment, submit the 152-URL sitemap and check that the indexed count, Core Web Vitals (field LCP, INP, CLS) and the query data match the overlaps listed above.
- **GA4 and GTM:** the event tags, key events, consent checks and DebugView verification from item 3.
- **Rankings:** baseline positions for the tracked terms (AI consultancy UK, hire AI developers UK, hire Node.js developers UK, inventory management software UK, AI software development company UK), since none were available for this audit.

---

## 10. Test log

| Test | Result |
|---|---|
| `npx tsc --noEmit` | Pass (0 errors) |
| `npm run lint` | 0 errors, 9 warnings (unchanged) |
| `npm run build` | Pass (exit 0) |
| Static parse of 154 built HTML routes | Done |
| HTTP tests against `next start` | Covered all sitemap URLs, 202 unique internal links, 72 redirect sources, and URL variants (`index.html`, UTM query, trailing slash, uppercase, Title-case, www host). |
| Headless Chrome tests | Hero test at 6 viewports, throttled; mobile lab run on 8 routes; mobile menu; body font sizes; contact form with the request intercepted; click-event and PII checks on the dataLayer. |
| Live production checks | Public HTTP fetches of 7 URLs, `robots.txt`, `sitemap.xml` and the public GTM container script |
| External profiles | 8 public profile URLs fetched for CAU-09: 2 readable, 2 HTTP 403, 4 with no readable content |

**Not executed:**

- Lighthouse and PageSpeed Insights.
- Field Core Web Vitals.
- Google Search Console, GA4 and GTM workspace checks (no access).
- Rich Results Test and the Schema.org validator (external tools); JSON-LD was parsed locally instead.
- A real enquiry submission (not permitted).
- A logged-in check of the Facebook, Instagram, YouTube and Pinterest profiles.
- Real-device testing.

**Changes made during this audit:** none to the site code. The only file added is this report.
