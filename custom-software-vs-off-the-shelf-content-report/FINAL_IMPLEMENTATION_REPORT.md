# Final Implementation Report: Custom Software vs Off-the-Shelf Software (2026)

**Final URL:** https://clickmastersartificialintelligencecompany.co.uk/resources/guides/custom-software-vs-off-the-shelf-software
(local: http://localhost:3000/resources/guides/custom-software-vs-off-the-shelf-software). The existing route was improved; no new route or duplicate article was created.

**Project location:** the Next.js app is `C:\Users\PC\Desktop\ukk` (the `ukconetnet` folder holds SEO packs only).

## Delivered
- Complete article (about 6,500 words): intro with short answer, 13 H2 sections as briefed, 15-factor comparison table, 8 business scenarios, TCO table and cost-planning framework, security and UK GDPR, switching indicators, 10-step decision framework, 12-item checklist, ClickMasters section, 10 FAQs.
- **Download option:** a real PDF of the full guide, offered from the hero, the sidebar and a box after the article. Rebuild with `npm run guide:pdf` after editing the text.
- Hero image, mobile table of contents, decision-point callouts, related services (pillar, custom, web app, MVP/SaaS), related resources, professional CTA with a service link.
- SEO: new 71-character title, 158-character description, canonical, OG, Article + BreadcrumbList + FAQPage schema, sitemap, `index, follow`.

## Keywords
Primary: custom software vs off-the-shelf software. Secondary themes: see KEYWORD_OWNERSHIP_MAP.md.

## Four required internal links
1. `/services/softwaredevelopment`: "software development services", section 1 closing paragraph
2. `/services/custom-software-development`: "custom software development services", section 13 (plus CTA: "how our bespoke software projects work")
3. `/services/web-application-development`: "web application development", section 4, integrations bullet
4. `/services/mvp-saas-development`: "MVP and SaaS development", section 8, startups scenario
Extras: SRS guide (section 1) and cost calculator (section 9). Inbound: pillar related-links row → guide.

## Validation (actually run)
ESLint 0 errors (9 pre-existing warnings) · tsc clean · production build passing (run by the parallel session ukk-e7; output verified by me) · route, links, PDF, sitemap all 200 · schema without duplicates. Details in TECHNICAL_SEO_VALIDATION.md.

## Remaining issues / owner actions
1. **Parallel work:** another session (ukk-e7) was refactoring blog/guides at the same time. It temporarily broke the build, then fixed it, and adapted `guides/[slug]/page.jsx` while keeping my changes. Review both sets of changes together before deploying.
2. Open the ICO DPIA link manually (ICO blocks automated checks).
3. Optionally add ClickMasters' standard IP/code-ownership terms to section 13 and FAQ 6 once confirmed (currently general on purpose).
4. Check the page once on a real phone (headless screenshots crop at 390 px).
5. Not deployed or committed. Deployment needs your approval.
