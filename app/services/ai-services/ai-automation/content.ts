/*
 * /services/ai-services/ai-automation content, from
 * "ClickMasters AI Automation Services: SEO Content Pack" (25 Nov 2026).
 * Edit copy here; ./page.jsx only renders it.
 *
 * VERIFY comments mark business facts the pack says need owner confirmation.
 * Body links include the original pack links plus contextual links into the
 * AI services cluster (5 Dec 2026). CTAs, breadcrumb, header and footer
 * are template elements.
 *
 * Keyword ownership (AI Automation page SEO audit, 9 Dec 2026, ai-automation-page-seo-2026/):
 *   this page → "AI automation services" (primary), business process automation, AI workflow
 *               automation, intelligent process automation, intelligent document processing,
 *               CRM/ERP automation, enterprise AI automation, AI automation agency/company.
 *   /services/ai-services → broad "AI services" (parent pillar).
 *   /services/ai-services/ai-development → building AI applications and models.
 *   /services/ai-services/ai-agent-development → goal-driven, multi-step agents using tools.
 * Route: /services/ai-automation is a one-hop 301 to this URL (next.config.ts); keep it.
 */

export const PATH = "/services/ai-services/ai-automation";

export const SEO = {
  // Rendered as "AI Automation Services UK | Workflow Automation | ClickMasters" (62 chars).
  // Was "... | Automation Agency" until 10 Dec 2026; "agency" intent is still covered in the FAQs.
  title: "AI Automation Services UK | Workflow Automation",
  // The pack's wording, tightened to stay within 155 characters.
  description:
    "AI automation services for UK businesses: AI workflow automation across CRM, ERP, email and documents, with people approving exceptions and key actions.",
  ogTitle: "AI Automation Services for UK Businesses | ClickMasters",
  ogDescription:
    "Workflows across CRM, ERP, email and customer support. Rules first, AI where it helps, and people in control of exceptions.",
};

export type LinkedText = { text: string; link?: { anchor: string; href: string } };

const IMG = "/assets/Services/ai-automation";

/**
 * Diagrams drawn for this page (alt text from the pack's image table) and
 * photos from Unsplash (Unsplash License: free for commercial use, no
 * attribution required; credits kept here for reference).
 */
export const IMAGES = {
  hero: {
    src: `${IMG}/ai-automation-invoice-workflow.png`, width: 1200, height: 918,
    alt: "Diagram of an invoice workflow: email trigger, extraction, ERP match, approval, posting and logging",
  },
  approaches: {
    src: `${IMG}/automation-approaches-compared.png`, width: 1720, height: 560,
    alt: "Diagram comparing rule-based automation, RPA, AI workflow automation, IPA and AI agents",
  },
  architecture: {
    src: `${IMG}/ai-workflow-architecture.png`, width: 1720, height: 740,
    alt: "Diagram of an AI workflow: trigger, validation, rules, AI step with checks, approval or execution",
  },
  integration: {
    src: `${IMG}/automation-integration-reliability.png`, width: 1720, height: 600,
    alt: "Diagram of a workflow linked to business systems via scoped credentials, mapping, retries and checks",
  },
  matrix: {
    src: `${IMG}/automation-prioritisation-matrix.png`, width: 1720, height: 760,
    alt: "Matrix scoring candidate processes on value, stability, risk and feasibility, top starters marked",
  },
  monitoring: {
    src: `${IMG}/automation-monitoring-dashboard.png`, width: 1720, height: 760,
    alt: "Dashboard showing workflow throughput, exception rates, failed steps and items awaiting approval",
  },
  // Photo: Cht Gsml (unsplash.com/photos/QfQW294I8sQ)
  desk: {
    src: `${IMG}/automation-desk-calculator-notebook.webp`, width: 1200, height: 800,
    alt: "A calculator, a squared notebook with a pencil and folded paperwork on a white office desk",
  },
  // Photo: Trans Russia (unsplash.com/s/photos/industrial-robots)
  conveyor: {
    src: `${IMG}/automation-conveyor-and-robot-arm.webp`, width: 1080, height: 720,
    alt: "Two people discussing an automated roller conveyor beside a collaborative robot arm",
  },
  // Photo: Kevin Ache (unsplash.com/s/photos/server-room)
  servers: {
    src: `${IMG}/automation-server-rack-cables.webp`, width: 1200, height: 800,
    alt: "Server and network racks with patch panels and orange network cables",
  },
  // Photo: Luke Chesser (unsplash.com/photos/JKUTrJ4vK00)
  dashboard: {
    src: `${IMG}/automation-analytics-dashboard-laptop.webp`, width: 1200, height: 800,
    alt: "A laptop screen showing analytics charts and summary figures on a dark dashboard",
  },
} as const;

export const HERO = {
  eyebrow: "AI Automation Services UK",
  title: "AI Automation Services for UK Businesses:",
  titleAccent: "Workflows Across Your Systems",
  lead:
    "Our AI automation services build intelligent workflows that connect your systems and handle the work in between. In most businesses the expensive work is not the big decisions. It is the steady flow of small tasks between systems: reading an email and keying it into the CRM, checking an invoice against a purchase order, copying an order into the ERP, chasing an approval, compiling the same report every Monday. Each task is simple. Together they consume skilled people's time, introduce errors and slow everything down.",
  audience:
    "ClickMasters builds AI-powered automation that takes that work off your team. We map the process as it really runs, automate the stable steps with dependable rules and integrations, use AI only for the steps that need judgement, such as reading a document or classifying a request, and route exceptions to people with the context they need to act. The same pattern covers customer support: enquiry classification, chatbot and agent integrations, and a person on anything sensitive.",
  stats: [
    { value: "Rules first", label: "AI only where it beats deterministic logic" },
    { value: "Exceptions to people", label: "With the context already gathered" },
    { value: "Every run logged", label: "Throughput and exception rates visible" },
    { value: "Connected systems", label: "CRM, ERP, email, documents and databases" },
  ],
};

export const WHAT_IS = {
  p1: "**AI automation**, sometimes called AI process automation, is the use of software to carry out business processes automatically, combining conventional workflow automation and system integration with AI models for the steps that involve unstructured information or judgement.",
  p2: "A typical automated process does four things:",
  steps: [
    ["Receives an input:", "an email, a form, a document, a record change, a scheduled time or a message from another system."],
    ["Processes it:", "validates and transforms data with rules, and, where needed, uses AI to classify, extract, summarise, interpret or draft."],
    ["Acts on other systems:", "creates or updates records, sends messages, generates documents or calls APIs."],
    ["Records what happened:", "logs each step, raises exceptions and reports on throughput."],
  ],
  helpsTitle: "Where AI genuinely helps",
  helpsIntro: "AI earns its place where inputs are unstructured or vary in ways rules cannot anticipate:",
  helps: [
    ["Classify:", "what is this email about, how urgent is it, which team should handle it?"],
    ["Extract:", "pull the supplier, amounts and dates from an invoice whatever its layout."],
    ["Summarise:", "condense a long thread or report into the points a person needs."],
    ["Interpret:", "decide whether a customer reply is a complaint, a question or a confirmation."],
    ["Draft:", "prepare a reply or document for a person to check."],
  ],
  notTitle: "Where it does not",
  not: "If the input is already structured and the rule is clear, such as \"when a deal is marked won, create the project and notify finance\", deterministic automation is more reliable, cheaper to run and easier to audit. AI adds cost, latency and the possibility of a wrong answer, so we use it only where it provides a clear advantage.",
  loopTitle: "When people stay in the loop",
  loop: "Approvals are built in wherever an action is high-impact or hard to reverse, such as payments, refunds, external communications, changes to financial records or decisions affecting individuals, and wherever AI confidence is low.",
  /** Rich text: positions this page within the AI Services pillar. */
  parent:
    "AI automation is one of our [AI services for UK businesses](/services/ai-services). This page is about running business processes end to end. When the main job is building a new AI application or model, that work sits with our [AI development services](/services/ai-services/ai-development), and the two are often delivered together.",
};

export const COMPARE = {
  headers: ["Approach", "How it works", "Best for", "Limitations"],
  rows: [
    ["Rule-based workflow automation", "Predefined triggers, conditions and actions, usually through APIs", "Stable processes with structured data", "Breaks when inputs vary or need interpretation"],
    ["Robotic process automation (RPA)", "Software that operates existing applications through their user interface, as a person would", "Older systems with no usable API", "Fragile when screens change; harder to maintain"],
    ["AI-powered workflow automation", "Rules and integrations, with AI models for steps involving unstructured input", "Documents, emails and requests that vary in format or wording", "AI steps need validation, monitoring and fallbacks"],
    ["Intelligent process automation (IPA)", "End-to-end processes combining rule-based steps, RPA where unavoidable, AI judgement and human review", "Back-office processes with mixed structured and unstructured work", "Needs careful process design and exception handling"],
    ["AI agent-based automation", "An AI system plans steps and chooses which permitted tools to use", "Varied, multi-step tasks where the path cannot be fixed in advance", "Less predictable; needs strict permissions and approval steps"],
  ],
  // Body link 1 of 4.
  outro: {
    text: "Most effective solutions are hybrids: deterministic rules for the stable backbone of the process, AI for the judgement steps, and people for exceptions and high-impact decisions. Where the work genuinely cannot be scripted in advance, a goal-driven agent may fit better than a fixed workflow; our [[link]] explains how those systems plan tasks and use tools within defined permissions.",
    link: { anchor: "AI agent development", href: "/services/ai-services/ai-agent-development" },
  } as LinkedText,
};

export const HOW = {
  intro: "A reliable automated workflow is mostly ordinary engineering, with AI applied at specific points.",
  steps: [
    ["Trigger:", "a business event starts the workflow, such as a new email, a submitted form, a record change in the CRM, a file arriving or a schedule."],
    ["Data collection:", "the workflow gathers what it needs from the trigger and from related systems."],
    ["Input validation:", "formats, required fields and duplicates are checked before anything else happens."],
    ["Rule-based processing:", "deterministic rules handle everything that can be decided with certainty."],
    ["AI processing where required:", "a model classifies, extracts or drafts, returning structured output that is validated against a schema and a confidence threshold."],
    ["Business logic and decisions:", "rules decide what happens next based on the combined results, for example match, mismatch or needs review."],
    ["System integration:", "records are created or updated through APIs or database connections, with data mapped between systems."],
    ["Human approval:", "sensitive actions and low-confidence results wait for a person, who sees the evidence and can approve, correct or reject."],
    ["Automated execution:", "approved and low-risk steps run automatically."],
    ["Logging, monitoring and error handling:", "every run is logged; failed steps are retried safely and, if they still fail, appear on an exception list rather than disappearing."],
  ],
  /** Which AI technique sits inside the "AI processing" step. Rich strings use [anchor](/path). */
  techniquesTitle: "Which AI Sits Inside the AI Step?",
  techniquesIntro: "The AI step is chosen per task and tested on samples of your real inputs. In most workflows it is one of these:",
  techniques: [
    { title: "A hosted language model", text: "The usual starting point for classifying requests, extracting fields and drafting replies at moderate volume, called through an API with structured output and validation." },
    { title: "A fine-tuned model", text: "When high-volume classification or extraction must return the same format every time, or cost per request matters. See [LLM development and fine-tuning](/services/ai-services/llm-development-fine-tuning)." },
    { title: "Retrieval from approved content", text: "When a drafted reply has to follow your policies, product information or contract terms, the model answers from retrieved passages. See [RAG development](/services/ai-services/rag-development)." },
    { title: "A predictive model", text: "When the step is a prediction from structured history, such as which invoices are likely to be disputed or which leads to prioritise. See [machine learning development](/services/ai-services/machine-learning)." },
  ],
  techniquesOutro: "Often the answer is none of these: if a rule can decide the step reliably, the step stays deterministic. When the AI step is a substantial model or application in its own right, it becomes [AI application development](/services/ai-services/ai-development) work, delivered alongside the workflow.",
};

/** Intro of "Our AI Automation Services" (final 22-page SEO task, Dec 2026). */
export const SERVICES_INTRO =
  "Where no standard connector fits, we provide custom AI automation development: workflow logic, integrations and AI steps written for your systems.";

export const SERVICES = [
  { icon: "search", title: "Process discovery and automation assessment", text: "Mapping how a process actually runs today, including workarounds, measuring volumes and error points, and identifying which steps to automate, which need AI and which should stay with people." },
  { icon: "flow", title: "Custom business process automation service", text: "End-to-end automated workflows designed around your process, combining integrations, rules, AI steps, approvals and exception handling." },
  { icon: "file", title: "Intelligent document processing", text: "AI document automation for invoices, claims, forms, contracts and onboarding documents: reading them, extracting the data you need, validating it against your records and passing it into your systems, with uncertain extractions sent for review." },
  { icon: "contacts", title: "CRM automation", text: "Capturing and enriching leads, updating records from emails and forms, assigning owners and triggering follow-up tasks, so your CRM reflects what is actually happening." },
  { icon: "finance", title: "ERP and finance workflow automation", text: "Synchronising orders, invoices, stock and master data between systems, matching documents to transactions and supporting reconciliation, with financial postings governed by approval rules." },
  { icon: "support", title: "AI customer service automation", text: "Classifying and routing incoming customer requests, enriching tickets with customer and order data, and drafting suggested replies for agents." },
  { icon: "chart", title: "Data processing and reporting automation", text: "Collecting data from several systems, validating and combining it, and producing scheduled reports and summaries." },
  { icon: "mail", title: "AI email automation and communication workflows", text: "Reading shared inboxes, identifying the intent of each message, attaching it to the right record and triggering the right workflow or response draft." },
  { icon: "plug", title: "API and system integration", text: "Connecting applications through their APIs, or through database, file exchange or middleware where no suitable API exists, as the foundation every automation relies on." },
  { icon: "dashboard", title: "Automation monitoring and optimisation", text: "Dashboards for throughput, exception rates and failures, alerting, and ongoing improvement of rules, AI steps and thresholds." },
];
// VERIFY: sales and lead management, enterprise orchestration and recruitment
// administration as named offerings (pack Part 2, owner action 2).
export const SERVICES_NOTE =
  "Sales and lead management, enterprise orchestration and recruitment administration workflows are delivered within the services above.";

type UseCase = { icon: string; title: string; problem: string; workflow: string; ai: string; systems: LinkedText; oversight: string };

export const PROCESSES: { note: string; items: UseCase[] } = {
  note: "Example workflows. Each would be mapped and measured on your own process.",
  items: [
    { icon: "target", title: "Lead capture and qualification", problem: "Enquiries arrive from forms, emails and calls and wait for someone to log and research them.", workflow: "The enquiry is captured, deduplicated, enriched, scored against your criteria and assigned to a salesperson with a follow-up task.", ai: "Interpreting free-text enquiries and extracting company and need.", systems: { text: "Website forms, email, CRM." }, oversight: "Salespeople own contact and qualification decisions." },
    // Body link 2 of 4.
    { icon: "contacts", title: "CRM data updates", problem: "Records fall out of date because updating them is tedious.", workflow: "Emails, meeting notes and form submissions trigger proposed updates to contacts, deals and activities.", ai: "Identifying which record and field a message relates to.", systems: { text: "Email, calendar, CRM. Where the CRM itself needs redesigning around your sales and service process, our [[link]] builds that system.", link: { anchor: "custom CRM software", href: "/solutions/crm-software" } }, oversight: "Confirmation for changes to key fields." },
    { icon: "mail", title: "Sales follow-up workflows", problem: "Follow-ups depend on memory.", workflow: "Stage changes and inactivity trigger tasks, reminders and drafted follow-up emails.", ai: "Drafting context-aware follow-ups.", systems: { text: "CRM, email." }, oversight: "Salespeople review and send." },
    { icon: "support", title: "Customer support ticket classification", problem: "Tickets sit in a general queue until someone reads them.", workflow: "Each ticket is classified, prioritised, enriched with account and order data and routed.", ai: "Understanding the request whatever its wording.", systems: { text: "Help desk, CRM, order system." }, oversight: "Supervisors review routing accuracy; complaints go to people." },
    { icon: "inbox", title: "Email processing", problem: "Shared inboxes mix orders, queries, invoices and spam.", workflow: "Messages are classified, attachments extracted and each item passed to the right workflow.", ai: "Intent detection and attachment handling.", systems: { text: "Email, CRM, ERP, document storage." }, oversight: "Unclear messages go to a review queue." },
    { icon: "file", title: "Invoice and document extraction", problem: "Invoices arrive in many layouts and are keyed in by hand.", workflow: "Data is extracted, validated, matched to purchase orders and goods received, and posted when it matches.", ai: "Reading varied layouts.", systems: { text: "Email, ERP or accounting system." }, oversight: "Mismatches and payments above set limits need approval." },
    { icon: "chart", title: "Report generation", problem: "The same report is assembled by hand every week.", workflow: "Data is collected, checked and combined, and the report is produced and distributed on schedule.", ai: "Optional narrative commentary, with every figure taken from the data.", systems: { text: "Databases, ERP, CRM, spreadsheets." }, oversight: "Owners review commentary before distribution." },
    { icon: "archive", title: "Inventory notifications", problem: "Low stock is noticed too late.", workflow: "Stock levels below reorder points trigger alerts and draft purchase orders.", ai: "Usually not needed; rules are sufficient.", systems: { text: "Inventory or ERP system, email." }, oversight: "Buyers approve orders." },
    // Body link 3 of 4.
    { icon: "refresh", title: "ERP data synchronisation", problem: "Orders, customers and products are re-keyed between systems.", workflow: "Changes in one system are mapped and written to the others, with validation and conflict handling.", ai: "Rarely; this is integration work.", systems: { text: "ERP, CRM, e-commerce, warehouse. Where several systems really need replacing with one, our [[link]] covers that route.", link: { anchor: "custom ERP software", href: "/solutions/erp-software" } }, oversight: "A person resolves conflicts the rules cannot." },
    { icon: "cart", title: "E-commerce order workflows", problem: "Orders, payments, stock and despatch need coordinating across platforms.", workflow: "New orders are validated, stock is reserved, fulfilment is triggered and customers are updated.", ai: "Handling free-text delivery instructions or exceptions.", systems: { text: "E-commerce platform, payment provider, inventory, carriers." }, oversight: "Fraud checks, refunds and exceptions." },
    { icon: "team", title: "Recruitment administration", problem: "Candidates' documents and scheduling consume HR time.", workflow: "Applications are logged, documents checked for completeness and interviews scheduled.", ai: "Extracting details from documents.", systems: { text: "Recruitment platform, email, calendar." }, oversight: "All assessment and hiring decisions stay with people." },
    { icon: "dashboard", title: "Internal business reporting", problem: "Managers ask analysts for the same figures repeatedly.", workflow: "Scheduled data pulls produce dashboards and summaries.", ai: "Optional plain-English summaries.", systems: { text: "Databases and reporting tools." }, oversight: "Figures traceable to source." },
    { icon: "user", title: "Customer onboarding", problem: "Onboarding involves forms, document checks and set-up across several systems.", workflow: "Information is collected, documents checked, accounts created and welcome communications sent.", ai: "Reading and checking submitted documents.", systems: { text: "Forms, CRM, billing, document storage." }, oversight: "A person approves accounts where checks fail or risk rules apply." },
    { icon: "check", title: "Data validation and enrichment", problem: "Incomplete or inconsistent records cause downstream errors.", workflow: "Records are checked against rules and reference data, standardised and enriched.", ai: "Normalising free-text fields.", systems: { text: "CRM, ERP, databases." }, oversight: "Uncertain matches go for review." },
  ],
};

/** Mid-page call to action, after the workflow examples. Same enquiry route as ScopingCallBlock. */
export const MID_CTA = {
  title: "Have a Process in Mind?",
  text: "Book a free 30-minute scoping call. Tell us the process, the systems involved and where it goes wrong; we will say which steps rules can handle, where AI helps and what a first automation would involve.",
  label: "Book a free automation scoping call",
  href: "/contact?service=AI%20automation#contact-form",
};

/** Downloadable overview, built from this file by `npm run ai-automation:pdf`. */
export const OVERVIEW_PDF = {
  href: "/assets/Services/ai-automation/clickmasters-ai-automation-services.pdf",
  fileName: "ClickMasters-AI-Automation-Services.pdf",
  label: "Download the AI automation overview (PDF)",
  title: "Take the AI Automation Overview With You",
  text: "What AI automation is, the approaches compared, how a workflow runs, our services, example workflows, security controls and the delivery process, in one PDF to share with your team.",
};

export const SUPPORT = {
  intro:
    "Many of the workflows we automate sit in customer service or just behind it. The aim is the same as for invoices and data sync: handle the routine path reliably, and give a person what they need when the case is not routine. Chatbots and agents are components of that design. They sit within our [AI services](/services/ai-services), next to the specialist pages for [generative AI development](/services/ai-services/generative-ai-development), [RAG development](/services/ai-services/rag-development) and [AI agent development](/services/ai-services/ai-agent-development).",
  items: [
    {
      title: "Customer support automation",
      text: "Email, web forms, chat and help-desk tickets can be classified, prioritised and enriched with the customer or order record before anyone reads them. A routine request, such as an order status read from the system of record, can follow a defined path. Complaints, refunds, vulnerable customers and anything below a confidence threshold go to a person. Routing quality is reviewed. It is not assumed.",
    },
    {
      title: "AI chatbot integrations",
      text: "A chatbot is a conversational front door, not the whole process. Useful assistants answer from approved content, show the source where that helps the customer check, and hand over with the transcript and the data already gathered. We ground answers in your material when the knowledge changes, and we do not let the model take actions it has not been permitted to take. A widget that guesses is not a support system.",
    },
    {
      title: "AI agent integrations",
      text: "An agent fits when the path cannot be written down in advance: looking across the order system, the help desk and the CRM, then proposing a next step. It is a poor fit when the path is stable, because a fixed workflow is easier to test and audit. Agents call only allowed tools, and high-impact actions wait for approval. Here the agent is one step inside a wider workflow, specified the same way as on our AI agent development page.",
    },
    {
      title: "Human-in-the-loop workflows",
      text: "People stay in the workflow where an action is hard to reverse, affects an individual, or the system is not confident. They see the evidence, the proposed action and the reason it was escalated, and they can approve, edit or reject. That is different from a queue of raw messages. Where automated processing could have a significant effect on a person, UK GDPR expects safeguards such as meaningful human involvement. Your data protection adviser should confirm what applies.",
    },
    {
      title: "CRM and ERP in the workflow",
      text: "Support and operations workflows are only as useful as the records they read and write. We connect to CRM and ERP platforms through their APIs, with explicit field mapping, validation and retries, and we do not invent a second customer record when one already exists. Where the CRM or ERP itself needs to change, that is separate work, covered by our [ERP and CRM development](/services/enterprise-cloud/erp-crm-development).",
    },
    {
      title: "Enterprise workflow automation",
      text: "One workflow can be a project. Several workflows need shared connectors, permissions, versioning, audit logs and someone who owns exceptions. The enterprise section below is that operating model. It is orchestration and control. It is not a claim that every process should be handed to an autonomous agent. [NLP development](/services/ai-services/nlp-development) is the related specialism when the hard step is understanding unstructured language rather than orchestrating the process.",
    },
  ],
  benefitsTitle: "What you can reasonably expect",
  benefitsIntro:
    "Benefits depend on volume, how stable the process is and how clean the underlying data is. We measure the current process before recommending automation. We do not quote percentage improvements we have not measured on your work.",
  benefits: [
    "Less time spent re-keying and re-reading routine requests.",
    "Fewer cases sitting unclassified in a general queue.",
    "A consistent path for the common cases, and a visible path for the exceptions.",
    "A record of what the workflow did, including model outputs and human approvals.",
    "Staff time shifted toward the conversations and decisions that need judgement.",
  ],
  scenarioTitle: "A worked scenario, clearly labelled",
  scenario:
    "The [case study on chatbots and agents](/resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows) walks through a support operation: classification, a read-only chatbot, an agent that prepares a brief, CRM context and human escalation. Shorter commentary sits on the blog: [AI chatbots for customer support](/resources/blog/ai-chatbots-for-customer-support), [AI agents for business operations](/resources/blog/ai-agents-for-business-operations), [agentic AI for enterprise workflows](/resources/blog/agentic-ai-for-enterprise-workflows), [AI-powered customer enquiry management](/resources/blog/ai-powered-customer-enquiry-management) and [intelligent business process automation](/resources/blog/intelligent-business-process-automation).",
};

export const INDUSTRIES = {
  note: "Typical opportunities and risks. The same approach can apply to public-sector and government service automation, such as correspondence handling and case intake. Suitability and regulatory requirements are assessed per project; building an automation does not make a process compliant on its own.",
  items: [
    { icon: "health", title: "Healthcare administration", text: "Referral and correspondence processing, appointment administration and records filing.", risk: "Health data is special category data, so access and retention must be tightly controlled, and clinical decisions stay with clinicians." },
    { icon: "bank", title: "Financial services", text: "Onboarding document checks, transaction reconciliation and case preparation are typical uses of AI and automation in financial services.", risk: "Decisions affecting customers need human review and a full audit trail." },
    { icon: "cart", title: "E-commerce and retail", text: "Order, returns and catalogue workflows.", risk: "Payment and refund actions need limits and approval." },
    { icon: "truck", title: "Logistics and supply chain", text: "Delivery exception handling, proof-of-delivery processing and customer updates.", risk: "Timing matters, so monitoring and fallbacks are essential." },
    { icon: "education", title: "Education", text: "Admissions administration, enquiry handling and records processing.", risk: "Children's data requires extra care." },
    { icon: "home", title: "Real estate", text: "Enquiry routing, tenancy document processing and maintenance request triage.", risk: "" },
    { icon: "briefcase", title: "Professional services", text: "Matter or engagement set-up, time and billing data checks, and document intake.", risk: "Confidentiality and conflict checks." },
    { icon: "factory", title: "Manufacturing", text: "Purchase order and supplier document processing, quality report handling and production data reporting.", risk: "" },
    { icon: "code", title: "Software and technology", text: "Support triage, customer onboarding and usage-based reporting.", risk: "" },
  ],
};

export const INTEGRATIONS = {
  // VERIFY: named RPA or low-code platforms are not listed (pack owner action 1).
  intro:
    "Automation is only as reliable as its integrations. Common connections include CRM and ERP systems, inventory and e-commerce platforms, accounting software, email, customer support platforms, databases and your own internal applications. We have experience integrating with platforms such as Salesforce, SAP ERP, ServiceNow, HubSpot, Microsoft Dynamics, Oracle Cloud and Jira, plus payment and accounting tools; other products are confirmed per project.",
  platforms: ["Salesforce", "SAP ERP", "ServiceNow", "HubSpot", "Microsoft Dynamics", "Oracle Cloud", "Jira"],
  reliableTitle: "What makes an integration dependable",
  reliable: [
    ["Authentication:", "secure, revocable credentials such as OAuth tokens or scoped API keys, stored in a secrets manager rather than in code."],
    ["Permissions:", "each integration account has only the access the workflow needs."],
    ["Data mapping:", "fields, formats, codes and identifiers mapped explicitly between systems, including what happens when they do not match."],
    ["Validation:", "data checked before it is written, so one bad record does not corrupt another system."],
    ["Retries and idempotency:", "failed calls retried with back-off, and re-runs designed so they never create duplicates."],
    ["Failure handling:", "steps that still fail land on an exception list with the reason, rather than disappearing."],
    ["Rate limits and change:", "respecting each system's limits and monitoring for API changes."],
  ],
  // Body link 4 of 4.
  outro: {
    text: "Where an older system has no usable API, options include database access, file exchange, a middleware layer or, as a last resort, interface-level automation. When the integration layer itself is a substantial piece of software, our [[link]] team builds and maintains it.",
    link: { anchor: "custom software development", href: "/services/software-development/custom-software-development" },
  } as LinkedText,
};

export const ENTERPRISE = {
  intro: "Automating one workflow is a project. Automating many is an operating capability, and it needs:",
  items: [
    { icon: "flow", title: "Workflow orchestration", text: "A central way to run, schedule, version and pause workflows." },
    { icon: "team", title: "Role-based permissions", text: "Who can build, change, approve and view each workflow." },
    { icon: "lock", title: "Data access control", text: "Each workflow sees only the data it needs." },
    { icon: "plug", title: "Integration architecture", text: "Shared, maintained connectors rather than one-off scripts." },
    { icon: "history", title: "Audit logs", text: "Every run, decision, AI output and approval recorded." },
    { icon: "dashboard", title: "Monitoring and observability", text: "Throughput, latency, failure and exception dashboards, with alerts." },
    { icon: "alert", title: "Exception management", text: "Queues with clear ownership and service levels." },
    { icon: "check", title: "Human approval", text: "Consistent approval patterns for high-impact actions." },
    { icon: "shield", title: "Security and privacy", text: "Encryption, secrets management and data retention rules." },
    { icon: "stack", title: "Scalability", text: "Queues and background processing that absorb peaks." },
    { icon: "tools", title: "Maintenance and support", text: "Someone accountable when a connected system changes." },
  ],
  chooseTitle: "Choosing which workflows to automate first",
  chooseIntro: "Score candidate processes on four factors:",
  factors: [
    ["Business value:", "volume, time spent, error cost and delay cost."],
    ["Process stability:", "whether the steps are consistent enough to automate."],
    ["Risk:", "the consequence of a wrong action and how easily it can be reversed."],
    ["Technical feasibility:", "whether the systems involved can be integrated and the data is accessible."],
  ],
  chooseOutro: "High-value, stable, lower-risk processes with accessible systems are the best place to start. For most businesses that means AI task automation for manual back-office work such as invoice entry, inbox triage and record updates.",
};

export const PROCESS = [
  { title: "Business process discovery", text: "Walk through the process with the people who do it, including the workarounds nobody wrote down." },
  { title: "Automation opportunity assessment", text: "Measure volumes, time and error points, and score candidate processes for value, stability, risk and feasibility." },
  { title: "Workflow mapping", text: "Design the future workflow: what is automated by rules, what uses AI, where people approve and how exceptions are handled." },
  { title: "Technical feasibility analysis", text: "Check API access, data quality and system constraints, and test AI steps on samples of real inputs." },
  { title: "Architecture and integration planning", text: "Define triggers, integrations, data mappings, orchestration, logging, hosting and security." },
  { title: "Automation development", text: "Build the integrations, rules and workflow logic in two-week sprints with weekly progress reviews." },
  { title: "AI model integration where appropriate", text: "Add classification, extraction or drafting steps with structured output, validation and confidence thresholds." },
  { title: "Testing and validation", text: "Test with real and edge-case inputs, including failures in connected systems, and measure accuracy of AI steps and exception rates." },
  { title: "Security and permission review", text: "Review credentials, access scopes, approval rules, data handling and logs." },
  { title: "Deployment and monitoring", text: "Release in stages, often running alongside the manual process at first, with dashboards and alerts." },
  { title: "Continuous improvement", text: "Review exceptions and failures, refine rules and thresholds, and automate further steps when results justify it." },
];

export const PROCESS_OUTRO =
  "We deliver our AI and automation services as fixed-price or time-and-materials engagements, with a scoped estimate and milestones after discovery.";

export const SECURITY = {
  intro: "Reliable automation takes far more than connecting an AI model to an application. The controls below are what keep it safe in production.",
  items: [
    { icon: "key", title: "Authentication and least-privilege access", text: "Each workflow and integration runs under its own credentials with the minimum permissions required, stored securely and rotated." },
    { icon: "plug", title: "Secure API integrations", text: "Encrypted connections, verified webhooks and scoped access tokens for every connected system." },
    { icon: "privacy", title: "Data privacy and sensitive information", text: "Personal data is minimised, access is controlled and retention periods are defined, in line with UK GDPR. Where AI providers are used, their data retention and training terms are reviewed before your data is sent, and open-weight models can be hosted in your own environment where needed." },
    { icon: "check", title: "Input and AI output validation", text: "Inputs are checked before processing, and AI outputs must match a defined structure and pass confidence and business-rule checks before they are used." },
    { icon: "shield", title: "Prompt injection risks", text: "Where language models read emails or documents, that content is treated as untrusted and cannot change what the workflow is permitted to do. We design against the OWASP Top 10 for LLM Applications." },
    // VERIFY: have a data protection adviser review this sentence (pack owner action 3).
    { icon: "user", title: "Human approval for high-impact actions", text: "Payments, refunds, external communications, deletions and decisions affecting individuals can require approval. Where automated processing contributes to significant decisions about people, UK rules on automated decision-making require safeguards such as meaningful human involvement; your data protection adviser should confirm what applies." },
    { icon: "history", title: "Audit trails", text: "Every run records its inputs, decisions, AI outputs, approvals and actions." },
    { icon: "refresh", title: "Error handling, retries and fallbacks", text: "Safe retries, idempotent re-runs, timeouts and a manual fallback route mean a failure becomes a visible exception rather than lost work." },
    { icon: "alert", title: "Monitoring and alerting", text: "Throughput, exception rates and failures are visible on dashboards, with alerts when something stops or behaves unusually." },
    { icon: "archive", title: "Data retention", text: "Logs and processed data are kept only as long as your policy requires." },
  ],
  note: "This is technical guidance, not legal advice; we can supply the technical detail your team needs for a Data Protection Impact Assessment.",
};

export const WHY = {
  intro: "Off-the-shelf automation platforms and the automation features built into many business products are often enough for simple, single-system tasks. If a low-code tool already handles the workflow reliably, use it. Our comparison of [custom AI software and off-the-shelf AI tools](/resources/blog/custom-ai-software-vs-off-the-shelf-ai-tools) sets out the trade-offs in more detail.",
  whenTitle: "Custom AI automation is worth considering when:",
  when: [
    "The process spans several systems, including internal or older ones.",
    "Steps involve documents, emails or requests that rules cannot interpret.",
    "You need specific approval rules, permissions and audit trails.",
    "Exceptions must be handled consistently and visibly.",
    "Volumes, reliability or data requirements exceed what a general tool can support.",
    "You want control over the logic, the AI models and where data is processed.",
  ],
  answers: [
    { icon: "search", title: "Process first", text: "We map and measure the process before automating it." },
    { icon: "flow", title: "Rules first, AI where it helps", text: "Deterministic steps for certainty, AI for judgement." },
    { icon: "alert", title: "Exceptions designed in", text: "Queues with retries, safe re-runs and a clear exception list." },
    { icon: "plug", title: "Integration experience", text: "Salesforce, SAP ERP, ServiceNow, HubSpot, Microsoft Dynamics, Oracle Cloud and Jira, plus payment and accounting tools." },
    { icon: "brain", title: "AI and software engineering in one team", text: "Document processing, classification and drafting built into the same workflows as the integrations." },
    { icon: "support", title: "Transparent delivery", text: "Two-week sprints, weekly progress reviews, NDAs on request and support after launch." },
  ],
};

export const FAQS: { q: string; a: string[]; table?: { caption: string; headers: string[]; rows: string[][] } }[] = [
  { q: "What is AI automation, and what does the service include?", a: ["AI automation is the use of software to run business processes automatically, combining rules and integrations with AI models for steps such as reading documents, classifying requests or drafting responses. The service covers designing and building those workflows, connecting your systems, and routing exceptions and high-impact actions to people."] },
  { q: "What is business process automation?", a: ["Business process automation is the use of software to carry out repeatable business processes, such as approvals, data entry, document handling and system updates, with little or no manual effort. It is usually rule-based; AI automation extends it to steps involving unstructured information, such as varied documents or free-text emails, while people handle the exceptions."] },
  { q: "What are the benefits of business process automation?", a: ["The main benefits are less time spent on repetitive tasks, fewer keying errors, faster turnaround, consistent handling of every case and a clear record of what happened at each step. The size of each benefit depends on the process, its volume and how stable it is, which is why we measure the current process before automating it."] },
  { q: "How does AI automate business workflows?", a: ["A trigger, such as an email, form or record change, starts a workflow. Data is collected and validated, rules handle the clear-cut steps, an AI model handles unstructured inputs where needed, and the workflow updates your systems through their APIs, asks a person to approve sensitive actions and logs every step."] },
  { q: "What is the difference between AI automation and traditional automation?", a: ["Traditional automation follows fixed rules on structured data, which is reliable for stable processes. AI automation adds models that can interpret unstructured information, such as varied documents or free-text emails. Most effective solutions combine both, using AI only where rules cannot do the job."] },
  { q: "How is AI used in customer service automation?", a: ["Mainly to classify and route incoming requests, enrich tickets with customer and order data, and draft suggested replies for agents to check before sending. Complaints and sensitive cases still go to people, and supervisors review routing accuracy."] },
  { q: "How do AI chatbots fit into an automation project?", a: ["As a channel and an interface, not as the whole service. A chatbot can answer from approved content, look up a status it is allowed to read, and hand the conversation to a person with the context attached. Actions such as refunds stay in the workflow's approval rules. The case study on [chatbots and agents in support workflows](/resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows) shows one way to draw that line."] },
  { q: "Does AI automation require human supervision?", a: ["Yes, at defined points. Routine, low-risk steps can run automatically, but payments, refunds, external communications, changes to financial records, decisions affecting individuals and low-confidence AI outputs should wait for a person. This is called human-in-the-loop: the person sees the evidence and the proposed action and can approve, correct or reject it before anything hard to reverse is done. Someone should also own the exception list and review how the workflow is performing."] },
  { q: "How do you implement AI automation for a business?", a: ["We start with one process. We walk through it with the people who run it, measure volumes and error points, and design the future workflow: which steps rules handle, where AI is used and where people approve. We then check API access and data quality, build the integrations and workflow in two-week sprints, test on real and edge-case inputs, and release in stages, often alongside the manual process at first, with monitoring in place from day one."] },
  { q: "How should governance and responsible AI be handled?", a: ["By limiting what each workflow can see and change, validating model outputs, logging decisions and naming a person who owns exceptions. Where a step could have a significant effect on an individual, UK rules on automated decision-making may require meaningful human involvement. We can supply the technical detail for a Data Protection Impact Assessment. We do not provide legal advice, and we do not claim certifications we do not hold."] },
  { q: "Can AI automation integrate with existing CRM and ERP systems?", a: ["Yes. Workflows connect to CRM and ERP systems through their APIs, with explicit data mapping, validation, retries and error handling. Where no suitable API exists, database access, file exchange or middleware can be used."] },
  { q: "Which business processes can be automated using AI?", a: ["Common candidates include invoice and document processing, email and ticket triage, lead capture and CRM updates, order and data synchronisation between systems, reporting and customer onboarding. The best candidates are high-volume, reasonably stable and currently manual."] },
  { q: "Are AI automation services for small businesses worth it?", a: ["Often, yes, especially for one or two high-volume tasks such as processing invoices or handling a shared inbox. Small businesses should start with the process causing the most cost or delay, and check first whether an existing tool's built-in automation is enough."] },
  { q: "What is the difference between AI automation and AI agents?", a: ["AI automation runs a defined workflow, with AI applied at specific steps. An AI agent decides its own steps at run time and chooses which permitted tools to use, which suits varied tasks but is less predictable. Many systems use automation for the backbone and an agent for the most variable steps."] },
  { q: "Do we need an AI automation consultant before we build?", a: ["Not necessarily a separate one. Our discovery stage covers what AI automation consulting services usually provide: we walk through the process with the people who run it, measure volumes and error points, and score candidate workflows for value, stability, risk and feasibility. You then get a recommendation on what to automate, what needs AI and what should stay manual, before committing to a build."] },
  { q: "How do we choose between AI automation agencies?", a: ["When comparing AI automation agency services, ask each one to map your process before quoting, explain which steps use rules and which use AI, show how exceptions and approvals are handled, describe how integrations are monitored and retried, and confirm who owns the code and workflows. A good AI automation service provider should also tell you when an existing tool's built-in automation is enough."] },
  { q: "Do you offer AI automation UK-wide, including London?", a: ["Yes. Businesses in London and across the UK work with us remotely. If you are looking for an AI automation agency London teams can work with without office visits, we can run discovery workshops, process mapping and weekly progress reviews remotely, and you can reach us on our UK phone line. We do not have a London office."] },
  { q: "How much do AI automation development services cost?", a: ["Cost depends on the number of processes and systems involved, the condition of their APIs and data, how many steps need AI, the approval and exception design, testing depth, hosting and ongoing monitoring. We provide a fixed-price or time-and-materials estimate with milestones after discovery."], table: {"caption":"What drives AI automation cost","headers":["Cost driver","Usually lower when","Usually higher when"],"rows":[["Processes and systems","One process across two or three systems","Several processes across many systems"],["Condition of APIs and data","Modern APIs and consistent data","Legacy systems, no APIs or messy data"],["Steps that need AI","Mostly rules, with one AI step","Several AI steps such as reading, classifying and drafting"],["Approvals and exceptions","Simple approve or reject","Multi-level approvals and many exception paths"],["Testing depth","Representative sample of cases","Extensive testing on real historical cases"],["Hosting and monitoring","Shared cloud with basic monitoring","Private hosting with full audit and alerting"]]} },
  { q: "How long does it take to implement an AI automation solution?", a: ["It depends mainly on process complexity, the number of integrations, API access, data quality and the level of testing the risk requires. Starting with one well-understood process is the fastest route to a reliable first automation. We give a timeline with milestones after discovery, and a new workflow usually runs alongside the manual process for a period before it takes over."] },
  { q: "Is AI automation secure for business operations?", a: ["It can be, when designed for it: least-privilege credentials, secure integrations, validation of inputs and AI outputs, human approval for high-impact actions, audit logs, safe retries and monitoring. No automation is error-free, so controls should match the risk of each action."] },
];

export const FINAL_CTA = {
  title: "Tell Us the Process That Takes Too Long.",
  titleAccent: "We Will Show You What Can Be Automated.",
  body: {
    text: "You do not need a specification to start. Describe the process, the systems involved and where things go wrong. We will map it, show you which steps rules can handle, where AI genuinely helps and where people should stay in control, and follow with a scoped estimate.",
  } as LinkedText,
  bring: ["The process and its steps today", "The systems involved", "Volumes and where errors happen", "Actions that need approval", "Data and hosting requirements"],
};

export const SCHEMA_SERVICE = {
  name: "AI Automation Services",
  alternateName: "Intelligent Process Automation",
  serviceType: ["AI workflow automation", "Business process automation", "Intelligent process automation", "Intelligent document processing", "Business systems integration"],
  description: SEO.description,
  // The 10 service cards shown in "Our AI Automation Services" (OfferCatalog).
  catalogName: "AI automation services",
  catalog: SERVICES.map((s) => s.title),
  // Parent: the AI Services pillar (Service.isRelatedTo). Was /services/ai-services/ai-development
  // until 9 Dec 2026; the pillar is the correct parent entity for this page.
  relatedServicePath: "/services/ai-services",
};

/** Social sharing image content (used by ./opengraph-image.tsx). */
type OgTone = "plain" | "purple" | "teal" | "sun";
export const OG: { title: string; accent: string; rows: [string, OgTone][][] } = {
  title: "AI Automation Services",
  accent: "Rules first, AI where it helps",
  rows: [
    [["Exceptions routed to people", "purple"]],
    [["Trigger", "plain"], ["Validate", "plain"], ["Act", "plain"]],
    [["AI step", "teal"], ["Rules", "teal"]],
    [["CRM · ERP · Email · Documents", "sun"]],
  ],
};
