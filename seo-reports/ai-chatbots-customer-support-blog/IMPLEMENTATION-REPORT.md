# Implementation Report: AI Chatbots for Customer Support (SEO Audit Fixes)

**Date:** 11 December 2026
**Page:** `/resources/blog/ai-chatbots-for-customer-support` (URL unchanged)
**Audit:** `SEO-Audit-AI-Chatbots-for-Customer-Support.docx` (this folder)
**Status:** All changes are in the working tree. ESLint (0 errors), `tsc --noEmit` and `npm run build` pass. The built HTML was checked by script. **Not committed, pushed or deployed. No browser or visual QA was done.**

## 1. Audit actions: status

| # | Audit action | Status | What was done |
|---|---|---|---|
| 1 | New SEO title and meta description | Done | Title: "AI Chatbots for Customer Support: A UK Buyer's Guide" (52 characters, set as absolute so the full title shows). New `metaDescription` field (152 characters), also used for Open Graph and the JSON-LD description. The visible excerpt is unchanged. |
| 2 | 40 to 60-word definition under the H1 | Done | The intro now opens with a 61-word definition. The "easy to demo, easy to get wrong" hook follows it. |
| 3 | Expand the content | Done | 10 new H2 sections: how it works, benefits, rule-based vs AI (table), off-the-shelf vs custom (table), cost, implementation steps, KPIs (table), UK GDPR, seven mistakes, and a worked example linking the case study. Industry examples were added as an H3 under use cases. About 3,850 words (the audit target was 2,800 to 3,200). |
| 4 | Build and index `/services/ai-chatbots` | Not done | Needs an owner decision on the offer, process and pricing. A placeholder still exists (noindex). |
| 5 | Named author with Person schema | Not done | No real author name, role or profile has been supplied. Nothing was invented. The code note in the article record marks this for the owner. |
| 6 | Link the case study both ways and retitle it | Done | Blog → case study: new section with a body link. Case study → blog: an existing "Related reading" link. The case study SEO title is now "Case Study: AI Chatbot and Agent Hand-off in Support". The visible title and the downloadable Word file are unchanged. |
| 7 | Expand the FAQ with People Also Ask questions | Done | 7 new questions, 11 in total. |
| 8 | JSON-LD upgrade | Done (author excepted) | BlogPosting now has an ImageObject (1200x675), `wordCount`, `about` entities (Chatbot, Customer service), the new description and `dateModified` 2026-12-11. No author was added (see #5). |
| 9 | Contextual internal links into the article | Done (6 pages) | NLP, Generative AI, RAG, AI Agent Development, E-commerce and Enterprise SaaS each have one body link with a different anchor. AI Automation already linked in. |
| 10 | Show "Last updated" | Done | Shown next to "Published" whenever `updated` differs from the published date. The sitemap lastmod and `article:modified_time` use the same field. |

**Other audit points:**
- **TOC labels:** now match the H2 text.
- **Section ids:** new and renamed ids carry keywords (`how-ai-chatbots-work`, `ai-chatbot-cost-uk`, `chatbot-kpis` and others).
- **Type label:** "Analysis" changed to "Guide".

## 2. Where the audit was not followed, and why
- **Year in the title:** the audit suggested "(2026)". It was left out because it would look stale within three weeks, in January 2027.
- **H1:** the audit suggested "…What It Costs…". The page gives cost drivers and pricing models, not prices, so the H1 is "AI Chatbots for Customer Support: How They Work and How to Get Them Right".
- **Cost and timelines:**
  - No price ranges or week estimates are stated. The site publishes none for chatbots, and the audit asks for "honest ranges from your own real quotes", which are not available.
  - The pricing terms used are the ones already published on the site: a fixed-price or time-and-materials estimate after scoping.
- **Benefits:** given without statistics, as the audit requires unless there is a citable source.
- **FAQPage schema:**
  - The audit said to keep it off. The later "22-page" task explicitly asked for it, so it is on.
  - It is built from the visible "Questions People Ask" section, so it always matches the page (11 questions).
- **Article category:** the audit suggested moving the post to an "AI Automation" category. No such blog category exists, so it stays in "AI Trends & Developments".
- **Case study framing:** the case study describes a proposed implementation. It does not name a client or report results, so the blog calls it a "worked example" and claims no outcomes.

## 3. Content safeguards
- No invented clients, figures, results, certifications or authors.
- The Zendesk, Freshdesk, HubSpot and Salesforce FAQ describes the general position: these tools publish APIs, and feasibility is confirmed in discovery. It does not claim ClickMasters has built those integrations.
- The UK GDPR section is marked as general information, not legal advice.
- British English throughout.

## 4. Files changed for this audit
- `app/resources/blog/_data/ai-automation-cluster.ts`: the article record.
- `app/resources/blog/_data/articles.ts`: new optional fields `absoluteTitle`, `metaDescription` and `about`.
- `app/resources/blog/[slug]/page.jsx`: metadata, the "Updated" date and the JSON-LD upgrade.
- `app/resources/case-studies/_data/entries.ts`: the case study SEO title.
- Inbound links:
  - `app/services/aiservices/{nlp-development,generative-ai-development,rag-development,ai-agent-development}/content.ts`
  - `app/industries/{ecommerce,enterprise-saas}/content.ts`
- Rendering, so the links show:
  - `generative-ai-development/page.jsx` and `ai-agent-development/page.jsx`: one field each now renders links.
  - `app/Components/AiServicePage.jsx`: application cards now render links. This applies to every page on the shared AI service template. A check of the built HTML found no unrendered Markdown links on any page.

## 5. Owner actions remaining
1. Decide on and build `/services/ai-chatbots`, then link it from the article's CTA.
2. Supply a named author: name, role, photo, LinkedIn and an author page.
3. Create an original hand-off diagram to replace or sit alongside the stock hero image.
4. After deployment:
   - Rich Results Test and URL Inspection → Request indexing.
   - PageSpeed Insights (mobile).
   - Compare 28-day Search Console windows before and after 11 December 2026.
5. Off-page and distribution items (audit section 10).
6. A homepage or blog featured slot for the article (audit 7.3), if wanted.
