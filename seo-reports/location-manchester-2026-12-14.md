# /locations/manchester (14 Dec 2026)

## Before
- /locations/manchester was the shared placeholder from app/locations/[slug]: about 77 words, noindex, follow, and not in the sitemap. Its nav status was "placeholder".

## Change
- New real page: app/locations/manchester/page.jsx and content.ts. The real folder takes precedence over [slug], so no duplicate route exists.
- app/config/navigation.ts: Manchester changed from "placeholder" to "live", which makes it indexed and adds it to the sitemap. Its nav keyword is now "AI development company Manchester".
- app/locations/page.jsx: comment only. London and Manchester are live; 10 city pages are still placeholders.

## SEO
- H1: AI Development Company in Manchester
- Title: "AI Development Company in Manchester | ClickMasters" (51 characters). The suggested title would have been 70 characters with the site suffix.
- Description: 155 characters.
- Canonical: /locations/manchester. Robots: index, follow.
- Schema: WebPage, BreadcrumbList (Home > Locations > Manchester) and FAQPage (8), plus the site-wide Organization and WebSite. There is no LocalBusiness or address schema.
- About 2,145 words, with 8 H2s.
- Shared 8-word phrases with /locations/london: 2.9%.

## How it differs from London
- Leans towards manufacturing and integration.
- Has a dedicated "Connecting AI with existing business systems" section covering APIs, middleware, events, RAG and custom connectors.
- Includes a hypothetical example, clearly labelled: predictive maintenance at an engineering firm.
- Its applications are different: predictive maintenance and cross-application workflows.
- Uses Manchester-specific context:
  - Made Smarter, a national programme for SME manufacturers
  - the University of Manchester's National Graphene Institute
  - MediaCityUK in Salford
- The GMCA site was not linked, because it returns 403 to automated checks.
- No office, clients, partnerships, awards or results are claimed.

## Open points
- D1 / R24: two city pages are now indexed; 10 remain placeholders.
- Watch Search Console for overlap between the city pages and the service pages.
