# /locations/newcastle (14 Dec 2026)

## Before
- /locations/newcastle was served by the shared placeholder from app/locations/[slug]. It was noindex and not in the sitemap, and its nav status was "placeholder".

## Change
- New real page: app/locations/newcastle/page.jsx and content.ts. The real folder takes precedence over [slug], so there is no duplicate route.
- app/config/navigation.ts: Newcastle changed from "placeholder" to "live", with the keyword "AI development company Newcastle".
- app/locations/page.jsx: comment only. Ten city pages are now live and 2 remain placeholders (Nottingham and Cardiff, both still noindex).
- No shared components were changed.

## SEO
- H1: AI Development Company in Newcastle
- Title: "AI Development Company in Newcastle | ClickMasters" (50 characters)
- Description (149 characters): "AI development for Newcastle upon Tyne and North East businesses: custom AI, automation, AI agents and integration, delivered remotely across the UK."
- Canonical: /locations/newcastle. Robots: index, follow. The page is in the sitemap.
- Schema:
  - WebPage, BreadcrumbList (Home > Locations > Newcastle) and FAQPage (9 questions), plus the site-wide Organization and WebSite.
  - No LocalBusiness and no address.
  - FAQPage follows the project convention. Google currently shows FAQ rich results only for well-known government and health sites.
- About 2,230 words: 11 H2s, 55 H3s and 5 H4s. No heading levels are skipped.
- Shared 8-word phrases with the other nine city pages: 0.8–4.0%. The highest is Sheffield at 4.0%.

## Sources (checked 14 Dec 2026, all linked and paraphrased)
- Invest Newcastle sectors
- Newcastle University: The North East of England
- Northern Growth Strategy: Next Steps (GOV.UK)

No statistics or company names were reused.

## What makes this page different from the other city pages
- The hero shows "Questions we ask in the first call" instead of a photo.
- Use cases appear as sector rows, each with a "People in charge" column.
- Integration is explained through three autonomy levels: read and inform, suggest and approve, act within limits.
- A "How we help" sequence covers: assess requirements, plan, develop, integrate and test.
- A labelled hypothetical example describes an AI agent that prepares maintenance work packs with read-only access and planner approval.
- The image is the existing illustrative team photo, assets/location/image10.webp, captioned as illustrative.
