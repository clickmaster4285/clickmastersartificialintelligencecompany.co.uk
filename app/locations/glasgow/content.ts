/*
 * /locations/glasgow content (14 Dec 2026, from the owner's "Glasgow AI Development Location
 * Page" brief; report: seo-reports/location-glasgow-2026-12-14.md).
 *
 * Accuracy rules: ClickMasters delivers remotely. No Glasgow office, branch, address, staff,
 * clients, partnerships, projects, awards or testimonials are claimed, and there is no
 * LocalBusiness or city schema. Glasgow and Scotland context is limited to verifiable facts
 * (NMIS and the University of Strathclyde's Advanced Forming Research Centre, and data
 * protection being UK-wide law that applies in Scotland) and is not presented as ClickMasters'
 * work. Distinct from the other city pages: engineering and energy focus, use cases presented as
 * a data / testing / oversight table, an integration decision guide, and a different labelled
 * example.
 */

export const PATH = "/locations/glasgow";

export const SEO = {
  title: "AI Development Company in Glasgow",
  description:
    "AI development for Glasgow and Scottish businesses, delivered remotely: custom AI, automation, machine learning and integration with your ERP and CRM.",
};

export const CRUMBS = [
  { name: "Locations", path: "/locations" },
  { name: "Glasgow", path: PATH },
];

export const NMIS = "https://www.nmis.scot/";
export const AFRC = "https://www.strath.ac.uk/research/advancedformingresearchcentre/";

export const HERO = {
  eyebrow: "Glasgow · delivered remotely",
  title: "AI Development Company",
  titleAccent: "in Glasgow",
  lead:
    "ClickMasters designs, builds and integrates AI for organisations in Glasgow and across Scotland: engineering firms, energy businesses, professional services practices and technology companies. We deliver remotely across the UK, test every solution on your own data before it goes live, and keep people in charge of the decisions that matter.",
  audience:
    "For Glasgow business owners, engineering and operations managers, finance leads and CTOs who want AI that works with their existing systems.",
};

export const SERVICES = [
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development", text: "Software built around your processes and data, for problems off-the-shelf tools do not solve." },
  { title: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy", text: "Find the use cases with the clearest value, check readiness and plan the order of work." },
  { title: "AI automation", href: "/services/ai-services/ai-automation", text: "Remove repetitive steps from documents, enquiries and reporting, with exceptions routed to people." },
  { title: "AI integration", href: "/services/ai-services/ai-development", text: "Connect AI to the applications your teams use every day, part of our AI development services." },
  { title: "AI agent development", href: "/services/ai-services/ai-agent-development", text: "Agents that carry out multi-step tasks across systems, limited to actions you approve." },
  { title: "Generative AI development", href: "/services/ai-services/generative-ai-development", text: "Summaries, drafts and answers grounded in your reports, procedures and records." },
  { title: "Machine learning", href: "/services/ai-services/machine-learning", text: "Models for prediction, anomaly detection and classification, trained on your history." },
  { title: "ERP and CRM integration", href: "/services/enterprise-cloud/erp-crm-development", text: "Dependable data flows between your ERP, CRM and operational systems." },
];

/** Sector context: illustrative challenges and AI applications, not completed projects. */
export const SECTORS = [
  {
    title: "Financial and professional services",
    href: "/industries/finance",
    challenge: "Back-office, legal and accountancy teams handling high volumes of documents and correspondence.",
    ai: "Extraction, classification and drafting support, with professionals approving outputs.",
  },
  {
    title: "Engineering and advanced manufacturing",
    href: "/industries/manufacturing",
    challenge: "Complex equipment, detailed quality records and specialist knowledge held by a few people.",
    ai: "Maintenance forecasting, quality data analysis and assistants over technical documentation.",
  },
  {
    title: "Energy and renewables",
    challenge: "Operators managing dispersed assets, inspection reports and large volumes of sensor data.",
    ai: "Anomaly detection, inspection report analysis and maintenance planning support.",
  },
  {
    title: "Healthcare and life sciences",
    href: "/industries/healthcare",
    challenge: "Providers and research organisations with heavy administration and sensitive data.",
    ai: "Administrative automation and document search, leaving clinical and scientific judgement to experts.",
  },
  {
    title: "Technology and software",
    href: "/industries/enterprise-saas",
    challenge: "Software and digital businesses adding AI features without risking reliability or customer data.",
    ai: "Product features such as search and summarisation, plus support and internal tooling.",
  },
  {
    title: "Education and research",
    href: "/industries/edtech",
    challenge: "Universities and colleges with large enquiry volumes and extensive policy and course content.",
    ai: "Enquiry classification, knowledge assistants and administrative automation.",
  },
  {
    title: "Logistics and supply chain",
    href: "/industries/logistics",
    challenge: "Freight and distribution teams handling bookings, customs paperwork and schedule changes.",
    ai: "Document extraction, exception alerts and demand forecasting.",
  },
];

export const CONTEXT = [
  {
    title: "Manufacturing expertise",
    text: "The National Manufacturing Institute Scotland combines a skills academy with a centre for manufacturing excellence, and the University of Strathclyde's Advanced Forming Research Centre works on innovative manufacturing technologies.",
    links: [
      { label: "NMIS", href: NMIS },
      { label: "AFRC", href: AFRC },
    ],
  },
  {
    title: "Data protection in Scotland",
    text: "Data protection law (UK GDPR and the Data Protection Act 2018) applies across the whole UK, including Scotland. An AI project for a Glasgow business is planned against the same data protection requirements as one in England or Wales; sector rules may add more.",
    links: [],
  },
];

export const USE_CASE_TABLE = {
  caption: "Practical AI use cases, the data they rely on and the checks they need",
  headers: ["Use case", "What it does", "Data it relies on", "Tested by", "Human oversight"],
  rows: [
    ["Document processing and extraction", "Reads invoices, forms, contracts or reports and creates draft records", "Representative documents and correct past values", "Comparing extracted fields with verified records", "Staff confirm drafts; low-confidence items queued"],
    ["Financial and operational reporting", "Summarises approved figures and explains changes in plain language", "Controlled queries over finance and operations data", "Checking summaries against the source figures", "Reports reviewed before circulation"],
    ["Internal knowledge assistants", "Answers staff questions from procedures and technical documents, with sources", "Current, approved documents with access rules", "A question set with known correct answers", "Users check sources; gaps reported to owners"],
    ["Customer enquiry classification", "Categorises, prioritises and routes incoming enquiries", "Past enquiries labelled with their category", "Accuracy per category on held-back enquiries", "Agents correct routing; complaints go to people"],
    ["Workflow automation", "Moves work between steps and systems under agreed rules", "Process rules and system access", "End-to-end runs including failure cases", "Exceptions and high-value cases to people"],
    ["Predictive maintenance", "Flags equipment likely to need attention", "Sensor history and recorded failures or interventions", "Back-testing on past periods", "Engineers decide what action to take"],
    ["Analysis of approved business information", "Finds patterns and answers questions across approved datasets", "Documented, permission-checked data views", "Spot checks against manual analysis", "Findings validated before decisions"],
  ],
  note:
    "Each row depends on data quality. If the data is incomplete, inconsistent or inaccessible, fixing that comes first, and sometimes the honest answer is that AI is not yet the right tool.",
};

export const EXAMPLE = {
  title: "Hypothetical example: analysing inspection reports for a renewable energy operator",
  intro: "This is an example scenario, not a ClickMasters client or a measured result.",
  points: [
    "An operator receives inspection reports for its turbines from several contractors, each in a different format. Engineers spend hours reading them to find recurring faults.",
    "Discovery agrees what engineers need: defects by component, severity and site, linked back to the original report. A feasibility check runs past reports through extraction and compares the output with engineers' own summaries.",
    "In a pilot, the system extracts findings into a structured table and an assistant answers questions with links to the source pages. Engineers review every high-severity finding.",
    "Accuracy and time saved are compared with the baseline before the operator decides whether to extend the system. Maintenance decisions stay with engineers.",
  ],
};

export const INTEGRATION = {
  intro:
    "AI connects to your ERP, CRM, databases and business applications in different ways, and the right approach depends on what the solution must do, how your systems expose data and how sensitive that data is. A simple guide:",
  decisions: [
    { when: "You need data from one modern system", approach: "Its API", note: "Direct, permission-scoped access with the least moving parts." },
    { when: "Several systems, transformations or workflows are involved", approach: "Middleware", note: "One integration layer handles mapping, retries and logging." },
    { when: "Answers must come from your own documents", approach: "Retrieval-augmented generation (RAG)", note: "The model answers from approved sources and shows them." },
    { when: "An older system has no suitable API", approach: "Read-only views or a custom connector", note: "Controlled access without changing the legacy system." },
  ],
  controls: [
    "Data validation on inputs and outputs",
    "Access permissions enforced before data reaches a model",
    "Human approval for sensitive or uncertain results",
    "Monitoring of quality, errors, latency and cost",
  ],
  after:
    "For a full treatment of integration patterns, see our [AI integration planning guide](/resources/guides/ai-integration-planning-guide), or read [AI integration for ERP and CRM systems](/resources/blog/ai-integration-for-businesses-erp-crm) for examples.",
};

export const STEPS = [
  {
    title: "Business discovery",
    rows: [
      { label: "Activity", text: "Map the process, users, systems and a measurable goal." },
      { label: "Result", text: "A clear problem and baseline." },
    ],
    risk: "Vague goals that cannot be measured",
  },
  {
    title: "Requirements and feasibility",
    rows: [
      { label: "Activity", text: "Write requirements and test the idea on real data samples." },
      { label: "Result", text: "A recommendation to proceed, adjust or stop." },
    ],
    risk: "Investing before the data is proven",
  },
  {
    title: "Data readiness and solution architecture",
    rows: [
      { label: "Activity", text: "Assess data quality and access, choose the approach and design integration and security." },
      { label: "Result", text: "An architecture and acceptance criteria." },
    ],
    risk: "Choosing technology too early",
  },
  {
    title: "AI development and integration",
    rows: [
      { label: "Activity", text: "Build in sprints, connected to your systems, with reviews." },
      { label: "Result", text: "Working increments you can test." },
    ],
    risk: "A long build with no feedback",
  },
  {
    title: "Testing and evaluation",
    rows: [
      { label: "Activity", text: "Test accuracy, permissions, failures and misuse on real cases." },
      { label: "Result", text: "Measured results against the criteria." },
    ],
    risk: "Untested assumptions in production",
  },
  {
    title: "Deployment and ongoing improvement",
    rows: [
      { label: "Activity", text: "Roll out in stages, train users, monitor and improve." },
      { label: "Result", text: "A system that stays reliable over time." },
    ],
    risk: "Gradual, unnoticed degradation",
  },
];

export const WHY = [
  { title: "Practical AI", text: "We focus on problems with measurable value and recommend simpler options when they work." },
  { title: "Integration planning", text: "Your ERP, CRM and data sources are assessed before design, not discovered during build." },
  { title: "Business-focused implementation", text: "Validation, permissions, human approval and fallbacks are part of the design." },
  { title: "Requirements and acceptance criteria", text: "Agreed in writing and tested against real cases before rollout." },
  { title: "Transparent remote delivery", text: "Shared project board, sprint reviews and direct access to the engineers building your solution." },
  { title: "Ongoing support", text: "Monitoring, updates and improvements as your data and processes change." },
];

export const FAQS = [
  { q: "Can ClickMasters provide AI development services to Glasgow businesses remotely?", a: ["Yes. We work with organisations in Glasgow and across Scotland remotely, as we do throughout the UK, using video calls, a shared project board and regular sprint reviews. We do not have a Glasgow office or branch."] },
  { q: "What AI development services are available?", a: ["Custom AI development, AI strategy consulting, AI automation, AI integration, AI agent development, generative AI, machine learning and ERP or CRM integration. See our [AI development services](/services/ai-services/ai-development) for an overview."] },
  { q: "How can AI support engineering and manufacturing businesses?", a: ["Common uses include predictive maintenance, analysis of quality and inspection data, assistants that search technical documentation, and automating paperwork such as purchase orders and certificates. Engineers should stay responsible for technical decisions. See our [machine learning services](/services/ai-services/machine-learning)."] },
  { q: "Can AI help automate business workflows?", a: ["Yes, where the steps are repeatable and the rules are clear. AI handles reading, classifying and drafting, while rules decide what runs automatically and exceptions go to people. See our [AI automation services](/services/ai-services/ai-automation)."] },
  { q: "Can AI integrate with existing ERP and CRM systems?", a: ["Usually, through APIs, middleware or a controlled connector. Your ERP and CRM stay the systems of record, access is checked before data is used, and AI typically starts by suggesting updates for people to confirm. See our [ERP and CRM integration services](/services/enterprise-cloud/erp-crm-development)."] },
  { q: "What data is required for an AI development project?", a: ["It depends on the use case: representative examples of the inputs, the correct outcomes for past cases, and access to the systems involved. Quality matters more than volume. A feasibility check on samples shows whether your data is good enough before you commit to a build."] },
  { q: "How can businesses evaluate AI project feasibility?", a: ["Define the problem and how it is measured today, test the approach on real data samples, check the integration route and estimate running costs. Our [AI project evaluation checklist](/resources/templates/ai-project-evaluation-checklist) and [custom AI development planning guide](/resources/guides/custom-ai-development-planning-guide) give a structure."] },
  { q: "How can a Glasgow business get started with AI development?", a: ["Contact us through our [contact page](/contact), by phone or by email with a short description of the problem, the systems and data involved and any deadlines. We will suggest a practical next step, such as a discovery call, a feasibility check or an [AI strategy session](/services/ai-services/ai-consulting-strategy)."] },
];
