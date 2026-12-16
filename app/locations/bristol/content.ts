/*
 * /locations/bristol content (14 Dec 2026, from the owner's "Bristol AI Development Location
 * Page" brief; report: seo-reports/location-bristol-2026-12-14.md).
 *
 * Accuracy rules: ClickMasters delivers remotely. No Bristol office, branch, address, staff,
 * clients, partnerships, projects, awards or testimonials are claimed, and there is no
 * LocalBusiness or city schema. Bristol context is limited to verifiable facts (the National
 * Composites Centre, the University of Bristol's Bristol Centre for Supercomputing) and is not
 * presented as ClickMasters' work. Distinct from the other city pages: technology, aerospace and
 * creative focus, a "pilot, prove, scale" hero, a use-case table that includes when AI is NOT a
 * good fit, an integration "system by system" view and a different labelled example.
 */

export const PATH = "/locations/bristol";

export const SEO = {
  title: "AI Development Company in Bristol",
  description:
    "AI development for Bristol businesses, delivered remotely: custom AI, automation, machine learning and integration with your ERP, CRM and other software.",
};

export const CRUMBS = [
  { name: "Locations", path: "/locations" },
  { name: "Bristol", path: PATH },
];

export const NCC = "https://www.nccuk.com/";
export const BRICS = "https://www.bristol.ac.uk/research/centres/bristol-supercomputing/";

export const HERO = {
  eyebrow: "Bristol · delivered remotely",
  title: "AI Development Company",
  titleAccent: "in Bristol",
  lead:
    "ClickMasters builds and integrates AI for Bristol organisations, from software companies and engineering firms to creative agencies, retailers and professional services practices. We deliver remotely across the UK, start with a focused pilot that proves value on your own data, and only then scale what works.",
  audience:
    "For Bristol founders, product and engineering leads, operations managers and CTOs who want AI that ships and keeps working.",
};

export const HERO_STAGES = [
  { title: "Pilot", text: "One well-defined problem, real data, a small group of users." },
  { title: "Prove", text: "Results measured against a baseline and agreed criteria." },
  { title: "Scale", text: "Wider rollout, more integrations and monitoring, only if the pilot earns it." },
];

export const SERVICES = [
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development", text: "Purpose-built AI for workflows and products that generic tools cannot serve well." },
  { title: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy", text: "Prioritise use cases, assess readiness and plan a roadmap you can fund in stages." },
  { title: "AI automation", href: "/services/ai-services/ai-automation", text: "Automate enquiries, documents and reporting steps, with people handling the exceptions." },
  { title: "AI integration", href: "/services/ai-services/ai-development", text: "Add AI to your existing applications and websites, part of our AI development services." },
  { title: "AI agent development", href: "/services/ai-services/ai-agent-development", text: "Agents that complete multi-step tasks using only the tools and permissions you grant." },
  { title: "Generative AI development", href: "/services/ai-services/generative-ai-development", text: "Content, summaries and answers grounded in your own documents and data." },
  { title: "Machine learning", href: "/services/ai-services/machine-learning", text: "Predictive and classification models trained and evaluated on your historical data." },
  { title: "ERP and CRM integration", href: "/services/enterprise-cloud/erp-crm-development", text: "Reliable connections between your ERP, CRM and other systems, as a foundation for AI." },
];

/** Sector context: illustrative challenges and AI applications, not completed projects. */
export const SECTORS = [
  {
    title: "Technology and software",
    href: "/industries/enterprise-saas",
    challenge: "Product teams under pressure to add AI features without compromising reliability, cost or customer data.",
    ai: "In-product assistants, search and summarisation, support ticket triage and developer tooling.",
  },
  {
    title: "Aerospace and engineering",
    challenge: "Large volumes of technical documentation, strict quality processes and specialist knowledge held by few people.",
    ai: "Assistants over approved technical documents, quality record analysis and engineering change summaries.",
  },
  {
    title: "Advanced manufacturing",
    href: "/industries/manufacturing",
    challenge: "Complex production processes where downtime and quality issues are costly.",
    ai: "Predictive maintenance, anomaly detection in process data and production reporting.",
  },
  {
    title: "Creative and digital industries",
    challenge: "Agencies and studios managing large asset libraries, briefs and tight production schedules.",
    ai: "Asset tagging and search, brief summarisation and first drafts, with rights and originality checked by people.",
  },
  {
    title: "Financial and professional services",
    href: "/industries/finance",
    challenge: "Firms handling high volumes of documents, client queries and reporting.",
    ai: "Document extraction, enquiry triage and reporting support, with professionals approving outputs.",
  },
  {
    title: "Healthcare and life sciences",
    href: "/industries/healthcare",
    challenge: "Clinical, research and health technology teams whose time is absorbed by paperwork, with strict rules on patient and trial data.",
    ai: "Administrative automation and document search, with clinical and scientific decisions left to experts.",
  },
  {
    title: "Retail and e-commerce",
    href: "/industries/ecommerce",
    challenge: "Independent and online retailers balancing stock, product content and customer service.",
    ai: "Product description drafts, demand forecasting and customer enquiry routing.",
  },
  {
    title: "Logistics and supply chain",
    href: "/industries/logistics",
    challenge: "Distribution and freight teams working with bookings, delivery paperwork and changing schedules.",
    ai: "Document extraction, delivery exception alerts and demand forecasting.",
  },
];

export const CONTEXT = [
  {
    title: "Engineering and materials",
    text: "The National Composites Centre works on advanced composites and materials with manufacturers, reflecting the depth of aerospace and engineering expertise in the West of England.",
    links: [{ label: "National Composites Centre", href: NCC }],
  },
  {
    title: "High-performance computing",
    text: "The University of Bristol's Bristol Centre for Supercomputing hosts some of the UK's most advanced research supercomputers. Most business AI does not need that scale; it needs good data and sound integration.",
    links: [{ label: "BriCS", href: BRICS }],
  },
];

export const USE_CASE_TABLE = {
  headers: ["Use case", "Good fit when", "Not a good fit when", "Human oversight"],
  rows: [
    ["AI-assisted customer enquiry management", "High volumes of enquiries fall into recognisable categories", "Most enquiries are unique or highly sensitive", "Agents confirm routing and edit drafts; complaints go to people"],
    ["Document processing and extraction", "Documents follow broadly consistent formats and the correct values can be checked", "Documents are rare, handwritten or vary wildly", "Staff confirm extracted records; low-confidence items queued"],
    ["Internal knowledge assistants", "Approved, current documents exist and staff ask repeat questions", "Content is out of date or nobody owns it", "Answers show sources; content owners fix gaps"],
    ["Business reporting and data analysis", "Data is held in well-defined, trusted sources", "Figures differ between systems with no agreed version", "Reports checked before circulation"],
    ["Workflow automation", "Steps are repeatable and the rules are clear", "Each case needs judgement throughout", "Exceptions and high-value cases to people"],
    ["Predictive maintenance", "There is sensor history and a record of failures", "Failures are rare and poorly recorded", "Engineers decide what action to take"],
    ["Integration with existing applications", "Systems offer APIs or can be connected safely", "Core systems cannot be accessed reliably", "Updates start as suggestions to confirm"],
  ],
  note:
    "Every use case still needs testing on real past cases, attention to data quality and clear ownership of results. If the \"not a good fit\" column describes your situation, the first step is usually fixing data or process, not building AI.",
};

export const EXAMPLE = {
  title: "Hypothetical example: support ticket triage for a software company",
  intro: "This is an example scenario, not a ClickMasters client or a measured result.",
  points: [
    "A software company's support team receives tickets about bugs, billing, onboarding and feature requests. Triage is manual, and urgent issues sometimes wait behind routine ones.",
    "Discovery agrees the categories and urgency rules, and a feasibility check runs past tickets through a classifier, comparing the results with how the team actually handled them.",
    "In a pilot, new tickets are categorised and prioritised, and agents receive suggested replies drawn from the help centre. Agents can override every suggestion, and security reports always go straight to a person.",
    "Response times, override rates and customer feedback are compared with the baseline before the company decides whether to extend the system.",
  ],
};

export const INTEGRATION = {
  intro:
    "AI can work with most business software, but the architecture depends on the problem you are solving and the systems you already have. These are common starting points:",
  systems: [
    { title: "ERP", text: "Read orders, stock and finance data; propose updates for approval." },
    { title: "CRM", text: "Summarise account history, classify enquiries, draft follow-ups." },
    { title: "Databases and data warehouses", text: "Answer questions through controlled, documented queries." },
    { title: "Websites and customer portals", text: "Search, assistants and enquiry forms that route to the right team." },
    { title: "Document stores", text: "Retrieval-augmented generation (RAG) over approved, current content." },
    { title: "Internal applications", text: "AI features added through APIs, without rebuilding the application." },
  ],
  techniques: [
    { title: "APIs", text: "Permission-scoped access to individual systems." },
    { title: "Middleware", text: "Mapping, orchestration, retries and logging across several systems." },
    { title: "RAG", text: "Answers grounded in your documents, with sources shown." },
    { title: "Data validation", text: "Inputs and outputs checked against business rules." },
    { title: "Permissions", text: "Access checked before any data reaches a model." },
    { title: "Monitoring", text: "Quality, errors, latency and cost tracked after launch." },
  ],
  after:
    "Our [AI integration planning guide](/resources/guides/ai-integration-planning-guide) covers architecture choices in depth, and [choosing the right AI model for your business](/resources/blog/choose-the-right-ai-model-for-your-business) explains how model selection fits in.",
};

export const STEPS = [
  {
    title: "Business discovery",
    rows: [
      { label: "What happens", text: "We map the process, users, systems and a measurable goal." },
      { label: "You get", text: "A clear problem statement and baseline." },
    ],
    risk: "A solution looking for a problem",
  },
  {
    title: "Requirements and feasibility",
    rows: [
      { label: "What happens", text: "Requirements are written and the approach is tested on real data samples." },
      { label: "You get", text: "A recommendation to proceed, change course or stop." },
    ],
    risk: "Discovering data gaps mid-build",
  },
  {
    title: "Data readiness and architecture planning",
    rows: [
      { label: "What happens", text: "Data quality and access are assessed; integration and security are designed." },
      { label: "You get", text: "An architecture and acceptance criteria." },
    ],
    risk: "An architecture that does not fit your systems",
  },
  {
    title: "AI development and integration",
    rows: [
      { label: "What happens", text: "The pilot is built in sprints and connected to your systems." },
      { label: "You get", text: "Working software to try at each review." },
    ],
    risk: "Big-bang delivery",
  },
  {
    title: "Testing and evaluation",
    rows: [
      { label: "What happens", text: "Accuracy, permissions, failure handling and misuse are tested on real cases." },
      { label: "You get", text: "Evidence against the acceptance criteria." },
    ],
    risk: "Shipping on optimism",
  },
  {
    title: "Deployment and continuous improvement",
    rows: [
      { label: "What happens", text: "Staged rollout, training, monitoring and planned improvement." },
      { label: "You get", text: "A system that scales only as far as results justify." },
    ],
    risk: "Scaling something unproven",
  },
];

export const WHY = [
  { title: "Custom development with a reason", text: "We build bespoke AI where it adds clear value, and say so when an existing tool is the better option." },
  { title: "Practical integrations", text: "AI connected to your ERP, CRM, databases and websites through their APIs, with validation and logging." },
  { title: "Requirements-led implementation", text: "Agreed requirements and acceptance criteria guide every build and every test." },
  { title: "Pilots before scale", text: "A focused first release that proves value before you commit to more." },
  { title: "Transparent remote delivery", text: "Shared project board, regular sprint reviews and direct access to the engineers." },
  { title: "Support after launch", text: "Monitoring and improvement as your data, systems and users change." },
];

export const FAQS = [
  { q: "Can ClickMasters provide AI development services to Bristol businesses remotely?", a: ["Yes. We work with Bristol organisations remotely, as we do across the UK, using video calls, a shared project board and regular sprint reviews. We do not have a Bristol office or branch."] },
  { q: "What AI development services are available?", a: ["Eight services, all delivered remotely: strategy consulting to choose and plan, custom development, generative AI, agents and machine learning to build, and automation, AI integration and ERP or CRM work to connect it to your operations. Start with our [AI development services](/services/ai-services/ai-development) overview."] },
  { q: "How can AI support technology and software companies?", a: ["Typical uses are in-product features such as search, summarisation and assistants, support ticket triage, and internal tooling for documentation and engineering. Product features need the same care as any other release: evaluation, monitoring, cost control and clear handling of customer data. See our [generative AI development](/services/ai-services/generative-ai-development) and [AI agent development](/services/ai-services/ai-agent-development) services."] },
  { q: "Can AI help automate engineering and manufacturing workflows?", a: ["Often, for tasks such as extracting data from technical documents and certificates, summarising quality records, predictive maintenance and production reporting. Engineers should stay responsible for technical and safety decisions. See our [machine learning services](/services/ai-services/machine-learning) and [AI automation services](/services/ai-services/ai-automation)."] },
  { q: "Can AI integrate with existing ERP and CRM systems?", a: ["Usually, through their APIs, middleware or a controlled connector. The ERP and CRM remain the systems of record, permissions are checked before data is used, and updates typically start as suggestions for people to confirm. See our [ERP and CRM integration services](/services/enterprise-cloud/erp-crm-development)."] },
  { q: "What is involved in building a custom AI solution?", a: ["Discovery, requirements and a feasibility check on real data, then architecture, development and integration in sprints, testing against agreed criteria, a staged rollout and ongoing monitoring. Our [custom AI development planning guide](/resources/guides/custom-ai-development-planning-guide) explains each stage."] },
  { q: "How can a business assess AI project feasibility?", a: ["Check that the problem is measurable, that the data exists and is good enough, that the systems can be connected, and that the running cost makes sense. A small test on real samples answers most of these. Our [AI project evaluation checklist](/resources/templates/ai-project-evaluation-checklist) gives a structure."] },
  { q: "How can a Bristol business get started with AI development?", a: ["Send us a few lines through our [contact page](/contact), or call or email: what you want to improve, which tools your team uses and when you need results. A short call usually follows, and from there a small pilot or an [AI strategy session](/services/ai-services/ai-consulting-strategy) is a common first step."] },
];
