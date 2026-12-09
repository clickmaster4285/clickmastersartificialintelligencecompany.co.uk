# Capability Claims Audit: AI Agent Development Services Page

**Date:** 9 December 2026
**Page:** `/services/aiservices/ai-agent-development` (content in `app/services/aiservices/ai-agent-development/content.ts`)
**Scope:** every statement that implies ClickMasters currently provides the capabilities listed in the brief, plus closely related delivery claims found during the review.

## Evidence searched

| Source | What was found |
|---|---|
| Whole repository (`app/`, reports, Markdown, CSV) | The seven platform names appear only as marketing copy on the AI service pages and in "typical integrations" text in one case study. **No** implementation records, client references, integration code, partner listings or certifications. |
| `CONTENT-CLAIMS-REPORT.md` (16 Nov 2026) | Records that no written evidence was found for earlier client and performance claims. It contains **no** approval of any platform, agent or MCP capability. |
| Git history (`git log --all`) | No commit message records owner confirmation of these capabilities. |
| `pubArchive.zip` | Project scaffolding only; no capability evidence. |
| `app/config/editorial.ts` `PROOF_POINTS` | NDA, IP ownership and weekly demos. Marked **"TODO (owner): confirm each line is true for every engagement"**, so not verified either. |
| Page source comments | Already carry `VERIFY` notes from the original content pack: tool-using agents (owner action 1), multi-agent experience, MCP experience. |
| Case study `/resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows` | Describes a chatbot-plus-agent support workflow and is labelled "published as a ClickMasters project case study". It names no client, and a recent commit (`a06c732`) removed its illustrative-scenario disclaimer. It therefore **cannot** be treated as independent proof of delivered agent work. |

**Conclusion:** no claim in scope is VERIFIED by repository evidence. The page describes services the business **offers**, which is legitimate. Statements of past **experience** with named platforms, however, are unsupported.

## Claim-by-claim classification

| # | Claim (original wording) | Location | Evidence | Status | Action and proposed wording |
|---|---|---|---|---|---|
| 1 | "As an AI agent development company, ClickMasters builds custom AI agents that complete real tasks across your systems…" / "Our AI agent developers design and build agents for exactly this kind of work." | Hero lead and audience | Service is live in navigation and on the pillar; no delivered-project evidence | **NEEDS OWNER CONFIRMATION** | **Unchanged.** Describes the service offered, not a past result. Owner to confirm the team can deliver tool-using agents (pack owner action 1). |
| 2 | Tool-using agents: "the model chooses a tool and supplies structured arguments; your code… executes the call", the "Custom AI agent development" service card, and related copy | How AI Agents Work, Services | As above | **NEEDS OWNER CONFIRMATION** | **Unchanged.** Explanatory and offer wording; no experience claim. |
| 3 | Multi-agent systems: "…we assess them per project and recommend them only where a single agent with well-designed tools cannot do the job." | Services card, Architectures block, FAQ "What is a multi-agent system?", schema `serviceType` "Multi-agent systems development" | None beyond the copy | **UNVERIFIED** (experience) / **NEEDS OWNER CONFIRMATION** (offer) | **Unchanged.** The copy is already conditional and claims no completed systems. **If the owner cannot confirm the offer**, remove the services card and the `serviceType` entry; the explanatory architecture text can stay. |
| 4 | "Open standards for exposing tools to agents, such as the Model Context Protocol, are assessed per project." | Technologies › Orchestration (also in the PDF) | None | **UNVERIFIED** (no implementation claimed) | **Unchanged.** The wording claims no MCP implementation; the source comment now says so explicitly. Owner may confirm or remove. |
| 5 | "…with experience across Salesforce, SAP ERP, ServiceNow, HubSpot, Microsoft Dynamics, Oracle Cloud and Jira." | "How ClickMasters approaches it" card (partner section) | **None** for any of the seven platforms | **UNVERIFIED** → reworded | **Rewritten** to: "Integration with your systems through their official APIs, including secure middleware for older ones. Platforms such as Salesforce, SAP ERP, ServiceNow, HubSpot, Microsoft Dynamics, Oracle Cloud and Jira can usually be connected, subject to API access, permissions, licensing and project scope, which we confirm during discovery." |
| 5a | Salesforce | as 5 | none | UNVERIFIED | Now a possible integration, conditional on access and scope |
| 5b | SAP ERP | as 5 | none | UNVERIFIED | as above |
| 5c | ServiceNow | as 5 | none | UNVERIFIED | as above |
| 5d | HubSpot | as 5 | none | UNVERIFIED | as above |
| 5e | Microsoft Dynamics | as 5 | none | UNVERIFIED | as above |
| 5f | Oracle Cloud | as 5 | none | UNVERIFIED | as above |
| 5g | Jira | as 5 | none | UNVERIFIED | as above |
| 6 | "Our stack for building AI agents": OpenAI GPT, Anthropic Claude, Meta Llama, Mistral, Python, LangChain, Node.js, AWS, Azure, Docker | Technologies table | Consistent with the technology pages on the site (`/technologies/python-ai`, `/technologies/aws-cloud`, `/technologies/nodejs`); no project evidence | **NEEDS OWNER CONFIRMATION** | **Unchanged.** It names tools used, not client deliveries. Owner to confirm the list is current. |
| 7 | "We design against the OWASP Top 10 for LLM Applications…" | Security › Prompt injection | None | **NEEDS OWNER CONFIRMATION** | **Unchanged** (a design practice, not a certification). Added: "No defence removes the risk entirely, which is why high-impact actions also need approval." |
| 8 | "Two-week sprints, weekly demos, NDAs on request and support after launch." | Partner section | Matches site-wide `PROOF_POINTS`, which still carry an owner TODO | **NEEDS OWNER CONFIRMATION** | **Unchanged.** Same as on every service page. |
| 9 | "Book a free 30-minute scoping call" (mid-page CTA) | Mid-page CTA | Same offer as the site-wide `ScopingCallBlock` ("Free, no obligation") | **VERIFIED** as an existing site offer | **Unchanged.** |
| 10 | "We offer fixed-price and time-and-materials engagements…" | Process outro | Same wording on 13 content files across the site | **NEEDS OWNER CONFIRMATION** (site-wide commercial term) | **Unchanged.** |

## Same platform claim on sibling pages (not changed: outside this page's scope)

The phrase "experience" or "we connect to" with the same seven platforms appears on:

| File | Line | Wording |
|---|---|---|
| `app/services/aiservices/ai-automation/content.ts` | 390 | "Integration experience: Salesforce, SAP ERP, ServiceNow, HubSpot, Microsoft Dynamics, Oracle Cloud and Jira…" |
| `app/services/aiservices/ai-development/content.ts` | 520, 558 | "We connect to the platforms enterprises already run, including Salesforce, SAP…"; FAQ "We connect AI systems to platforms such as…" |
| `app/services/aiservices/generative-ai-development/content.ts` | 256 | same pattern in "AI and software engineering in one team" |

**Status: OWNER CONFIRMATION REQUIRED.** If the owner cannot confirm delivered integrations, apply the same conditional wording to these three pages. This was not done here, because the brief limits this task to the AI Agent Development page.

## What the owner needs to confirm

1. ClickMasters can deliver tool-using AI agents (claims 1–2).
2. Multi-agent systems are a real offer (claim 3); otherwise remove the card and the schema `serviceType`.
3. Whether any integration with the seven platforms has been delivered. If so, provide evidence, after which the "experience" wording could be restored for those platforms only.
4. The technology stack, the OWASP design practice and the commercial terms (claims 6–8, 10).
