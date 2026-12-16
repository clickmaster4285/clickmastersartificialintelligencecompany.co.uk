/*
 * /locations/sheffield content (14 Dec 2026, from the owner's "Create and SEO Optimise the
 * Sheffield AI Development Location Page" brief; report: seo-reports/location-sheffield-2026-12-14.md).
 *
 * Accuracy rules: ClickMasters delivers remotely. No Sheffield office, branch, address, staff,
 * clients, partnerships, projects, awards or testimonials are claimed, and there is no
 * LocalBusiness or city schema. Local context is paraphrased from the sources the owner supplied
 * (Welcome to Sheffield sector specialisms, the Northern Growth Strategy: Next Steps on GOV.UK)
 * plus the University of Sheffield AMRC site, all checked on 14 Dec 2026. No statistics are
 * repeated and no named companies are mentioned, so nothing implies a relationship.
 * The South Yorkshire Combined Authority page returned 403 to automated checks and is not linked.
 * Distinct from the other city pages: manufacturing-heritage angle, four use-case groups with a
 * "keep in mind" note each, an integration table (system / AI role / safeguard), a dedicated
 * remote-working section and a different labelled example.
 */

export const PATH = "/locations/sheffield";

export const SEO = {
  title: "AI Development Company in Sheffield",
  description:
    "AI development for Sheffield and South Yorkshire businesses, delivered remotely: custom AI, automation, machine learning and integration with your systems.",
};

export const CRUMBS = [
  { name: "Locations", path: "/locations" },
  { name: "Sheffield", path: PATH },
];

export const SOURCES = {
  sectors: "https://www.welcometosheffield.co.uk/business/sector-specialisms/",
  growth: "https://www.gov.uk/government/publications/northern-growth-strategy-case-for-change/northern-growth-strategy-next-steps",
  amrc: "https://www.amrc.co.uk/",
};

const IMG = "/assets/industries/manufacturing";

export const IMAGES = {
  hero: {
    src: `${IMG}/manufacturing-cnc-milling-machine.webp`, width: 1200, height: 801,
    alt: "CNC milling machine cutting an aluminium part with coolant spraying onto the tool",
    caption: "Machine, sensor and quality data from production is often where AI starts in engineering businesses.",
  },
  inspection: {
    src: `${IMG}/manufacturing-caliper-quality-inspection.webp`, width: 1200, height: 800,
    alt: "Hands measuring a machined metal part with a digital caliper during quality inspection",
  },
};

export const HERO = {
  eyebrow: "Sheffield · South Yorkshire · delivered remotely",
  title: "AI Development Company",
  titleAccent: "in Sheffield",
  lead:
    "ClickMasters plans, builds and integrates AI for Sheffield and South Yorkshire businesses, from precision engineering and supply-chain manufacturers to health technology, digital and professional services firms. Our team works remotely across the UK and starts from your processes and data, not from a product we want to sell.",
  audience:
    "For Sheffield business owners, operations, quality and engineering managers, and technology leaders who want AI that fits how they already work.",
};

export const INTRO = {
  text:
    "AI development covers more than choosing a model. It means finding the tasks where AI genuinely helps, checking that your data supports them, building software around the model, connecting it to the systems your teams use and keeping it reliable after launch. We do all of that remotely, with Sheffield businesses as with clients anywhere in the UK.",
  points: [
    { title: "What we build", text: "Custom AI applications, automations, machine learning models, AI agents and generative AI features." },
    { title: "How we work", text: "Requirements first, a feasibility check on real data, then iterative delivery with regular reviews." },
    { title: "Where it runs", text: "Inside or alongside your ERP, CRM, quality, document and reporting systems." },
  ],
};

export const WHY_EXPLORING = {
  intro:
    "Sheffield's long tradition of making things has evolved into advanced manufacturing, materials, engineering, health technology and digital industries. Many of these businesses already hold valuable data and documentation, and they face familiar pressures: skilled people spending time on routine work, demanding quality and traceability requirements, and information spread across too many systems.",
  drivers: [
    { title: "Data-rich operations", text: "Connected machines, inspection records and production systems generate data that is rarely analysed in full." },
    { title: "Quality and traceability demands", text: "Supply chains for aerospace, automotive and other regulated sectors expect thorough documentation." },
    { title: "Specialist knowledge in few heads", text: "Procedures and know-how held by experienced staff can be captured and made easier to find." },
    { title: "Administrative load", text: "Health, professional and business services teams spend significant time reading, sorting and re-keying information." },
  ],
};

export const CONTEXT = [
  {
    title: "Advanced manufacturing research",
    text: "The University of Sheffield's Advanced Manufacturing Research Centre (AMRC) anchors a cluster of manufacturing research and industry across South Yorkshire, with capabilities including automation and robotics, digital manufacturing and manufacturing intelligence.",
    link: { label: "The AMRC", href: SOURCES.amrc },
  },
  {
    title: "Sector strengths",
    text: "The city highlights advanced manufacturing and engineering, digital and tech, sport, health and wellbeing, and energy, including green hydrogen, among its specialisms.",
    link: { label: "Welcome to Sheffield", href: SOURCES.sectors },
  },
  {
    title: "Regional growth plans",
    text: "The government's Northern Growth Strategy identifies South Yorkshire's advanced manufacturing, materials, defence and clean energy as areas to build on.",
    link: { label: "Northern Growth Strategy", href: SOURCES.growth },
  },
];

/** Industry solutions: illustrative, not completed projects. */
export const INDUSTRIES = [
  {
    title: "Advanced manufacturing, engineering and materials",
    href: "/industries/manufacturing",
    text: "Process and equipment data, quality records and engineering documentation used for maintenance planning, defect analysis and faster access to know-how.",
  },
  {
    title: "Aerospace and automotive supply chains",
    text: "Suppliers handling detailed specifications, quality requirements and traceability paperwork, where document processing and knowledge assistants reduce manual effort.",
  },
  {
    title: "Industrial technology, robotics and smart manufacturing",
    text: "Connected equipment and automation systems producing data for anomaly detection, production forecasting and operational dashboards.",
  },
  {
    title: "Health, wellbeing and medical technology",
    href: "/industries/healthcare",
    text: "Administrative automation, secure document handling and research knowledge management, with clinical decisions always left to qualified professionals.",
  },
  {
    title: "Digital technology, software and creative industries",
    href: "/industries/enterprise-saas",
    text: "AI features inside products, such as search, summarisation and assistants, built with evaluation and cost control from the start.",
  },
  {
    title: "Clean energy and low-carbon technology",
    text: "Monitoring and operational data analysed for performance trends, maintenance planning and reporting, where data quality allows.",
  },
  {
    title: "Professional and business services",
    href: "/industries/finance",
    text: "Enquiry handling, document extraction and reporting support, with professionals reviewing outputs that affect clients.",
  },
];

export const USE_CASE_GROUPS = [
  {
    title: "Manufacturing and engineering",
    items: [
      "Predictive maintenance and equipment monitoring",
      "Quality inspection and defect detection",
      "Production planning and operational forecasting",
      "Industrial data analysis and workflow automation",
    ],
    note: "Needs equipment and quality history with consistent labels. Engineers decide what action to take.",
    link: { label: "Machine learning", href: "/services/ai-services/machine-learning" },
  },
  {
    title: "Aerospace and automotive supply chains",
    items: [
      "Technical document processing",
      "Supply chain data analysis",
      "Internal knowledge assistants",
      "Quality and compliance workflow support",
    ],
    note: "AI prepares and finds information; quality professionals sign off anything that affects conformity.",
    link: { label: "Generative AI development", href: "/services/ai-services/generative-ai-development" },
  },
  {
    title: "Healthcare and medical technology",
    items: [
      "Administrative workflow automation",
      "Secure document classification",
      "Research and knowledge management",
      "Data-supported operational reporting",
    ],
    note: "Health data needs extra safeguards. AI supports administration and research, never independent clinical decisions.",
    link: { label: "AI automation", href: "/services/ai-services/ai-automation" },
  },
  {
    title: "Professional and digital services",
    items: [
      "AI-powered customer enquiry handling",
      "Document processing and information extraction",
      "Business intelligence and reporting",
      "AI integration with existing business software",
    ],
    note: "Works best where enquiries and documents follow recognisable patterns and data sources are trusted.",
    link: { label: "AI integration", href: "/services/ai-services/ai-development" },
  },
];

export const USE_CASES_NOTE =
  "These are potential applications. Whether one suits your business depends on your data, your systems and the accuracy the task requires, which is why every project starts with a feasibility check rather than a promise.";

export const EXAMPLE = {
  title: "Hypothetical example: a technical knowledge assistant for a precision engineering supplier",
  intro: "This is an example scenario, not a ClickMasters client or a measured result.",
  points: [
    "An engineering supplier holds customer specifications, quality requirements and work instructions across shared drives. Staff regularly ask senior engineers where to find the right revision.",
    "Discovery identifies the most frequent questions and the approved document sources. Superseded revisions are excluded, and access follows existing permissions.",
    "A pilot assistant answers questions using retrieval-augmented generation and always links to the source document and revision. It says so when it cannot find an answer.",
    "The quality team reviews a sample of answers each week. Wider rollout depends on accuracy against an agreed question set, and engineers remain responsible for every technical decision.",
  ],
};

export const SERVICES = [
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development", text: "Bespoke AI software when your process, data or integration needs are distinctive." },
  { title: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy", text: "Identify and prioritise opportunities and plan a realistic roadmap." },
  { title: "AI automation", href: "/services/ai-services/ai-automation", text: "Automate document-heavy and repetitive work, with exceptions routed to people." },
  { title: "AI integration", href: "/services/ai-services/ai-development", text: "Bring AI into existing applications, as part of our AI development services." },
  { title: "AI agents", href: "/services/ai-services/ai-agent-development", text: "Agents that complete defined multi-step tasks with restricted permissions." },
  { title: "Generative AI development", href: "/services/ai-services/generative-ai-development", text: "Drafting, summarising and answering questions from your own documents." },
  { title: "Machine learning solutions", href: "/services/ai-services/machine-learning", text: "Forecasting, anomaly detection and classification on operational data." },
  { title: "ERP and CRM AI integration", href: "/services/enterprise-cloud/erp-crm-development", text: "Reliable ERP and CRM connections so AI works from trusted data." },
];

export const JOURNEY = [
  { stage: "Identify", text: "Shortlist opportunities and pick one with measurable value.", service: "Strategy consulting" },
  { stage: "Plan", text: "Agree requirements, test feasibility and design the solution.", service: "Strategy and custom development" },
  { stage: "Develop", text: "Build the model and the software around it.", service: "Custom AI, ML or generative AI" },
  { stage: "Integrate", text: "Connect to ERP, CRM and operational systems.", service: "AI integration and ERP/CRM work" },
  { stage: "Test", text: "Evaluate on real cases against agreed criteria.", service: "Every service" },
  { stage: "Maintain", text: "Monitor, update and improve after launch.", service: "Ongoing support" },
];

export const STEPS = [
  {
    title: "Business discovery",
    rows: [
      { label: "Scope", text: "The process, its users, the systems involved and a measurable objective." },
      { label: "Result", text: "A written problem statement and today's baseline." },
    ],
    risk: "Investing in a problem nobody has measured",
  },
  {
    title: "Requirements and feasibility",
    rows: [
      { label: "Scope", text: "Requirements, accuracy needs and a test on a sample of real data." },
      { label: "Result", text: "A go, adjust or stop recommendation." },
    ],
    risk: "Discovering the data is unsuitable halfway through",
  },
  {
    title: "Data readiness and architecture",
    rows: [
      { label: "Scope", text: "Data quality and access, the AI approach, integration and security design." },
      { label: "Result", text: "An architecture and acceptance criteria." },
    ],
    risk: "A design that does not fit your systems",
  },
  {
    title: "Development and integration",
    rows: [
      { label: "Scope", text: "Iterative build, connected to your systems, reviewed with your team." },
      { label: "Result", text: "Working software at each review." },
    ],
    risk: "Late surprises",
  },
  {
    title: "Testing and evaluation",
    rows: [
      { label: "Scope", text: "Accuracy on past cases, permissions, failure handling and misuse." },
      { label: "Result", text: "Evidence against the agreed criteria." },
    ],
    risk: "Going live without proof",
  },
  {
    title: "Deployment and improvement",
    rows: [
      { label: "Scope", text: "Staged rollout, training, monitoring and maintenance." },
      { label: "Result", text: "A supported system that stays reliable." },
    ],
    risk: "Performance drifting unnoticed",
  },
];

export const INTEGRATION = {
  intro:
    "Most of the value comes from connecting AI to the systems your teams already depend on. The right approach depends on the systems you run and how sensitive the data is; this table shows typical patterns.",
  headers: ["System", "What AI might do", "Safeguard"],
  rows: [
    ["ERP", "Read orders, stock and production data; propose updates", "Changes go through the ERP's API and start as suggestions for approval"],
    ["Production and machine data", "Detect anomalies, forecast maintenance needs", "Read-only access; alerts reviewed by engineers"],
    ["Quality management records", "Summarise non-conformances, find related past issues", "Quality team signs off any conformity decision"],
    ["CRM", "Classify enquiries, summarise account history, draft replies", "Agents review drafts; permissions follow CRM roles"],
    ["Document stores", "Answer questions with citations using RAG", "Only approved, current documents are indexed"],
    ["Databases and BI", "Plain-language summaries of approved figures", "Controlled queries; figures never generated by the model"],
  ],
  principles:
    "Across all of these we use APIs or middleware rather than screen-scraping, validate inputs and outputs, enforce access permissions before data reaches a model, keep an audit log and monitor accuracy, errors and cost after launch.",
  after:
    "For a deeper look, see our [AI integration planning guide](/resources/guides/ai-integration-planning-guide).",
};

export const WHY = [
  { title: "Requirements-led", text: "Objectives, users, constraints and acceptance criteria are agreed in writing before build." },
  { title: "Software, not just models", text: "We build the interfaces, integrations and admin tools that make AI usable day to day." },
  { title: "Integration focus", text: "AI connected to ERP, CRM, quality and document systems with validation and logging." },
  { title: "Human oversight by design", text: "Approval steps, fallbacks and clear responsibilities for every AI output that matters." },
  { title: "Honest scoping", text: "If a simpler tool or rule solves the problem, we recommend it." },
  { title: "Support after launch", text: "Monitoring, maintenance and improvement as your data and processes change." },
];

export const REMOTE = {
  intro:
    "ClickMasters does not have a Sheffield office, and most projects do not need one. We work with South Yorkshire businesses the same way we work with clients across the UK:",
  points: [
    { title: "Online workshops", text: "Discovery and design sessions by video, with the people who know the process." },
    { title: "Shared visibility", text: "A project board you can see at any time and regular demonstrations of working software." },
    { title: "Secure data access", text: "Data shared through agreed, access-controlled routes, with only what the task needs." },
    { title: "Direct contact", text: "You speak to the engineers building your solution, not only an account manager." },
  ],
};

export const FAQS = [
  { q: "Does ClickMasters have an office in Sheffield?", a: ["No. We work with Sheffield and South Yorkshire businesses remotely, as we do across the UK, using online workshops, a shared project board and regular reviews of working software."] },
  { q: "What AI development services are available to Sheffield businesses?", a: ["Custom AI development, AI strategy consulting, AI automation, AI integration, AI agents, generative AI, machine learning and ERP or CRM integration. Our [AI development services](/services/ai-services/ai-development) page gives an overview."] },
  { q: "How can AI help manufacturing and engineering companies?", a: ["Typical applications are predictive maintenance, quality inspection support, production forecasting, analysis of industrial data and automating paperwork such as purchase orders and certificates. Each depends on having suitable data, and engineers remain responsible for decisions."] },
  { q: "Can AI help aerospace and automotive suppliers with documentation?", a: ["Yes. AI can classify and extract information from specifications and quality documents and power assistants that find the right procedure or revision. Quality professionals should approve anything that affects product conformity."] },
  { q: "Can AI be used in healthcare or medical technology organisations?", a: ["Yes, mainly for administration, secure document classification, research knowledge management and operational reporting. Health data is special category data under UK data protection law and needs extra safeguards. AI should not make independent clinical decisions."] },
  { q: "Can AI integrate with our ERP or CRM system?", a: ["Usually, through APIs, middleware or a controlled connector. The ERP or CRM stays the system of record, and AI typically starts by suggesting updates for people to confirm. See our [ERP and CRM integration services](/services/enterprise-cloud/erp-crm-development)."] },
  { q: "How do we know whether an AI idea is feasible?", a: ["Define how the problem is measured today, test the approach on a sample of your real data, confirm the systems can be connected and estimate running costs. The [AI project evaluation checklist](/resources/templates/ai-project-evaluation-checklist) gives a structure."] },
  { q: "Do we need a custom AI solution, or will an existing tool do?", a: ["It depends. Existing tools suit standard tasks; custom development makes sense when your process, data or integration needs are distinctive. Our [custom AI vs off-the-shelf comparison](/resources/blog/custom-ai-software-vs-off-the-shelf-ai-tools) explains the trade-offs."] },
  { q: "How can a Sheffield business start an AI project with ClickMasters?", a: ["Contact us through our [contact page](/contact), by phone or by email with a short outline of the problem, the systems involved and your timescale. We will suggest a first step, such as a discovery call, a feasibility check or an [AI strategy session](/services/ai-services/ai-consulting-strategy)."] },
];
