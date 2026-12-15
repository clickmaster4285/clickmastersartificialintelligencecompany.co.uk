# /locations/cardiff (14 Dec 2026)

## Before
- /locations/cardiff was served by the shared placeholder in app/locations/[slug]. It was noindex and not in the sitemap, and its nav status was "placeholder".

## Change
- New real page: app/locations/cardiff/page.jsx and content.ts. The real folder takes precedence over [slug], so there is no duplicate route.
- app/config/navigation.ts: Cardiff changed from "placeholder" to "live", with the keyword "AI development company Cardiff".
- app/locations/page.jsx: comment only. All 12 city pages are now live and indexed, and all 12 are in the sitemap (checked).
  - The hub's visible copy does not depend on status, so nothing user-facing changed there.
- No shared components were changed.

## SEO
- H1: AI Development Company in Cardiff
- Title: "AI Development Company in Cardiff | ClickMasters" (48 characters)
- Description (140 characters): "AI development services for Cardiff and South Wales businesses: custom AI, automation, AI agents and system integration, delivered remotely."
- Canonical: /locations/cardiff. Robots: index, follow. In the sitemap.
- Schema: WebPage, BreadcrumbList (Home > Locations > Cardiff) and FAQPage (9), plus the site-wide Organization and WebSite.
  - No LocalBusiness and no address.
  - FAQPage follows the project convention. Google limits FAQ rich results to well-known government and health sites.
- About 2,170 words: 11 H2s, 54 H3s and 13 H4s. No skipped heading levels.
- Shared 8-word phrases with the other eleven city pages: 0.4–2.8%.

## Sources (checked 14 Dec 2026)
- Linked:
  - Cardiff Capital Region priority sectors (about-ccr)
  - Cardiff University "Work with us"
- Not linked: businesswales.gov.wales, which showed a maintenance page (403).

All source content was paraphrased. No statistics or company names were reused.

## Distinct structure
- Sectors are grouped into three clusters (9 sectors; 6 linked to existing industry pages).
- Use cases list "Data involved" and "Decision owner". Clinical, financial and editorial decisions stay with people.
- A Welsh-language note says model quality in Welsh varies, should be tested on the client's own content, and needs review by fluent speakers before publishing.
- Hypothetical example: making a production archive searchable, with read-only access and rights decisions kept by the production team.
- "Ways to work with us": discovery, pilot, full build, ongoing support. No prices or durations are given.
- A four-stage integration flow (your systems, integration layer, AI service, people and records), with a safeguard at each stage.
