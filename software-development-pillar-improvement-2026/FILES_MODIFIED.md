# Files Modified: Software Development Pillar Improvement (3 December 2026)

Nothing was committed, pushed or deployed. Pre-change copies of the substantially edited files are in `_backup/` with a `.bak` suffix (TypeScript ignores them). Git also holds the originals.

| File | Change |
|---|---|
| `app/services/softwaredevelopment/content.ts` | Header comment (keyword ownership); H1 accent; meta description; new `SERVICE_NAV`; services intro; "Typical uses" on cards; custom-vs-general note; new microservices card; database card promoted; new `ENTERPRISE` section data; Laravel added; technology names linked; `/technologies` hub link; `/industries` link in note; "why" section retitled and reframed; FAQs rewritten (12, parent-level); Service schema catalogue extended to 7 |
| `app/services/softwaredevelopment/page.jsx` | New "Jump to a service" nav strip; "Typical uses" and note rendering on cards; enterprise box became a jump link; new `#enterprise` section; technology hub link; RichText for the industries note and "why" intro |
| `app/services/custom-software-development/content.ts` | New `WHAT_IS.scope` sentence linking to the parent |
| `app/services/custom-software-development/page.jsx` | Renders the scope sentence; `RichText` import; breadcrumb now Services › Software Development › Custom Software Development |
| `app/services/web-application-development/page.jsx` | Breadcrumb adds the Software Development level |
| `app/services/mobile-app-development/page.jsx` | Breadcrumb adds the Software Development level |
| `app/services/mvp-saas-development/page.jsx` | Breadcrumb adds the Software Development level |
| `app/lib/internal-links.ts` | Overlap comment updated (custom/softwaredevelopment pair resolved); child → parent links for 5 children; sibling links (web ↔ SaaS, SaaS → cloud, mobile → Node.js); 3 supporting links on the parent; limit comment changed to 3–8 links |
| `app/config/editorial.ts` | `LAST_REVIEWED` for `/services/softwaredevelopment` set to 2026-12-03 |
| `seo-topical-map-implementation-2026/PENDING_APPROVALS.md` | A2 (custom vs softwaredevelopment) marked resolved by this brief |

**Not modified:** `microservices-architecture` (its breadcrumb already pointed to the parent; it gains a back link only through `RELATED_LINKS`), shared components, navigation, sitemap, robots, redirects, and every other page.

**New:** this folder with 8 deliverables and `_backup/`.
