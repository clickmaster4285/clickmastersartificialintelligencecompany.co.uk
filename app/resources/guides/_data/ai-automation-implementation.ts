/*
 * Guide H84: The Complete AI Automation Implementation Guide for UK Businesses
 * (written 16 Dec 2026 from the owner's brief). Registered in ./articles.ts under the slug
 * "ai-automation-implementation-guide-uk-businesses" and in ./entries.ts as H84 (ai cluster).
 * The planned topic A09 ("AI Automation Implementation Guide", never written) is merged into
 * this guide so the two cannot become duplicates.
 *
 * Differentiation (checked 16 Dec 2026):
 * - Blog /resources/blog/ai-workflow-automation-uk-businesses: WHICH seven processes can be
 *   automated and what each looks like (keyword "AI workflow automation"). Linked for detail.
 * - Blog /resources/blog/intelligent-business-process-automation: the rules / RPA / IPA /
 *   agent stack. Not repeated.
 * - Guide ai-integration-planning-guide: connecting AI to ERP/CRM systems (integration
 *   architecture). Linked as related reading.
 * - This guide is the delivery playbook (keyword "AI automation implementation"): a scored
 *   process selection framework, a workflow mapping worksheet and worked example, a reference
 *   architecture, use cases as an implementation-requirements table, a ten-step process with
 *   outputs, a human-in-the-loop matrix, a test plan, cost drivers and a staged checklist.
 *
 * Main commercial destination: /services/ai-services/ai-automation.
 * Legal statements checked on legislation.gov.uk and GOV.UK (UK GDPR Arts 5, 25, 28, 30, 32,
 * 35; DPA 2018 s.1; DUAA 2025 s.80 inserting Arts 22A-22D, in force 5 Feb 2026; Information
 * Commission replacing the ICO on 30 Sep 2026). ICO pages could not be fetched, so none are
 * cited. Platform names are examples only: no partnership or delivery experience is claimed.
 * Examples are hypothetical. No statistics, prices, savings or timelines. No author recorded.
 */
import type { GuideArticle } from "./articles";

const AUTOMATION = "/services/ai-services/ai-automation";
const AI_HUB = "/services/ai-services";
const AI_DEV = "/services/ai-services/ai-development";
const CONSULTING = "/services/ai-services/ai-consulting-strategy";
const AGENTS = "/services/ai-services/ai-agent-development";
const PROCESSES_BLOG = "/resources/blog/ai-workflow-automation-uk-businesses";
const SUPPORT_CASE_STUDY = "/resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows";

const ART_5 = "https://www.legislation.gov.uk/eur/2016/679/article/5";
const ART_25 = "https://www.legislation.gov.uk/eur/2016/679/article/25";
const ART_28 = "https://www.legislation.gov.uk/eur/2016/679/article/28";
const ART_30 = "https://www.legislation.gov.uk/eur/2016/679/article/30";
const ART_32 = "https://www.legislation.gov.uk/eur/2016/679/article/32";
const ART_35 = "https://www.legislation.gov.uk/eur/2016/679/article/35";
const DPA_2018 = "https://www.legislation.gov.uk/ukpga/2018/12/section/1";
const DUAA_S80 = "https://www.legislation.gov.uk/ukpga/2025/18/section/80";
const DUAA_COMMENCEMENT = "https://www.gov.uk/guidance/data-use-and-access-act-2025-plans-for-commencement";
const NCSC_AI = "https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development";
const OWASP_LLM01 = "https://genai.owasp.org/llmrisk/llm01-prompt-injection/";
const OWASP_LLM02 = "https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/";

const INTRO = `Most UK businesses have processes that absorb hours every week without adding much value: re-keying data from emails and documents, sorting shared inboxes, chasing approvals and assembling reports from several systems. AI models can now read, classify, extract and summarise the unstructured content that held back older automation, so these processes are within reach in a way they were not a few years ago.

Choosing an AI tool is the easy part. Successful **AI automation implementation** depends on choosing the right process, understanding how it really works, connecting the systems involved, deciding where people must stay in control, testing properly and running the result as a live service. This guide covers each of those steps. It is written for business owners, operations managers and technical decision-makers. If you would like help applying it, our [AI automation services](${AUTOMATION}) follow the same approach.

**In this guide:** 1. What AI automation implementation means · 2. Choosing processes · 3. Mapping workflows · 4. Architecture · 5. Use cases · 6. The ten-step process · 7. Human-in-the-loop · 8. Testing · 9. Security and UK compliance · 10. Costs and ROI · 11. Mistakes · 12. Checklist`;

const S_WHAT = `AI automation is the use of AI models inside an automated business process, so that the process can handle work that fixed rules cannot: reading a free-text email, extracting figures from a supplier's PDF, or deciding which team a request belongs to. **AI automation implementation** is everything needed to make that work reliably in a real organisation: process design, integration, controls, testing, deployment and ongoing operation.

### Rule-based automation and AI-powered automation

| | Rule-based automation | AI-powered automation |
|---|---|---|
| Inputs | Structured fields, statuses, dates | Emails, documents, free text, varied layouts |
| Behaviour | Deterministic: same input, same result | Probabilistic: outputs vary and can be wrong |
| Typical tasks | Routing by field, notifications, record updates, approvals | Classifying, extracting, summarising, drafting |
| Controls | Testing the logic | Validation, confidence thresholds, sampling, human review |
| Running cost | Usually low and predictable | Often usage-based, depending on volume and model |

### When AI is useful and when simpler automation is better

Use AI for steps that need interpretation of unstructured content. Use ordinary business process automation for everything that can be written as a rule: routing, thresholds, calculations, approvals and notifications. Most production workflows combine both, with AI at a few specific steps and rules around them.

Simpler automation is usually better when the input is already structured, the decision can be written down, the result must be exactly reproducible, or the cost of an occasional wrong answer is high and cannot be caught by a check. If a process genuinely needs multi-step reasoning across several tools, where the path cannot be drawn in advance, [AI agents](${AGENTS}) may be appropriate, but most business automation does not need that level of autonomy.`;

const S_SELECT = `Look for processes that are repetitive, time-consuming or error-prone. Good sources of candidates are the tasks people complain about, work that queues up when someone is absent, and steps where data is copied from one place to another.

### A process selection framework

Score each candidate from 1 (low) to 5 (high) on six factors with the people who run the process. Agree what each score means before you start, so different teams score consistently.

| Factor | Question | Higher score means |
|---|---|---|
| Business value | What does the current process cost in time, delay, errors or customer experience? | More value from automating |
| Frequency | How often does it run? | More often, so effort is repaid sooner |
| Data availability | Are the inputs accessible, reasonably clean and permitted for this use? | Better data, easier to start |
| Complexity | How many systems, variations and exceptions are involved? | **Lower** complexity (score inversely) |
| Risk | What happens if the automation gets it wrong? | **Lower** risk (score inversely) |
| Human involvement | How much judgement does each case need? | **Less** judgement needed (score inversely) |

The scores are a structured conversation, not a formula. A process with high value but high risk might still be worth automating in part, for example preparing work for a person rather than completing it.

### Hypothetical scoring example

| Candidate | Value | Frequency | Data | Complexity | Risk | Human | Comment |
|---|---|---|---|---|---|---|---|
| Supplier invoice capture | 4 | 5 | 4 | 3 | 3 | 4 | Strong first candidate with a mismatch queue |
| Shared inbox triage | 3 | 5 | 4 | 4 | 4 | 4 | Strong; low risk if people confirm routing |
| Credit limit decisions | 4 | 3 | 3 | 2 | 1 | 1 | Not a first candidate; significant decisions about customers |

This is an example only. Your scores will depend on your own processes and data.`;

const S_MAP = `Automating a process you have not mapped means automating your assumptions about it, which is why mapping is the foundation of any workflow automation implementation. Map the process as it really works, including the workarounds.

1. **Document the current process.** Walk through it with the people who do it. Record each step, who does it, which system is used and how long it takes.
2. **Identify bottlenecks.** Where does work wait? Where are errors introduced? Which steps depend on one person?
3. **Map inputs and outputs.** For each step, record what comes in (an email, a PDF, a form, a record) and what goes out (a CRM update, an invoice line, a reply).
4. **Identify approval points.** Note every place where someone checks, signs off or authorises, and why. Some approvals exist for good reasons; others are habits.
5. **Map exceptions and failure scenarios.** What happens when information is missing, a document is unreadable, a system is down or a case does not fit the rules?
6. **Define the desired workflow.** Decide which steps are removed, which are automated with rules, which use AI and which stay with people.

### Worked example (hypothetical): sales enquiry handling

| Step | Current state | Desired state | Type |
|---|---|---|---|
| 1. Receive enquiry | Email or web form to shared inbox | Same; new message triggers the workflow | Rule |
| 2. Read and categorise | Administrator reads every message | Model classifies as new business, existing customer, supplier or spam, with a confidence score | AI |
| 3. Extract details | Administrator copies details to CRM | Model extracts company, contact, service and location into structured fields | AI |
| 4. Check against criteria | Manager judges fit informally | Rules apply agreed territory and service criteria | Rule |
| 5. Create CRM record | Manual entry | Record created or updated, duplicate check applied | Rule |
| 6. Assign and acknowledge | Forwarded by email; acknowledgement often missed | Assigned to owner; acknowledgement sent | Rule |
| Exceptions | Ad hoc | Low confidence, complaints or high-value enquiries go to a review queue | Human |

The map makes clear that only two of the steps need AI. The rest is integration and rules, which is typical.`;

const S_ARCH = `An AI automation needs a small number of well-defined components. Platform names are given as examples of categories, not recommendations or a statement of our delivery experience with any one product.

| Component | Role | Questions to settle |
|---|---|---|
| Triggers | Start the workflow: a new email, form submission, file upload, record change or schedule | Real-time or batch? What volume? |
| Workflow orchestration | Runs the steps in order, handles retries, waits for approvals and records state | Integration platform, workflow engine or custom service? |
| AI models and services | Classify, extract, summarise or draft at specific steps | Hosted model API or private hosting? Data retention terms? Structured outputs? |
| APIs and integrations | Read from and write to business systems | Do the systems have documented APIs? Rate limits? Sandboxes? |
| CRM and ERP connections | Create or update customer, order, invoice and stock records | Can records be created as drafts? Which fields can be written? |
| Databases and document sources | Provide reference data and documents | Where are the sources of truth? Who owns them? |
| Validation and business rules | Check AI outputs against schemas, reference data and thresholds | What makes an output acceptable? |
| Access permissions | Limit what each integration and user can see and do | Separate service identities? Least privilege? |
| Human approval mechanisms | Queues, tasks or in-app prompts where people confirm or correct | Who approves what, within what time? |
| Logging and monitoring | Record inputs, outputs, decisions and errors | What is retained, for how long, and who reviews it? |

### Design principles

- **Keep systems of record in charge.** The CRM, ERP or accounting system remains the authoritative source. Automation prepares or proposes changes through their APIs.
- **Make writes safe to retry.** A network failure should not create a duplicate invoice or a second email to a customer.
- **Give each integration its own credentials** with only the permissions it needs.
- **Validate every AI output** before it changes a record.
- **Design the exception path first.** Every workflow needs a visible queue for items it cannot handle.

Our [AI development services](${AI_DEV}) cover the architecture and integration work where an off-the-shelf automation platform is not enough.`;

const S_USE_CASES = `Seven common use cases are summarised below from an implementation point of view. For a fuller description of each business process, see our article on [seven processes UK businesses can automate](${PROCESSES_BLOG}).

| Use case | Workflow | AI's role | Human oversight | Typical integrations |
|---|---|---|---|---|
| Customer enquiry and lead qualification | New enquiry → classify → extract → apply criteria → CRM → assign | Classify intent, extract details, summarise | Review low-confidence, high-value and complaint cases | Web forms, email, CRM |
| CRM updates and sales follow-ups | Meeting notes → summary → suggested field updates → tasks → draft email | Summarise notes, propose updates, draft follow-ups | Salesperson confirms updates and sends emails | CRM, email, calendar |
| Invoice and document processing | Document received → extract → validate → match → approve → draft posting | Extract fields from varied layouts | Mismatches, new suppliers, bank detail changes, values above a limit | Accounting or ERP, purchase orders, document store |
| Employee onboarding and approvals | Trigger → task creation → reminders → approvals → completion | Answer policy questions, check forms for completeness | Hiring, pay, right-to-work and access decisions | HR system, IT service desk, identity management |
| Customer support ticket classification | Ticket → classify → priority → route → suggested reply | Categorise, detect urgency, summarise history, draft replies | Complaints, refunds, vulnerable customers, final replies | Help desk, CRM, order system, knowledge base |
| Internal knowledge retrieval | Question → permission check → retrieve passages → answer with sources | Retrieve and summarise approved content | Users check sources; owners maintain content | Document management, intranet, knowledge base |
| Reporting and data consolidation | Scheduled extract → clean → reconcile → calculate → commentary | Draft commentary, highlight anomalies | Manager approves before distribution; figures come from defined calculations | CRM, finance, operations systems, BI tool |

Two patterns stand out. First, AI almost always sits at one or two steps of a longer workflow. Second, the human oversight column is part of the design, not an optional extra. Our [case study on AI chatbots and intelligent agents in support workflows](${SUPPORT_CASE_STUDY}) shows how hand-offs between automation and people can be structured.`;

const S_PROCESS = `The following ten-step AI implementation process turns a candidate process into a live, monitored automation. Each step has an output that should exist before moving on.

| Step | What happens | Output |
|---|---|---|
| 1. Discovery and business requirements | Agree the problem, owner, scope, success measures and constraints | Requirements summary and baseline measures |
| 2. Process assessment and prioritisation | Score candidates with the selection framework | Prioritised shortlist and chosen process |
| 3. Workflow mapping | Map current and desired workflows, including exceptions | Current and future process maps |
| 4. Data and integration assessment | Confirm data sources, quality, permissions, APIs and personal data | Data and integration findings; DPIA screening |
| 5. Solution architecture | Design components, controls and approval points | Architecture and control design |
| 6. Prototype and proof of concept | Test the AI steps on real samples, often offline | Measured accuracy on representative data |
| 7. Testing and validation | Test functions, integrations, failures, security and accuracy | Test results and acceptance decision |
| 8. Human approval and exception handling | Configure review queues, thresholds and escalation | Working approval and exception paths |
| 9. Production deployment | Release in stages, often starting with a shadow period | Live workflow with rollback plan |
| 10. Monitoring and continuous improvement | Track quality, volumes, cost and incidents; refine | Operating dashboard and improvement backlog |

A few practical points apply throughout:

- **Steps 1 to 4 decide most of the outcome.** If agreeing an AI automation strategy across the business is the difficult part, our [AI consulting and strategy](${CONSULTING}) work focuses on exactly that.
- **The proof of concept should use real, representative samples**, including poor-quality documents and awkward cases, not hand-picked examples.
- **A shadow period**, in which the automation runs alongside people and results are compared before anything is acted on, is a low-risk way to build confidence.
- **Plan the rollback.** Know how to switch back to the manual process if something goes wrong.`;

const S_HITL = `Human-in-the-loop automation means people review, approve or handle specific items, while automation handles the rest. It is not a sign that the automation has failed; it is how risk is controlled.

| Situation | Recommended human involvement |
|---|---|
| Financial decisions: payments, refunds, credit, write-offs, changes to bank details | Approval by an authorised person, with existing financial controls unchanged |
| Sensitive customer or employee data | Restricted access; review before data is shared or acted upon |
| Decisions with legal or similarly significant effects on individuals | Meaningful human review, or the safeguards UK GDPR requires for solely automated decisions |
| Exceptions: missing data, low confidence, rule failures | Exception queue with a named owner and response time |
| High-impact or hard-to-reverse actions: contract changes, deleting records, external communications in sensitive situations | Approval before the action is taken |
| Routine, low-impact, validated items | Automated, with regular sample review |

### Making human review meaningful

- Give reviewers the information they need: the original input, the AI output, the reason the item was flagged and the source data.
- Make it easy to correct as well as approve, and record corrections so they can improve the workflow.
- Watch for reviewers approving everything without looking. If approval rates are near total and reviews take seconds, the review may not be meaningful.
- Reduce review levels only on evidence, for example after sustained accuracy on a category of low-risk items.`;

const S_TESTING = `AI automation needs ordinary software testing plus testing of the AI steps themselves.

| Test type | What to check |
|---|---|
| Functional testing | Each step does what the process map says, including branches and approvals |
| Data validation | Outputs match required formats, totals reconcile, reference data matches, required fields are present |
| Integration testing | Reads and writes work against sandbox systems; authentication, rate limits and field mappings are correct |
| Failure handling | Behaviour when a system is unavailable, a document is unreadable, the model times out or returns invalid output; retries do not create duplicates |
| Security testing | Least-privilege access, protected credentials, no data exposed across users; resistance to malicious content in inputs, such as instructions hidden in an email or document |
| Accuracy evaluation | AI steps measured against a labelled set of real cases, by category, including difficult ones; thresholds set from the results |
| User acceptance testing | The people who will use the workflow confirm it fits how they work, and that exception queues are usable |

Two points are easy to miss. First, build the **labelled evaluation set** early, during the proof of concept, and keep it: it is how you will check every future change, including model updates. Second, include **adversarial inputs**. Content arriving from outside the business can contain text designed to manipulate a model, a risk OWASP describes as [prompt injection](${OWASP_LLM01}).`;

const S_SECURITY = `AI automation usually processes personal data, so UK data protection law applies. The following is general information, not legal advice; take advice for your circumstances.

### The legal framework

The UK GDPR governs most processing of personal data, and [Part 2 of the Data Protection Act 2018](${DPA_2018}) supplements it. Key points for automation:

- **Principles.** [Article 5](${ART_5}) requires processing to be lawful, fair and transparent, for specified purposes, limited to what is necessary, accurate, kept no longer than needed and secure, and requires the controller to be able to demonstrate compliance.
- **Data protection by design.** [Article 25](${ART_25}) requires appropriate technical and organisational measures, such as data minimisation and pseudonymisation, to be built into processing.
- **DPIAs.** [Article 35](${ART_35}) requires a data protection impact assessment before processing, particularly using new technologies, that is likely to result in a high risk to individuals. Screen each automation and record the outcome.
- **Security.** [Article 32](${ART_32}) requires security appropriate to the risk, including the confidentiality, integrity, availability and resilience of systems.
- **Suppliers.** Where an AI or automation provider processes personal data on your behalf, [Article 28](${ART_28}) requires a written contract with processor terms. Check data locations, retention and whether your data is used to train the provider's models.
- **Records.** [Article 30](${ART_30}) requires records of processing activities, subject to limited exemptions. New automated processing should be reflected in them.
- **Automated decisions.** The Data (Use and Access) Act 2025 replaced the UK GDPR's rules on automated decision-making with [Articles 22A to 22D](${DUAA_S80}), in force from 5 February 2026. Solely automated decisions with legal or similarly significant effects are permitted subject to safeguards, including providing information about them and enabling people to make representations, obtain human intervention and contest them. Stricter conditions apply to special category data. A decision is solely automated where there is no meaningful human involvement.

The UK's data protection regulator, previously the Information Commissioner's Office, became the Information Commission on 30 September 2026, as set out in [GOV.UK's commencement plans for the 2025 Act](${DUAA_COMMENCEMENT}). Check its current guidance on AI and data protection.

### Practical controls

- **Data minimisation.** Send the model only the fields a step needs. Mask or remove personal data that is not required.
- **Access control.** Separate service identities for each integration, least-privilege permissions and restricted access to review queues containing personal data.
- **Audit logs.** Record what triggered each run, the inputs, the AI output, validation results, any human decision and the resulting action, with retention periods agreed in advance.
- **Human oversight.** Defined approval points, as set out in the human-in-the-loop section.
- **Sensitive data in outputs.** Models can reveal information they were given, a risk OWASP lists as [sensitive information disclosure](${OWASP_LLM02}); control what goes in and who sees what comes out.

The NCSC's [guidelines for secure AI system development](${NCSC_AI}) are a useful checklist across design, development, deployment and operation.`;

const S_COSTS = `There is no standard price for AI automation, and no honest supplier can promise a saving before understanding your process. The factors that drive cost are, however, predictable.

| Cost factor | What drives it |
|---|---|
| Workflow complexity | Number of steps, branches, exceptions and approval paths |
| Integration requirements | Number of systems, quality of their APIs, legacy systems, need for custom connectors |
| AI model usage | Volume of items, size of documents, choice of model, hosting approach |
| Data preparation | Cleaning reference data, agreeing categories, building evaluation sets |
| Security requirements | Private hosting, additional controls, assessments and supplier reviews |
| Monitoring and maintenance | Operating the workflow, reviewing samples, handling model and API changes, improvements |

### Building a business case

- **Measure the baseline** before you start: volumes, handling time, error and rework rates, delays.
- **Estimate conservatively.** Assume exceptions and review will continue to need people.
- **Include ongoing costs**, not just build: usage charges, support, monitoring and periodic changes.
- **Count non-financial benefits** honestly, such as faster responses, fewer errors and a clear audit trail, without inventing values for them.
- **Measure again after launch** and compare against the baseline.

A small first implementation with good measurement is the most reliable way to build a credible case for further automation.`;

const S_MISTAKES = `| Mistake | How to avoid it |
|---|---|
| Starting with a tool rather than a process | Use the selection framework; choose the process first |
| Automating a broken process | Map and simplify the process before automating it |
| Using AI where a rule would do | Reserve AI for steps that need interpretation |
| No exception path | Design the exception queue and its owner before the happy path |
| Trusting AI outputs without validation | Validate against schemas, reference data and thresholds |
| Broad integration permissions | Separate, least-privilege credentials for each integration |
| Testing only with clean examples | Build an evaluation set from real, messy cases |
| No baseline | Measure the current process before building |
| Treating launch as the finish line | Assign an owner, monitor quality and plan for change |
| Ignoring the people affected | Involve users in design and explain how roles change |
| Building many disconnected automations | Share connectors, logging and monitoring across workflows |`;

const S_CHECKLIST = `### Before deployment

- [ ] The process has a named business owner and a measurable problem
- [ ] Candidates are scored and the chosen process is documented with reasons
- [ ] Current and desired workflows are mapped, including exceptions and approvals
- [ ] Each step is assigned to rules, AI or a person
- [ ] Data sources, quality and ownership are confirmed
- [ ] Personal data is identified and minimised; DPIA screening is recorded
- [ ] Supplier terms, data locations and retention are reviewed
- [ ] System APIs, sandboxes and permissions are confirmed
- [ ] Baseline measures are recorded

### During implementation

- [ ] Architecture includes validation, safe retries, logging and exception queues
- [ ] Each integration has its own least-privilege credentials
- [ ] A labelled evaluation set from real cases exists
- [ ] AI accuracy is measured and thresholds are set
- [ ] Functional, integration, failure, security and user acceptance tests pass
- [ ] Human approval points and response times are agreed
- [ ] A rollback plan exists

### After deployment

- [ ] A shadow or limited rollout period has been completed
- [ ] Quality, volumes, exceptions, errors and costs are monitored
- [ ] AI outputs and human decisions are sampled regularly
- [ ] Records of processing are updated
- [ ] An owner reviews results against the baseline
- [ ] Model, API and process changes trigger re-testing`;

const S_CONCLUSION = `AI automation implementation succeeds when it is treated as process improvement with AI in the right places, rather than as a technology project. Choose a frequent, stable and valuable process; map it honestly; design for exceptions and human approval; test with real cases; and run the result as a monitored service with a clear owner. Automated business processes need the same ownership and care as any other operational system.

Start by assessing two or three of your own workflows against the selection framework in this guide. When you are ready to discuss a specific process, our [AI automation team](${AUTOMATION}) can help you scope a first implementation. For an overview of the wider capabilities available, see our [AI services](${AI_HUB}).`;

export const AI_AUTOMATION_IMPLEMENTATION_ARTICLE: GuideArticle = {
  crumb: "AI Automation Implementation",
  typeLabel: "Implementation guide",
  audience: "UK business owners, operations managers and technical decision-makers",
  notes: [],
  title: "The Complete AI Automation Implementation Guide for UK Businesses",
  intro: INTRO,
  heroImage: true,
  mobileToc: true,
  sections: [
    { id: "what-is-ai-automation-implementation", toc: "1. What it means", title: "1. What is AI automation implementation?", md: S_WHAT },
    { id: "choosing-processes", toc: "2. Choosing processes", title: "2. Identify the right processes to automate", md: S_SELECT },
    { id: "mapping-workflows", toc: "3. Mapping workflows", title: "3. Map your existing business workflows", md: S_MAP },
    { id: "automation-architecture", toc: "4. Architecture", title: "4. Plan your AI automation architecture", md: S_ARCH },
    { id: "use-cases", toc: "5. Seven use cases", title: "5. Seven practical AI automation use cases", md: S_USE_CASES },
    {
      id: "implementation-process",
      toc: "6. Ten-step process",
      title: "6. The step-by-step AI automation implementation process",
      md: S_PROCESS,
      image: {
        src: "/assets/guides/ai-automation-implementation-process.webp",
        alt: "AI automation implementation process in ten steps: discovery, process prioritisation, workflow mapping, data and integration assessment, solution architecture, proof of concept, testing, human approval and exception handling, production deployment, and monitoring",
        caption: "The ten implementation steps. Steps one to four decide most of the outcome.",
        credit: "Original diagram by ClickMasters",
      },
    },
    { id: "human-in-the-loop", toc: "7. Human-in-the-loop", title: "7. Human-in-the-loop automation", md: S_HITL },
    { id: "testing-and-qa", toc: "8. Testing and QA", title: "8. Testing and quality assurance", md: S_TESTING },
    { id: "security-and-uk-compliance", toc: "9. Security and UK compliance", title: "9. Security, privacy and UK compliance", md: S_SECURITY },
    { id: "costs-and-roi", toc: "10. Costs and ROI", title: "10. AI automation costs and ROI", md: S_COSTS },
    { id: "common-mistakes", toc: "11. Common mistakes", title: "11. Common implementation mistakes", md: S_MISTAKES },
    { id: "implementation-checklist", toc: "12. Checklist", title: "12. AI automation implementation checklist", md: S_CHECKLIST },
    { id: "conclusion", toc: "Conclusion", title: "Conclusion", md: S_CONCLUSION },
  ],
  faqs: [
    { q: "What is the first step in AI automation implementation?", a: ["Agree the business problem, its owner and how success will be measured, then record a baseline. Choosing a tool before this usually leads to automating the wrong thing."] },
    { q: "How do we choose which process to automate first?", a: ["Score candidates on business value, frequency, data availability, complexity, risk and the amount of human judgement needed. Good first candidates are frequent, stable, reasonably low-risk and based on data you can access."] },
    { q: "Do we need AI, or is rule-based automation enough?", a: ["Use rules wherever the input is structured and the decision can be written down. Add AI only for steps that need interpretation of unstructured content, such as emails or documents. Most workflows combine both."] },
    { q: "Can AI automation work with our existing CRM and ERP?", a: ["Often, if the systems provide APIs or approved connectors. The automation reads and writes through those interfaces, ideally creating drafts or suggestions that people confirm. Integration capability should be checked early, during the data and integration assessment."] },
    { q: "What is human-in-the-loop automation?", a: ["A design in which people review, approve or handle specific items, such as financial decisions, exceptions and sensitive cases, while automation handles routine, validated work. Review should be meaningful, with reviewers able to see the evidence and correct the output."] },
    { q: "How do we test an AI automation before going live?", a: ["Combine functional, integration, failure, security and user acceptance testing with an accuracy evaluation of the AI steps against a labelled set of real cases. A shadow period, where results are compared with people's work before anything is acted on, adds further confidence."] },
    { q: "Do we need a DPIA for AI automation?", a: ["A DPIA is required where processing is likely to result in a high risk to individuals, particularly when using new technologies. Screen each automation that uses personal data, record the decision, and complete a DPIA where needed. This is general information, not legal advice."] },
    { q: "How much does AI automation cost?", a: ["It depends on workflow complexity, the number and quality of integrations, AI usage volumes, data preparation, security requirements and ongoing monitoring. A reliable estimate follows discovery and mapping of the specific process."] },
    { q: "How do we measure ROI from AI automation?", a: ["Measure the current process first: volumes, handling time, errors and delays. After launch, track the same measures plus exception rates, review effort and running costs, and compare. Avoid relying on generic percentage savings."] },
    { q: "What happens after the automation goes live?", a: ["It needs an owner, monitoring of quality, volumes, errors and costs, regular sampling of outputs, and re-testing when models, APIs or the process change. Treat it as a service that is maintained and improved, not a one-off project."] },
  ],
  relatedServices: [
    { label: "AI automation services", href: AUTOMATION, text: "Workflows that combine rules, AI steps, approvals and exception queues." },
    { label: "AI consultancy and strategy", href: CONSULTING, text: "Prioritise automation opportunities and plan a phased roadmap." },
    { label: "AI agent development", href: AGENTS, text: "Agents for multi-step work that cannot be mapped in advance." },
    { label: "AI development services", href: AI_DEV, text: "Architecture and integration where off-the-shelf platforms fall short." },
  ],
  related: [
    {
      label: "Read next",
      links: [
        { label: "AI workflow automation: seven processes UK businesses can automate (article)", href: PROCESSES_BLOG },
        { label: "AI integration planning guide: ERP, CRM and business systems", href: "/resources/guides/ai-integration-planning-guide" },
        { label: "AI governance framework: a practical implementation guide", href: "/resources/guides/ai-governance-framework-for-businesses" },
      ],
    },
    { label: "Templates", links: [{ label: "AI project evaluation checklist", href: "/resources/templates/ai-project-evaluation-checklist" }, { label: "AI project requirements template", href: "/resources/templates/ai-project-requirements-template" }] },
  ],
  references: `**References:** [UK GDPR Article 5](${ART_5}) · [UK GDPR Article 25](${ART_25}) · [UK GDPR Article 28](${ART_28}) · [UK GDPR Article 30](${ART_30}) · [UK GDPR Article 32](${ART_32}) · [UK GDPR Article 35](${ART_35}) · [Data Protection Act 2018, section 1](${DPA_2018}) · [Data (Use and Access) Act 2025, section 80](${DUAA_S80}) · [GOV.UK: Data (Use and Access) Act 2025 commencement](${DUAA_COMMENCEMENT}) · [NCSC: Guidelines for secure AI system development](${NCSC_AI}) · [OWASP: Prompt injection](${OWASP_LLM01}) · [OWASP: Sensitive information disclosure](${OWASP_LLM02})`,
  footnotes: ["Examples are hypothetical and do not describe ClickMasters clients or measured results."],
  cta: {
    text: "Planning an AI automation project? Tell us which workflow takes up the most time, and we will help you assess whether it is a good candidate and how to implement it safely",
    href: "/contact",
    link: { anchor: "how our AI automation services work", href: AUTOMATION },
  },
};
