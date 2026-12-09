# Remaining Issues Resolution Report: AI Agent Development Services

**Date:** 9 December 2026
**Follows:** `seo-reports/ai-agent-development-optimisation-report.md` (same date)
**Status:** all changes are in the working tree and verified on a local production build (`next start`, port 3473). **Not committed, pushed or deployed.** No owner or legal approval has been given or assumed.

Status key:
- **PASS:** tested and correct
- **FIXED:** changed in this task and re-tested
- **OWNER CONFIRMATION REQUIRED**
- **ADVISER REVIEW REQUIRED**
- **WARNING**
- **FAIL**
- **NOT TESTED**

## 1. Original outstanding issues

| # | Issue from the 9 Dec audit | Final status |
|---|---|---|
| 1 | Owner VERIFY items: tool-using agents, multi-agent and MCP experience, seven named platforms | Platform wording **FIXED**; capabilities **OWNER CONFIRMATION REQUIRED** |
| 2 | Data protection adviser review of the automated decision-making paragraph | Wording **FIXED**; **ADVISER REVIEW REQUIRED** |
| 3 | Shared phone and email links about 20 px tall (below the WCAG 2.2 24 px target) | **FIXED** |
| 4 | `/services/aiservices` pillar has no Open Graph image | **FIXED** |
| 5 | (New in this brief) PDF verification | **PASS** (regenerated after copy changes) |

## 2. Issues resolved

| Item | Status | Summary |
|---|---|---|
| Platform "experience" claim | **FIXED** | Reworded as possible integrations, conditional on API access, permissions, licensing and scope |
| Automated decision-making paragraph | **FIXED** (pending adviser review) | Corrected the legal framing and removed any suggestion that controls equal compliance |
| Absolute access-control statements | **FIXED** | Two "cannot" statements and one FAQ promise softened to accurate design statements |
| Prompt injection | **FIXED** | Added that no defence removes the risk entirely |
| Tap targets (scoping block) | **FIXED** | Phone link 20 px → 44 px on all 45 pages that use it |
| Tap targets (final CTA) | **FIXED** | Phone and email links 20 px → 40 px on all pages that use the shared component, plus 2 About pages with copied markup |
| Keyboard focus | **FIXED** | Explicit 2 px `focus-visible` ring added to every changed link |
| Pillar social image | **FIXED** | New 1200 × 630 `opengraph-image` and `twitter-image` using the site's `serviceOgImage` convention |
| Agent overview PDF | **PASS** | Regenerated with the existing script; content matches the page |

## 3. Issues requiring owner confirmation

**OWNER CONFIRMATION REQUIRED** for each item below; details are in `capability-claims-audit.md`.

1. ClickMasters delivers tool-using AI agents (hero and services copy).
2. Multi-agent systems are a real offer. If not, remove the services card and the schema `serviceType` "Multi-agent systems development".
3. Any delivered integration with Salesforce, SAP ERP, ServiceNow, HubSpot, Microsoft Dynamics, Oracle Cloud or Jira. With evidence, the "experience" wording could be restored for those platforms only.
4. MCP: the copy says "assessed per project" and claims no implementation. Confirm or remove.
5. The technology stack, the OWASP design practice, and the site-wide commercial terms and proof points.
6. The **same unverified platform claim on three sibling pages** (AI Automation, AI Development, Generative AI). These were not changed, because the task covers this page only. Approve the same rewording there if needed.

## 4. Issues requiring data protection adviser review

**ADVISER REVIEW REQUIRED.** This report is not legal advice and no legal approval is claimed.

| Location | Original | Revised (now on the page and in the PDF) | Why it changed |
|---|---|---|---|
| Security › "Data privacy and automated decisions" | "Agents often process personal data, which remains subject to UK GDPR. Where an agent's output contributes to significant decisions about individuals, UK rules on automated decision-making, as updated by the Data (Use and Access) Act 2025, require safeguards such as meaningful human involvement and the ability to contest decisions. We design agents so people stay in the loop for consequential decisions, and can supply technical detail for a Data Protection Impact Assessment. This is technical support, not legal advice; your data protection adviser should confirm your obligations." | "Agents often process personal data, so UK GDPR and the Data Protection Act 2018 apply. Permissions, approvals and audit logs support compliance but do not by themselves make a system compliant. UK rules on automated decision-making, as amended by the Data (Use and Access) Act 2025, restrict significant decisions about people that are based solely on automated processing and require safeguards, such as telling people about the decision and letting them make representations, obtain human intervention and contest it. We design agents so a person reviews consequential decisions about individuals, with logs showing what the agent did and why, and can supply technical detail for a Data Protection Impact Assessment. This is technical information, not legal advice; your data protection adviser should confirm your obligations." | The original applied the rules to any decision an agent's output "contributes to". The statutory safeguards concern decisions based **solely** on automated processing. The original also listed "meaningful human involvement" as a safeguard, when meaningful human involvement is what takes a decision outside "solely automated". The revision names the safeguards, adds the DPA 2018, says controls do not by themselves make a system compliant, and adds transparency through logs. |
| Security › Authentication | "…so they cannot reach data the user could not." | "…so an agent is limited to the data that account is permitted to reach." | Absolute promise replaced with an accurate design statement |
| Security › Least-privilege tools | "An agent cannot do anything its tools do not allow." | "An agent can only act through the tools it is given, and each tool enforces its own limits." | Same |
| FAQ › company documents | "…so answers reflect current policy and each user only sees what they are allowed to." | "…so answers reflect current documents, and results can be filtered by each user's existing access rights." | Removed an unconditional access promise |

**Adviser to confirm:**
- the description of the amended automated decision-making rules
- whether those provisions are in force for the client's processing
- any extra restriction on special category data
- that nothing implies automatic compliance

Reviewed and already acceptable:
- No GDPR-compliance or certification claim exists on the page.
- Every high-impact action is described with approval, permissions, audit logs and escalation (hero stats, autonomy table, security section, FAQs).
- The FAQ "When should a business avoid using an autonomous AI agent?" already excludes unreviewed decisions that significantly affect individuals.

## 5. Business capability claim audit

The full table is in `capability-claims-audit.md`. Summary:

| Claim | Status |
|---|---|
| Tool-using AI agent development | OWNER CONFIRMATION REQUIRED (unchanged offer wording) |
| Multi-agent systems | UNVERIFIED experience; offer needs OWNER CONFIRMATION (copy already conditional) |
| Model Context Protocol | UNVERIFIED; no implementation claimed (unchanged) |
| Salesforce, SAP ERP, ServiceNow, HubSpot, Microsoft Dynamics, Oracle Cloud, Jira | UNVERIFIED → **FIXED** (reworded as possible integrations) |
| Free 30-minute scoping call | VERIFIED (existing site offer) |

## 6. Exact files changed

| File | Change |
|---|---|
| `app/services/aiservices/ai-agent-development/content.ts` | Platform wording; data protection paragraph; 2 access-control statements; prompt injection sentence; documents FAQ; source comments marking owner and adviser items |
| `app/Components/ScopingCallBlock.jsx` | Phone link: `min-h-11` (44 px), `rounded-md`, `focus-visible` outline in brand purple |
| `app/Components/ServicePageSections.jsx` | `FinalCta` phone and email links: `min-h-10` (40 px), `rounded-md`, white `focus-visible` outline; list spacing `space-y-3` → `space-y-1`; `pt-2` on the response-time note |
| `app/about/mission-vision/page.jsx` | Same change as `FinalCta` (the page has its own copy of that markup) |
| `app/about/who-we-are/page.jsx` | Same |
| `app/services/aiservices/content.ts` | New `OG` export (title, accent and service labels for the social image) |
| **New:** `app/services/aiservices/opengraph-image.tsx` | Pillar Open Graph image (1200 × 630, `serviceOgImage`) |
| **New:** `app/services/aiservices/twitter-image.tsx` | Re-exports the Open Graph image, as every child page does |
| `public/assets/Services/ai-agents/clickmasters-ai-agent-development-services.pdf` | Regenerated with `npm run ai-agent-development:pdf` (URL unchanged) |
| **New:** `seo-reports/ai-agent-development/capability-claims-audit.md`, this report | Deliverables |

Backups (pre-edit) are in `seo-reports/ai-agent-development/_backup/`:
- `content.ts.pre-remaining-issues.bak`
- `ScopingCallBlock.jsx.bak`
- `ServicePageSections.jsx.bak`
- `aiservices-content.ts.bak`
- `app_about_mission-vision_page.jsx.bak`
- `app_about_who-we-are_page.jsx.bak`

No global CSS was changed. The URL, canonical, metadata, keyword strategy, schema and all other page content are unchanged.

## 7. Before-and-after accessibility measurements

**Method:** a Chrome DevTools Protocol script (local production build) loaded **all 119 sitemap URLs**. It measured the rendered height of every `tel:` and `mailto:` link inside the scoping block (`section[aria-labelledby="scoping-heading"]`) and final CTA (`section[aria-labelledby="cta-heading"]`), and the distance to the nearest other control. 112 pages have a final CTA; 45 have the scoping block.

| Target | Viewport | Before (height) | After (height) | Status |
|---|---|---|---|---|
| Scoping block phone link (45 pages) | 1440 / 390 / 375 | 20 px | **44 px** (matches the adjacent 44 px button) | **FIXED** |
| Final CTA phone link (shared, 109 pages + 2 About pages) | 1440 / 390 | 20 px | **40 px** | **FIXED** |
| Final CTA email link | 1440 | 20 px | **40 px** | **FIXED** |
| Final CTA email link | 390 / 375 | 40 px (wraps onto 2 lines) | 40 px | PASS |
| `/technologies/aws-cloud` phone (a CTA button) | all | 50 px | 50 px | PASS (unchanged) |
| `/about` "Prefer to talk? Call … or email …" | all | 16 px phone / 36 px email | unchanged | **PASS** under the WCAG 2.2 *inline* exception (the links sit in a sentence) |

Spacing: after the change every measured target, apart from the inline /about link, is at least 36 px tall, so the WCAG 2.2 spacing alternative for undersized targets no longer applies. The gap between the phone and email rows is 4 px.

**Keyboard focus** (agent page, real Tab key events at 1440 and 375 px):
- Tab reaches the scoping phone link, and the final-CTA phone and email links, in DOM order.
- `:focus-visible` matches on each one.
- Computed outline is `solid 2px rgb(175,0,232)` on the light card and `solid 2px rgb(255,255,255)` on the dark card.
- Screenshots confirm the ring is visible.

**Visual:**
- The text size, colours and icons of the links are unchanged.
- The final-CTA contact card is about 32 px taller on desktop and about 12 px taller on mobile (calculated from the spacing changes, not measured).
- No horizontal overflow on the agent page at 1440, 390 or 375 px.

## 8. Open Graph image verification

| Check | Result | Status |
|---|---|---|
| How child pages do it | `opengraph-image.tsx` calling `serviceOgImage(OG)` from `app/lib/service-og.tsx`, and `twitter-image.tsx` re-exporting it | inspected |
| Pillar before | no `opengraph-image` in `app/services/aiservices/`; `<head>` had no `og:image` | confirmed |
| Route | `/services/aiservices/opengraph-image` and `/twitter-image` prerendered (build output `○`) | **PASS** |
| HTTP | both **200**, `image/png`, 61,804 bytes | **PASS** |
| Dimensions | PNG header 1200 × 630 | **PASS** |
| `<head>` | `og:image` (+type, 1200, 630, alt "AI Services UK – ClickMasters") and `twitter:image` (+ same) present | **PASS** |
| Content | Logo, "AI Services", "Built around your data and systems", and labels for the six services the pillar covers. No claims, awards or statistics. Visually checked. | **PASS** |
| Child pages | AI Agent, RAG and AI Automation `og:image` still point to their own routes | **PASS** |

## 9. PDF verification

| Check | Result | Status |
|---|---|---|
| File exists | `public/assets/Services/ai-agents/clickmasters-ai-agent-development-services.pdf`, 639 KB | **PASS** |
| Valid PDF | opens in PyMuPDF; 18 pages; not encrypted; title "ClickMasters AI Agent Development Services" | **PASS** |
| Download | local production build: **200** `application/pdf`; served bytes identical to the repository file | **PASS** |
| Page link | 2 links (hero and download section) to the same URL with `download="ClickMasters-AI-Agent-Development-Services.pdf"` | **PASS** |
| Readable, no raw Markdown | 0 `**` or `](/` sequences; no near-empty pages | **PASS** |
| Consistent with the page | Regenerated after this task's copy changes; contains the new data protection wording, architectures block and new FAQs | **PASS** |
| Links inside the PDF | 21, all to the site's own domain | **PASS** |
| Note | The PDF has never included the "Choosing a partner" section, so the platform list was not in it before or after | info |

## 10. Build and test results (final run, after all edits)

| Command or check | Result | Status |
|---|---|---|
| `npm run build` | exit 0; 0 error or warning lines | **PASS** |
| `npx tsc --noEmit` | exit 0 | **PASS** |
| `npx eslint .` | 0 errors; 9 warnings, all in files not touched (same as previous audit) | **PASS** (warnings already there) |
| `npm run test:tools` | 34 pass, 0 fail | **PASS** |
| `npm run check:pages -- http://localhost:3473` | All pages passed | **PASS** |
| Nested URL only indexable; short URL | `/services/ai-agent-development` → **301** → nested (one hop); nested 200 | **PASS** |
| Canonical | self-referencing | **PASS** |
| Title, description, robots | unchanged; `index, follow` | **PASS** |
| Sitemap | nested URL only | **PASS** |
| Service schema | `isRelatedTo` = `…/services/aiservices#service` | **PASS** |
| OfferCatalog | 9 offers = the 9 visible service cards | **PASS** |
| FAQPage | 20 questions, all questions and answers visible | **PASS** |
| Duplicate JSON-LD | none (`@id`s unique; one each of WebPage, BreadcrumbList, Service, FAQPage) | **PASS** |
| Internal links | 83 unique, all 200 | **PASS** |
| Images | 9/9 load, all with alt text | **PASS** |
| Browser console | 0 messages or exceptions at 1440, 390 and 375 px | **PASS** |
| Mobile 375 / 390 px | no horizontal overflow on the agent page | **PASS** |
| Tap targets, keyboard focus | see section 7 | **FIXED** |
| Social images | see section 8 | **PASS** |

**Compared with the previous audit:** every previous PASS still passes, with the same link count (83) and FAQ count (20). The previous tap-target WARNING is now FIXED. The previous "pillar social image" recommendation is now FIXED.

## 11. Remaining limitations

| Item | Status |
|---|---|
| Google Rich Results Test, Schema.org Validator | **NOT TESTED** (needs the deployed public URL) |
| Physical phones | **NOT TESTED** (Chrome device emulation only) |
| Screen reader walkthrough | **NOT TESTED** |
| Horizontal overflow at 390/375 px on 12 other pages: the 9 case studies, `/privacy-policy`, `/terms-and-conditions`, `/services/enterprise-cloud`; plus `/resources/guides/rest-api-design-guide` at 375 px (1 px, from the global navbar) | **WARNING** (already there; identical before and after this work at 390 px; outside scope; not caused by these changes) |
| Footer phone and email links (site-wide footer) | **WARNING** (not part of the shared CTA components and not measured; worth a separate check) |
| Same unverified platform claim on AI Automation, AI Development and Generative AI pages | **OWNER CONFIRMATION REQUIRED** |
| Data protection wording | **ADVISER REVIEW REQUIRED** |

## 12. Post-deployment checklist

- [ ] Owner confirms or rejects the items in section 3 (update copy accordingly)
- [ ] Data protection adviser reviews the section 4 wording
- [ ] Review the diff and approve a commit (no permission given yet)
- [ ] Deploy through the normal pipeline
- [ ] `/services/aiservices/opengraph-image` returns 200 `image/png` on the live domain; test the pillar URL in the LinkedIn Post Inspector and the Facebook Sharing Debugger to refresh cached previews
- [ ] Live agent page: 200, self canonical; `/services/ai-agent-development` 301 in one hop
- [ ] Download the live PDF (200, `application/pdf`)
- [ ] Run Google Rich Results Test and Schema.org Validator on the live agent page
- [ ] Tab through the scoping block and final CTA on a real phone and a desktop browser
- [ ] Request indexing for the agent page and the pillar in Search Console
