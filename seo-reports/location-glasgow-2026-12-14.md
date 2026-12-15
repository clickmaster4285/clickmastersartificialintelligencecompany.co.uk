# /locations/glasgow (14 Dec 2026)

## Before
- /locations/glasgow was the shared placeholder from app/locations/[slug]: about 77 words, noindex, follow, and not in the sitemap. Its nav status was "placeholder".

## Change
- New real page: app/locations/glasgow/page.jsx and content.ts. The real folder takes precedence over [slug], so no duplicate route exists.
- app/config/navigation.ts: Glasgow changed from "placeholder" to "live", which makes it indexed and adds it to the sitemap. Its nav keyword is now "AI development company Glasgow".
- app/locations/page.jsx: comment only. Five city pages are live and 7 are still placeholders.

## SEO
- H1: AI Development Company in Glasgow
- Title: "AI Development Company in Glasgow | ClickMasters" (48 characters). The suggested title would have been 67 characters with the site suffix.
- Description: 150 characters.
- Canonical: /locations/glasgow. Robots: index, follow.
- Schema: WebPage, BreadcrumbList (Home > Locations > Glasgow) and FAQPage (8), plus the site-wide Organization and WebSite. There is no LocalBusiness or address schema.
- About 2,060 words, with 8 H2s and 1 table.
- Shared 8-word phrases: 3.9% with London, 3.9% with Manchester, 5.5% with Birmingham and 5.0% with Leeds.

## How it differs from the other city pages
- Focuses on engineering and energy.
- Use cases are presented as a table: what it does, the data it relies on, how it is tested and where people stay involved. A note says data quality comes first.
- The integration section is a "when → approach" decision guide: API, middleware, RAG, or a connector for legacy systems. The controls card applies to every approach.
- A different hypothetical example, clearly labelled: analysing inspection reports for a renewable energy operator.
- Scottish context:
  - NMIS and the University of Strathclyde's Advanced Forming Research Centre (both links return 200)
  - Data protection law applies UK-wide, including Scotland.
- The energy sector card has no link, because no energy industry page exists.
- Not linked:
  - Glasgow City Council's Low Emission Zone page, which returned 403
  - the Scottish AI Alliance site, whose domain has expired
- No office, branch, clients, partnerships, awards or results are claimed.

## Open points
- D1 / R24: five city pages are now indexed; 7 remain placeholders.
- Watch Search Console for overlap between the city pages and the service pages.
