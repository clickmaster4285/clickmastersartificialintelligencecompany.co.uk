/*
 * /locations/newcastle content (14 Dec 2026, from the owner's "Create and SEO Optimise the
 * Newcastle AI Development Location Page" brief; report: seo-reports/location-newcastle-2026-12-14.md).
 *
 * Accuracy rules: ClickMasters delivers remotely. No Newcastle office, branch, address, staff,
 * clients, partnerships, projects, awards or testimonials are claimed, and there is no
 * LocalBusiness or city schema. Local context is paraphrased from the owner's sources (Invest
 * Newcastle sectors, Newcastle University's North East England page, the Northern Growth
 * Strategy: Next Steps on GOV.UK), all checked on 14 Dec 2026. No statistics or company names
 * are repeated. Distinct from the other city pages: an "autonomy levels" integration model,
 * use cases with a "where people stay in charge" column, a "how we help" sequence and a different
 * labelled example (an AI agent preparing maintenance work packs).
 */

export const PATH = "/locations/newcastle";

export const SEO = {
  title: "AI Development Company in Newcastle",
  description:
    "AI development for Newcastle upon Tyne and North East businesses: custom AI, automation, AI agents and integration, delivered remotely across the UK.",
};

export const CRUMBS = [
  { name: "Locations", path: "/locations" },
  { name: "Newcastle", path: PATH },
];

export const SOURCES = {
  sectors: "https://investnewcastle.com/sectors/",
  region: "https://www.ncl.ac.uk/newcastle-innovations/about/our-collaborators/north-east-england/",
  growth: "https://www.gov.uk/government/publications/northern-growth-strategy-case-for-change/northern-growth-strategy-next-steps",
};

export const TEAM_IMAGE = {
  src: "/assets/location/image10.webp", width: 474, height: 300,
  alt: "Illustrative image of a team mapping a software architecture on whiteboards",
};

export const HERO = {
  eyebrow: "Newcastle upon Tyne · North East · remote delivery",
  title: "AI Development Company",
  titleAccent: "in Newcastle",
  lead:
    "ClickMasters works with organisations in Newcastle upon Tyne and across North East England to design, build and connect AI software: knowledge assistants, AI agents, forecasting models and automations that fit into existing systems. We are a remote team serving the whole UK, so engagements run online from first conversation to launch.",
  audience:
    "Written for Newcastle founders, operations and engineering leads, digital and product teams, and decision-makers in health, energy and professional services.",
};

export const FIRST_CALL = [
  "What task or decision do you want to improve?",
  "How is it measured today?",
  "Which systems and data are involved?",
  "Where must a person stay in control?",
];

export const INTRO = {
  heading: "AI software for Newcastle and North East organisations",
  paragraphs: [
    "Most organisations we speak to are not short of AI ideas; they are short of a clear way to decide which ones are worth building and how to make them work with what they already have. That is the gap we fill.",
    "We assess requirements, test feasibility on your own data, develop the software, integrate it with your ERP, CRM and operational systems, and evaluate it before anyone relies on it. Everything is delivered remotely, with regular demonstrations so you always see progress.",
  ],
};

export const WHY_EXPLORING = {
  intro:
    "North East England combines established industry with fast-growing digital and data expertise. Several pressures and opportunities are pushing local organisations to look at AI more seriously.",
  drivers: [
    { title: "A growing digital and data ecosystem", text: "Digital, data and AI are recognised regional strengths, so expectations of what software can do are rising among customers and staff." },
    { title: "Energy transition", text: "Offshore wind and wider clean energy activity create large volumes of asset, monitoring and technical data." },
    { title: "Knowledge-heavy services", text: "Health, corporate and professional services teams handle growing volumes of documents and enquiries." },
    { title: "Skills pressure", text: "Where specialist skills are scarce, AI can take on routine preparation so experienced people focus on judgement." },
  ],
  context: [
    { text: "Invest Newcastle lists digital and tech, health and life sciences, energy and sustainability, space and security, advanced manufacturing, corporate services, creative industries and the visitor economy as the city's growth sectors.", link: { label: "Invest Newcastle sectors", href: SOURCES.sectors } },
    { text: "Newcastle University describes regional clusters in clean energy and electrification, digital, data and AI, life sciences and health innovation, advanced manufacturing and the creative industries.", link: { label: "Newcastle University", href: SOURCES.region } },
    { text: "The government's Northern Growth Strategy highlights the North East's innovation clusters, national data and offshore renewable energy innovation assets, and the region's AI Growth Zone.", link: { label: "Northern Growth Strategy", href: SOURCES.growth } },
  ],
};

/** Industry opportunities: illustrative, not completed projects. */
export const INDUSTRIES = [
  { title: "Digital and technology", href: "/industries/enterprise-saas", text: "Software companies adding AI features, search and automation to products and internal operations." },
  { title: "Health and life sciences", href: "/industries/healthcare", text: "Providers and research organisations reducing administrative load while protecting sensitive data." },
  { title: "Energy, sustainability and offshore renewables", text: "Operators and supply chains making better use of asset, sensor and inspection data." },
  { title: "Advanced manufacturing and engineering", href: "/industries/manufacturing", text: "Producers improving quality, equipment reliability and production visibility." },
  { title: "Space, security and defence-related technology", text: "Technology firms where AI must work under strict security, access and audit requirements." },
  { title: "Corporate, financial and professional services", href: "/industries/finance", text: "Shared service centres and firms processing documents, enquiries and reports at volume." },
  { title: "Creative and visitor economy", text: "Agencies, venues and attractions handling content, bookings and customer questions." },
];

export const USE_CASE_GROUPS = [
  {
    sector: "Digital and technology",
    apps: ["AI-powered software features", "RAG knowledge assistants", "AI agents for operational workflows", "Data analysis and intelligent automation"],
    people: "Product owners approve releases based on evaluation results; agents act only within approved permissions.",
  },
  {
    sector: "Healthcare and life sciences",
    apps: ["Research document organisation", "Administrative workflow automation", "Knowledge management systems", "Secure information processing and reporting"],
    people: "Clinicians and researchers make every clinical and scientific judgement; AI handles preparation and retrieval.",
  },
  {
    sector: "Energy and sustainability",
    apps: ["Predictive maintenance", "Asset and operational data analysis", "Renewable energy forecasting support", "Automated technical document processing"],
    people: "Engineers decide on interventions; forecasts inform planning rather than replace it.",
  },
  {
    sector: "Advanced manufacturing and engineering",
    apps: ["Quality inspection support", "Production data analysis", "Equipment monitoring", "Supply chain and maintenance workflows"],
    people: "Quality and maintenance staff confirm findings before any part is rejected or work is scheduled.",
  },
  {
    sector: "Corporate and professional services",
    apps: ["Document extraction and classification", "Customer enquiry automation", "Internal knowledge assistants", "ERP and CRM data integration"],
    people: "Professionals review outputs that affect clients, and updates to core systems start as suggestions.",
  },
];

export const EXAMPLE = {
  title: "Hypothetical example: an AI agent that prepares maintenance work packs",
  intro: "This is an illustrative scenario, not a ClickMasters client or a measured result.",
  points: [
    "An engineering services firm prepares a work pack before each maintenance visit: the asset history, relevant procedures, parts list and safety notes, gathered by hand from several systems.",
    "Discovery maps where each item comes from and agrees which systems the agent may read. It is given read-only access and no ability to order parts or change schedules.",
    "For each scheduled job, the agent assembles a draft pack with links to every source. A planner reviews, edits and approves it before it reaches the technician.",
    "Preparation time and the number of corrections are tracked against the baseline. Any extension, such as raising parts requests, would need a separate review and explicit approval steps.",
  ],
};

export const SERVICES = [
  { title: "Custom AI development", href: "/services/aiservices/custom-ai-development", text: "Purpose-built AI applications for processes that generic tools do not handle well." },
  { title: "AI strategy consulting", href: "/services/aiservices/ai-consulting-strategy", text: "Prioritise ideas, test readiness and agree a phased plan." },
  { title: "AI automation", href: "/services/aiservices/ai-automation", text: "Automate document-heavy and repetitive steps with clear exception handling." },
  { title: "AI integration", href: "/services/aiservices/ai-development", text: "Embed AI in your existing applications, as part of our AI development services." },
  { title: "AI agents development", href: "/services/aiservices/ai-agent-development", text: "Agents that work through multi-step tasks within tightly defined permissions." },
  { title: "Generative AI development", href: "/services/aiservices/generative-ai-development", text: "Summaries, drafts and answers grounded in your own approved content." },
  { title: "Machine learning solutions", href: "/services/aiservices/machine-learning", text: "Forecasting, classification and anomaly detection on your historical data." },
  { title: "ERP and CRM AI integration", href: "/services/enterprise-cloud/erp-crm-development", text: "Dependable ERP and CRM data flows so AI works from accurate records." },
];

export const HOW_WE_HELP = [
  { title: "Assess requirements", text: "Users, inputs, outputs, accuracy needs and constraints, written down and agreed." },
  { title: "Plan the solution", text: "The simplest suitable approach, data plan, architecture and acceptance criteria." },
  { title: "Develop the software", text: "The model and everything around it: interfaces, logic, admin tools and logging." },
  { title: "Integrate existing systems", text: "Secure connections to ERP, CRM, databases and documents through their APIs." },
  { title: "Test the implementation", text: "Accuracy, permissions, failure handling and misuse, measured on real cases." },
];

export const AUTONOMY = {
  intro:
    "A useful way to plan integration is to decide how much the AI is allowed to do. Most projects start at the first or second level and move up only when the evidence supports it.",
  levels: [
    {
      level: "Level 1",
      title: "Read and inform",
      text: "AI reads data from your systems and produces answers, summaries or forecasts. Nothing is written back.",
      techniques: ["APIs or read-only views", "RAG over approved documents", "Permission checks per user"],
    },
    {
      level: "Level 2",
      title: "Suggest and approve",
      text: "AI prepares updates, drafts or classifications; a person approves before anything changes in the system of record.",
      techniques: ["Middleware to map and validate data", "Approval queues", "Audit log of every decision"],
    },
    {
      level: "Level 3",
      title: "Act within limits",
      text: "AI completes routine actions automatically under agreed rules, with exceptions and high-value cases routed to people.",
      techniques: ["Business-rule validation", "Restricted, scoped permissions", "Monitoring, alerts and rollback"],
    },
  ],
  after:
    "Whichever level you choose, we monitor quality, errors and cost after launch. Our [AI integration planning guide](/resources/guides/ai-integration-planning-guide) covers these patterns in more depth.",
};

export const STEPS = [
  {
    title: "Business discovery",
    rows: [
      { label: "Focus", text: "The process, people, systems and a measurable objective." },
      { label: "Leaves you with", text: "An agreed problem statement and baseline." },
    ],
    risk: "Building before agreeing what success means",
  },
  {
    title: "Requirements and feasibility",
    rows: [
      { label: "Focus", text: "Detailed requirements and a test on a sample of real data." },
      { label: "Leaves you with", text: "Evidence to proceed, change direction or stop." },
    ],
    risk: "Paying to learn late that the data falls short",
  },
  {
    title: "Data readiness and architecture",
    rows: [
      { label: "Focus", text: "Data quality, access, the AI approach, autonomy level, integration and security." },
      { label: "Leaves you with", text: "An architecture and acceptance criteria." },
    ],
    risk: "Giving AI more autonomy than the evidence supports",
  },
  {
    title: "AI development and integration",
    rows: [
      { label: "Focus", text: "Sprint-based build, connected to your systems, demonstrated regularly." },
      { label: "Leaves you with", text: "Working software you can try throughout." },
    ],
    risk: "Long gaps with nothing to review",
  },
  {
    title: "Testing and evaluation",
    rows: [
      { label: "Focus", text: "Accuracy on real cases, permissions, failure handling and misuse." },
      { label: "Leaves you with", text: "Measured results against the agreed criteria." },
    ],
    risk: "Trusting a demo instead of evidence",
  },
  {
    title: "Deployment and ongoing improvement",
    rows: [
      { label: "Focus", text: "Staged rollout, user training, monitoring and planned improvements." },
      { label: "Leaves you with", text: "A supported system that adapts as you change." },
    ],
    risk: "Unnoticed decline in quality",
  },
];

export const WHY = [
  { title: "Evidence before scale", text: "Feasibility checks and pilots measured against a baseline before wider rollout." },
  { title: "Engineering depth", text: "We build complete applications, not just prompts or models: interfaces, integrations and admin tools." },
  { title: "Controlled autonomy", text: "AI is given only the access and authority the task needs, with approval steps where it matters." },
  { title: "Fits your systems", text: "Integration with ERP, CRM, databases and document stores is planned from the first week." },
  { title: "Straight answers", text: "When an existing product or a simple rule will do, we tell you." },
  { title: "Support after launch", text: "Monitoring, maintenance and improvement as data and processes change." },
];

export const REMOTE = {
  intro:
    "ClickMasters has no Newcastle office. Our team supports organisations in Newcastle upon Tyne, Gateshead and the wider North East remotely, in the same way as clients across the rest of the UK.",
  points: [
    { title: "Video-based workshops", text: "Discovery and design sessions online with the people who run the process." },
    { title: "Visible progress", text: "A shared project board and regular demonstrations of working software." },
    { title: "Secure data handling", text: "Access-controlled data sharing limited to what each task requires." },
    { title: "Engineers you can reach", text: "Direct contact with the people building your solution." },
  ],
};

export const FAQS = [
  { q: "Is ClickMasters based in Newcastle?", a: ["No. ClickMasters has no Newcastle office. We support Newcastle and North East organisations remotely, as we do across the UK, with online workshops, a shared project board and regular demonstrations."] },
  { q: "What AI development services can Newcastle businesses use?", a: ["Custom AI development, AI strategy consulting, AI automation, AI integration, AI agents, generative AI, machine learning and ERP or CRM integration. Our [AI development services](/services/aiservices/ai-development) page summarises them."] },
  { q: "What is a RAG knowledge assistant?", a: ["Retrieval-augmented generation (RAG) lets an AI assistant answer questions using your own approved documents, showing the source for each answer. It suits policies, procedures and technical documentation. See our [RAG development service](/services/aiservices/rag-development)."] },
  { q: "Can AI agents be trusted with business workflows?", a: ["They can handle well-defined tasks when their permissions are restricted, their actions are logged and people approve anything sensitive. We usually start agents in a read-only or approval-based mode. See our [AI agent development service](/services/aiservices/ai-agent-development)."] },
  { q: "How can AI help energy and offshore renewables businesses?", a: ["Common uses include predictive maintenance, analysis of asset and operational data, forecasting support and processing technical documents such as inspection reports. Engineers remain responsible for operational and safety decisions."] },
  { q: "Can AI be used safely in healthcare and life sciences?", a: ["For administration, document organisation, knowledge management and reporting, yes, with strong safeguards. Health data is special category data under UK data protection law, and AI should not make independent clinical decisions."] },
  { q: "Can AI connect to our ERP or CRM?", a: ["Usually, through APIs, middleware or a controlled connector. The ERP or CRM remains the system of record, and AI typically starts by suggesting changes for people to approve. See our [ERP and CRM integration services](/services/enterprise-cloud/erp-crm-development)."] },
  { q: "How do we decide whether an AI project is worth doing?", a: ["Check that the problem is measurable, that suitable data exists and can be accessed, that the systems can be integrated and that running costs make sense. A small test on real data answers most of these. The [AI project evaluation checklist](/resources/templates/ai-project-evaluation-checklist) helps."] },
  { q: "How does a Newcastle organisation get started?", a: ["Contact us through our [contact page](/contact), by phone or by email with a short description of the problem, the systems involved and your timescale. We will recommend a first step, such as a discovery call, a feasibility check or an [AI strategy session](/services/aiservices/ai-consulting-strategy)."] },
];
