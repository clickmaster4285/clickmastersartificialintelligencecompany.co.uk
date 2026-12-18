/*
 * Guide H82: AI Integration Planning Guide: Connecting AI with ERP, CRM and Business Systems
 * (written 14 Dec 2026 from the owner's brief; report: seo-reports/guide-ai-integration-planning.md).
 * Registered in ./articles.ts under the slug "ai-integration-planning-guide" and in ./entries.ts
 * as H82 (ai cluster). The planned topic A10 ("How to Add AI to Your Existing Business Software",
 * never written) is merged into this guide so the two cannot become duplicates.
 *
 * Differentiation (checked 14 Dec 2026):
 * - Blog /resources/blog/ai-integration-for-businesses-erp-crm explains WHAT AI integration is,
 *   WHY businesses do it, an overview of approaches, a twelve-step plan and a CRM assistant
 *   example (wholesaler). Keyword: "AI integration for businesses".
 * - Blog/guide content on governance, RAG and automation lives on its own pages.
 * - This guide is the planning workbook (keyword: "AI integration planning"): use-case planning
 *   cards, a system assessment worksheet, a data readiness grid, a six-layer reference
 *   architecture with the controls in each layer, a pattern decision matrix, authentication
 *   patterns, an autonomy and approval matrix, a gated roadmap, a test plan, mistakes, a
 *   checklist and a different hypothetical example (manufacturer: invoices and enquiries).
 *
 * Main commercial destination: /services/enterprise-cloud/erp-crm-development.
 * Legal statements: UK GDPR Articles 28, 32 and 35 and the automated decision-making rules
 * (Articles 22A-22D, inserted by the Data (Use and Access) Act 2025) are binding law; ICO and
 * NCSC material is guidance; OWASP, NIST and the AI Cyber Security Code are voluntary.
 * Platform names are examples only: no partnership, certification or client project is claimed.
 * No invented statistics, timelines, prices or results. No author is recorded.
 */
import type { GuideArticle } from "./articles";

const ERP_CRM = "/services/enterprise-cloud/erp-crm-development";
const AUTOMATION = "/services/ai-services/ai-automation";
const CUSTOM_AI = "/services/ai-services/custom-ai-development";
const AI_DEV = "/services/ai-services/ai-development";
const RAG_SERVICE = "/services/ai-services/rag-development";
const BLOG = "/resources/blog/ai-integration-for-businesses-erp-crm";
const GOVERNANCE = "/resources/guides/ai-governance-framework-for-businesses";

const AZURE_RAG = "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview";
const EVENT_DRIVEN = "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven";
const RETRY = "https://learn.microsoft.com/en-us/azure/architecture/patterns/retry";
const CIRCUIT = "https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker";
const QUEUE = "https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling";
const ACL = "https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer";
const OUTBOX = "https://microservices.io/patterns/data/transactional-outbox.html";
const OAUTH = "https://www.rfc-editor.org/rfc/rfc6749";
const OAUTH_BCP = "https://www.rfc-editor.org/rfc/rfc9700";
const SECRETS = "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html";
const OWASP_LLM01 = "https://genai.owasp.org/llmrisk/llm01-prompt-injection/";
const OWASP_LLM06 = "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/";
const NCSC_AI = "https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development";
const NCSC_10 = "https://www.ncsc.gov.uk/collection/10-steps";
const ICO_AI = "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/";
const ICO_DPIA = "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/data-protection-impact-assessments/";
const ART_28 = "https://www.legislation.gov.uk/eur/2016/679/article/28";
const ART_32 = "https://www.legislation.gov.uk/eur/2016/679/article/32";
const ART_35 = "https://www.legislation.gov.uk/eur/2016/679/article/35";
const DUAA_2025 = "https://www.legislation.gov.uk/ukpga/2025/18/contents";
const NIST_RMF = "https://www.nist.gov/itl/ai-risk-management-framework";

const INTRO = `**AI integration** connects AI capabilities to the systems a business already runs: the ERP that holds orders and stock, the CRM that holds customers and cases, the website, the databases and the internal tools staff use every day. The AI does not replace those systems. It reads approved data from them, does a specific job, and hands a result back into the workflow, usually for a person to check.

The idea is simple. The planning is where projects succeed or stall. Which systems can actually be connected? Is the data good enough? Who is allowed to see what? What happens when the AI is wrong, or the API is down? Which actions must a person approve?

This guide is a practical planning workbook for UK organisations. Our article on [AI integration for businesses](${BLOG}) explains what AI integration is and why companies pursue it. This guide gives you the tools to plan one: use-case planning cards for ERP and CRM, a system assessment worksheet, a data readiness grid, a six-layer reference architecture, a decision matrix for integration patterns, security and approval designs, a gated roadmap, a test plan and a readiness checklist.`;

const NOTE = `> **Important:** this guide is general technical and planning information, not legal advice. Where it refers to UK GDPR or the Data Protection Act 2018, it says so explicitly; everything else is good practice or voluntary guidance. Confirm your own obligations with your data protection and legal advisers.`;

const S_WHAT = `For planning purposes, an AI integration has four parts that must all be designed, not only the model:

| Part | Question it answers | Example |
|---|---|---|
| **Trigger** | What starts the AI step? | A new CRM enquiry, a supplier invoice arriving, a user asking a question |
| **Context** | What approved data does the AI need, and from where? | The customer's account and open orders from the ERP |
| **AI task** | What exactly does the AI do? | Classify, extract, summarise, draft, answer, recommend |
| **Outcome** | Where does the result go, and who acts on it? | A draft field in the CRM for an agent to confirm |

Being precise about these four parts is what separates an integration from a chatbot bolted onto the side of a system. It also makes the rest of the plan easier: each part has its own data, security and failure questions.

Three terms are worth separating early, because they are often blurred:

- **System integration** moves data between business systems, such as orders from the CRM to the ERP. It is deterministic: the same input gives the same output.
- **AI integration** adds a probabilistic step, such as a model's classification or summary, into that flow. Outputs can be wrong, so they need validation and, often, human review.
- **AI automation** uses AI to carry out a task or workflow with less manual effort. It usually depends on AI integration underneath. Our [AI automation services](${AUTOMATION}) focus on that workflow layer.`;

const S_WHY = `Organisations integrate AI with existing software, rather than adopting standalone AI tools, for practical reasons:

- **Work happens in the core systems.** Staff spend their day in the CRM, ERP or help desk. AI that appears there gets used; AI in a separate tab often does not.
- **The data is already there.** Customer history, product data and order status live in those systems. Integration lets AI use them without copying data into uncontrolled tools.
- **Permissions already exist.** Integrations can reuse the access rules the business has already defined, instead of creating a parallel set.
- **Results need to land somewhere.** A classification or extracted invoice is only useful when it is written back to the record that drives the next step.
- **Control and auditability.** An integration can log what data was used, what the AI produced and who approved it. Copying text into a public chatbot leaves no such trail.

A useful test before starting: **if the AI output would have to be retyped into a business system by hand, the use case probably needs integration.** If it would not, a standalone tool may be enough.`;

const S_OPPORTUNITIES = `The table below summarises common integration opportunities by system. They are typical patterns, not ClickMasters client projects.

| System | Typical AI opportunities | Typical data the AI needs |
|---|---|---|
| **ERP** | Querying stock, orders and delivery dates in plain language; invoice and delivery-note extraction; anomaly flags on orders or payments | Products, stock, orders, suppliers, invoices |
| **CRM** | Enquiry classification and routing; account and case summaries; draft replies; next-step suggestions | Contacts, accounts, cases, emails, activity history |
| **Website** | Enquiry triage from forms; answers from approved content; product search | Published content, product catalogue, form submissions |
| **Databases and data warehouses** | Plain-language reporting over approved views; data quality checks | Curated, read-only views rather than raw tables |
| **Internal applications** | Knowledge assistants over policies and procedures; document drafting; ticket summaries | Policy documents, wikis, tickets |

### Use-case planning cards for ERP and CRM

For each candidate use case, fill in a short planning card. The examples below show the level of detail that is useful. Note where people stay in control.

| Use case | Pattern | Reads | Writes | Human review | Main risk to control |
|---|---|---|---|---|---|
| **AI-assisted CRM enquiry classification** | Event-driven or API call on new enquiry | Enquiry text, account type | Suggested category, priority and owner | Agent confirms or corrects; low-confidence items go to a triage queue | Misrouting urgent or complaint cases |
| **ERP data querying through a controlled interface** | API to approved read-only endpoints, often via middleware | Stock, orders, delivery dates the user may see | Nothing | Not needed for reads; answers show the source record | Exposing data outside the user's permissions |
| **AI-generated internal summaries** | API call from the CRM or help desk | Case history, notes | Draft summary on the record | Reader treats it as a draft; can flag errors | Missing or invented details |
| **Document extraction with human verification** | Queue-based pipeline into the ERP | Supplier invoices, delivery notes | Draft invoice in a holding state | Finance verifies before posting; mismatches flagged | Wrong amounts or suppliers posted |
| **Support workflows on approved business data** | Middleware combining CRM, ERP and knowledge content | Case, order status, policies | Draft reply and suggested action | Agent sends the reply; refunds over a threshold need a supervisor | Wrong promises to customers |
| **Internal knowledge assistant using RAG** | RAG over approved documents | Policies, procedures, product information | Nothing | Answers cite sources; users check before relying on them | Outdated documents; permission leakage |

Notice the pattern: **reads are usually low risk when permissions are enforced; writes and actions are where human review belongs.** Plan use cases that start by reading and suggesting, and only later let the AI write.`;

const S_ASSESS = `Before designing anything, assess each system the use case touches. Do it per system, with the person who owns it. The worksheet below covers the questions that most often change a plan.

| Area | Questions to answer | Why it matters |
|---|---|---|
| **Ownership** | Who owns the system and its data? Who approves changes? | You need a named owner to agree access and changes |
| **Hosting and version** | Cloud or on-premises? Which version and edition? Any planned upgrades or migrations? | Integrating with a system about to be replaced wastes effort |
| **API availability** | Is there a documented API? Read only or read and write? Which objects and fields? | Determines whether direct integration is possible at all |
| **API limits and licensing** | Rate limits, call quotas, licence terms for integration users | Limits can make a per-record AI call impractical at volume |
| **Events and webhooks** | Can the system notify other services when records change? | Enables event-driven designs instead of polling |
| **Authentication** | OAuth 2.0, API keys, service accounts? Can permissions be scoped? | Determines how least privilege can be enforced |
| **Customisation** | Custom fields, objects or code? Documented? | Heavy customisation often hides business rules the AI must respect |
| **Data model** | Where is the data the use case needs? Are identifiers consistent with other systems? | Mismatched customer or product IDs break joined-up context |
| **Network and environment** | Is there a test or sandbox environment? Firewall or VPN constraints? | Testing against production is risky |
| **Support and change** | Who supports it today, and how are changes released? | The integration must fit the existing release process |

### Where there is no API

Older or heavily customised systems may have no usable API. Options include a read-only database view or replica, scheduled exports, an integration platform connector, or a small custom service. An [anti-corruption layer](${ACL}) is a useful pattern here: a translation layer that stops the old system's data model leaking into the new AI service. Screen automation of the user interface is a last resort, because it is fragile when screens change.

Record the outcome of the assessment for each system as **ready**, **ready with work**, or **not ready**. If a critical system is not ready, the plan should say how that will be resolved, or choose a different first use case.`;

const S_DATA = `AI output is only as good as the data it is given. Assess data readiness for the specific use case, not for the whole organisation. Rate each dimension for the data the use case actually uses.

| Dimension | Not ready | Workable | Ready |
|---|---|---|---|
| **Quality** | Frequent errors, duplicates and blanks in key fields | Known issues that can be filtered or corrected | Key fields reliably complete and accurate |
| **Consistency** | Same customer or product identified differently across systems | Mapping table exists or can be built | Shared identifiers across systems |
| **Currency** | Data updated irregularly; stale documents in circulation | Update cycle known; stale items can be excluded | Updated in line with the business process |
| **Access** | No agreed way to read it; access depends on individuals | Access possible but needs approval or engineering | API or approved view with scoped access |
| **Compatibility** | Scanned images, mixed formats, free text only | Mix of structured and semi-structured | Structured, documented formats |
| **Permissions** | Sensitivity unknown; no access rules | Sensitivity known; rules need mapping | Classified, with access rules the integration can enforce |
| **Lawful use** | Purpose and lawful basis for this use unclear | Under review with the data protection lead | Use documented and compatible with original purpose |

Two points deserve emphasis:

- **"Workable" is often good enough to start**, provided the plan includes the clean-up work and the AI step validates its inputs.
- **Permissions are part of data readiness.** If you cannot say who is allowed to see a document today, an AI assistant that searches it will either expose too much or be restricted to nothing useful.

For RAG use cases, add three checks: which documents are approved sources, who owns keeping each one current, and how retired documents are removed from the index.`;

const S_ARCH = `A reliable AI integration usually has six layers. You may not build every layer as a separate component, but each responsibility needs a home in the design.

### 1. Existing business applications
The ERP, CRM, website, databases and internal tools remain the **systems of record**. They hold the authoritative data and decide what happens. The AI reads from them and proposes changes; it does not become a second, unofficial source of truth.

### 2. API and middleware layer
A small integration service or an integration platform sits between the applications and the AI. It handles authentication to each system, calls APIs, transforms data between formats, applies [retries](${RETRY}) with limits and [circuit breakers](${CIRCUIT}) when a system is struggling, and queues work so peaks do not overwhelm anything. Keeping this logic in one layer stops AI code from spreading into every application.

### 3. Data validation and permissions
Before data reaches the model, this layer checks the user's or service's entitlement, filters records and documents to what is allowed, removes data the task does not need (data minimisation), and validates inputs. For RAG, permission filtering happens at retrieval time, not only in the user interface.

### 4. AI models and services
The model or AI service does the task: classification, extraction, summarisation, drafting or question answering. Treat it as a replaceable component behind an internal interface, so you can change provider or model without rewriting the integration. Record the model and prompt version used for every output.

### 5. Business rules and human review
Deterministic rules check the AI output before anything happens: required fields present, amounts within tolerance, values matching the source data, actions within the allowed list. Outputs that fail checks, fall below a confidence threshold or trigger a sensitive action go to a person for review.

### 6. Output and monitoring
Approved results are written back to the system of record through its API, with an audit trail of inputs, sources, output, checks and approver. Monitoring tracks quality, errors, latency, volumes and cost, and alerts someone when they drift.

| Layer | Main controls |
|---|---|
| Business applications | Remain the system of record; changes go through their APIs and validation |
| API and middleware | Scoped credentials, retries with limits, circuit breakers, queues, idempotent writes |
| Validation and permissions | Entitlement checks, data minimisation, input validation, permission-aware retrieval |
| AI models and services | Versioned prompts and models, structured outputs, provider terms reviewed |
| Business rules and human review | Rule checks, confidence thresholds, approval queues, allowed-action list |
| Output and monitoring | Audit log, quality sampling, error and cost alerts, incident process |

The layered design also limits damage. If a model produces something unexpected, it is caught by rules or reviewers before it reaches the ERP or CRM.`;

const S_APPROACHES = `The main integration approaches solve different problems. Most real designs combine two or more.

| Approach | What it is | Choose it when | Watch out for |
|---|---|---|---|
| **Direct API integration** | An application, or a service beside it, calls an AI service and the business system's API directly | One system, one well-defined task, modest volume | AI logic spreading across applications as use cases multiply |
| **Middleware or integration platform** | A central layer orchestrates calls, transforms data and runs multi-step workflows | Several systems, shared rules, a need for central monitoring | Another platform to license, secure and maintain |
| **Event-driven architecture** | Systems publish events such as "invoice received"; AI services subscribe and react asynchronously | High volumes, work that need not be instant, systems that should stay decoupled | Harder end-to-end tracing; events can arrive twice or out of order |
| **Retrieval-augmented generation (RAG)** | Relevant passages are retrieved from approved sources and given to the model to ground its answer | Answering questions from documents and knowledge bases | Retrieval misses, stale content, permission leakage |
| **Custom connectors** | Purpose-built code for systems without suitable APIs or connectors | Legacy, on-premises or heavily customised systems | Build and ownership effort; needs documentation and tests |

### How they differ

- **APIs** are the interface; they define how one system asks another for data or action. Almost every approach uses them.
- **Middleware** is where integration logic lives. It decides which APIs to call, in what order, and what to do when something fails.
- **Event-driven architecture** is about timing and coupling: instead of asking repeatedly, services are told when something happens. [Microsoft's architecture guide](${EVENT_DRIVEN}) describes the style in detail.
- **RAG** is about giving the model the right context. It is a retrieval technique, not a way of connecting systems, and it still needs APIs or middleware to reach the content. [Microsoft's RAG overview](${AZURE_RAG}) explains the steps.
- **Custom connectors** fill gaps where nothing standard exists.

### Technical decisions to make early

- **Synchronous or asynchronous?** If a user is waiting on screen, the AI step must respond quickly or show progress. Document extraction and bulk classification are usually better as [queued background work](${QUEUE}).
- **Idempotent writes.** Retries and duplicate events happen. Use stable identifiers so the same invoice or enquiry is never written twice.
- **Reliable event publishing.** If a database change and an event must both happen, the [transactional outbox pattern](${OUTBOX}) avoids one succeeding without the other.
- **Structured outputs.** Ask the model for a defined structure, such as JSON with named fields, and validate it before use.
- **Fallbacks.** Decide what happens when the AI service is unavailable: queue and retry, route to manual handling, or show the user that suggestions are temporarily off.`;

const S_SECURITY = `An AI integration creates a new route into business data. Design it with the same care as any other integration, plus some AI-specific controls.

### Authentication and access control

| Pattern | Use it for | Notes |
|---|---|---|
| **Service identity (for example OAuth 2.0 client credentials)** | Background jobs, such as invoice extraction, that act as the integration itself | Give each integration its own identity with the narrowest scopes it needs |
| **Delegated user access** | Assistants that act for a signed-in user | The integration should only see what that user can see in the source system |
| **Scoped API keys** | Systems that do not support OAuth | Store in a secrets manager, rotate, never embed in code or prompts |
| **Single sign-on for users** | Any user-facing AI feature | Reuse existing identity, roles and joiner/leaver processes |

[OAuth 2.0](${OAUTH}) is the common standard for delegated access, and the IETF's [OAuth 2.0 security best current practice](${OAUTH_BCP}) explains how to use it safely. The [OWASP secrets management cheat sheet](${SECRETS}) covers storing and rotating credentials.

### AI-specific security controls

- **Treat retrieved content and user input as untrusted.** Text in an email, document or web page can contain instructions that try to manipulate the model. OWASP lists [prompt injection](${OWASP_LLM01}) as a leading risk for LLM applications.
- **Limit what the AI can do.** Give it an allowed list of actions and make write actions go through business rules and approval. OWASP calls the opposite [excessive agency](${OWASP_LLM06}).
- **Keep secrets out of prompts** and do not rely on the model to enforce permissions. Enforce access in code, before data reaches the model.
- **Log securely.** Logs of prompts and outputs may contain personal data; protect and retain them accordingly.

The NCSC's [guidelines for secure AI system development](${NCSC_AI}) and its [10 Steps to Cyber Security](${NCSC_10}) are useful references. Both are guidance, not law.

### UK data protection: what is binding

Where an integration processes personal data, UK GDPR and the Data Protection Act 2018 apply. Relevant binding requirements include:

- **Security appropriate to the risk** ([Article 32](${ART_32})), covering the integration, the AI service and the logs.
- **A written contract with processors** ([Article 28](${ART_28})) where an AI or integration provider processes personal data on your behalf. Review the provider's terms on data use, retention and sub-processors.
- **A data protection impact assessment** ([Article 35](${ART_35})) where the processing is likely to result in a high risk to individuals. Not every integration needs one, but screen each one and record the reasoning. The [ICO's DPIA guidance](${ICO_DPIA}) explains when one is required.
- **Restricted transfer rules** if personal data is sent to a provider outside the UK.
- **Automated decision-making rules.** If an integration makes significant decisions about people based solely on automated processing, specific safeguards apply under the rules introduced by the [Data (Use and Access) Act 2025](${DUAA_2025}). Designs with meaningful human review before decisions take effect sit outside the "solely automated" category, but the review must be genuine.

The [ICO's guidance on AI and data protection](${ICO_AI}) explains how these rules apply to AI. It is regulatory guidance rather than law, but it shows how the regulator interprets the law. For the wider control framework, see our [AI governance framework guide](${GOVERNANCE}).`;

const S_WORKFLOW = `Good AI workflow design decides, for each step, how much the AI is trusted to do on its own. A simple autonomy scale helps teams agree this explicitly.

| Level | What the AI does | Who acts | Suitable for |
|---|---|---|---|
| **1. Inform** | Shows information or an answer with sources | The user decides what to do | Knowledge assistants, ERP queries, summaries |
| **2. Suggest** | Pre-fills a draft or recommends an option | A person confirms, edits or rejects every item | Enquiry classification, draft replies, extracted invoices |
| **3. Act with checks** | Completes routine items that pass all rules and thresholds; others go to people | People review exceptions and a sample of automated items | High-volume, low-impact, well-tested tasks |
| **4. Act** | Completes actions without review | Nobody, before the fact | Rarely appropriate for AI outputs in core business systems |

Most integrations should start at level 1 or 2 and only move up after testing shows consistent quality on real data.

### An approval matrix

Write down which actions need approval and by whom. For example:

| Action | Approval needed | By whom |
|---|---|---|
| Show an answer or summary | None | User reads it as a draft |
| Update a CRM category or priority | Confirmation, at least initially | The agent handling the record |
| Create a draft ERP invoice | Verification before posting | Accounts payable |
| Send a customer communication | Review before sending | The responsible agent |
| Issue a refund or credit over a set value | Explicit approval | Supervisor or finance |
| Change master data (prices, bank details, customer terms) | Not delegated to AI | Existing controls only |

### Making human review meaningful

- Show reviewers **the source data and the reason** for the suggestion, not just the answer.
- Make **correcting** as easy as accepting, and record corrections; they are your best quality data.
- Watch for reviewers approving everything. Sample their decisions and keep workloads realistic.
- Route **low-confidence or rule-failing** outputs to a separate queue, so attention goes where it is needed.`;

const S_ROADMAP = `A gated roadmap keeps investment proportionate: each phase ends with a decision to continue, change course or stop.

| Phase | Main activities | Output | Gate to pass |
|---|---|---|---|
| **1. Discovery** | Select use cases; complete planning cards; agree success measures and current baseline | Prioritised use case with owner | Clear problem, owner and measure |
| **2. Assessment** | System assessment worksheets; data readiness grid; data protection screening | Readiness findings and risks | No unresolved blockers in critical systems |
| **3. Design** | Choose integration pattern; architecture across six layers; autonomy level and approval matrix; security design | Solution design and test plan | Design reviewed by system owners and security |
| **4. Proof of concept** | Build the core AI step against real, representative data in a safe environment | Evidence of quality against agreed criteria | Quality good enough to justify building properly |
| **5. Build and test** | Production integration, validation, logging, monitoring, fallbacks; full test plan | Tested integration | Test plan passed; DPIA completed where required |
| **6. Pilot** | Release to a small group or subset of cases, usually at level 2 (suggest) | Pilot results and user feedback | Measures met; issues resolved |
| **7. Deployment and operation** | Staged rollout; training; handover to support; scheduled reviews | Live, owned integration | Ongoing monitoring in place |

Two practical points:

- **A proof of concept is not production.** It shows the approach can work. It does not show the integration is secure, monitored, supportable and resilient. Budget for that work.
- **Keep the gates honest.** Stopping after the proof of concept is a valid, money-saving outcome when the data or quality is not there.`;

const S_TESTING = `AI integrations need two kinds of testing: conventional integration testing, and evaluation of the AI's outputs.

| Test type | What it checks | Example |
|---|---|---|
| **Unit and contract tests** | Each component and each API call behaves as specified | The ERP API returns the expected fields; schema changes are caught |
| **Output evaluation** | AI quality on a labelled set of real cases | Classification accuracy by category on several hundred past enquiries |
| **Business rule tests** | Invalid outputs are blocked | An invoice total that does not match its lines is rejected |
| **Permission tests** | Users only see data they are entitled to | A user without finance access cannot retrieve payment data through the assistant |
| **Adversarial tests** | Resistance to manipulation and misuse | An email containing hidden instructions does not change the AI's behaviour |
| **Failure tests** | Behaviour when things break | Timeouts, rate limits, duplicate events, malformed responses, AI service down |
| **Load tests** | Performance at expected peaks | Month-end invoice volumes |
| **User acceptance tests** | The workflow works for the people using it | Agents can review, correct and approve efficiently |

Keep the **evaluation set** and re-run it whenever the model, prompt, retrieval settings or source data change. A model update from a provider can change results even when your code has not changed.

### What to monitor after launch

- **Quality:** acceptance and correction rates from reviewers, plus a regular sample checked in detail.
- **Reliability:** error rates, retries, queue lengths, and time to process.
- **Usage and cost:** calls, tokens or pages processed, and spend against budget.
- **Drift:** changes in input types or volumes that the AI was not tested on.
- **Incidents:** wrong outputs that reached a customer or system, recorded with cause and fix.

### Ongoing maintenance

Assign an owner. Plan for API changes in connected systems, model deprecations by providers, document updates for RAG sources, and periodic reviews of permissions and approval thresholds. The [NIST AI Risk Management Framework](${NIST_RMF}), a voluntary framework, is a useful reference for structuring ongoing measurement.`;

const S_MISTAKES = `| Mistake | Why it happens | How to avoid it |
|---|---|---|
| **Starting with the technology** | Enthusiasm for a model or platform | Start with a planning card: trigger, context, task, outcome and measure |
| **Skipping the system assessment** | Assuming an API exists and does what is needed | Complete the worksheet with each system owner first |
| **Underestimating data work** | Data looks fine until it is used systematically | Rate data readiness per use case and budget for clean-up |
| **Giving the AI broad access** | Simplest to set up one powerful account | Separate identities, narrow scopes, permission-aware retrieval |
| **Letting the AI write straight into core systems** | Wanting full automation from day one | Start at "suggest"; add rules, thresholds and approval |
| **No fallback** | Testing only the happy path | Define behaviour for timeouts, outages and low confidence |
| **Treating the proof of concept as finished** | Early results look impressive | Plan the production work: security, logging, monitoring, support |
| **No evaluation set** | Quality judged by impressions | Build a labelled set of real cases and re-run it after changes |
| **Rubber-stamp human review** | Reviewers overloaded or not shown context | Show sources, make corrections easy, sample decisions |
| **No owner after launch** | Project team moves on | Name an owner and a review schedule before go-live |`;

const S_CHECKLIST = `Use this checklist before committing to build. Items you cannot tick are not necessarily blockers, but each one should have a plan.

### Purpose and ownership
- [ ] The use case has a planning card: trigger, context, AI task and outcome
- [ ] A business owner and a technical owner are named
- [ ] Success measures and the current baseline are recorded

### Systems
- [ ] Each connected system has a completed assessment worksheet
- [ ] APIs support the required reads and writes within licence and rate limits
- [ ] A test or sandbox environment is available

### Data
- [ ] Data readiness is rated "workable" or better for each dimension, or clean-up is planned
- [ ] Approved sources and their owners are listed (for RAG)
- [ ] Data protection screening is done, with a DPIA where required

### Architecture and security
- [ ] The integration pattern is chosen and justified
- [ ] Each integration has its own identity with least-privilege access
- [ ] Permissions are enforced in code before data reaches the model
- [ ] Secrets are held in a secrets manager
- [ ] Provider terms on data use, retention and location are reviewed

### Workflow
- [ ] The autonomy level is agreed for each step
- [ ] The approval matrix lists sensitive actions and approvers
- [ ] Fallbacks are defined for outages and low-confidence outputs

### Testing and operation
- [ ] A labelled evaluation set of real cases exists
- [ ] Permission, adversarial and failure tests are in the test plan
- [ ] Monitoring, alerts and an incident process are defined
- [ ] There is a plan for model, API and document changes`;

const S_EXAMPLE = `The following is a **hypothetical example**. It does not describe a real organisation, a ClickMasters client or measured results.

A UK manufacturer of industrial components runs a cloud ERP for purchasing, stock and finance, and a CRM for sales enquiries and customer accounts. It wants to reduce manual work in two places: keying supplier invoices into the ERP, and sorting the enquiries that arrive through its website and shared inbox.

### Planning

- **Use-case cards.** Invoice extraction (reads invoices, writes draft invoices, finance verifies) and enquiry classification (reads enquiry text, writes suggested category and owner, sales confirms).
- **System assessment.** The ERP API supports creating invoices in a draft state and reading purchase orders. The CRM supports webhooks for new enquiries and updates to category fields. Both have sandboxes.
- **Data readiness.** Supplier records contain duplicates, so the plan includes a clean-up of the supplier master before the pilot. Enquiry categories are inconsistent, so sales agree a short, defined category list first.
- **Data protection screening.** Invoices contain limited personal data (supplier contacts); enquiries contain contact details. The data protection lead screens both, reviews the AI provider's processing terms and decides a full DPIA is not required for this scope, recording the reasoning.

### Design

- **Invoices:** event-driven. New invoices in a monitored mailbox are placed on a queue. An extraction service reads each document, returns structured fields, and matches them to the supplier and purchase order in the ERP. Business rules check totals, VAT arithmetic and the purchase order match. Passing invoices are created as **drafts** for accounts payable to verify and post; failing ones go to an exceptions queue with the reason.
- **Enquiries:** a CRM webhook calls the integration service, which classifies the enquiry and suggests a category, priority and owner. Agents confirm or correct the suggestion. Anything mentioning a complaint or safety issue is always routed to a person, whatever the AI suggests.
- **Security:** each flow has its own service identity with only the permissions it needs. Bank details and supplier master data cannot be changed by the integration.

### Rollout

The manufacturer runs a proof of concept on a sample of past invoices and enquiries, then a pilot with one finance team member and one sales queue. During the pilot every output is reviewed. The team tracks correction rates and exceptions, adjusts rules and categories, and expands only when results meet the measures agreed in discovery.

In this design the ERP and CRM stay the systems of record, the AI prepares work, and existing approvals still decide what happens.`;

const S_SUPPORT = `Some integrations can be delivered by an in-house team or with a platform's built-in AI features. Professional support is more likely to be useful when:

- The use case spans **several systems**, such as an ERP, a CRM and a document store, with business rules between them.
- A key system is **legacy, on-premises or heavily customised** and has no suitable API.
- The integration must **write into core systems** and needs robust validation, approval and audit trails.
- Data **permissions are complex**, for example a knowledge assistant over documents with different access levels.
- Volumes are high enough that **reliability, queuing and cost control** matter.
- The team lacks experience in **evaluating AI output quality** or in AI-specific security.

ClickMasters' [ERP and CRM integration services](${ERP_CRM}) cover integration layers with validation, safe retries, logging, error queues and reconciliation between systems, which is the foundation AI integrations build on. Where the work centres on automating a workflow, our [AI automation services](${AUTOMATION}) apply. For distinctive requirements, [custom AI development](${CUSTOM_AI}) builds the AI component itself, and our [AI development services](${AI_DEV}) cover the wider range of AI work. For knowledge assistants over company documents, see our [RAG development services](${RAG_SERVICE}).`;

export const AI_INTEGRATION_PLANNING_ARTICLE: GuideArticle = {
  crumb: "AI Integration Planning",
  typeLabel: "Planning guide",
  audience: "business owners, CTOs, IT managers and operations leaders",
  notes: [],
  title: "AI Integration Planning Guide for ERP, CRM and Business Systems",
  intro: `${INTRO}\n\n${NOTE}`,
  heroImage: true,
  mobileToc: true,
  sections: [
    { id: "what-ai-integration-means", toc: "1. What AI integration means", title: "1. What AI integration means for businesses", md: S_WHAT },
    { id: "why-integrate-ai", toc: "2. Why integrate AI", title: "2. Why organisations integrate AI with existing software", md: S_WHY },
    { id: "integration-opportunities", toc: "3. Opportunities and use cases", title: "3. Integration opportunities across ERP, CRM and other systems", md: S_OPPORTUNITIES },
    { id: "assess-existing-systems", toc: "4. Assess existing systems", title: "4. How to assess existing systems before integration", md: S_ASSESS },
    { id: "data-readiness", toc: "5. Data readiness", title: "5. Data readiness: quality, access and compatibility", md: S_DATA },
    {
      id: "integration-architecture",
      toc: "6. Integration architecture",
      title: "6. AI integration architecture: six layers",
      md: S_ARCH,
      image: {
        src: "/assets/guides/ai-integration-architecture.webp",
        alt: "AI integration architecture in six layers: business applications, API and middleware, data validation and permissions, AI models and services, business rules and human review, output and monitoring",
        caption: "The six layers of an AI integration. The business applications remain the systems of record.",
        credit: "Original diagram by ClickMasters",
      },
    },
    { id: "integration-approaches", toc: "7. Integration approaches", title: "7. Integration approaches: APIs, middleware, events, RAG and custom connectors", md: S_APPROACHES },
    { id: "security-and-access", toc: "8. Security and privacy", title: "8. Security, privacy, authentication and access control", md: S_SECURITY },
    { id: "workflow-design", toc: "9. Workflow and approval", title: "9. AI workflow design and human approval", md: S_WORKFLOW },
    { id: "implementation-roadmap", toc: "10. Implementation roadmap", title: "10. Implementation roadmap: from discovery to deployment", md: S_ROADMAP },
    { id: "testing-and-monitoring", toc: "11. Testing and monitoring", title: "11. Testing, monitoring and ongoing maintenance", md: S_TESTING },
    { id: "common-mistakes", toc: "12. Common mistakes", title: "12. Common integration mistakes and how to avoid them", md: S_MISTAKES },
    { id: "readiness-checklist", toc: "13. Readiness checklist", title: "13. AI integration readiness checklist", md: S_CHECKLIST },
    { id: "hypothetical-example", toc: "14. Hypothetical example", title: "14. A hypothetical UK business example", md: S_EXAMPLE },
    { id: "professional-support", toc: "15. When to get support", title: "15. When custom AI integration or professional support is appropriate", md: S_SUPPORT },
  ],
  faqs: [
    { q: "What is AI integration?", a: ["AI integration connects AI capabilities, such as classification, extraction, summarisation or question answering, to the business systems you already use. The AI reads approved data from systems such as an ERP or CRM, performs a defined task and returns a result into the workflow, usually for a person to review."] },
    { q: "How is AI integration different from system integration?", a: ["System integration moves data between systems in a predictable way. AI integration adds a step whose output can vary and can be wrong, so it needs extra validation, human review where outputs matter, and evaluation of quality over time."] },
    { q: "Can AI be integrated with an older ERP that has no API?", a: ["Often, yes. Options include a read-only database view, scheduled exports, an integration platform connector or a custom connector, ideally with a translation layer that isolates the old system's data model. Screen automation is a last resort because it breaks when screens change."] },
    { q: "Should we use direct API calls, middleware or an event-driven design?", a: ["Direct API calls suit a single system and a simple task. Middleware suits several systems and shared rules with central monitoring. Event-driven designs suit high volumes and work that does not need an instant response. Many integrations combine them."] },
    { q: "When is RAG the right approach?", a: ["When the AI needs to answer questions from documents and knowledge sources, such as policies or product information. RAG retrieves relevant passages and gives them to the model, so answers can cite sources. It needs well-maintained content and permission filtering at retrieval time."] },
    { q: "Should AI be allowed to update our ERP or CRM automatically?", a: ["Usually not at first. Start with the AI suggesting or drafting, with a person confirming. Automatic updates may later be appropriate for routine, low-impact items that pass business rules, with sampling of results. Sensitive actions, such as payments or master data changes, should stay with existing controls."] },
    { q: "Do we need a DPIA for an AI integration?", a: ["Not always. UK GDPR requires a DPIA where processing is likely to result in a high risk to individuals. Screen each integration that processes personal data, record the reasoning, and carry out a DPIA where the screening indicates one is required. This is general information, not legal advice."] },
    { q: "How do we measure whether an AI integration is working?", a: ["Agree measures and a baseline before building, such as handling time or error rates. After launch, track reviewer acceptance and correction rates, a regular detailed sample, errors and processing time, and cost against budget."] },
  ],
  relatedServices: [
    { label: "ERP and CRM integration", href: ERP_CRM, text: "Integration layers with validation, safe retries, logging, error queues and reconciliation between systems." },
    { label: "AI automation services", href: AUTOMATION, text: "AI-assisted workflows that connect to the systems your teams already use." },
    { label: "Custom AI development", href: CUSTOM_AI, text: "Bespoke AI components for requirements that off-the-shelf tools do not meet." },
  ],
  related: [
    { label: "Read next", links: [{ label: "AI integration for businesses: ERP, CRM and existing software (article)", href: BLOG }, { label: "The hidden cost of disconnected business systems (article)", href: "/resources/blog/hidden-cost-of-disconnected-business-systems" }, { label: "AI governance framework: a practical implementation guide", href: GOVERNANCE }] },
    { label: "Templates", links: [{ label: "AI project evaluation checklist", href: "/resources/templates/ai-project-evaluation-checklist" }, { label: "AI agent specification template", href: "/resources/templates/ai-agent-specification-template" }] },
  ],
  references: `**References:** [ICO: Guidance on AI and data protection](${ICO_AI}) · [ICO: Data protection impact assessments](${ICO_DPIA}) · [UK GDPR Article 28](${ART_28}) · [UK GDPR Article 32](${ART_32}) · [UK GDPR Article 35](${ART_35}) · [Data (Use and Access) Act 2025](${DUAA_2025}) · [NCSC: Guidelines for secure AI system development](${NCSC_AI}) · [NCSC: 10 Steps to Cyber Security](${NCSC_10}) · [OWASP: Prompt injection](${OWASP_LLM01}) · [OWASP: Excessive agency](${OWASP_LLM06}) · [IETF: OAuth 2.0 (RFC 6749)](${OAUTH}) · [IETF: OAuth 2.0 security best current practice (RFC 9700)](${OAUTH_BCP}) · [Microsoft: Event-driven architecture](${EVENT_DRIVEN}) · [Microsoft: RAG overview](${AZURE_RAG}) · [NIST AI Risk Management Framework](${NIST_RMF})`,
  footnotes: [],
  cta: {
    text: "Planning an AI integration? Tell us which systems you run and what you want AI to do, and we will help you assess readiness and choose a practical integration approach",
    href: "/contact",
    link: { anchor: "how our ERP and CRM integration services work", href: ERP_CRM },
  },
};
