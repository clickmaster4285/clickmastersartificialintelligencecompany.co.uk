# AI Keyword Mapping and Cannibalisation Audit 2026

**Date:** 10 December 2026
**Scope:** homepage, the `/services` hub, the AI Services pillar and all 13 pages under `/services/aiservices/`, plus a title and H1 scan of every URL in the sitemap (122 URLs).
**Method:** every page was fetched from a local production build (`next build` + `next start`). The audit compared title, meta description, H1, H2 and H3 headings, canonical, robots, the links inside `<main>` (header and footer navigation excluded) and their anchor text.
**Status:** four small corrections were made (section 8). All other items are recommendations awaiting approval. Nothing has been committed, pushed or deployed.

**Labels used in this report**

- **Verified:** observed in the built HTML or the source code.
- **Recommendation:** a suggested change that has not been made.
- **Assumption:** a judgement about search intent. No search-volume, ranking or traffic data was used. Keywords are target themes, not measured demand.

---

## 1. Audited URLs

All routes were verified as existing App Router folders and return HTTP 200. Canonical URLs equal their own path, robots is `index, follow`, and every URL is in the sitemap. The one exception is noted below the table.

| Page | Route | Words in `<main>` (approx.) |
|---|---|---|
| Homepage | `/` | 2,000 |
| Services hub (all services) | `/services` | 1,000 |
| AI Services pillar | `/services/aiservices` | 3,600 |
| AI Development | `/services/aiservices/ai-development` | 5,800 |
| AI Automation | `/services/aiservices/ai-automation` | 5,700 |
| AI Agent Development | `/services/aiservices/ai-agent-development` | 5,300 |
| Generative AI Development | `/services/aiservices/generative-ai-development` | 4,000 |
| RAG Development | `/services/aiservices/rag-development` | 3,900 |
| LLM Fine-Tuning | `/services/aiservices/llm-development-fine-tuning` | 3,800 |
| Machine Learning | `/services/aiservices/machine-learning` | 6,000 |
| **Other AI pages found** | | |
| Custom AI Development | `/services/aiservices/custom-ai-development` | 1,300 |
| NLP Development | `/services/aiservices/nlp-development` | 1,000 |
| Computer Vision | `/services/aiservices/computer-vision-development` | 1,000 |
| Predictive Analytics | `/services/aiservices/predictive-analytics` | 1,000 |
| AI Consulting & Strategy | `/services/aiservices/ai-consulting-strategy` | 1,000 |
| AI Chatbot Development (placeholder) | `/services/ai-chatbots` | 200. **`noindex, follow`, not in the sitemap.** Correct for a placeholder |

- **Legacy routes (verified):** `/services/ai-automation` and `/services/ai-agent-development` return a single-hop 301 to their `/services/aiservices/...` URLs.
- **Template note:** the five specialist pages (custom AI, NLP, computer vision, predictive analytics, AI consulting) share one template, `app/Components/AiServicePage.jsx`.

**Related pages outside `/services` (scan only):** `/technologies/python-ai`, `/hire/ai-developers`, `/locations`, the industry pages, and the AI blog posts and guides.

---

## 2. Keyword ownership matrix

| Page | Primary keyword (owned) | Where it appears (verified) |
|---|---|---|
| `/` | AI software development | Title "AI Software Development Company UK", H1, meta description, first H2 |
| `/services/aiservices` | AI services | Title "AI Services UK \| AI Solutions & Integration", H1 "AI Services for UK Businesses", meta description, H2s, FAQs |
| `/services/aiservices/ai-development` | AI development services | Title, H1, meta description, FAQ, schema |
| `/services/aiservices/ai-automation` | AI automation services | Title, H1, meta description, H2s, FAQ |
| `/services/aiservices/ai-agent-development` | AI agent development | Title, H1, meta description, FAQ |
| `/services/aiservices/generative-ai-development` | Generative AI development | Title, H1, meta description, FAQ |
| `/services/aiservices/rag-development` | RAG development services | Title, H1, meta description, opening paragraph |
| `/services/aiservices/llm-development-fine-tuning` | LLM fine-tuning services | Title, H1, meta description |
| `/services/aiservices/machine-learning` | Machine learning development services | Title, H1, meta description, OG |
| `/services/aiservices/custom-ai-development` | Custom AI development | Title, H1. **See issue H1** |
| `/services/aiservices/predictive-analytics` | Predictive analytics services | Title, H1 |
| `/services/aiservices/nlp-development` | NLP development services | Title, H1 |
| `/services/aiservices/computer-vision-development` | Computer vision development services | Title, H1 |
| `/services/aiservices/ai-consulting-strategy` | AI consulting and strategy services | Title, H1 |
| `/services` | Software development services (hub). **See issue M1** | Title currently "Software & AI Development Services UK" |

Each page has exactly one primary keyword. No primary keyword is the main target of two pages, with one exception: "custom AI development" (issue H1).

---

## 3. Primary and secondary keyword mapping

| Page URL | Primary keyword | Secondary keywords and semantic variations | Search intent | Overlap risk | Recommendation |
|---|---|---|---|---|---|
| `/` | AI software development | AI software development company, AI solutions, artificial intelligence development, AI-powered business solutions, enterprise AI solutions, AI integration services | Commercial, brand/category: "who builds AI software in the UK?" | Low (pillar), Medium (hub anchor, M3) | Keep. Introduce the offer and route visitors to the pillar and service pages |
| `/services/aiservices` | AI services | Artificial intelligence services, AI solutions, AI consulting, AI integration services, service-selection terms | Commercial investigation: "which AI service do I need?" | Low | Keep as the hub of the AI cluster. Comparison and selection, not delivery detail |
| `/services/aiservices/ai-development` | AI development services | AI development company, AI application development, enterprise AI development, AI software architecture, AI deployment and support | Commercial: hire a partner to build and run an AI system | **High with custom-ai-development (H1)**. Medium with the hub (M1) | Keep. Resolve H1 |
| `/services/aiservices/ai-automation` | AI automation services | AI workflow automation, business process automation, intelligent process automation, intelligent document processing, CRM/ERP automation, AI automation agency | Commercial: automate a business process | Low (agents, which are already differentiated on both pages) | Keep |
| `/services/aiservices/ai-agent-development` | AI agent development | AI agent development services, custom AI agents, autonomous agents, multi-agent systems, agentic AI, enterprise AI agents | Commercial: build an agent that uses tools | Low | Keep |
| `/services/aiservices/generative-ai-development` | Generative AI development | Generative AI solutions, custom GenAI, generative AI integration, generative AI applications, content generation | Commercial: build content-generating applications | Low | Keep |
| `/services/aiservices/rag-development` | RAG development services | Retrieval-augmented generation, RAG AI, enterprise RAG, RAG chatbot development, AI document search, knowledge assistants | Commercial: answers from own documents | Low | Keep |
| `/services/aiservices/llm-development-fine-tuning` | LLM fine-tuning services | LLM fine-tuning, custom LLMs, LoRA/QLoRA, domain adaptation, model benchmarking, private model hosting | Commercial: adapt a model to a task | Low | Keep |
| `/services/aiservices/machine-learning` | Machine learning development services | Custom ML models, predictive models, classification, anomaly and fraud detection, MLOps, ML integration | Commercial: prediction from structured data | **Medium with predictive-analytics (M2)** | Keep. Predictive analytics is named in plain text, and the link sits in the related strip |
| `/services/aiservices/custom-ai-development` | Custom AI development | Bespoke AI software, custom AI solutions | Commercial: build bespoke AI | **High with ai-development (H1)** | Decision needed (H1) |
| `/services/aiservices/predictive-analytics` | Predictive analytics services | AI forecasting, churn, demand and risk forecasting | Commercial: forecasting | Medium (M2) | Keep. Strengthen forecasting-specific content |
| `/services/aiservices/nlp-development` | NLP development services | Text classification, extraction, redaction | Commercial | Low | Keep |
| `/services/aiservices/computer-vision-development` | Computer vision development services | Inspection, document scanning, image recognition | Commercial | Low | Keep |
| `/services/aiservices/ai-consulting-strategy` | AI consulting and strategy services | AI roadmap, use-case scoring, build-or-buy | Commercial, pre-build advice | Low (the pillar mentions "use-case discovery" as one item) | Keep |
| `/services` | Software development services (recommended) | Web, mobile, ERP, cloud, AI (as one section) | Navigational and commercial hub | **Medium with ai-development (M1)** | See M1 |

---

## 4. Cannibalisation issues by priority

### High priority

**H1. `/custom-ai-development` and `/ai-development` target substantially the same intent.** *Verified overlap; the fix is a recommendation.*

- **Custom AI page:** H1 "Custom AI Development Services in the UK Built Around Your Process and Data". Title "Custom AI Development UK | Bespoke AI". About 1,300 words, from the shared template.
- **AI Development page:** H1 "AI Development Services for UK Businesses Moving Beyond the Pilot". About 5,800 words. It includes the H2 "When Does a Business Need Custom AI Development?", an H3 "Custom AI Development" in its services list, and a hero lead that describes "custom AI systems".
- **Why this is high priority:** both pages answer "build AI software around our own processes and data". The larger, deeper page is AI Development, so search engines are likely to treat it as the stronger match for "custom AI development" too. The thin custom page then competes for the same intent instead of adding a distinct one.
- **Option A, differentiate (keep both URLs):** repurpose `/custom-ai-development` as **bespoke AI product development**. That means AI products and AI features inside a client's own software or SaaS product: product discovery, multi-tenant considerations, cost per request, roadmap and IP ownership. The AI Development page already links to it with the anchor "bespoke AI product development", which matches this positioning. This is a content rewrite of one page.
- **Option B, consolidate:** 301 `/services/aiservices/custom-ai-development` to `/services/aiservices/ai-development`, remove it from the navigation catalogue, sitemap and specialist lists, and let the AI Development page own "custom AI development". This is simpler, but removes a URL.
- **Not done automatically:** both options change a page's purpose or URL, so they need your decision.

### Medium priority

**M1. The `/services` hub uses "AI Development Services" as an H2 and in its title.** *Verified.*

- **Hub:** title "Software & AI Development Services UK", H1 "Software & AI Development Services for UK Businesses", H2 "AI Development Services".
- **Overlap:** the hub's AI section heading repeats the AI Development page's primary keyword, while the AI section is really an overview of all AI services. That is the pillar's job.
- **Missing link:** the hub's `<main>` links to all 13 AI child pages but not to the pillar `/services/aiservices`. The pillar is only reachable from the header menu.
- **Recommendation:** rename the hub H2 to "AI Services" and add one contextual link to `/services/aiservices`, anchor "AI services", in that section's intro. Optionally make the hub title "Software Development & AI Services UK". The hub description's "MVPs in 6-8 weeks" claim is unverified (see section 10).

**M2. Machine Learning and Predictive Analytics overlap on forecasting.** *Verified partial overlap.*

- **ML page:** H3 "Predictive models and forecasting".
- **Predictive Analytics page:** owns "predictive analytics services" and has an H2 "What Is Predictive Analytics?".
- **Today's change:** an FAQ added today to the ML page duplicated that H2 wording. **It was corrected in this audit** (section 8).
- **Remaining overlap, recommendation:** keep the current plan, with predictive analytics named in plain text on the ML page and linked from the related strip. Give the predictive analytics page forecasting-specific depth the ML page does not have, such as forecast horizons, ranges and intervals, and planning-cycle integration.

**M3. Homepage hero anchor "AI software development company" links to `/services`.** *Verified.*

- **Issue:** the homepage's own primary keyword is used as anchor text pointing away from the homepage, to the all-services hub.
- **Recommendation:** change the anchor to "software and AI development services", or point it to `/services/aiservices` with the anchor "AI services". This is a small copy change in the hero.
- **Not done automatically:** the hero copy was approved in an earlier audit.

**M4. The five specialist template pages have no contextual pillar link and few sibling links.** *Verified.*

- **Affected pages:** custom AI, NLP, computer vision, predictive analytics, AI consulting.
- **Current state:** each links to the pillar only through the header menu and breadcrumb. In `<main>` they link to 6 or 7 of the 13 AI pages.
- **Recommendation:** add one sentence to the shared template `AiServicePage.jsx`, for example "part of our [AI services](/services/aiservices)". This is one change for five pages. The sibling links are listed in the matrix in section 5.

### Low priority (shared terminology, distinct intent)

- **L1. AI Automation vs AI Agent Development:** both have comparison sections and FAQs on "agents vs automation". The intent is clearly separated, and each FAQ points to the other page.
- **L2. Pillar vs AI Consulting & Strategy:** the pillar lists "AI strategy and use-case discovery" as one item and links to the consulting page. No change needed.
- **L3. `/technologies/python-ai`** ("Python AI Development Services UK"): a technology-qualified intent, distinct from AI Development.
- **L4. `/locations` and `/terms-and-conditions`** contain "AI services" in their titles. The intent is navigational or legal, so this is not competition.
- **L5. RAG / Generative AI / LLM Fine-Tuning:** they share terms such as LLM, retrieval and fine-tuning. Each page has a comparison table explaining which to choose and links to the others. Distinct.
- **L6. Generic CTA anchors:** "Learn more about our … services" is used about 30 times, on the hub cards and the specialist template. This is acceptable for cards. Body links use descriptive anchors.
- **L7. "AI development services" anchor:** used 26 times across the AI pages, always pointing to `/ai-development`. Consistent. No change needed, but avoid adding more exact-match repeats.

---

## 5. Internal linking audit

### Coverage (verified, `<main>` content only)

| Source | AI pages linked (of 13 + home) | Notes |
|---|---|---|
| `/services/aiservices` (pillar) | 14 of 14 | Links every child page |
| `/services/aiservices/ai-development` | 14 of 14 | Links every child page |
| `/services/aiservices/machine-learning` | 11 | Contextual pillar link added 10 Dec |
| `/services/aiservices/ai-automation` | 10 | |
| `/services/aiservices/ai-agent-development`, `/generative-ai-development`, `/rag-development`, `/llm-development-fine-tuning` | 9 each | Each now has a contextual pillar link (added 10 Dec) |
| `/` | 8 (7 AI pages + the hub) | Links pillar, AI Development, RAG, agents, generative AI, automation, ML. Not linked: LLM fine-tuning and the five specialist pages (acceptable for a homepage) |
| `/services` (hub) | 13 | **No pillar link (M1)** |
| Five specialist pages | 6 to 7 | **No contextual pillar link (M4)** |

- **Broken or incorrect destinations:** none. All 77 unique `<main>` link targets on the audited pages return 200.
- **Same anchor pointing to two pages:** one case, "custom AI development". **Corrected** (section 8). Re-check after the fix: none.

### Recommended internal linking matrix

Every destination below was verified (HTTP 200).

| Source page | Destination page | Suggested anchor | Recommended section | Reason |
|---|---|---|---|---|
| `/services` | `/services/aiservices` | AI services | Intro of the AI section (with the H2 change in M1) | The hub has no link to the AI pillar |
| `AiServicePage.jsx` template (5 pages) | `/services/aiservices` | AI services | Intro or "What is" paragraph | Reciprocal child-to-pillar link (M4) |
| `/services/aiservices/predictive-analytics` | `/services/aiservices/machine-learning` | machine learning development services | "How we build predictive models" | Sibling with the closest intent. Clarifies who owns what |
| `/services/aiservices/nlp-development` | `/services/aiservices/rag-development` | RAG development services | Practical applications (search and question answering over text) | Related retrieval use case |
| `/services/aiservices/computer-vision-development` | `/services/aiservices/ai-automation` | AI document automation | Document scanning application | Scanned documents usually feed an automated workflow |
| `/services/aiservices/ai-consulting-strategy` | `/services/aiservices/ai-development` | AI development services | "What you receive", the next step after the roadmap | Consulting naturally leads to delivery |
| `/` | `/services/aiservices` *(or reword, see M3)* | AI services | Hero intro | Keeps "AI software development" anchored to the homepage |
| `/services/aiservices/machine-learning`, CTA "Explore Our AI Services" | `/services/aiservices` | (existing label) | Final CTA | Currently `/services#ai-services`. Valid, but the label names the AI Services page. Five industry pages use the same CTA pointing to `/services` |

**Links considered but not recommended:**

- **LLM Fine-Tuning → AI Automation and ML → LLM Fine-Tuning:** there is no natural context. The menu already provides navigation.
- **Exact-match "custom AI development" anchors to `/ai-development`:** they would contradict H1.

---

## 6. Metadata comparison

All values are verified from the built HTML.

| Page | Title (chars) | Meta description (chars) |
|---|---|---|
| `/` | AI Software Development Company UK \| ClickMasters (49) | AI software development for UK businesses: custom AI applications, RAG, AI agents and automation, integrated with your systems and supported after launch. (154) |
| `/services` | Software & AI Development Services UK \| ClickMasters (52) | Custom software, web, mobile, ERP and AI development for UK businesses. Agile delivery, MVPs in 6-8 weeks. Get a free quote. (124) |
| Pillar | AI Services UK \| AI Solutions & Integration \| ClickMasters (58) | AI services for UK businesses: AI consulting, generative AI, AI agents, automation, machine learning and RAG, built around your data and existing systems. (154) |
| AI Development | AI Development Services UK \| Enterprise AI \| ClickMasters (57) | AI development services for UK businesses: AI applications, LLMs, RAG and machine learning, built on your data and integrated with the systems you run. (151) |
| AI Automation | AI Automation Services UK \| Workflow Automation \| ClickMasters (62) | AI automation services for UK businesses: AI workflow automation across CRM, ERP, email and documents, with people approving exceptions and key actions. (152) |
| AI Agents | AI Agent Development UK \| Custom AI Agents \| ClickMasters (57) | AI agent development for UK businesses: custom AI agents that plan multi-step tasks and use your systems, with scoped permissions, approvals and audit logs. (156) |
| Generative AI | Generative AI Development UK \| Custom GenAI \| ClickMasters (58) | Generative AI development for UK businesses: custom GenAI applications that draft, summarise and transform content from your data, with checks and review. (154) |
| RAG | RAG Development Services UK \| Enterprise RAG \| ClickMasters (59) | RAG development services for UK businesses: knowledge assistants and document search that answer from your own content, with citations and access control. (154) |
| LLM Fine-Tuning | LLM Fine-Tuning Services UK \| Custom LLMs \| ClickMasters (56) | LLM fine-tuning services for UK businesses: language models adapted to your terminology, tasks and output formats, and benchmarked against a baseline. (150) |
| Machine Learning | Machine Learning Development Services UK \| ClickMasters (55) | Machine learning development services for UK businesses: custom prediction, classification and anomaly detection models built on your data and monitored. (153) |
| Custom AI | Custom AI Development UK \| Bespoke AI \| ClickMasters (52) | Bespoke AI software for UK businesses: the model, application logic, APIs and interface built around your process and data. Book a free consultation. (149) |
| NLP | NLP Development Services UK \| Text AI \| ClickMasters (52) | NLP development for UK businesses: classify, extract, redact and search emails, tickets, contracts and case notes at volume. Book a free consultation. (150) |
| Computer Vision | Computer Vision Development Services UK \| ClickMasters (54) | Computer vision for UK businesses: inspection, document scanning and image categorisation models, deployed in the cloud or at the edge. Get a quote. (148) |
| Predictive Analytics | Predictive Analytics & AI Forecasting UK \| ClickMasters (55) | Predictive analytics for UK businesses: churn, demand, risk and fraud forecasts built on your data and delivered into dashboards, ERP or CRM. Get a quote. (154) |
| AI Consulting | AI Consulting & Strategy Services UK \| ClickMasters (51) | AI consulting for UK businesses: use-case scoring, data readiness, build-or-buy advice and a phased AI roadmap before you commit budget. Book a free call. (154) |

**Findings**

- **Duplicate titles:** none, across all 122 sitemap URLs (verified).
- **Duplicate meta descriptions:** none. Most descriptions share the pattern "<keyword> for UK businesses: …". This is a consistent house style, not duplication, because each continues with page-specific content.
- **Missing primary keyword:** none. Every page has its primary keyword at the start of the title.
- **Titles that misrepresent intent:**
  - `/services` (M1): "AI Development Services" is the child page's term.
  - AI Development carries "| Enterprise AI". That is acceptable, because "enterprise AI development" is in its ownership list.
  - The Custom AI title is accurate, but tied to H1.
- **Length:**
  - AI Automation's title is 62 characters, and may be truncated slightly on narrow results. An alternative is "AI Automation Services UK | Workflow AI" (54).
  - AI Agents' description is 156 characters, 1 over the house limit. This is harmless.

**Recommended metadata changes (not implemented)**

- `/services` title: "Software Development & AI Services UK" (M1).
- `/services/aiservices/custom-ai-development`: depends on the H1 decision. If differentiated: "Bespoke AI Product Development UK | ClickMasters".

---

## 7. Recommended corrections (awaiting approval)

| # | Change | Priority | Effort |
|---|---|---|---|
| R1 | Decide H1: differentiate `/custom-ai-development` as bespoke AI product development, or 301 it to `/ai-development` | High | Medium (rewrite) or small (redirect plus catalogue edits) |
| R2 | `/services` hub: H2 "AI Development Services" → "AI Services", add a pillar link, optional title change | Medium | Small |
| R3 | Shared template `AiServicePage.jsx`: add one contextual "AI services" link to the pillar | Medium | Small (one file, five pages) |
| R4 | Homepage hero: stop using "AI software development company" as an anchor to `/services` | Medium | Small |
| R5 | Predictive Analytics: add forecasting-specific depth and a sibling link to Machine Learning | Medium | Medium |
| R6 | ML page and five industry pages: point "Explore Our AI Services" to `/services/aiservices` | Low | Small |
| R7 | Specialist sibling links from the matrix (NLP→RAG, CV→Automation, Consulting→AI Development) | Low | Small |
| R8 | Optional: shorten the AI Automation title to 54 characters | Low | Trivial |

---

## 8. Changes actually implemented

These are four small corrections. Each fixes a verified overlap, and three of them reverse overlaps introduced earlier on 10 December 2026.

| File | Change | Reason |
|---|---|---|
| `app/services/aiservices/ai-automation/content.ts` | Anchor "custom AI development" → **"AI application development"** (still links to `/services/aiservices/ai-development`) | The phrase "custom AI development" pointed to two different pages across the site. It belongs to `/custom-ai-development`. "AI application development" is in AI Development's ownership list |
| `app/services/aiservices/machine-learning/content.ts` | FAQ "What is predictive analytics?" → **"How does machine learning support predictive analytics?"** | It duplicated the H2 "What Is Predictive Analytics?" on the Predictive Analytics page |
| `app/services/aiservices/ai-development/content.ts` | FAQ "What is custom AI development?" → **"Does custom AI mean training our own model?"**, with the opening sentence adjusted | It duplicated the H2 "What Is Custom AI Development?" on the Custom AI page. The new question has a distinct, practical intent, and the answer still links to `/custom-ai-development` |
| `docs/seo/ai-keyword-mapping-cannibalisation-audit-2026.md` | This report | Deliverable |

No URLs, routes, redirects, schema types or page structures were changed. No content was removed.

---

## 9. Technical QA results

| Check | Result |
|---|---|
| All audited pages reachable | 17 of 17 return 200. 2 legacy routes return a single-hop 301 (verified) |
| Canonical URLs | All self-referencing and correct (verified, all 122 sitemap URLs) |
| Indexability | All sitemap URLs `index, follow`. The placeholder `/services/ai-chatbots` is `noindex` and absent from the sitemap |
| Sitemap vs routes | All 122 sitemap URLs return 200. No noindex or redirected URL in the sitemap |
| Internal links | 77 unique `<main>` link targets on the audited pages, all 200. Same anchor to different destinations: none after the fixes |
| Duplicate metadata | No duplicate titles or descriptions |
| `npx tsc --noEmit` | Pass |
| `npx eslint app/services/aiservices` | Pass |
| `npm run test:tools` | 34 passed, 0 failed |
| `npm run build` | Pass (exit 0) |

Not checked: live-site behaviour (all checks ran on a local production build), Search Console data, browser console errors and mobile rendering.

---

## 10. Remaining tasks

1. **Decision on R1** (custom AI page). This is the only high-priority issue.
2. **Approve or decline R2 to R8.**
3. **Deploy dependency:** today's service-page changes link to three blog posts that are not yet committed:
   - `from-ai-pilot-to-production-…`
   - `custom-ai-software-vs-off-the-shelf-ai-tools`
   - `choose-the-right-ai-model-for-your-business`

   Deploy them together, or these links will 404 on the live site.
4. **Owner verification items found during the audit (pre-existing):**
   - The `/services` hub description and the AI Development hero claim "MVPs in 6-8 weeks". This is marked VERIFY in the source.
   - The agent page's tool-using capability note.
   - Graph and multimodal RAG experience.
   - Provider-hosted fine-tuning.
   - ML library names (XGBoost, LightGBM, pandas, NumPy).
5. **After deployment:** monitor Search Console for queries where two of these URLs both receive impressions, especially "custom AI development" and "predictive analytics". Revisit this mapping with real query data, since this audit used no search-volume or ranking data.
