# SEO Optimisation Report: AI Agent Development Services Page

**Date:** 9 December 2026
**Page:** `/services/aiservices/ai-agent-development`, improved in place. The URL is unchanged.
**Parent pillar:** `/services/aiservices`
**Primary keyword:** AI agent development services (UK, British English)
**Status:** in the working tree and verified on a local production build. **Not committed, pushed or deployed.**
**Follow-up (9 Dec 2026):** the tap-target warning and pillar social image item below are resolved; see `ai-agent-development/remaining-issues-resolution-report.md`.
**Supporting files:** `seo-reports/ai-agent-development/` (backups, CSV maps, PDF and Word copies of this report, download page)

---

## 1. Executive summary

The page was already substantial and well built: 6 purpose-drawn diagrams, an agent-loop walkthrough, autonomy and comparison tables, 10 illustrative use cases with human-oversight notes, a security section, a 9-stage process and 13 FAQs. The URL, canonical and redirect setup was already correct. The weaknesses were structural rather than about volume:

- The Service schema `isRelatedTo` pointed at a sibling (AI Development) instead of the AI Services pillar.
- There were no contextual links from the page body to the pillar, AI Automation, AI Development or Machine Learning, so the boundary between agents and workflow automation was never stated or linked.
- Single-agent vs multi-agent architecture appeared only as one service card.
- Several buyer questions in the brief had no FAQ: control, approvals, multi-agent systems, testing and monitoring, deployment in an enterprise environment, and when to avoid an agent.
- After the scoping block under the hero, there was no CTA until the end of the page, and both final buttons went to the same `/contact` URL.
- The LLM Fine-Tuning page did not link to this page.

All of these are fixed. Content was added where it covers missing intent, and **nothing was removed**. The page also gains a downloadable PDF overview, matching the AI Development and AI Automation pages.

## 2. Before-and-after SEO audit

| # | Area | Before | After |
|---|---|---|---|
| 1 | Service schema parent | `isRelatedTo` → `/services/aiservices/ai-development#service` (sibling) | `isRelatedTo` → `/services/aiservices#service` (the pillar's Service entity, verified to exist) |
| 2 | Service schema detail | 3 serviceTypes, no OfferCatalog | 5 serviceTypes; OfferCatalog with 9 offers = the 9 visible service cards |
| 3 | Pillar and sibling positioning | not stated in the body | new paragraph in "What AI Agents Are" linking the pillar, AI Development and AI Automation, and stating what this page owns |
| 4 | Architecture patterns | multi-agent only as a service card | new H3 "Single-Agent and Multi-Agent Architectures" (3 patterns), with a note on when a trained ML model or a plain rule is the better choice |
| 5 | FAQs | 13 | 20 (7 new, 3 extended, 1 reworded); all visible and all in FAQPage schema |
| 6 | Conversion points | scoping block plus final CTA; both final buttons → `/contact` | adds a mid-page CTA after the use cases, a hero download link and a download section; CTAs go to the pre-filled enquiry route; the secondary final CTA goes to the pillar |
| 7 | Contextual body links | 4 (RAG, LLM fine-tuning, custom software, CRM) | 13 (adds pillar, AI Development, AI Automation ×3, Machine Learning, RAG in FAQ, and 2 existing case studies) |
| 8 | Reciprocal links | pillar, AI Development, AI Automation, RAG, ML and Generative AI already linked here; LLM Fine-Tuning did not | LLM Fine-Tuning FAQ now links here |
| 9 | dateModified / lastReviewed | 2026-11-26 | 2026-12-09 |
| 10 | Downloads | none | 639 KB PDF overview generated from the page content |

**Healthy, left unchanged:**

- the title (47 chars) and meta description (151 chars), both of which already target the primary keyword naturally
- a single H1 containing the keyword
- the self-referencing canonical, `index, follow`, and Open Graph and Twitter metadata with a generated 1200×630 image
- all 9 images, which have descriptive alt text
- BreadcrumbList
- the existing sections and their honest "illustrative, not case studies" labelling

## 3. Verified route and URL structure

| Question | Finding (evidence) |
|---|---|
| Live page | `app/services/aiservices/ai-agent-development/page.jsx` → `/services/aiservices/ai-agent-development` |
| Alternative URL | `/services/ai-agent-development` exists only as a permanent redirect (`next.config.ts` line 76) |
| Local response | short URL → **301** → nested URL (one hop); nested URL → **200** |
| Sitemap | only the nested URL is listed; the short URL is absent |
| Canonical | `https://clickmastersartificialintelligencecompany.co.uk/services/aiservices/ai-agent-development` (self-referencing) |
| Internal links to the short URL | **0** on the page |
| Navigation | `app/config/navigation.ts` links the nested URL |

**Decision: no route, redirect or canonical change.** There is one indexable URL and a one-hop permanent redirect.

Verified sibling routes (all return 200 locally):

- `/services/aiservices`
- `/services/aiservices/ai-development`
- `/services/aiservices/ai-automation`
- `/services/aiservices/rag-development`
- `/services/aiservices/llm-development-fine-tuning`
- `/services/aiservices/machine-learning`
- `/services/aiservices/generative-ai-development`

## 4. Keyword and search-intent map

No search volumes, CPC, difficulty, rankings or traffic were researched or invented. The terms below are research targets only.

| Keyword | Owner | Where it appears |
|---|---|---|
| AI agent development services (primary) | this page | Title, H1, H2 "Our AI Agent Development Services", FAQ, schema |
| AI agent development company UK / agency | this page | Hero lead "As an AI agent development company", eyebrow "AI Agent Development UK", partner section |
| Custom AI agent development | this page | Service card, cost FAQ, schema serviceType |
| Enterprise AI agents | this page | Enterprise FAQs (suitability, deployment in an existing environment) |
| AI agent integration services | this page | Service card "Agent integration with existing systems", integration FAQ, schema serviceType "AI agent integration" |
| Autonomous AI agents | this page | H2 "Autonomous AI Agents: Matching Autonomy to Risk", FAQ "When should a business avoid using an autonomous AI agent?" |
| Multi-agent systems development | this page | New H3 architectures block, service card, new FAQ, schema serviceType |
| AI agents for business / custom business AI agents | this page | H2 "AI Agents for Business: Use Cases" |
| AI agent solutions UK | this page | Services eyebrow "AI agent development solutions" |
| Business workflow automation, process orchestration | `/services/aiservices/ai-automation` | Linked from the positioning paragraph, the architecture pattern and the FAQ, which hand that intent to its owner |
| Broader custom AI applications | `/services/aiservices/ai-development` | Linked from the positioning paragraph |
| Retrieval-based knowledge systems | `/services/aiservices/rag-development` | Linked from the comparison and FAQ |
| Model adaptation | `/services/aiservices/llm-development-fine-tuning` | Linked from the comparison |
| Predictive models | `/services/aiservices/machine-learning` | Linked from the architecture note |

**Cannibalisation check:**

- The AI Automation page's FAQ asks "What is the difference between AI automation and AI agents?". The new FAQ here is phrased from the agent's side ("How do AI agents differ from AI automation?"). It tells readers who need a whole process redesigned to go to the automation page, so the two answers complement each other rather than compete.
- The keyword-ownership comment at the top of `content.ts` records these boundaries.

## 5. Content sections added, removed or improved

**Added:**

1. **Positioning paragraph** ("What AI Agents Are"). Places the page within AI services and links the pillar, AI Development and AI Automation. It defines the agent as software that "interprets a task, chooses its next permitted action and uses approved tools".
2. **H3 "Single-Agent and Multi-Agent Architectures"** (under "How AI Agents Work"). Three patterns: a single agent with scoped tools, an agent inside a deterministic workflow (links to AI Automation), and a multi-agent system. It closes with when to use a trained ML model instead (links to Machine Learning) and "if a rule can decide a step reliably, it stays a rule".
3. **Mid-page CTA** after the use cases: "Have a Task in Mind for an Agent?" → "Book an AI agent scoping call". It uses the existing pre-filled route `/contact?service=AI%20agent%20development#contact-form`. The "free 30-minute" wording matches the site's existing scoping-call offer (`ScopingCallBlock`: "Free, no obligation").
4. **Download:**
   - a hero link and a download section before the FAQ
   - a 639 KB, 18-page PDF generated from the page content (`npm run ai-agent-development:pdf`)
5. **7 new FAQs:**
   - How do AI agents differ from AI automation?
   - Can businesses control what an AI agent is allowed to do?
   - Can AI agents require human approval before acting?
   - What is a multi-agent system?
   - How are AI agents tested and monitored?
   - Can an AI agent be deployed within our existing enterprise environment?
   - When should a business avoid using an autonomous AI agent?

**Improved:**

- FAQ "Can AI agents work with private company data?" is now "Can AI agents use our company documents and private data?". It explains run-time retrieval and links RAG.
- The timeline FAQ now says a milestone timeline follows discovery and the first release is supervised. No durations were invented.
- The FAQ section intro now lists the new topics.

**Removed:** nothing.

**Topic coverage against the brief:**

- Already covered before this work: what agents are, how they work, agents vs chatbots and automation, tool calling, human-in-the-loop, integrations, retrieval, security, monitoring and evaluation, reliability and fallbacks, deployment and support, use cases (all 7 requested examples were present and labelled illustrative), process, and when not to use an agent.
- Gaps filled: the single- vs multi-agent architecture block and the FAQs.

## 6. Metadata before and after

| Field | Before | After |
|---|---|---|
| Title | AI Agent Development Services UK \| ClickMasters (47) | unchanged: already well targeted |
| Description | AI agent development services for UK businesses: custom agents that plan tasks and use your systems, with scoped permissions, approvals and audit logs. (151) | unchanged |
| og:title / twitter:title | AI Agent Development \| ClickMasters | unchanged |
| og:image / twitter:image | generated 1200×630 PNG, 200 | unchanged, verified |
| Canonical | self-referencing nested URL | unchanged, verified |
| Robots | index, follow | unchanged, verified |
| H1 | AI Agent Development Services UK: Custom Agents for Real Tasks | unchanged |
| WebPage `dateModified` / `lastReviewed` | 2026-11-26 | **2026-12-09** |

## 7. Schema changes

| Property | Before | After |
|---|---|---|
| `isRelatedTo` | `…/services/aiservices/ai-development#service` | **`…/services/aiservices#service`** (pillar) |
| `serviceType` | AI agent development; Custom AI agent development; AI assistant development | adds "Multi-agent systems development" and "AI agent integration" (both visible as service cards) |
| `hasOfferCatalog` | none | "AI agent development services", **9 offers** = the 9 visible service cards |
| name / alternateName / description | AI Agent Development / AI Assistant Development / meta description | unchanged |

WebPage, BreadcrumbList (Home › Services › AI Services › AI Agent Development) and FAQPage (now 20 Q&As) are verified against the visible content. There are no duplicate `@id`s, and no ratings, reviews, prices or guarantees.

## 8. Internal-linking table

| Source section | Destination page | Anchor text | SEO purpose |
|---|---|---|---|
| What AI Agents Are (new paragraph) | /services/aiservices | AI services for UK businesses | Upward link to the pillar |
| What AI Agents Are (new paragraph) | /services/aiservices/ai-development | AI application development | Hands broader AI application intent to its owner |
| What AI Agents Are (new paragraph) | /services/aiservices/ai-automation | AI automation services | States the boundary: process redesign belongs there |
| Architectures: agent inside a workflow | /services/aiservices/ai-automation | business process automation | Contextual hand-off for process-led needs |
| Architectures: outro | /services/aiservices/machine-learning | machine learning model | Predictive steps belong to ML |
| FAQ: agents vs AI automation | /services/aiservices/ai-automation | AI workflow automation | Answers the overlap query from the agent side, then hands over |
| FAQ: company documents | /services/aiservices/rag-development | retrieval-augmented generation | Knowledge grounding belongs to RAG |
| Comparison outro (existing) | /services/aiservices/rag-development | RAG knowledge base | kept |
| Comparison outro (existing) | /services/aiservices/llm-development-fine-tuning | LLM fine-tuning | kept |
| Technologies (existing) | /services/software-development/custom-software-development | custom software development | kept |
| Use case: sales (existing) | /solutions/crm-software | custom CRM software | kept |
| Use case: customer support | /resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows | AI chatbots and agents in customer support | Supporting resource: the existing case study on chatbot/agent/person roles; it already links back here twice |
| Use case: internal knowledge assistance | /resources/case-studies/rag-internal-knowledge-assistant | internal knowledge assistant case study | Supporting resource for the retrieval side; it already links back here |
| Final CTA secondary button | /services/aiservices | Explore all AI services | was a second `/contact` button |
| **Reciprocal:** LLM Fine-Tuning FAQ "Should we fine-tune an LLM or use RAG?" | /services/aiservices/ai-agent-development | AI agent built around the model | New inbound link from the only sibling that lacked one |
| Reciprocal (existing): pillar service card | this page | AI Agent Development Services | verified |
| Reciprocal (existing): AI Development, AI Automation, RAG, ML, Generative AI | this page | various | verified |

There are no links to non-existent pages and no new pages.

Case studies were searched for agent content. Two existing case studies are directly relevant and already link to this page, so they are now linked back from the matching use cases. The industry pages mention AI agents only in passing. Linking them from the industry list would add 8 weak links, so they were not linked.

## 9. CTA changes

| Location | Before | After |
|---|---|---|
| Hero primary | Discuss an AI Agent for Your Team → `/contact` | **Discuss Your AI Agent Project** → `/contact?service=AI%20agent%20development#contact-form` |
| Hero | (none) | Download link to the PDF overview, with file size |
| Scoping block (shared) | Book a 30-minute scoping call | unchanged |
| Mid-page | (none) | **Book an AI agent scoping call** (after the use cases) |
| Before FAQ | (none) | Download section |
| Final CTA primary | Discuss an AI Agent for Your Team → `/contact` | **Discuss Your AI Agent Project** → pre-filled enquiry route |
| Final CTA secondary | Talk to an AI Engineer → `/contact` (duplicate) | **Explore all AI services** → `/services/aiservices` |

No booking system was invented. All enquiry CTAs use the existing `/contact` form.

## 10. Exact files changed

| File | Change |
|---|---|
| `app/services/aiservices/ai-agent-development/content.ts` | Keyword and route comment; `WHAT_IS.parent`; `HOW.patterns*`; `MID_CTA`; `OVERVIEW_PDF`; 7 new FAQs and 3 extended; 2 case-study links in use cases; schema (parent, serviceTypes, OfferCatalog) |
| `app/services/aiservices/ai-agent-development/page.jsx` | Renders the positioning paragraph, architectures block, mid-page CTA, hero download link and download section; CTA labels and targets; PDF size read at build time |
| `app/services/aiservices/llm-development-fine-tuning/content.ts` | One sentence plus a reciprocal link in the "fine-tune or RAG" FAQ |
| `app/config/editorial.ts` | ai-agent-development reviewed 2026-12-09 |
| `package.json` | `npm run ai-agent-development:pdf` |
| **New:** `scripts/build-ai-agent-development-pdf.mjs` | PDF builder, same pattern as the other AI page PDF scripts |
| **New:** `public/assets/Services/ai-agents/clickmasters-ai-agent-development-services.pdf` | 639 KB, 18 pages |
| **New:** `seo-reports/` | This report, backups and supporting files |

Backups of every edited file are in `seo-reports/ai-agent-development/_backup/`. Note: `npm run ai-automation:pdf` was re-run once during this work. It regenerated the existing AI Automation PDF from unchanged content (same 535 KB).

## 11. QA commands and actual results

### PASS

| Check | Result |
|---|---|
| `npm run build` (final, after all edits) | exit 0; 0 error or warning lines; route prerendered as static |
| `npx tsc --noEmit` | exit 0 |
| `npx eslint .` | 0 errors. The 9 warnings are all in files this work did not touch (the same 9 as before). |
| `npm run test:tools` | 34 pass, 0 fail |
| `npm run check:pages -- http://localhost:3473` | All pages passed (ai-agent-development 200, 5,418 words; llm-development-fine-tuning 200) |
| Route and redirect | short URL 301 → nested (one hop); nested 200 |
| Canonical and metadata | one each of title, description, canonical and robots in `<head>`; canonical self-referencing; OG and Twitter present |
| Social images | og:image and twitter:image both 200 `image/png` |
| Sitemap | only the nested URL listed |
| H1 and headings | 1 H1 with the keyword; 18 H2s, no duplicates; logical H2 > H3 > H4 nesting |
| Images | 9 images, all with alt text; all 9 load (verified by scrolling each into view at 1440, 390 and 375 px) |
| Internal links | 83 unique internal URLs on the page, all 200; 0 links to the short URL; 1 in-page anchor, target present |
| JSON-LD | parses; one each of WebPage, BreadcrumbList, Service and FAQPage; no duplicate `@id`; `isRelatedTo` = pillar `#service`; OfferCatalog has 9 offers |
| FAQ visibility vs schema | 20/20 questions and all answers visible on the page |
| Reciprocal links | pillar and LLM Fine-Tuning pages contain links to this page (fetched from the local build) |
| PDF download | 200 `application/pdf`; 18 pages; rendered and visually checked; no raw Markdown |
| Browser console | 0 console messages, exceptions or log errors at 1440, 390 and 375 px (Chrome DevTools Protocol, local production build) |
| Mobile 375 px and 390 px | device emulation (mobile mode) via the DevTools Protocol: page `scrollWidth` equals viewport width (no horizontal overflow); no element outside the viewport; new blocks render correctly in screenshots |
| Desktop 1440 px | screenshots of the new architectures block, mid-page CTA and download section match the existing design system |

### WARNING

| Check | Detail |
|---|---|
| Small tap targets | The phone and email text links in the shared scoping block and final CTA are 20 px tall (WCAG 2.2 recommends 24 px). They were already there and are in shared components used on every service page, so they were not changed here. |
| ESLint | 9 warnings remain in unrelated files (were already there). |

### FAIL

None.

### NOT TESTED

| Check | Reason |
|---|---|
| Google Rich Results Test | Needs the new markup on the public URL; the live site still serves the old version |
| Schema.org Validator | Same reason |
| Real mobile devices | Only Chrome device emulation was used; check on a physical phone after deployment |
| Screen-reader walkthrough | Not performed; headings, alt text and link names were checked programmatically |

## 12. Remaining issues and manual verification

1. **Owner VERIFY items (carried over from the content pack):**
   - tool-using agent capability and any delivered agent work
   - multi-agent experience
   - Model Context Protocol experience
   - the named platforms (Salesforce, SAP ERP, ServiceNow, HubSpot, Microsoft Dynamics, Oracle Cloud, Jira)
   - a data protection adviser's review of the automated decision-making paragraph
2. **Free scoping call:** the new mid-page CTA repeats the site's existing "free 30-minute scoping call" offer. If that offer changes, update `MID_CTA.text` along with `ScopingCallBlock`.
3. **Pillar social image:** `/services/aiservices` has no `opengraph-image`. This was already the case and is outside this page's scope.
4. **Tap targets:** consider raising the shared phone and email links to at least 24 px as a site-wide change.

## 13. Deployment and post-deployment checklist

- [ ] Review the diff and approve the commit (not done: no permission given)
- [ ] Deploy through the normal pipeline
- [ ] Live URL returns 200; `/services/ai-agent-development` returns a single 301 to it
- [ ] View source: one canonical (self), `index, follow`, dateModified 2026-12-09
- [ ] Download `/assets/Services/ai-agents/clickmasters-ai-agent-development-services.pdf` (200, application/pdf)
- [ ] Run Google Rich Results Test (expect BreadcrumbList eligible; FAQ rich results are restricted by Google to authoritative government and health sites)
- [ ] Run Schema.org Validator (expect Service with OfferCatalog and `isRelatedTo` the pillar)
- [ ] Check on a physical phone (375–390 px wide): mid-page CTA, download section, architectures cards
- [ ] Request indexing in Search Console for this page, the LLM Fine-Tuning page and the pillar
- [ ] After 60–90 days in Search Console:
  - watch "AI agents" vs "AI automation" queries between this page and the automation page
  - watch "multi-agent" queries for this page
