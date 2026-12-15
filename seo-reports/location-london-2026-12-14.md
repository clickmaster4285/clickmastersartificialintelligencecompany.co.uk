# /locations/london (14 Dec 2026)

## Before
- /locations/london was served by the shared placeholder template, app/locations/[slug].
- It was an identical, roughly 77-word stub with robots "noindex, follow", and it was not in the sitemap. The nav status was "placeholder".

## Change
- A real page now exists: app/locations/london/page.jsx plus content.ts. The real folder takes precedence over [slug], so there is no duplicate route.
- In app/config/navigation.ts, London's status changed from "placeholder" to "live". As a result the page is indexed, appears in the sitemap and is no longer pre-rendered by the placeholder route. Its nav keyword is now "AI development company London".
- The comment in app/locations/page.jsx was updated to say that London is live.

## SEO
- H1: AI Development Company in London
- Title: "AI Development Company in London | ClickMasters" (47 characters). The suggested title, "AI Development Company London | Custom AI Solutions", would be 66 characters once the site suffix is added.
- Description: 154 characters
- Canonical: /locations/london. Robots: index, follow.
- Schema: WebPage, BreadcrumbList (Home > Locations > London) and FAQPage (8), plus the site-wide Organization and WebSite. There is no LocalBusiness, address or city schema.
- About 2,050 words, with 7 H2s.

## London-specific content (verifiable context only)
- The capital's sector mix is described in qualitative terms. No statistics are given.
- Regulated firms: the FCA applies its existing rules, such as the Consumer Duty, to firms' use of AI. Sources: the FCA AI update and the Consumer Duty page.
- The GLA London Datastore is mentioned as an open-data source, subject to each dataset's licence.
- The ULEZ, the Congestion Charge and delivery windows are mentioned as constraints for logistics planning. There is no TfL link, because TfL returns 403 to automated checks.
- Sector examples are labelled as illustrative. No London clients, office, staff, awards or testimonials are mentioned.

## Open points
- Decision D1 / R24: London is now an indexed city page. The other 11 city pages stay noindex placeholders.
- Watch Search Console for overlap between /locations/london and /locations, and between /locations/london and the service pages.
