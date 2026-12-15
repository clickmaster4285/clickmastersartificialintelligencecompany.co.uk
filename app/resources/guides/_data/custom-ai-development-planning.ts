/*
 * Guide H83: Custom AI Development Planning Guide: From Business Problem to MVP and Beyond
 * (written 14 Dec 2026 from the owner's brief; report: seo-reports/guide-custom-ai-development-planning.md).
 * Registered in ./articles.ts under the slug "custom-ai-development-planning-guide" and in
 * ./entries.ts as H83 (ai cluster). The planned topic A01 ("AI Application Development: A
 * Practical Guide", never written, same scope) is merged into this guide, and the one guide
 * link that pointed to A01 now points here.
 *
 * Differentiation (checked 14 Dec 2026). This guide is the project planning playbook (keyword:
 * "custom AI development"): problem and objectives, requirements table, data readiness, approach
 * decision framework, architecture, TCO cost drivers, MVP and acceptance criteria, evaluation,
 * run and improve, checklist, scenario. Topics covered in depth elsewhere are summarised and
 * linked rather than repeated:
 * - custom vs off-the-shelf -> /resources/blog/custom-ai-software-vs-off-the-shelf-ai-tools
 * - choosing LLM / RAG / ML -> /resources/blog/choose-the-right-ai-model-for-your-business
 * - pilot to production -> /resources/blog/from-ai-pilot-to-production-ai-implementation-for-uk-businesses
 * - integration detail -> /resources/guides/ai-integration-planning-guide
 * - governance detail -> /resources/guides/ai-governance-framework-for-businesses
 *
 * Main commercial destination: /services/aiservices/custom-ai-development.
 * Legal statements: UK GDPR Articles 25, 28, 32 and 35 and the automated decision-making rules
 * (Data (Use and Access) Act 2025) are binding law; ICO and NCSC material is guidance; OWASP,
 * NIST and the AI Cyber Security Code are voluntary. No prices, statistics, clients or results.
 * No author is recorded.
 */
import type { GuideArticle } from "./articles";

const CUSTOM_AI = "/services/aiservices/custom-ai-development";
const AI_DEV = "/services/aiservices/ai-development";
const STRATEGY = "/services/aiservices/ai-consulting-strategy";
const ERP_CRM = "/services/enterprise-cloud/erp-crm-development";
const AUTOMATION = "/services/aiservices/ai-automation";
const BLOG_VS = "/resources/blog/custom-ai-software-vs-off-the-shelf-ai-tools";
const BLOG_MODEL = "/resources/blog/choose-the-right-ai-model-for-your-business";
const BLOG_PILOT = "/resources/blog/from-ai-pilot-to-production-ai-implementation-for-uk-businesses";
const INTEGRATION_GUIDE = "/resources/guides/ai-integration-planning-guide";
const GOVERNANCE_GUIDE = "/resources/guides/ai-governance-framework-for-businesses";
const REQ_TEMPLATE = "/resources/templates/ai-project-requirements-template";
const EVAL_CHECKLIST = "/resources/templates/ai-project-evaluation-checklist";
const AGENT_SPEC = "/resources/templates/ai-agent-specification-template";

const ICO_AI = "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/";
const ICO_DPIA = "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/data-protection-impact-assessments/";
const ART_25 = "https://www.legislation.gov.uk/eur/2016/679/article/25";
const ART_28 = "https://www.legislation.gov.uk/eur/2016/679/article/28";
const ART_32 = "https://www.legislation.gov.uk/eur/2016/679/article/32";
const ART_35 = "https://www.legislation.gov.uk/eur/2016/679/article/35";
const DUAA_2025 = "https://www.legislation.gov.uk/ukpga/2025/18/contents";
const NCSC_AI = "https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development";
const AI_CYBER_CODE = "https://www.gov.uk/government/publications/ai-cyber-security-code-of-practice";
const OWASP_LLM = "https://owasp.org/www-project-top-10-for-large-language-model-applications/";
const NIST_RMF = "https://www.nist.gov/itl/ai-risk-management-framework";
const RAG_EVAL = "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-solution-design-and-evaluation-guide";
const RULES_OF_ML = "https://developers.google.com/machine-learning/guides/rules-of-ml";
const GDS_ALPHA = "https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works";

const INTRO = `**Custom AI development** means designing and building an AI solution around your own processes, data and systems, rather than adapting your business to a ready-made product. Done well, it produces software that fits how your organisation actually works. Done badly, it produces an impressive demonstration that never reaches daily use.

The difference is usually made in planning, before any code is written: choosing the right problem, defining what "good" looks like, checking the data, picking the simplest approach that will work, and scoping a first version that can be tested with real users.

This guide is for UK business owners, CTOs, product managers and technology leaders who are considering a bespoke AI solution. It is a practical planning playbook that takes you from business problem to a defined MVP and on to running the system. It includes a decision framework for choosing between buying, integrating and building, a requirements table you can use in discovery, a cost-of-ownership breakdown, acceptance criteria examples and a planning checklist.`;

const NOTE = `> **Important:** where this guide refers to UK GDPR or the Data Protection Act 2018, it says so explicitly. Everything else is recommended practice or voluntary guidance. This is general information, not legal advice; confirm your obligations with your data protection and legal advisers.`;

const S_WHAT = `Custom AI development is the design, build and operation of AI-powered software for a specific organisation's needs. In practice, the "custom" part is rarely a brand-new model. More often it is the combination around an existing model:

| Component | What is custom about it |
|---|---|
| **The task** | A precisely defined job, such as classifying claims or drafting quotes, with acceptance criteria |
| **The data** | Your records, documents and knowledge, connected with the right permissions |
| **The model layer** | Prompts, retrieval, fine-tuning or a trained machine learning model, chosen for the task |
| **The application** | The interface, business rules, approval steps and audit trail |
| **The integrations** | Connections to your ERP, CRM, website and internal tools |
| **Operations** | Evaluation, monitoring, cost control and improvement after launch |

This matters for planning. Most of the effort and risk in a custom AI project sits in data, integration, controls and operations, not in the model itself. A plan that only covers the model is incomplete.`;

const S_WHEN = `A custom solution is worth considering when several of the following are true:

- **The workflow is distinctive** and ready-made tools would force staff to work around them.
- **The value depends on your own data**, such as case history, product knowledge or internal documents, that an off-the-shelf tool cannot reach safely.
- **Results must flow into your systems**, not be copied between screens.
- **You need control** over business rules, approval steps, audit trails or where data is processed.
- **The capability is strategically important**, so dependence on one vendor's roadmap and pricing is a risk.
- **Volumes are high enough** that a tailored solution is likely to be more efficient over time.

It is probably not the right choice when a mature product already does the job well, the process is standard across industries, the use case is unproven, or there is nobody to own the system after launch. Starting with an existing tool to learn what you need is often sensible, even if you build later.`;

const S_VS = `Our article on [custom AI solutions versus off-the-shelf AI tools](${BLOG_VS}) compares the two in depth. For planning, the choice is wider than "buy or build". There are six realistic options, and many solutions combine them.

| Option | Best suited to | Flexibility | Integration needs | Data considerations | Maintenance | Likely complexity |
|---|---|---|---|---|---|---|
| **Buy an existing AI tool** | Standard tasks, quick start, low volume | Low: vendor decides features | Usually limited to the vendor's connectors | Data goes to the vendor; review terms | Vendor maintains; you manage use | Low |
| **Integrate an existing model into current software** | Adding a defined AI step to systems you already run | Medium | Direct API or middleware into your systems | You control what is sent; provider terms apply | Shared: your integration, provider's model | Low to medium |
| **Build a custom AI application** | Distinctive workflows needing their own interface, rules and audit | High | Often several systems | You design access, retention and logging | You own the application | Medium to high |
| **Develop a RAG-based solution** | Answers grounded in your documents and knowledge | High for knowledge tasks | Document stores, permissions, sometimes ERP/CRM | Content quality and permissions are critical | Content upkeep plus the application | Medium |
| **Fine-tune or use a specialised model** | Consistent format or style, specialised language, or cost and latency at scale | High for a narrow task | As for the chosen application | Needs good labelled examples | Retraining as data and base models change | Medium to high |
| **Combine approaches** | Most real business systems | Highest | Varies | All of the above | Highest, but each part can be simple | Varies |

Read the table as a starting point, not a verdict. Custom development is not always better; the right answer is the simplest option that meets your requirements, at an acceptable total cost.`;

const S_PROBLEM = `Start with the problem, not the technology. A good problem statement names who is affected, what happens today, what it costs and what a better outcome would be.

### Write a problem statement

Use a simple structure: **who** has the problem, **what** happens today, **why** it matters, and **how you will know** it is better. For example: "Our booking coordinators spend a large part of each day reading customer shipment requests and keying details into our transport management system. This delays quotes and introduces errors. We want requests pre-filled and checked, so coordinators review rather than type, and quotes go out sooner."

### Define measurable objectives

| Objective type | Example measure | Baseline needed |
|---|---|---|
| **Efficiency** | Average handling time per case | Current handling time, from system data or a timed sample |
| **Quality** | Error rate in keyed data; rework rate | Current error or rework rate |
| **Speed** | Time from enquiry to response | Current response times |
| **Capacity** | Cases handled per person per week | Current throughput |
| **Experience** | Staff or customer satisfaction with the process | Current survey or feedback |

Record the baseline **before** building. Without it, you cannot show whether the solution worked. Agree in advance what result would justify continuing, and what would justify stopping.`;

const S_REQUIREMENTS = `Requirements turn the objective into something that can be designed, built and tested. Gather them with the people who do the work, the system owners, and security and data protection leads. Our [AI project requirements template](${REQ_TEMPLATE}) gives a structure for capturing them.

### A discovery requirements table

| Area | Questions to answer | Example answer |
|---|---|---|
| **Users** | Who uses it, how often, on what device? | Eight booking coordinators, all day, desktop |
| **Inputs** | What does the AI receive, in what format? | Customer emails with commercial invoices and packing lists attached |
| **Outputs** | What does it produce, and where does it go? | Pre-filled booking fields in the transport management system, flagged for review |
| **Functional requirements** | What must it do? | Extract named fields; check against booking rules; flag missing information |
| **Quality threshold** | How accurate must it be, and on what? | Agreed accuracy per field on a test set of past submissions |
| **Human review** | Who checks what, and when? | Coordinator confirms every pre-filled booking before a quote is issued |
| **Integrations** | Which systems are read from or written to? | Email system (read), transport management system (write draft), CRM (read customer) |
| **Non-functional requirements** | Speed, availability, volume, accessibility, data location | Results within a few minutes; working-hours availability; UK or approved data location |
| **Security and privacy** | What data is involved, and who may see it? | Customer contact details and commercially sensitive shipment data; access by role |
| **Constraints** | Budget range, deadlines, technology standards, contracts | Must run in the existing cloud tenancy |

### Non-functional requirements deserve special attention

They are easy to forget and expensive to add later. Typical AI-specific ones include **latency** (how long users will wait), **cost per transaction** at expected volumes, **explainability** (what reviewers need to see to trust an output), **data residency**, **availability and fallback** when the AI service is down, and **auditability** (what must be logged, and for how long).`;

const S_DATA = `Data decides what is possible. Assess it for the specific task, early, with real samples.

| Question | Why it matters | Warning sign |
|---|---|---|
| **Does the data exist?** | Some tasks need examples or knowledge that was never recorded | "It's in people's heads" |
| **Can you access it?** | APIs, exports or permissions may be missing | Access depends on one person or a manual export |
| **Is it good enough?** | Errors, gaps and inconsistencies flow into outputs | Key fields often blank or free text |
| **Is it representative?** | Test data must reflect real cases, including difficult ones | Only clean, recent or easy examples available |
| **Are there labelled examples?** | Needed for evaluation, and for fine-tuning or machine learning | No record of the "right answer" for past cases |
| **Is it current?** | Out-of-date documents produce wrong answers | No owner for keeping content up to date |
| **May you use it for this purpose?** | Personal data must be used lawfully and compatibly with its original purpose | Purpose and lawful basis unclear |

Every project needs at least a modest **evaluation set**: real past cases with the correct answer recorded, used to measure quality before and after launch. If you cannot assemble one, that is the first piece of work.`;

const S_APPROACH = `Choose the simplest approach that meets the requirements. Our article on [choosing the right AI model for your business](${BLOG_MODEL}) explains the model options in more detail.

| Approach | How it works | Choose it when | Main limitations |
|---|---|---|---|
| **Existing AI model APIs** | Call a general-purpose model with well-designed prompts and structured outputs | The task is general (summarise, draft, classify, extract) and the model performs well in testing | Limited knowledge of your business; behaviour can change with model updates |
| **Retrieval-augmented generation (RAG)** | Retrieve relevant passages from approved sources and give them to the model | Answers must be grounded in your documents, with sources shown | Quality depends on content, retrieval design and permissions |
| **Fine-tuned models** | Further train a model on your labelled examples | Prompting cannot achieve consistent format, style or specialised performance, or you need lower cost or latency at scale | Needs quality examples; retraining when data or base models change |
| **AI agents and workflow automation** | A model plans steps and calls tools or APIs within set limits | Multi-step tasks across systems where the steps vary | Harder to test and control; needs strict permissions and approval |
| **Traditional machine learning** | Models trained on structured data for prediction or classification | Numeric or tabular problems: forecasting, scoring, anomaly detection | Needs historical labelled data and feature engineering |
| **Hybrid architectures** | Combine the above, plus deterministic rules | Most production systems | More components to design and monitor |

### Practical rules of thumb

- **Start with prompting an existing model** and only move to fine-tuning when testing shows a clear gap.
- **Use RAG for knowledge, fine-tuning for behaviour.** RAG gives the model facts it does not have; fine-tuning changes how it responds.
- **Use rules wherever the logic is known.** Do not ask a model to do what a few lines of code can do reliably.
- **Use agents sparingly.** Give them the smallest set of tools and permissions needed, and put sensitive actions behind approval. Our [AI agent specification template](${AGENT_SPEC}) helps define those limits.
- **For tabular prediction, consider classic machine learning first.** Google's [Rules of Machine Learning](${RULES_OF_ML}) is a practical reference.`;

const S_ARCH = `The architecture should keep each responsibility in a clear place, so parts can be changed without rewriting everything.

| Layer | Responsibility | Typical choices to make |
|---|---|---|
| **User interface** | Where people use and review outputs | Inside an existing system, a web application, or both |
| **Application and business rules** | Workflow, validation, approvals, audit trail | Your standard application stack and hosting |
| **Orchestration** | Prompt management, retrieval, tool calls, fallbacks | A lightweight service; a framework only if it earns its place |
| **Model layer** | The model or models that do the AI task | Hosted model APIs, privately hosted open-weight models, or trained ML models |
| **Data and retrieval** | Documents, indexes, features, evaluation sets | Existing databases plus a search or vector index if needed |
| **Integration** | Reading from and writing to business systems | APIs, middleware or events |
| **Operations** | Logging, monitoring, cost tracking, evaluation runs | Your existing monitoring tools, extended for AI quality |

### Decisions that are hard to change later

- **Model provider independence.** Put the model behind your own internal interface so you can switch providers or models as prices and capabilities change.
- **Hosting and data location.** Decide where data will be processed and stored, and check that provider terms match.
- **Build on your existing stack.** Using the languages, cloud and tools your team already supports reduces long-term cost.
- **Logging from day one.** Record inputs, sources, outputs, model and prompt versions, and reviewer decisions; you will need them for evaluation and audit.`;

const S_INTEGRATION = `Most custom AI solutions are only useful once they read from and write to existing systems. Plan integrations early, because they often take longer than the AI component.

- **List every system** the solution touches, whether it is read from or written to, and who owns it.
- **Check the APIs**: what they support, rate limits, licence terms for integration users and test environments.
- **Prefer drafts and suggestions** over direct writes into core systems, at least at first.
- **Keep the business systems as the systems of record.** The AI proposes; existing processes and approvals decide.
- **Plan for failure**: what happens when a system or the AI service is unavailable.

Our [AI integration planning guide](${INTEGRATION_GUIDE}) covers system assessment, integration patterns and a six-layer reference architecture in detail. Where the underlying data flows between your ERP, CRM and other systems need work first, our [ERP and CRM integration services](${ERP_CRM}) handle that layer.`;

const S_SECURITY = `### Binding requirements where personal data is involved

Where a custom AI solution processes personal data, UK GDPR and the Data Protection Act 2018 apply. Requirements that commonly affect design include:

- **Data protection by design and by default** ([Article 25](${ART_25})): build in data minimisation, access restrictions and appropriate retention from the start.
- **Security appropriate to the risk** ([Article 32](${ART_32})), covering the application, the model provider, the logs and any indexes.
- **Processor contracts** ([Article 28](${ART_28})) with AI providers and developers who process personal data on your behalf.
- **Data protection impact assessments** ([Article 35](${ART_35})) where processing is likely to result in a high risk to individuals. Not every project needs one; screen each project and record the reasoning. See the [ICO's DPIA guidance](${ICO_DPIA}).
- **Automated decision-making rules**, as amended by the [Data (Use and Access) Act 2025](${DUAA_2025}), where significant decisions about people are based solely on automated processing. Meaningful human review before a decision takes effect changes how these rules apply, but the review must be genuine.

The [ICO's guidance on AI and data protection](${ICO_AI}) explains how the regulator interprets these rules for AI. It is guidance rather than law.

### Recommended security practice

- **Enforce permissions in code**, before data reaches the model; never rely on instructions in a prompt to protect data.
- **Treat inputs and retrieved content as untrusted**, and test for prompt injection and data leakage. The [OWASP Top 10 for LLM applications](${OWASP_LLM}) lists the main risks.
- **Give each component its own identity** with least-privilege access, and keep secrets in a secrets manager.
- **Limit what agents and automations can do** with an allowed list of actions.
- **Review providers' terms** on data use, retention, training on your data and sub-processors.

The NCSC's [guidelines for secure AI system development](${NCSC_AI}) and the government's voluntary [AI Cyber Security Code of Practice](${AI_CYBER_CODE}) are useful references.

### Human oversight and escalation

Decide, for each output, whether a person must **review before it takes effect**, **sample after the fact**, or **only handle exceptions**. Define how low-confidence outputs, complaints, vulnerable customers and unusual cases are escalated, and to whom. Our [AI governance framework guide](${GOVERNANCE_GUIDE}) covers oversight levels and accountability in depth.`;

const S_COST = `We do not publish fixed prices for custom AI projects, because cost depends on scope, data, integrations and controls. What you can do is estimate the **total cost of ownership** by listing every cost driver, including those after launch.

| Cost area | What drives it | Often underestimated? |
|---|---|---|
| **Discovery and design** | Number of stakeholders, processes and systems | Sometimes |
| **Data preparation** | Data quality, labelling, cleaning, document preparation | **Yes** |
| **Application build** | Interface, business rules, approvals, audit trail | Sometimes |
| **Integrations** | Number and age of systems; API quality | **Yes** |
| **Model usage** | Volume, input and output size, model choice | **Yes**, at scale |
| **Hosting and infrastructure** | Application, indexes, monitoring, environments | Sometimes |
| **Evaluation and testing** | Building evaluation sets, adversarial and failure testing | **Yes** |
| **Security and compliance** | DPIA, security review, penetration testing where appropriate | Sometimes |
| **Training and change** | Users, reviewers, process updates | **Yes** |
| **Run and improve** | Monitoring, support, model updates, content upkeep, enhancements | **Yes** |

### Resources to plan for

- A **business owner** with authority to make decisions.
- **Subject-matter experts** to define correct answers and review outputs.
- **System owners** for each integration.
- A **delivery team** covering product, engineering, data and AI evaluation, in-house or external.
- **Security and data protection** input at design and before launch.

A useful planning habit: estimate model usage cost **per transaction** early, using realistic inputs, and multiply by expected volumes. It is one of the few costs that grows directly with success.`;

const S_MVP = `An MVP (minimum viable product) is the smallest version that delivers real value to real users and proves the key assumptions. For AI, it should also prove that quality is good enough on real data.

### Scope the MVP tightly

- **One user group, one workflow, one main output.**
- **Suggestions rather than automatic actions**, with every output reviewed.
- **Only the integrations the workflow cannot do without**; the rest can follow.
- **Production basics included**: permissions, logging, fallback and monitoring. An MVP without them cannot be trusted with real data.

A proof of concept can come first, to test feasibility on sample data. The difference matters: a proof of concept answers "can this work?", an MVP answers "does this work for our users, in our systems?". The GOV.UK Service Manual's description of an [alpha phase](${GDS_ALPHA}) is a useful model for testing ideas before committing to build. Our article on [moving from AI pilot to production](${BLOG_PILOT}) covers why pilots stall and how to avoid it.

### Write acceptance criteria before building

| Criterion type | Example |
|---|---|
| **Quality** | Meets the agreed accuracy per field on the evaluation set of past cases |
| **Safety** | Never writes a booking without reviewer confirmation |
| **Permissions** | Users only see cases they are entitled to see; tested with restricted accounts |
| **Speed** | Returns results within the agreed time for typical cases |
| **Resilience** | When the AI service is unavailable, cases are queued and staff can work manually |
| **Auditability** | Every output records inputs, model and prompt version, and reviewer decision |
| **Adoption** | Pilot users choose to use it for most eligible cases during the pilot |

Agree the criteria with the business owner. They are the basis for deciding whether to roll out, rework or stop.`;

const S_TESTING = `Testing a custom AI solution means testing the software and evaluating the AI.

| Test | What it checks |
|---|---|
| **Evaluation on the test set** | Output quality against known correct answers, by category and difficulty |
| **Unit and integration tests** | Each component and API connection works as specified |
| **Business rule tests** | Invalid outputs are caught before they take effect |
| **Permission tests** | Restricted users cannot reach data they should not see |
| **Adversarial tests** | Prompt injection, misleading inputs and misuse attempts |
| **Failure tests** | Timeouts, outages, malformed responses, duplicates |
| **Load and cost tests** | Performance and cost at expected peak volumes |
| **User acceptance testing** | Real users can review, correct and approve efficiently |

For RAG solutions, evaluate retrieval and answers separately: did the system find the right passages, and did it answer correctly from them? Microsoft's [RAG solution design and evaluation guide](${RAG_EVAL}) describes practical methods. Our [AI project evaluation checklist](${EVAL_CHECKLIST}) helps structure the review.

### Monitoring after launch

- **Quality:** reviewer acceptance and correction rates, plus a regular detailed sample.
- **Reliability:** errors, latency and queue lengths.
- **Cost:** usage and spend per transaction against budget.
- **Drift:** new types of input, or changes in volume, that were not tested.
- **Incidents:** wrong outputs that reached customers or systems, with cause and fix.

The [NIST AI Risk Management Framework](${NIST_RMF}), a voluntary framework, offers a structure for ongoing measurement.`;

const S_DEPLOY = `### Deploy in stages

1. **Pilot** with a small group of users, every output reviewed.
2. **Expand** to more users or case types once the acceptance criteria are met.
3. **Increase autonomy only on evidence**, for example moving routine cases from "review every output" to "review exceptions and a sample".

Train users and reviewers before each stage, and make it easy to report problems.

### Maintain

- **Name an owner** for the system and a budget for running it.
- **Re-run the evaluation set** whenever the model, prompts, retrieval settings or source data change. Provider model updates can change behaviour even when your code has not changed.
- **Keep knowledge sources current**, and remove retired documents from indexes.
- **Track provider changes**: model deprecations, pricing and terms.
- **Review permissions and approval thresholds** periodically.

### Improve continuously

Reviewer corrections are your most valuable data. Analyse them regularly to find patterns, improve prompts, rules or retrieval, and add hard cases to the evaluation set. Revisit the original objectives against the baseline, and decide whether to extend the solution to new workflows.`;

const S_CHECKLIST = `Use this checklist during discovery and before committing to build.

### Business problem and objectives
- [ ] The problem statement names who is affected, what happens today and why it matters
- [ ] Measurable objectives and a recorded baseline exist
- [ ] Conditions for continuing or stopping are agreed

### Stakeholders and users
- [ ] A business owner with decision authority is named
- [ ] Users, reviewers and subject-matter experts are identified and involved

### Requirements
- [ ] Functional requirements are documented with examples
- [ ] Non-functional requirements cover speed, availability, volume, cost per transaction, data location and auditability

### Data
- [ ] Data sources are listed with owners and access routes
- [ ] Permissions for each source are understood
- [ ] An evaluation set of real cases with correct answers exists or is planned
- [ ] Lawful use of personal data is confirmed with the data protection lead

### AI approach
- [ ] The simplest suitable approach is chosen and justified
- [ ] The model sits behind an internal interface so it can be changed
- [ ] Provider terms on data use and retention are reviewed

### Integration
- [ ] Systems read from and written to are listed with owners
- [ ] APIs, limits and test environments are confirmed

### Security and privacy
- [ ] Data protection by design is applied; DPIA screening is done
- [ ] Permissions are enforced in code; secrets are managed
- [ ] Adversarial and permission tests are planned

### Human review and escalation
- [ ] Oversight level is set for each output
- [ ] Escalation routes for low-confidence and sensitive cases are defined

### Evaluation and MVP
- [ ] Acceptance criteria are written and agreed
- [ ] MVP scope is one user group, one workflow, one main output

### Deployment and maintenance
- [ ] A staged rollout plan exists
- [ ] An owner, a run budget and a review schedule are agreed`;

const S_SCENARIO = `The following is a **hypothetical scenario** for illustration. It does not describe a real organisation, a ClickMasters client or measured results.

A UK freight forwarder receives shipment requests by email: a covering note plus attachments such as commercial invoices, packing lists and sometimes photographs of labels. Booking coordinators read each request and key details into the transport management system before a quote can be prepared.

### Planning

- **Problem and objectives.** Keying is slow and error-prone, and quotes go out later than customers expect. Objectives: reduce handling time per request and reduce keying errors, measured against a two-week baseline taken from system timestamps and a sample audit.
- **Options considered.** An off-the-shelf document extraction tool handled standard invoices well, but not the variety of customer formats or the forwarder's booking rules, and it could not write to the transport management system. The forwarder decides on a custom application combining an existing model API for extraction with deterministic rules, integrated with the transport management system and the CRM.
- **Data.** Several hundred past requests, with the correct keyed values available from the transport management system, form the evaluation set. Requests contain customer contact details, so the data protection lead screens the project, reviews the model provider's processing terms and records the outcome of the screening.
- **Requirements.** Extract defined fields, validate them against booking rules (for example weights, dimensions and commodity codes being present and plausible), flag missing information, and create a draft booking for review. Nothing is confirmed without a coordinator.

### MVP

- One team of coordinators, one service (road freight), email requests only.
- Acceptance criteria cover field-level accuracy on the evaluation set, permission tests, a fallback to manual keying, and full audit logging.
- Model usage cost per request is estimated from real samples and multiplied by monthly volumes, as part of the total cost of ownership.

### Rollout and improvement

During a pilot, every draft is reviewed and corrections are recorded. The team reviews corrections weekly, adjusts prompts and rules, and adds hard cases to the evaluation set. Only when the acceptance criteria are met does the forwarder extend the solution to a second service. Coordinators continue to confirm every booking, and pricing stays with the commercial team.`;

const S_SUPPORT = `Some AI needs are met by existing tools, or by an in-house team integrating a model into a single system. Specialist custom AI development support tends to be useful when:

- The solution needs its **own application**, with an interface, business rules, approvals and audit trail.
- It must **combine several data sources and systems**, such as an ERP, a CRM and a document store.
- **Quality must be proven** on your own data, with evaluation sets and acceptance criteria.
- **Personal or sensitive data** is involved, and security and data protection must be designed in.
- Your team has **limited experience** with AI evaluation, retrieval design or AI-specific security.
- You want to **avoid dependence** on one AI vendor's product and pricing.

ClickMasters' [custom AI development services](${CUSTOM_AI}) cover this end to end: defining the task and its acceptance criteria, choosing between prompting, retrieval, fine-tuning or classic machine learning on evidence, building the application with permissions and an audit trail, and integrating and monitoring it after launch. If you are still deciding which use cases to pursue, our [AI strategy consulting](${STRATEGY}) helps prioritise them first. Our wider [AI development services](${AI_DEV}) and [AI automation services](${AUTOMATION}) cover other types of AI work.`;

export const CUSTOM_AI_DEVELOPMENT_PLANNING_ARTICLE: GuideArticle = {
  crumb: "Custom AI Development Planning",
  typeLabel: "Planning guide",
  audience: "business owners, CTOs, product managers and technology leaders considering a bespoke AI solution",
  notes: ["Regulatory references checked on 14 December 2026. This guide is general information, not legal advice."],
  title: "Custom AI Development Planning Guide: From Business Problem to MVP and Beyond",
  intro: `${INTRO}\n\n${NOTE}`,
  heroImage: true,
  mobileToc: true,
  sections: [
    { id: "what-is-custom-ai-development", toc: "1. What it means", title: "1. What custom AI development means", md: S_WHAT },
    { id: "when-to-consider-custom-ai", toc: "2. When to consider it", title: "2. When a business should consider a custom AI solution", md: S_WHEN },
    { id: "decision-framework", toc: "3. Custom vs off-the-shelf", title: "3. Custom AI versus off-the-shelf tools: a decision framework", md: S_VS },
    { id: "problem-and-objectives", toc: "4. Problem and objectives", title: "4. Identify the business problem and define measurable objectives", md: S_PROBLEM },
    { id: "requirements", toc: "5. Requirements", title: "5. Gather business and technical requirements", md: S_REQUIREMENTS },
    { id: "data-readiness", toc: "6. Data readiness", title: "6. Evaluate data availability, quality and readiness", md: S_DATA },
    { id: "choosing-the-ai-approach", toc: "7. Choosing the AI approach", title: "7. Choose the right AI approach", md: S_APPROACH },
    { id: "technology-and-architecture", toc: "8. Technology and architecture", title: "8. Select an appropriate technology and architecture", md: S_ARCH },
    { id: "integrations", toc: "9. Integrations", title: "9. Plan integrations with ERP, CRM and existing applications", md: S_INTEGRATION },
    { id: "security-privacy-oversight", toc: "10. Security and oversight", title: "10. Security, privacy, access control and human oversight", md: S_SECURITY },
    { id: "scope-and-cost", toc: "11. Scope and total cost", title: "11. Estimate scope, resources and total cost of ownership", md: S_COST },
    {
      id: "mvp-and-acceptance-criteria",
      toc: "12. MVP and acceptance criteria",
      title: "12. Build an MVP and define acceptance criteria",
      md: S_MVP,
      image: {
        src: "/assets/guides/custom-ai-development-roadmap.webp",
        alt: "Custom AI development roadmap in six stages: discovery, requirements and data, approach and design, MVP build, pilot and evaluation, and run and improve, with a decision gate after each stage",
        caption: "A staged roadmap with a decision gate after each stage. Durations depend on scope.",
        credit: "Original diagram by ClickMasters",
      },
    },
    { id: "testing-and-monitoring", toc: "13. Testing and monitoring", title: "13. Testing, evaluation and performance monitoring", md: S_TESTING },
    { id: "deployment-and-improvement", toc: "14. Deployment and improvement", title: "14. Deployment, maintenance and continuous improvement", md: S_DEPLOY },
    { id: "planning-checklist", toc: "15. Planning checklist", title: "15. Custom AI project planning checklist", md: S_CHECKLIST },
    { id: "hypothetical-scenario", toc: "16. Hypothetical scenario", title: "16. A hypothetical UK business scenario", md: S_SCENARIO },
    { id: "specialist-support", toc: "17. When to get support", title: "17. When specialist custom AI development support is appropriate", md: S_SUPPORT },
  ],
  faqs: [
    { q: "What is custom AI development?", a: ["It is the design, build and operation of AI-powered software around a specific organisation's processes, data and systems. It usually combines an existing model with your own data, business rules, integrations and controls, rather than building a new model from scratch."] },
    { q: "Is custom AI always better than an off-the-shelf tool?", a: ["No. If a mature product already does the job well and your process is standard, buying is often the better choice. Custom development makes sense when the workflow is distinctive, the value depends on your own data, results must flow into your systems, or you need control over rules and data handling."] },
    { q: "Do we need to train our own AI model?", a: ["Usually not. Most custom AI solutions use existing models through APIs, with retrieval over your data and business rules around them. Fine-tuning or training a model is worth considering only when testing shows a clear gap that prompting and retrieval cannot close, or for structured prediction problems suited to machine learning."] },
    { q: "When should we choose RAG rather than fine-tuning?", a: ["Use RAG when answers must be based on your documents and knowledge, especially if that content changes. Consider fine-tuning when you need consistent format, style or specialised behaviour that prompting cannot achieve. Many solutions use RAG first and fine-tune later, if at all."] },
    { q: "How much does custom AI development cost?", a: ["It depends on scope, data preparation, integrations, controls and expected volumes. Rather than relying on a headline figure, estimate the total cost of ownership: discovery, data work, build, integrations, model usage, hosting, testing, security, training and the ongoing cost of running and improving the system."] },
    { q: "What should an AI MVP include?", a: ["One user group, one workflow and one main output, with outputs reviewed by people. It should also include the production basics: permissions, logging, a fallback when the AI is unavailable and monitoring, so it can be trusted with real data."] },
    { q: "How do we know whether the AI is good enough?", a: ["Build an evaluation set of real past cases with the correct answers, agree acceptance criteria before building, and measure the system against them. After launch, track reviewer corrections and sample outputs regularly, and re-run the evaluation whenever the model, prompts or data change."] },
    { q: "Do we need a DPIA for a custom AI project?", a: ["Not always. UK GDPR requires a DPIA where processing is likely to result in a high risk to individuals. Screen each project that involves personal data, record the reasoning, and carry out a DPIA where required. This is general information, not legal advice."] },
  ],
  relatedServices: [
    { label: "Custom AI development", href: CUSTOM_AI, text: "Bespoke AI applications built around your processes, data and systems, with evaluation and monitoring." },
    { label: "AI strategy consulting", href: STRATEGY, text: "Use-case prioritisation and a roadmap before you commit to building." },
    { label: "ERP and CRM integration", href: ERP_CRM, text: "Reliable integration layers between the systems a custom AI solution depends on." },
  ],
  related: [
    { label: "Read next", links: [{ label: "Custom AI solutions vs off-the-shelf AI tools (article)", href: BLOG_VS }, { label: "How to choose the right AI model for your business (article)", href: BLOG_MODEL }, { label: "AI integration planning guide", href: INTEGRATION_GUIDE }] },
    { label: "Templates", links: [{ label: "AI project requirements template", href: REQ_TEMPLATE }, { label: "AI project evaluation checklist", href: EVAL_CHECKLIST }] },
  ],
  references: `**References:** [ICO: Guidance on AI and data protection](${ICO_AI}) · [ICO: Data protection impact assessments](${ICO_DPIA}) · [UK GDPR Article 25](${ART_25}) · [UK GDPR Article 28](${ART_28}) · [UK GDPR Article 32](${ART_32}) · [UK GDPR Article 35](${ART_35}) · [Data (Use and Access) Act 2025](${DUAA_2025}) · [NCSC: Guidelines for secure AI system development](${NCSC_AI}) · [GOV.UK: AI Cyber Security Code of Practice](${AI_CYBER_CODE}) · [OWASP Top 10 for LLM applications](${OWASP_LLM}) · [NIST AI Risk Management Framework](${NIST_RMF}) · [Microsoft: RAG solution design and evaluation guide](${RAG_EVAL}) · [Google: Rules of Machine Learning](${RULES_OF_ML}) · [GOV.UK Service Manual: Alpha phase](${GDS_ALPHA})`,
  footnotes: [],
  cta: {
    text: "Planning a custom AI solution? Tell us about the problem you want to solve, the data and systems involved, and we will help you scope a practical first version with clear acceptance criteria",
    href: "/contact",
    link: { anchor: "how our custom AI development services work", href: CUSTOM_AI },
  },
};
