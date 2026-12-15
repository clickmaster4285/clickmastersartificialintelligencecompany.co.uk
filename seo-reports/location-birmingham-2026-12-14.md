# /locations/birmingham (14 Dec 2026)

## Before
- /locations/birmingham was the shared placeholder from app/locations/[slug]: about 77 words, noindex, follow, and not in the sitemap. Its nav status was "placeholder".

## Change
- New real page: app/locations/birmingham/page.jsx and content.ts. The real folder takes precedence over [slug], so no duplicate route exists.
- app/config/navigation.ts: Birmingham changed from "placeholder" to "live", which makes it indexed and adds it to the sitemap. Its nav keyword is now "AI development company Birmingham".
- app/locations/page.jsx: comment only. London, Manchester and Birmingham are live; 9 city pages are still placeholders.

## SEO
- H1: AI Development Company in Birmingham
- Title: "AI Development Company in Birmingham | ClickMasters" (51 characters). The suggested title would have been 70 characters with the site suffix.
- Description: 148 characters
- Canonical: /locations/birmingham. Robots: index, follow.
- Schema: WebPage, BreadcrumbList (Home > Locations > Birmingham) and FAQPage (8), plus the site-wide Organization and WebSite. There is no LocalBusiness or address schema.
- About 2,160 words, with 8 H2s.
- Shared 8-word phrases: 3.2% with London and 5.4% with Manchester.

## How it differs from London and Manchester
- Focuses on automotive, quality inspection and the supply chain.
- Each use case has a "Data needed" note and links to the matching service:
  - Computer Vision for inspection
  - Predictive Analytics for forecasting
  - RAG for knowledge assistants
- The integration section is shown as a six-step data flow: trigger, permissions, validation, AI with RAG, rules and approval, then write-back and audit log.
- A different hypothetical example, clearly labelled: visual defect detection at a component supplier.
- West Midlands context:
  - the Manufacturing Technology Centre in Coventry
  - WMG at the University of Warwick
  - Birmingham's Clean Air Zone (Brum Breathes)
- No office, clients, partnerships, awards or results are claimed.
- The automotive sector card has no link, because no automotive industry page exists. This avoids linking the manufacturing page twice.

## Open points
- D1 / R24: three city pages are now indexed; 9 remain placeholders.
- Watch Search Console for overlap between the city pages and the service pages.
