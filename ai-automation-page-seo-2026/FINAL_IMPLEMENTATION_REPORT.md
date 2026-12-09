# SEO Audit and Strategic Optimisation: AI Automation Services Page

**Date:** 9 December 2026
**Page:** `/services/aiservices/ai-automation`, improved in place. The URL is unchanged.
**Parent pillar:** `/services/aiservices`
**Primary keyword:** AI automation services (UK, British English)
**Status:** in the working tree and verified on a local production build. **Not committed, pushed or deployed.**

---

## 1. Initial SEO audit findings

The page was already strong: about 6,000 words, a 5-way comparison table, a 10-step workflow, 10 service cards, 14 illustrative workflows, 6 purpose-drawn diagrams, 19 FAQs and a correct route, canonical and sitemap entry. The genuine weaknesses were narrow.

| # | Finding | Severity |
|---|---|---|
| 1 | The Service schema `isRelatedTo` pointed at `/services/aiservices/ai-development`, a sibling, instead of the AI Services pillar, the real parent entity. | High |
| 2 | The page had no link back to the pillar until the support section, more than halfway down. Its role within AI services, and its boundary with AI development, were not stated near the top. | Medium |
| 3 | Overlapping intent: the AI Development page's FAQ "What is the difference between AI automation and traditional RPA?" covers this page's topic but did not link here. The pillar FAQ "What is the difference between AI development and AI automation?" linked to neither page. | Medium |
| 4 | There was no contextual link to LLM fine-tuning, RAG or machine learning, the techniques that actually sit inside an AI step, and no explanation of which technique to use when. | Medium |
| 5 | Both final CTA buttons went to `/contact`. There was no CTA in the roughly 4,000 words between the hero and the end, and no download option. | Medium |
| 6 | The Service schema had no OfferCatalog, although 10 services are listed on the page, and its serviceType did not include "business process automation", a phrase used in an H2. | Low |
| 7 | The timeline FAQ gave no indication of how a rollout is phased. | Low |
| 8 | `dateModified` was still 26 Nov 2026. | Low |

**Healthy, left unchanged:**
- the title (60 chars) and meta description (147 chars), which already target the primary and secondary keywords naturally
- a single H1 and a clean H2/H3 hierarchy
- all 10 images have descriptive alt text
- a self-referencing canonical and `index, follow`
- BreadcrumbList, and all 19 FAQs matching the visible text
- the comparison table and diagrams

## 2. Route and canonical investigation

| Question | Finding (evidence) |
|---|---|
| Intended primary URL | `/services/aiservices/ai-automation` |
| Do both URLs exist in the repo? | Only the nested one is a page (`app/services/aiservices/ai-automation/`). `/services/ai-automation` exists only as a redirect in `next.config.ts`. The `[slug]` placeholder route doesn't generate it (`dynamicParams = false`, and only "placeholder" nav items are generated). |
| Live responses | `/services/ai-automation` → **301** → nested URL (one hop, final 200). `/services/aiservices/ai-automation` → **200**. `/services/aiservices` → **200**. The local production build gives the same results. |
| Duplicate pages? | No. There is one page and one redirect. |
| Sitemap | Live and local sitemaps list **only** the nested URL. |
| Canonical | Live and local: `https://clickmastersartificialintelligencecompany.co.uk/services/aiservices/ai-automation` (self-referencing) |
| Navigation and pillar links | The nav, the pillar card, the pillar FAQ and 40 source files all link to the nested URL. **0** internal links use the short URL. |
| Split link equity? | No. Any external links to the old short URL are consolidated by the permanent 301. |

**Decision: no route, redirect or canonical change.** The setup is already the safest one: one indexable URL, a one-hop permanent redirect from the legacy flat URL, a self-referencing canonical, and consistent internal links. Changing it would only risk the existing signals. Keep the redirect permanently.

## 3. Keyword mapping

| Keyword | Owner | Where it appears on this page |
|---|---|---|
| AI automation services (primary) | this page | Title, H1, eyebrow, services H2, FAQ H2, schema name |
| AI automation company UK / agency | this page | Title ("Automation Agency"), H2 eyebrow "AI automation company", H3 "What to look for in AI automation companies", agency FAQ |
| Business process automation | this page | H2 "Business Process Automation: Workflows We Can Automate", 2 FAQs, schema serviceType |
| AI workflow automation | this page | H2 "How AI Workflow Automation Works", schema serviceType |
| Intelligent process automation | this page | Comparison row, schema `alternateName` and serviceType. The AI Development page now links here with this anchor. |
| Enterprise AI automation | this page | H2 "Enterprise AI Automation" |
| Custom AI automation solutions | this page | H2 "…When Custom Makes Sense", service card "Custom business process automation service" |
| AI integration services | this page | Integrations section eyebrow, schema serviceType "Business systems integration" |
| AI services (broad) | `/services/aiservices` | Pillar, linked from this page's intro |
| Building AI applications and models | `/services/aiservices/ai-development` | Linked from this page's intro, which states the boundary |
| Autonomous multi-step agents | `/services/aiservices/ai-agent-development` | This page links to it from the comparison and support sections. Agents appear here only as one option inside a workflow. |

No search volumes, rankings, difficulty or traffic data were researched or invented.

## 4. Content changes

All additions are small and focused; no existing content was removed.

1. **Positioning paragraph** (in "What AI Automation Is"). It links up to the pillar ("AI services for UK businesses") and states the boundary with AI development, linking to it.
2. **New block, "Which AI Sits Inside the AI Step?"** (H3, under the 10 workflow steps). It covers four techniques (hosted model, fine-tuned model, retrieval, predictive model), each with when to use it, and links to LLM fine-tuning, RAG and machine learning. It ends with "if a rule can decide the step reliably, the step stays deterministic", which reinforces when *not* to use AI.
3. **Mid-page CTA** after the 14 workflows: "Have a Process in Mind?". It goes to the existing pre-filled enquiry route `/contact?service=AI%20automation#contact-form`, the same one the scoping-call block uses. "Free 30-minute scoping call" matches that block's existing "Free, no obligation" offer.
4. **Download:** a link under the hero buttons and a "Take the AI Automation Overview With You" section before the FAQ, for a 535 KB PDF generated from the page content (`npm run ai-automation:pdf`).
5. **Timeline FAQ:** adds that a timeline with milestones follows discovery, and that new workflows run alongside the manual process before taking over. This is consistent with the existing "Deployment and monitoring" step; no durations were invented.
6. **Final CTA:** the secondary button "Talk to an Automation Engineer" (a second link to `/contact`) is replaced by "Explore all AI services" → pillar.

Service offerings were reviewed and kept as they are: all 10 cards match the brief's list. "Enterprise workflow orchestration" is intentionally **not** promoted to a named service, because the content file has an owner VERIFY note on it.

## 5. Metadata before and after

| Field | Before | After |
|---|---|---|
| Title | AI Automation Services UK \| Automation Agency \| ClickMasters (60) | unchanged: already well targeted |
| Description | AI automation services for UK businesses: workflows across CRM, ERP and customer support. Rules first, AI where it helps, and people on exceptions. (147) | unchanged |
| og:title / twitter:title | AI Automation Services \| ClickMasters | unchanged |
| og:image / twitter:image | 1200×630 PNG, 200 | unchanged, verified |
| Canonical | self-referencing nested URL | unchanged, verified |
| Robots | index, follow | unchanged, verified |
| H1 | AI Automation Services UK: Workflows That Connect Your Systems | unchanged |
| WebPage `dateModified` / `lastReviewed` | 2026-11-26 | **2026-12-09** |

## 6. Schema changes (Service node)

| Property | Before | After |
|---|---|---|
| `isRelatedTo` | `…/services/aiservices/ai-development#service` | **`…/services/aiservices#service`**: the pillar's Service entity, verified to exist on the pillar |
| `serviceType` | 4 types | 5 types: adds "Business process automation" |
| `hasOfferCatalog` | none | **"AI automation services", 10 offers** = the 10 visible service cards |
| name / alternateName / description | AI Automation Services / Intelligent Process Automation / meta description | unchanged |

BreadcrumbList (Home › Services › AI Services › AI Automation) and FAQPage (19 Q&As) are unchanged, and both are verified to match the visible content.

## 7. Internal linking map (new and changed)

| Source | Target | Anchor | Context |
|---|---|---|---|
| ai-automation | /services/aiservices | AI services for UK businesses | New positioning paragraph, "What AI Automation Is" |
| ai-automation | /services/aiservices/ai-development | AI development services | Same paragraph: boundary between building AI and automating processes |
| ai-automation | /services/aiservices/llm-development-fine-tuning | LLM development and fine-tuning | "Which AI sits inside the AI step?": fine-tuned model |
| ai-automation | /services/aiservices/rag-development | RAG development | Same block: retrieval from approved content |
| ai-automation | /services/aiservices/machine-learning | machine learning development | Same block: predictive model |
| ai-automation | /services/aiservices | Explore all AI services | Final CTA secondary button (was a second /contact link) |
| ai-automation | /contact?service=AI%20automation#contact-form | Book a free automation scoping call | New mid-page CTA |
| ai-development | /services/aiservices/ai-automation | intelligent process automation | FAQ "AI automation vs traditional RPA", which hands that topic to its owner |
| aiservices (pillar) | /services/aiservices/ai-automation | how we automate business workflows with AI | FAQ "AI development vs AI automation" |
| aiservices (pillar) | /services/aiservices/ai-development | how we build AI systems | Same FAQ |

**Existing links kept (verified 200):**
- AI agent development (comparison and support), generative AI, RAG and the pillar (support intro), and NLP development
- ERP and CRM development, custom CRM software, custom ERP software, and custom software development
- the support case study
- all 5 requested blog posts: AI chatbots for customer support, AI agents for business operations, agentic AI for enterprise workflows, AI-powered customer enquiry management, and intelligent business process automation

**API integration:** there is no dedicated API integration service page, so the "API and system integration" card stays unlinked and no page was created.

## 8. Files modified

| File | Change |
|---|---|
| `app/services/aiservices/ai-automation/content.ts` | Keyword and route comment; `WHAT_IS.parent`; `HOW.techniques*`; `MID_CTA`; `OVERVIEW_PDF`; timeline FAQ; schema (parent, serviceType, OfferCatalog) |
| `app/services/aiservices/ai-automation/page.jsx` | Renders the positioning paragraph, techniques block, mid CTA, hero download link and download section; final CTA secondary → pillar. PDF size is read at build time, so the build fails if the PDF is missing. |
| `app/Components/ServicePageSections.jsx` | Optional `afterCtas` slot on `ServiceHero`. Additive; other pages are unaffected. |
| `app/services/aiservices/content.ts` (pillar) | FAQ links to the AI development and AI automation pages |
| `app/services/aiservices/ai-development/content.ts` | RPA FAQ links to the AI automation page |
| `app/config/editorial.ts` | ai-automation reviewed 2026-12-09 |
| `package.json` | `npm run ai-automation:pdf` |
| **New:** `scripts/build-ai-automation-pdf.mjs` | PDF builder, same pattern as the other PDF scripts |
| **New:** `public/assets/Services/ai-automation/clickmasters-ai-automation-services.pdf` | 535 KB |
| Regenerated: `public/assets/Services/ai-development/clickmasters-ai-development-services.pdf` | Picks up the new FAQ link |

Backups of every edited file are in `_backup/`.

## 9. Build and testing results (all actually run)

| Check | Result |
|---|---|
| `npm run build` (final, after all edits) | ✅ exit 0, 0 error or warning lines |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx eslint` | ✅ 0 errors. The 9 warnings are all in files this work did not touch. |
| `npm run test:tools` | ✅ 34 pass, 0 fail |
| `scripts/check-pages.mjs` | ✅ all pages passed (ai-automation: 200, 6,055 words) |
| Route, redirect, canonical, sitemap | ✅ short URL 301 → nested (live and local); self-referencing canonical; only the nested URL is in the sitemap |
| Metadata: title, description, robots, OG, Twitter | ✅ one of each in `<head>`; social images 200, `image/png` |
| H1 and headings | ✅ 1 H1, 17 H2s, no duplicate H2s |
| Images | ✅ 10 images, all with alt text; all 11 image URLs (including the logo) return 200 |
| JSON-LD | ✅ parses; one each of WebPage, BreadcrumbList, Service and FAQPage; no duplicate `@id`s; `isRelatedTo` resolves to the pillar's Service `@id`; OfferCatalog has 10 offers; all 19 FAQs in the visible text; dateModified 2026-12-09 |
| Internal links | ✅ 88 unique internal URLs on the page, all 200; 0 links to the short URL. Pillar: 85, all 200. AI Development: 92, all 200. |
| Browser console | ✅ 0 console messages on load and hydration, captured with headless Chrome. The capture method was checked earlier on a page that deliberately throws an error. |
| PDF download | ✅ 200, `application/pdf` |
| Visual check at 1440 px | ✅ the new blocks render in the existing style. On the first capture one diagram was blank because lazy loading hadn't finished; a re-capture with a longer wait showed it loads. |
| Mobile layout | ⚠️ **Not reliably tested.** Headless Chrome can't capture a true 375 px viewport here. The new blocks use the same responsive grid classes as the existing sections. Please check on a phone or in DevTools. |
| Google Rich Results Test / Schema.org Validator | ⚠️ **Not tested.** Both need the new markup on a public URL, and the live site still serves the old version. |

## 10. Remaining recommendations

1. **After deployment:** run the Rich Results Test and the Schema.org Validator on the live URL, then request indexing in Search Console. Expect BreadcrumbList to be eligible. FAQ rich results are restricted by Google to authoritative government and health sites, so they are unlikely here even though the markup is valid.
2. **Owner VERIFY items (carried over):**
   - the named integration platforms (Salesforce, SAP, ServiceNow and others)
   - whether "enterprise orchestration" can become a named service
   - a data protection adviser's review of the automated decision-making sentence
3. **Pillar social image:** `/services/aiservices` has no `opengraph-image`, so it shares without an image. This is pre-existing and outside this page's scope; add one like the child pages have.
4. **API integration page:** if API integration becomes a standalone offering, create a page and link it from the "API and system integration" card. Don't do this until it's a real service.
5. **Monitor in Search Console (60–90 days):** "AI automation" vs "AI agents" queries between this page and the agent page, and "RPA" queries between this page and AI Development.
