# UK locations hub: /locations (14 Dec 2026)

## Findings before editing
- **/locations (app/locations/page.jsx)**
  - Indexed. H1 was "Where We Work". About 550 words.
  - Covered the UK, US and international markets, with contact lines.
  - Already linked to service and industry pages.
  - Did not link to any city page, and had no FAQs.
- **12 city routes**
  - All are served by app/locations/[slug]/page.tsx, which uses the PlaceholderPage template. The slugs come from app/config/navigation.ts, with status "placeholder".
  - Routes: london, manchester, birmingham, leeds, glasgow, edinburgh, bristol, liverpool, sheffield, newcastle, nottingham, cardiff.
  - Each page is an identical placeholder of about 77 words. Only the city name differs.
  - Each has robots "noindex, follow", a self-canonical, and is excluded from the sitemap.
  - This is intentional, not accidental. It is documented in navigation.ts and in roadmap R24 / pending approval D1 ("keep noindex; build a city page only with genuinely local evidence").
  - None is unintentionally noindex.

## Changes
- **app/locations/page.jsx: rebuilt.** It now uses the shared service-page sections (ServiceHero, ProcessGrid, FaqSection, FinalCta) and contains:
  - H1 "AI Development Services Across the UK"
  - a remote-delivery explanation
  - 8 service cards
  - 6 industry cards
  - 4 remote delivery steps
  - a city grid grouped by nation (England 9, Scotland 2, Wales 1), read from the navigation config, so no URLs are hard-coded
  - a Northern Ireland / elsewhere note
  - 8 FAQs
  - a CTA
  - Copy is about 1,335 words. The previous version is backed up in the session scratchpad only.
- **app/lib/seo-pages.ts: locations SEO updated.**
  - Title: "AI Development Services Across the UK" (52 characters with the suffix)
  - Description: 151 characters

## Accuracy
- No offices, branches, local staff, addresses, clients or projects are claimed. The FAQ says explicitly that there are no offices.
- There is no LocalBusiness or city schema. Schema: WebPage, BreadcrumbList and FAQPage (8), plus the site-wide Organization and WebSite.
- Claims reused from the existing page and site config:
  - remote delivery by video call, shared project board and sprint reviews
  - UK GDPR in mind
  - UK cloud regions possible
  - in-person workshops discussed when helpful
  - the response time
  - the UK, US and Pakistan lines

## Owner decision still open (D1 / R24)
- The hub now links to the 12 city pages, as the brief asked, but those pages are still thin, noindex placeholders.
- Options:
  1. keep them as they are
  2. remove the city grid and menu links
  3. write genuinely city-specific content only where there is real local evidence
- Until then, city pages should not be switched to index.
