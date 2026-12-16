/*
 * /locations/leeds content (14 Dec 2026, from the owner's "Leeds AI Development Location Page"
 * brief; report: seo-reports/location-leeds-2026-12-14.md).
 *
 * Accuracy rules: ClickMasters delivers remotely. No Leeds office, branch, address, staff,
 * clients, partnerships, projects, awards or testimonials are claimed, and there is no
 * LocalBusiness or city schema. Leeds context is limited to verifiable facts (the city's
 * financial, legal, health and digital sectors described qualitatively, the Leeds Institute for
 * Data Analytics at the University of Leeds, the Data Mill North open data platform) and is not
 * presented as ClickMasters' work. Distinct from the other city pages: professional services
 * and data focus, a "do you need custom AI?" comparison table, validation and human-review
 * fields on each use case, integration checklists, and a different labelled example.
 */

export const PATH = "/locations/leeds";

export const SEO = {
  title: "AI Development Company in Leeds",
  description:
    "AI development for Leeds businesses, delivered remotely: custom AI, automation and integration with your CRM, ERP and data, planned around your needs.",
};

export const CRUMBS = [
  { name: "Locations", path: "/locations" },
  { name: "Leeds", path: PATH },
];

export const LIDA = "https://lida.leeds.ac.uk/";
export const DATA_MILL_NORTH = "https://datamillnorth.org/";

export const HERO = {
  eyebrow: "Leeds · delivered remotely",
  title: "AI Development Company",
  titleAccent: "in Leeds",
  lead:
    "ClickMasters helps Leeds organisations decide where AI genuinely helps, then designs, builds and integrates it: from document classification and enquiry handling in professional services to reporting, forecasting and knowledge assistants across the business. We deliver remotely across the UK and start every project from your requirements, not from a technology we want to sell.",
  audience:
    "For Leeds business owners, partners and practice managers, finance and operations leaders, and CTOs weighing up practical AI.",
};

export const SERVICES = [
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development", text: "Bespoke AI applications for workflows that ready-made tools cannot handle well." },
  { title: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy", text: "Identify and rank AI opportunities, check readiness and plan a phased roadmap." },
  { title: "AI automation", href: "/services/ai-services/ai-automation", text: "Automate repetitive steps in document handling, enquiries and reporting, with review where it matters." },
  { title: "AI integration", href: "/services/ai-services/ai-development", text: "Add AI to the software you already use, as part of our wider AI development services." },
  { title: "AI agent development", href: "/services/ai-services/ai-agent-development", text: "Agents that complete multi-step tasks across your systems, within approved actions." },
  { title: "Generative AI development", href: "/services/ai-services/generative-ai-development", text: "Drafting, summarising and question answering grounded in your own documents." },
  { title: "Machine learning", href: "/services/ai-services/machine-learning", text: "Prediction and classification models where you hold enough good historical data." },
  { title: "ERP and CRM integration", href: "/services/enterprise-cloud/erp-crm-development", text: "Reliable data flows between your CRM, ERP and other systems for AI to rely on." },
];

/** Sector context: illustrative challenges and AI applications, not completed projects. */
export const SECTORS = [
  {
    title: "Financial and professional services",
    href: "/industries/finance",
    challenge: "Banking, insurance, legal and accountancy teams processing large volumes of documents and client correspondence.",
    ai: "Document classification and extraction, review support and enquiry triage, with professionals signing off.",
  },
  {
    title: "Technology and software",
    href: "/industries/enterprise-saas",
    challenge: "Digital and software businesses adding AI features while protecting customer data and reliability.",
    ai: "In-product search and summarisation, support automation and internal developer tooling.",
  },
  {
    title: "Healthcare and life sciences",
    href: "/industries/healthcare",
    challenge: "Health and care organisations handling sensitive records and heavy administrative workloads.",
    ai: "Administrative automation and knowledge assistants, keeping clinical judgement with clinicians.",
  },
  {
    title: "Education and research",
    href: "/industries/edtech",
    challenge: "Universities and colleges handling admissions enquiries, student services and large policy libraries.",
    ai: "Enquiry routing, knowledge assistants over approved content and research data support.",
  },
  {
    title: "Retail and e-commerce",
    href: "/industries/ecommerce",
    challenge: "Retailers managing product data, returns and customer service across channels.",
    ai: "Product data enrichment, demand forecasting and draft customer replies.",
  },
  {
    title: "Manufacturing and engineering",
    href: "/industries/manufacturing",
    challenge: "Producers managing quality records, maintenance and supplier paperwork.",
    ai: "Document automation, anomaly detection and maintenance forecasting where data allows.",
  },
  {
    title: "Logistics and supply chain",
    href: "/industries/logistics",
    challenge: "Distribution operations dealing with bookings, delivery documents and changing demand.",
    ai: "Booking and document automation, forecasting and exception alerts.",
  },
];

export const CONTEXT = [
  {
    title: "Data and analytics expertise",
    text: "The Leeds Institute for Data Analytics at the University of Leeds works on data science and analytics research, part of a wider data skills base in the city.",
    link: { label: "LIDA", href: LIDA },
  },
  {
    title: "Open data",
    text: "Data Mill North is an open data platform where organisations in the north of England publish datasets. Some can enrich planning, property or service analysis, subject to each dataset's licence.",
    link: { label: "Data Mill North", href: DATA_MILL_NORTH },
  },
];

export const USE_CASES = [
  {
    title: "Document classification and extraction",
    text: "Incoming letters, forms, contracts and invoices are sorted by type and key details are extracted into draft records.",
    validation: "Extracted values checked against rules and source systems.",
    review: "Staff confirm drafts; low-confidence items go to a queue.",
  },
  {
    title: "AI-assisted customer enquiry management",
    text: "Enquiries are categorised, prioritised and routed, with relevant account details pulled from your CRM.",
    validation: "Categories limited to an agreed list.",
    review: "Agents confirm routing; complaints always go to a person.",
  },
  {
    title: "Internal knowledge assistants",
    text: "Staff ask questions about procedures, policies and precedents and receive answers with sources.",
    validation: "Only approved, current documents are indexed.",
    review: "Users check the source before relying on an answer.",
  },
  {
    title: "Financial and operational reporting support",
    text: "Managers get plain-language summaries of approved figures, with links to the underlying data.",
    validation: "Figures come from controlled queries, never from the model's memory.",
    review: "Reports are checked before they are circulated.",
  },
  {
    title: "Customer service workflow automation",
    text: "Routine follow-ups, updates and hand-offs between teams run automatically.",
    validation: "Rules decide what can run unattended.",
    review: "Exceptions and sensitive cases are passed to people.",
  },
  {
    title: "Predictive analytics",
    text: "Demand, churn or risk forecasts help teams plan, where enough good historical data exists.",
    validation: "Forecasts tested against past periods before use.",
    review: "Forecasts inform decisions; people make them.",
  },
  {
    title: "ERP and CRM data integration",
    text: "AI reads from and proposes updates to your ERP and CRM, so results appear where work happens.",
    validation: "Writes go through the systems' APIs and validation.",
    review: "Updates start as suggestions for people to confirm.",
  },
];

export const EXAMPLE = {
  title: "Hypothetical example: document triage at a professional services firm",
  intro: "This is an example scenario, not a ClickMasters client or a measured result.",
  points: [
    "A firm receives hundreds of client documents a week by email and portal upload. Staff sort each one, rename it and file it against the right client matter.",
    "Discovery records how long sorting takes today and how often documents are misfiled. A feasibility check runs past documents through a classification model and compares the results with how staff filed them.",
    "In a pilot, the system suggests a document type and matter for each upload. Staff confirm or correct every suggestion, and anything below a confidence threshold goes straight to a person.",
    "After the pilot, accuracy and time saved are compared with the baseline before deciding whether to extend the system. Client data stays within the firm's approved systems.",
  ],
};

export const OPTIONS_TABLE = {
  caption: "Choosing between an existing AI tool, an integrated model and a custom AI solution",
  headers: ["", "Existing AI tool", "Integrate a model into your software", "Custom AI solution"],
  rows: [
    ["Best when", "The task is standard and the tool already does it well", "You need one AI step inside a system you already use", "The workflow is distinctive and spans several systems"],
    ["Uses your data", "Only what the vendor product can reach", "Approved data from the connected system", "Approved data from any connected source"],
    ["Effort to start", "Low", "Moderate", "Higher"],
    ["Control over rules and audit", "Limited to vendor features", "Good for the integrated step", "Full, by design"],
    ["Ongoing ownership", "Vendor maintains the tool", "Shared between you and the model provider", "You own the application"],
  ],
  note:
    "Not every business needs a custom AI system. We will recommend an existing tool or a simple integration when that meets your requirements.",
};

export const INTEGRATION = {
  intro:
    "Connecting AI to your CRM, ERP, databases and business applications is usually where the real value lies, and where most of the planning effort belongs. The approach depends on your systems and the task:",
  approaches: [
    "APIs for direct, permission-scoped access to a single system",
    "Middleware where several systems, transformations or workflows are involved",
    "Retrieval-augmented generation (RAG) where answers must come from your own documents",
    "Read-only views or custom connectors for older systems without suitable APIs",
  ],
  controls: [
    "Access controls enforced in code before data reaches a model",
    "Data quality checks on inputs, and validation of outputs",
    "Human approval for sensitive actions and low-confidence results",
    "Logging of inputs, sources, outputs and approvals",
    "Monitoring of quality, errors, response times and cost after launch",
  ],
  after:
    "Our [AI integration planning guide](/resources/guides/ai-integration-planning-guide) covers system assessment, data readiness and integration patterns in depth. For the controls around AI use, see our [AI governance framework guide](/resources/guides/ai-governance-framework-for-businesses).",
};

export const STEPS = [
  {
    title: "Business discovery",
    rows: [
      { label: "Covers", text: "Your process, users, systems and a measurable objective with today's baseline." },
      { label: "Outcome", text: "An agreed problem statement." },
    ],
    risk: "Solving a problem nobody prioritised",
  },
  {
    title: "Requirements and feasibility",
    rows: [
      { label: "Covers", text: "What the solution must do, the accuracy it needs, and a check on real data samples." },
      { label: "Outcome", text: "Requirements and a go or no-go view." },
    ],
    risk: "Building on data that cannot support the task",
  },
  {
    title: "Data readiness and solution architecture",
    rows: [
      { label: "Covers", text: "Data quality and access, the simplest suitable AI approach, integration and security design." },
      { label: "Outcome", text: "A solution design with acceptance criteria." },
    ],
    risk: "Over-engineering, or late redesign",
  },
  {
    title: "AI development and integration",
    rows: [
      { label: "Covers", text: "Sprint-based build connected to your systems, with regular reviews." },
      { label: "Outcome", text: "Working software you can try at each sprint." },
    ],
    risk: "Surprises at handover",
  },
  {
    title: "Testing and evaluation",
    rows: [
      { label: "Covers", text: "Accuracy on real past cases, permissions, failure handling and misuse." },
      { label: "Outcome", text: "Evidence against the agreed criteria." },
    ],
    risk: "Launching on gut feel",
  },
  {
    title: "Deployment and ongoing improvement",
    rows: [
      { label: "Covers", text: "Staged rollout, training, monitoring and planned improvements." },
      { label: "Outcome", text: "A supported system that keeps pace with your business." },
    ],
    risk: "Unnoticed decline after launch",
  },
];

export const WHY = [
  { title: "Requirements-led", text: "Every project starts with your objectives, users and constraints, written down and agreed." },
  { title: "Honest solution choice", text: "We compare existing tools, integrations and custom builds, and recommend the simplest option that works." },
  { title: "Integration planning", text: "We assess your CRM, ERP and data before design, so the solution fits your systems." },
  { title: "Practical implementation", text: "Validation, permissions, human review and fallbacks are built in, not bolted on." },
  { title: "Open remote delivery", text: "Shared project board, regular sprint reviews and direct contact with the engineers on your project." },
  { title: "Support after launch", text: "Monitoring and improvement as your data, systems and processes change." },
];

export const FAQS = [
  { q: "Can ClickMasters provide AI development services to Leeds businesses remotely?", a: ["Yes. We work with Leeds organisations remotely, as we do across the UK, using video calls, a shared project board and regular sprint reviews. We do not have a Leeds office or branch; if an in-person workshop would genuinely help, we discuss it as part of the plan."] },
  { q: "What AI services are available for Leeds companies?", a: ["Custom AI development, AI strategy consulting, AI automation, AI integration, AI agent development, generative AI, machine learning and ERP or CRM integration, all delivered remotely."] },
  { q: "Can AI help professional services organisations?", a: ["Often, yes. Typical uses are document classification and extraction, drafting and summarising, enquiry triage and knowledge assistants over precedents and procedures. Professionals should review outputs that affect clients, and client data must stay within approved systems."] },
  { q: "Can AI integrate with existing CRM and ERP systems?", a: ["Usually, through their APIs, an integration layer or a controlled connector. The CRM and ERP remain the systems of record, access is checked before data is used, and updates start as suggestions for people to confirm. See our [ERP and CRM integration services](/services/enterprise-cloud/erp-crm-development)."] },
  { q: "How can businesses identify suitable AI opportunities?", a: ["Look for tasks that are frequent, time-consuming and rule-based, where the data already exists and where mistakes can be caught. Score them by value, feasibility and risk. Our [AI strategy consulting](/services/ai-services/ai-consulting-strategy) helps structure that assessment."] },
  { q: "Is custom AI development suitable for smaller businesses?", a: ["Sometimes. Many smaller businesses get more value from an existing tool or a simple integration first, and only build custom software where it clearly pays off. Our [custom AI development planning guide](/resources/guides/custom-ai-development-planning-guide) explains how to decide."] },
  { q: "What should businesses consider before starting an AI project?", a: ["The problem and how you measure it today, the data and its quality, the systems involved, data protection obligations, who reviews outputs, the total cost of running the system and who will own it after launch. Our guide to [AI governance for UK businesses](/resources/blog/ai-governance-for-uk-businesses) covers the controls to plan for."] },
  { q: "How can a Leeds business discuss an AI solution with ClickMasters?", a: ["Contact us through our [contact page](/contact), by phone or by email with a short outline of the problem, the systems and data involved and any deadlines. We will suggest a practical next step, such as a discovery call or a feasibility check on sample data."] },
];
