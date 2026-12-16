/*
 * /locations/liverpool content (14 Dec 2026, from the owner's "Liverpool AI Development Location
 * Page" brief; report: seo-reports/location-liverpool-2026-12-14.md).
 *
 * Accuracy rules: ClickMasters delivers remotely. No Liverpool office, branch, address, staff,
 * clients, partnerships, projects, awards or testimonials are claimed, and there is no
 * LocalBusiness or city schema. Liverpool context is limited to verifiable facts (the STFC
 * Hartree Centre, KQ Liverpool innovation district, the city's port and maritime role described
 * qualitatively) and is not presented as ClickMasters' work. Distinct from the other city pages:
 * six sector cards with specific applications, use cases broken into problem / approach / data /
 * review / value, an integration "connections and safeguards" layout, "three ways to start" hero
 * and a different labelled example.
 */

export const PATH = "/locations/liverpool";

export const SEO = {
  title: "AI Development Company in Liverpool",
  description:
    "AI development for Liverpool City Region businesses, delivered remotely: custom AI, automation, machine learning and ERP and logistics system integration.",
};

export const CRUMBS = [
  { name: "Locations", path: "/locations" },
  { name: "Liverpool", path: PATH },
];

export const HARTREE = "https://www.hartree.stfc.ac.uk/";
export const KQ = "https://www.kqliverpool.co.uk/";

export const HERO = {
  eyebrow: "Liverpool · delivered remotely",
  title: "AI Development Company",
  titleAccent: "in Liverpool",
  lead:
    "ClickMasters helps organisations across Liverpool and the wider City Region put AI to work in health and life sciences, manufacturing, maritime and logistics, digital businesses and professional services. Our team works remotely with clients throughout the UK, and every engagement begins by pinning down the business problem and the data available to solve it.",
  audience:
    "For Liverpool owners, operations and logistics managers, research and digital leads, and CTOs looking for practical, well-integrated AI.",
};

export const START_OPTIONS = [
  { title: "Discovery call", text: "A conversation about the problem, your systems and what success would look like." },
  { title: "Feasibility check", text: "A short test of the idea on a sample of your real data." },
  { title: "Strategy session", text: "Prioritising several AI ideas into a phased, fundable roadmap." },
];

export const SERVICES = [
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development", text: "Bespoke AI software for processes and data that packaged tools do not fit." },
  { title: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy", text: "Assess opportunities, readiness and risk, then plan what to build first." },
  { title: "AI automation", href: "/services/ai-services/ai-automation", text: "Take repetitive reading, sorting and data entry off your teams, with checks on exceptions." },
  { title: "AI integration", href: "/services/ai-services/ai-development", text: "Connect AI capabilities to the software you already run, within our wider AI development services." },
  { title: "AI agent development", href: "/services/ai-services/ai-agent-development", text: "Agents that carry out defined, multi-step tasks within the limits you set." },
  { title: "Generative AI development", href: "/services/ai-services/generative-ai-development", text: "Drafting, summarising and question answering based on your own records." },
  { title: "Machine learning", href: "/services/ai-services/machine-learning", text: "Models that forecast, classify or spot anomalies in your operational data." },
  { title: "ERP and CRM integration", href: "/services/enterprise-cloud/erp-crm-development", text: "Well-structured links between ERP, CRM and operational platforms, so AI has dependable inputs." },
];

/** Sector context: illustrative applications, not completed projects. */
export const SECTORS = [
  {
    title: "Health and life sciences",
    href: "/industries/healthcare",
    intro: "Research organisations, providers and health technology firms balance heavy information loads with strict data rules.",
    apps: ["Research information management", "Document processing", "Knowledge assistants over approved information", "Administrative workflow automation"],
  },
  {
    title: "Advanced manufacturing and engineering",
    href: "/industries/manufacturing",
    intro: "Manufacturers and engineering firms need reliable equipment, consistent quality and timely production data.",
    apps: ["Predictive maintenance", "Quality inspection", "Production reporting", "Operational data analysis"],
  },
  {
    title: "Digital and creative technology",
    href: "/industries/enterprise-saas",
    intro: "Software studios, games and digital agencies want AI features that are useful, affordable to run and reliable.",
    apps: ["AI-powered software features", "Intelligent search", "Content workflow assistance", "Custom AI application development"],
  },
  {
    title: "Maritime and logistics",
    href: "/industries/logistics",
    intro: "Port-related, freight and distribution businesses process large volumes of shipping paperwork against tight timescales.",
    apps: ["Document classification", "Shipment information processing", "Operational reporting", "Workflow automation"],
  },
  {
    title: "Financial and professional services",
    href: "/industries/finance",
    intro: "Finance, insurance, legal and accountancy teams spend significant time reading, routing and summarising.",
    apps: ["Document analysis", "Customer enquiry classification", "Internal knowledge management", "Reporting assistance"],
  },
  {
    title: "Clean energy and environment",
    intro: "Energy and environmental organisations collect large amounts of monitoring data from assets and sites.",
    apps: ["Operational data analysis", "Monitoring workflows", "Predictive analytics where suitable data is available"],
  },
];

export const CONTEXT = [
  {
    title: "Digital and AI research",
    text: "The STFC Hartree Centre, at Sci-Tech Daresbury in the Liverpool City Region, works with UK industry on digital technologies including AI and high-performance computing.",
    links: [{ label: "Hartree Centre", href: HARTREE }],
  },
  {
    title: "Innovation district",
    text: "KQ Liverpool is the city's innovation district, bringing together universities, health and science organisations and businesses.",
    links: [{ label: "KQ Liverpool", href: KQ }],
  },
];

export const USE_CASES = [
  {
    title: "Shipping and logistics document processing",
    problem: "Bills of lading, delivery notes and customs paperwork arrive in many formats and are re-keyed by hand.",
    approach: "Classify each document and extract key fields into draft shipment records.",
    data: "Sample documents, the correct values from past shipments and access to the logistics or ERP system.",
    review: "Staff confirm drafts; anything below a confidence threshold or failing a rule is queued.",
    value: "Less re-keying and fewer transcription errors, measured against today's baseline.",
  },
  {
    title: "Research information assistant",
    problem: "Researchers and administrators struggle to find protocols, policies and prior findings across many repositories.",
    approach: "Retrieval-augmented generation over approved documents, answering with citations.",
    data: "Curated, current documents with clear owners and access permissions.",
    review: "Users check the cited source; content owners fix gaps the assistant exposes.",
    value: "Faster access to approved information, without exposing restricted material.",
  },
  {
    title: "Predictive maintenance for production equipment",
    problem: "Unplanned stoppages disrupt production and maintenance is largely reactive.",
    approach: "Machine learning on sensor readings and maintenance history to flag rising risk.",
    data: "Sensor or PLC history, maintenance logs and a record of past failures.",
    review: "Engineers decide whether and when to intervene; the model only raises alerts.",
    value: "Earlier warning of likely issues, where the data supports it.",
  },
  {
    title: "Customer enquiry classification",
    problem: "Enquiries arrive by email and web form and wait in a shared inbox before reaching the right team.",
    approach: "Classify enquiries by topic and urgency, route them and suggest draft replies.",
    data: "Past enquiries labelled with category and outcome, plus approved policy text.",
    review: "Agents confirm routing and edit every draft; complaints always go to a person.",
    value: "Quicker routing and more consistent first responses.",
  },
  {
    title: "Operational and environmental monitoring reports",
    problem: "Teams compile weekly reports from monitoring systems and spreadsheets by hand.",
    approach: "Automated data collection with plain-language summaries of what changed and why.",
    data: "Controlled queries over monitoring and operational data with agreed definitions.",
    review: "Report owners check figures and commentary before circulation.",
    value: "Less time assembling reports and more time acting on them.",
  },
  {
    title: "AI features inside a software product",
    problem: "A digital business wants search or summarisation in its product without runaway costs or unreliable answers.",
    approach: "A well-scoped AI feature with evaluation, guardrails, caching and cost monitoring.",
    data: "Product content and anonymised usage examples to test against.",
    review: "Product owners review evaluation results before each release.",
    value: "A feature that can be measured, controlled and improved over time.",
  },
];

export const EXAMPLE = {
  title: "Hypothetical example: classifying shipping documents for a logistics operator",
  intro: "This is an example scenario, not a ClickMasters client or a measured result.",
  points: [
    "A logistics operator receives shipping documents from many partners by email. Staff open each one, identify its type and copy reference numbers, weights and dates into the operations system.",
    "Discovery measures how many documents arrive and how long each takes. A feasibility check runs several hundred past documents through classification and extraction and compares the output with the records staff created.",
    "In a pilot limited to one document type, extracted fields are presented as drafts. Staff approve or correct them before anything is written to the operations system through its API.",
    "Accuracy, correction rates and handling time are compared with the baseline before the operator decides whether to add more document types.",
  ],
};

export const INTEGRATION = {
  intro:
    "AI earns its keep when it reads from and writes to the systems your people already use. The design depends on those systems, the sensitivity of the data and how much the AI is allowed to change.",
  connections: [
    { title: "ERP", text: "Orders, stock, production and finance records." },
    { title: "CRM", text: "Accounts, contacts, cases and enquiry history." },
    { title: "Databases and warehouses", text: "Operational and reporting data through controlled queries." },
    { title: "Logistics and operations platforms", text: "Shipments, bookings and tracking events." },
    { title: "Document stores", text: "Policies, procedures, research and contracts for retrieval." },
  ],
  safeguards: [
    { title: "APIs and middleware", text: "Direct APIs for single systems; middleware where data must be mapped, orchestrated or retried across several." },
    { title: "Data validation", text: "Inputs checked for completeness and format; outputs checked against business rules before use." },
    { title: "RAG architecture", text: "Answers drawn from indexed, approved documents, with the source shown to the user." },
    { title: "Access permissions", text: "The user's rights checked before any record is retrieved or sent to a model." },
    { title: "Security", text: "Encryption in transit, secrets management, data minimisation and agreed data residency." },
    { title: "Human approval", text: "Sensitive, high-value or uncertain actions wait for a person to approve them." },
    { title: "Monitoring and maintenance", text: "Accuracy, errors, latency and cost tracked, with updates as data and systems change." },
  ],
  after:
    "Our [AI integration planning guide](/resources/guides/ai-integration-planning-guide) goes deeper into these patterns, and [AI integration for ERP and CRM systems](/resources/blog/ai-integration-for-businesses-erp-crm) shows them in practice.",
};

export const STEPS = [
  {
    title: "Business discovery",
    rows: [
      { label: "Together we", text: "Map the process, the people involved, the systems and a measurable target." },
      { label: "Output", text: "A one-page problem definition and baseline." },
    ],
    risk: "Starting with the technology instead of the need",
  },
  {
    title: "Requirements and feasibility",
    rows: [
      { label: "Together we", text: "Agree requirements and try the approach on a sample of real data." },
      { label: "Output", text: "Requirements plus a clear proceed, adapt or stop decision." },
    ],
    risk: "Committing budget before the idea is tested",
  },
  {
    title: "Data readiness and architecture",
    rows: [
      { label: "Together we", text: "Review data quality and access, and design the integration and security approach." },
      { label: "Output", text: "A solution design and acceptance criteria." },
    ],
    risk: "Data and integration problems surfacing late",
  },
  {
    title: "AI development and integration",
    rows: [
      { label: "Together we", text: "Build iteratively, connect to your systems and review progress every sprint." },
      { label: "Output", text: "Working software at each review." },
    ],
    risk: "Months without anything to see",
  },
  {
    title: "Testing and evaluation",
    rows: [
      { label: "Together we", text: "Test against real past cases, permissions, failure modes and misuse." },
      { label: "Output", text: "Measured results against the criteria." },
    ],
    risk: "Releasing something that only works in a prototype",
  },
  {
    title: "Deployment and ongoing improvement",
    rows: [
      { label: "Together we", text: "Roll out in stages, train users, monitor and refine." },
      { label: "Output", text: "A supported system that keeps improving." },
    ],
    risk: "Quiet decline after go-live",
  },
];

export const WHY = [
  { title: "Requirements-led development", text: "Every build is traced back to agreed requirements and acceptance criteria." },
  { title: "Custom software capability", text: "We build the application around the AI, not just the model, including interfaces, integrations and admin tools." },
  { title: "AI integration expertise", text: "Connections to ERP, CRM, logistics and data platforms through their APIs, with validation and logging." },
  { title: "Practical implementation", text: "Permissions, human approval, fallbacks and monitoring designed in from the start." },
  { title: "Honest recommendations", text: "If an off-the-shelf product or a simpler rule solves the problem, we say so." },
  { title: "Long-term support", text: "Monitoring, maintenance and improvement after launch." },
];

export const FAQS = [
  { q: "Can ClickMasters provide AI development services to Liverpool businesses remotely?", a: ["Yes. Our team works with Liverpool City Region organisations entirely remotely, as it does with clients elsewhere in the UK: online workshops, a shared backlog you can see, and fortnightly demonstrations of working software. ClickMasters has no office or staff based in Liverpool."] },
  { q: "What AI solutions are suitable for Liverpool businesses?", a: ["That depends on your sector and data rather than your postcode. Common starting points are document classification and extraction, enquiry routing, knowledge assistants, reporting automation and, where good historical data exists, forecasting or predictive maintenance. An [AI strategy consultation](/services/ai-services/ai-consulting-strategy) helps narrow the options."] },
  { q: "How can AI support health and life sciences organisations?", a: ["Mainly by reducing administrative load: organising research information, processing documents, answering staff questions from approved material and automating routine workflows. Health data is special category data, so these projects need strong safeguards, and software intended for a medical purpose may fall under medical device regulation. Clinical and scientific judgement stays with qualified people."] },
  { q: "Can AI help manufacturing businesses improve operational workflows?", a: ["Yes, where the data supports it: predictive maintenance from sensor history, visual quality inspection, automated production reporting and analysis of operational data. Engineers remain responsible for decisions. See our [machine learning services](/services/ai-services/machine-learning)."] },
  { q: "Can AI integrate with logistics and ERP software?", a: ["Usually, through the platforms' APIs, middleware or a controlled connector. AI typically reads shipment, order or stock data and proposes updates that people confirm before they are written back. Our [ERP and CRM integration services](/services/enterprise-cloud/erp-crm-development) cover the integration layer."] },
  { q: "What is involved in custom AI development?", a: ["Defining the problem and requirements, testing feasibility on real data, designing the data and integration architecture, building in sprints, evaluating against agreed criteria, then rolling out in stages with monitoring. Our [custom AI development service](/services/ai-services/custom-ai-development) and [planning guide](/resources/guides/custom-ai-development-planning-guide) explain each step."] },
  { q: "How can a business assess AI project feasibility?", a: ["Confirm the problem is measurable today, check that enough representative data exists and can be accessed, test the approach on a sample, confirm the systems can be integrated and estimate running costs. The [AI project evaluation checklist](/resources/templates/ai-project-evaluation-checklist) provides a structure."] },
  { q: "How can a Liverpool business start an AI development project?", a: ["Get in touch via our [contact page](/contact), phone or email and tell us what you would like to improve, which systems are involved and your timescale. We will propose whichever first step fits best: a discovery call, a feasibility check on sample data or a strategy session."] },
];
