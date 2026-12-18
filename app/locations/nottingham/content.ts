/*
 * /locations/nottingham content (14 Dec 2026, from the owner's "Create and SEO Optimise the
 * Nottingham AI Development Location Page" brief; report: seo-reports/location-nottingham-2026-12-14.md).
 *
 * Accuracy rules: ClickMasters delivers remotely. No Nottingham office, branch, address, staff,
 * clients, partnerships, projects, awards or testimonials are claimed, and there is no
 * LocalBusiness or city schema. Local context is paraphrased from Invest in Nottingham and the
 * University of Nottingham's "Working with business" pages (checked 14 Dec 2026). The D2N2 LEP site
 * named in the brief did not respond on 14 Dec 2026, so it is not linked. No statistics or company
 * names are repeated. Distinct from the other city pages: a "which service fits" situation table,
 * use cases with a suggested first pilot, an integration checklist and a product-data example.
 */

export const PATH = "/locations/nottingham";

export const SEO = {
  title: "AI Development Company in Nottingham",
  description:
    "AI development services for Nottingham and East Midlands businesses: custom AI, automation, AI agents and system integration, delivered remotely.",
};

export const CRUMBS = [
  { name: "Locations", path: "/locations" },
  { name: "Nottingham", path: PATH },
];

export const SOURCES = {
  invest: "https://www.investinnottingham.com/",
  lifeSciences: "https://www.investinnottingham.com/sectors/life-sciences",
  university: "https://www.nottingham.ac.uk/workingwithbusiness/",
};

export const IMAGES = {
  hero: {
    src: "/assets/industries/ecommerce/ecommerce-warehouse-aisle.webp", width: 1200, height: 800,
    alt: "Long warehouse aisle lined with tall shelving stacked with boxed stock",
    caption: "Stock, orders and product data: everyday material for practical AI.",
  },
  catalogue: {
    src: "/assets/industries/ecommerce/ecommerce-product-catalogue-clothing-rail.webp", width: 1200, height: 900,
    alt: "Rail of garments on white hangers, representing a product catalogue that needs consistent product data",
  },
};

export const HERO = {
  eyebrow: "Nottingham · East Midlands · remote UK delivery",
  title: "AI Development Company",
  titleAccent: "in Nottingham",
  lead:
    "ClickMasters provides AI development services to businesses in Nottingham and the wider East Midlands. We help you work out where AI is worth using, then build custom AI software, automations and agents that connect to the platforms you already run. Delivery is remote, with the same team serving clients across the UK.",
  audience:
    "For owners, operations managers, product teams and IT leads in Nottingham businesses, from life sciences and manufacturing to retail, logistics and professional services.",
};

export const INTRO = {
  heading: "AI development services for Nottingham and East Midlands businesses",
  text:
    "Good AI projects start with an ordinary business problem: a backlog of documents, a forecast nobody trusts, a support inbox that never empties. We begin there, check whether your data can support a solution and then build software that people actually use. That might be a small automation, a knowledge assistant or a machine learning model built into an existing platform.",
  facts: [
    { label: "Delivery", text: "Remote, across the UK" },
    { label: "Starting point", text: "Your process and data" },
    { label: "Typical first step", text: "A feasibility check" },
  ],
};

export const WHY_EXPLORING = {
  intro:
    "Nottingham's economy mixes research-led sectors with large consumer, logistics and service operations. That combination produces plenty of data and plenty of repetitive work, the two conditions where AI tends to help.",
  reasons: [
    { title: "Research meets industry", text: "With two universities and a health research base, local firms are used to turning new methods into products and services." },
    { title: "Consumer-facing scale", text: "Retail, ecommerce and service businesses handle large volumes of products, orders and customer contacts." },
    { title: "Central distribution role", text: "The East Midlands' position makes logistics and warehousing central to many supply chains." },
    { title: "Pressure on back-office teams", text: "Finance, business services and administrative teams face rising volumes without matching headcount." },
  ],
  context: [
    { text: "Invest in Nottingham highlights creative and digital, life sciences, advanced manufacturing, financial and business services, logistics, and food and drink among the city's sectors.", link: { label: "Invest in Nottingham", href: SOURCES.invest } },
    { text: "Its life sciences profile describes strengths in medical devices, biotechnology and healthcare, with links between industry, the universities and the NHS.", link: { label: "Nottingham life sciences", href: SOURCES.lifeSciences } },
    { text: "The University of Nottingham offers businesses routes to its research expertise, facilities and graduates.", link: { label: "University of Nottingham: working with business", href: SOURCES.university } },
  ],
};

/** Sector opportunities: illustrative, not completed projects. */
export const INDUSTRIES = [
  { title: "Life sciences, biotechnology and healthcare innovation", href: "/industries/healthcare", text: "Organising research documents, supporting regulatory paperwork and reducing administrative load." },
  { title: "Digital technology and software", href: "/industries/enterprise-saas", text: "Adding AI features, search and assistants to products and internal platforms." },
  { title: "Advanced manufacturing and engineering", href: "/industries/manufacturing", text: "Using machine and quality data for maintenance planning and production insight." },
  { title: "Financial and professional services", href: "/industries/finance", text: "Extracting data from documents, routing enquiries and preparing reports." },
  { title: "Retail, ecommerce and consumer brands", href: "/industries/ecommerce", text: "Consistent product information, faster customer support and better demand signals." },
  { title: "Logistics and supply chain", href: "/industries/logistics", text: "Order, inventory and exception workflows connected across warehouse and transport systems." },
  { title: "Education and research", href: "/industries/edtech", text: "Knowledge search across large document collections and help with administrative processes." },
  { title: "Creative and technology-led businesses", text: "Content workflows, asset tagging and client-facing tools built on generative AI." },
];

/** Use cases with a suggested first pilot. */
export const USE_CASES = [
  {
    sector: "Life sciences and healthcare",
    items: ["Research document processing", "Knowledge management assistants", "Administrative workflow automation", "Data organisation and reporting"],
    pilot: "A search assistant over approved internal documents, with every answer citing its source.",
    caution: "AI supports administration and research preparation; qualified staff make every clinical or scientific judgement.",
  },
  {
    sector: "Digital technology and software",
    items: ["Custom AI features in business applications", "RAG-powered knowledge assistants", "AI agents for repetitive workflows", "AI integration with existing platforms"],
    pilot: "One AI feature behind a flag for a small group of users, measured against agreed criteria.",
    caution: "Agents receive only the permissions their task needs, and their actions are logged.",
  },
  {
    sector: "Manufacturing and engineering",
    items: ["Predictive maintenance", "Production data analysis", "Quality inspection support", "Inventory and operational forecasting"],
    pilot: "Anomaly alerts on one production line, reviewed by the maintenance team for a few weeks.",
    caution: "Engineers confirm findings before parts are rejected or maintenance is scheduled.",
  },
  {
    sector: "Finance and professional services",
    items: ["Document extraction and classification", "Customer enquiry automation", "Internal knowledge search", "Reporting and workflow automation"],
    pilot: "Extraction from one document type, with low-confidence fields routed for review.",
    caution: "Professionals check anything that affects a client, a payment or a regulated decision.",
  },
  {
    sector: "Retail, ecommerce and logistics",
    items: ["Product information management", "Customer support automation", "Demand forecasting support", "Order and inventory workflow integration"],
    pilot: "Drafting missing product attributes for one category, approved before publishing.",
    caution: "Forecasts inform buying and planning decisions; they do not place orders on their own.",
  },
];

export const EXAMPLE = {
  title: "Hypothetical example: enriching product data for an online retailer",
  intro: "This is an example scenario, not a ClickMasters client or a measured result.",
  points: [
    "A consumer brand selling online has thousands of products with incomplete attributes and inconsistent descriptions, which hurts search and filtering on its own site.",
    "A feasibility check on one category tests whether AI can draft attributes and descriptions from supplier sheets and existing images to the brand's style guide.",
    "Drafts appear in the product information system as suggestions. A merchandiser approves, edits or rejects each one, and nothing is published automatically.",
    "Approval rates and editing time are tracked. The category list is widened only if the quality holds up, and supplier facts such as materials and sizes are never invented by the model.",
  ],
};

export const SERVICES = [
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development", text: "Bespoke AI software for problems that off-the-shelf tools do not cover." },
  { title: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy", text: "Assess opportunities and readiness, then agree a realistic roadmap." },
  { title: "AI automation", href: "/services/ai-services/ai-automation", text: "Remove repetitive steps from document, enquiry and data-entry work." },
  { title: "AI integration", href: "/services/ai-services/ai-development", text: "Connect AI to the applications you run, as part of our AI development services." },
  { title: "AI agents development", href: "/services/ai-services/ai-agent-development", text: "Agents that handle multi-step tasks with restricted, logged permissions." },
  { title: "Generative AI development", href: "/services/ai-services/generative-ai-development", text: "Drafting, summarising and question answering from your own content." },
  { title: "Machine learning solutions", href: "/services/ai-services/machine-learning", text: "Forecasting, classification and anomaly detection from historical data." },
  { title: "ERP and CRM AI integration", href: "/services/enterprise-cloud/erp-crm-development", text: "Reliable ERP and CRM data and workflows for AI to build on." },
];

/** "Which service fits" situations. */
export const FIT = {
  headers: ["If you…", "Start with", "Why"],
  rows: [
    ["have many ideas and no clear priority", "AI strategy consulting", "Ranks options by value, feasibility and data readiness."],
    ["know the problem and have suitable data", "Custom AI development", "Moves straight to a scoped build with acceptance criteria."],
    ["lose hours to copying, checking and routing", "AI automation", "Targets the repetitive steps with exception handling."],
    ["want answers from your own documents", "Generative AI (RAG)", "Grounds answers in approved content with citations."],
    ["need forecasts or anomaly alerts", "Machine learning", "Learns patterns from your historical data."],
    ["have unreliable data between ERP and CRM", "ERP and CRM integration", "Fixes the data flow that AI will depend on."],
  ],
};

export const HOW_WE_HELP = [
  { title: "Assess", text: "Clarify the requirement, users, data and constraints." },
  { title: "Plan", text: "Choose the approach and agree architecture and success criteria." },
  { title: "Develop", text: "Build the model, interfaces and supporting software." },
  { title: "Integrate", text: "Connect securely to your existing systems." },
  { title: "Test", text: "Evaluate on real cases before anyone depends on it." },
];

export const INTEGRATION = {
  intro:
    "AI rarely works in isolation. To be useful it has to read from and sometimes write to the systems where your work already happens, so integration is planned from the first week rather than bolted on at the end.",
  systems: ["ERP", "CRM", "Ecommerce platforms", "Product information systems", "Warehouse and order systems", "Document stores", "Databases", "Business intelligence tools"],
  checklist: [
    { title: "Access", text: "Which data the AI may read, through which API or connector, and under whose permissions." },
    { title: "Write-back", text: "Whether AI only suggests, or updates records after approval, and how errors are caught." },
    { title: "Validation", text: "Checks on inputs and outputs against business rules before anything reaches a core system." },
    { title: "Security", text: "Encryption, role-based access and data minimisation, in line with UK GDPR." },
    { title: "Auditability", text: "Logs of what the AI saw, produced and who approved it." },
    { title: "Operations", text: "Monitoring of accuracy, latency and cost, with an owner for each alert." },
  ],
  after:
    "For a fuller walkthrough of these decisions, read our [AI integration planning guide](/resources/guides/ai-integration-planning-guide).",
};

export const STEPS = [
  {
    title: "Business discovery",
    rows: [
      { label: "We look at", text: "The workflow, the people involved, current systems and the outcome you want." },
      { label: "You receive", text: "A short problem statement with a baseline measure." },
    ],
    risk: "Solving the wrong problem well",
  },
  {
    title: "Requirements and feasibility",
    rows: [
      { label: "We look at", text: "Detailed requirements and how a first approach performs on your sample data." },
      { label: "You receive", text: "A clear recommendation to proceed, adjust or stop." },
    ],
    risk: "Committing budget before the data is proven",
  },
  {
    title: "Data readiness and architecture",
    rows: [
      { label: "We look at", text: "Data quality, access routes, model choice, integration and security." },
      { label: "You receive", text: "An architecture outline and acceptance tests." },
    ],
    risk: "A design that ignores existing systems",
  },
  {
    title: "AI development and integration",
    rows: [
      { label: "We look at", text: "Iterative build with frequent demonstrations, connected to your systems." },
      { label: "You receive", text: "Working increments you can try and comment on." },
    ],
    risk: "Late surprises at hand-over",
  },
  {
    title: "Testing and evaluation",
    rows: [
      { label: "We look at", text: "Accuracy, edge cases, permissions, failure modes and misuse." },
      { label: "You receive", text: "Test results measured against the acceptance criteria." },
    ],
    risk: "Launching on the strength of a prototype",
  },
  {
    title: "Deployment and ongoing improvement",
    rows: [
      { label: "We look at", text: "Phased rollout, training, monitoring and an improvement backlog." },
      { label: "You receive", text: "A live, supported system with clear ownership." },
    ],
    risk: "Performance slipping without anyone noticing",
  },
];

export const WHY = [
  { title: "Problem first", text: "We start with the business outcome and only then choose the technology." },
  { title: "Proof on your data", text: "Feasibility is tested on real samples before significant spend." },
  { title: "Full-stack delivery", text: "Models, interfaces, integrations and admin tools from one team." },
  { title: "Responsible by design", text: "Human approval, access controls and audit logs where outputs matter." },
  { title: "No overbuilding", text: "If a simpler tool or rule is enough, we recommend it." },
  { title: "Long-term support", text: "Monitoring and improvement after launch, not just a hand-over." },
];

export const REMOTE = {
  intro:
    "ClickMasters does not have an office in Nottingham. We support Nottingham and East Midlands businesses remotely, in the same way as for organisations elsewhere in the UK. If an in-person workshop would genuinely help, we will discuss it with you.",
  points: [
    { title: "Online discovery", text: "Workshops by video with the people who know the process best." },
    { title: "Regular reviews", text: "Working software shown at agreed intervals, with a shared backlog." },
    { title: "Controlled data access", text: "Data shared securely and limited to what each task needs." },
    { title: "Direct communication", text: "You talk to the engineers doing the work." },
  ],
};

export const FAQS = [
  { q: "Does ClickMasters have an office in Nottingham?", a: ["No. We are not based in Nottingham. Our team works with Nottingham and East Midlands businesses remotely, using video workshops, shared project tools and scheduled demonstrations."] },
  { q: "Which AI services do you offer to Nottingham businesses?", a: ["Strategy consulting, custom AI development, automation, AI integration, AI agents, generative AI, machine learning and ERP or CRM integration. An overview is on our [AI development services](/services/ai-services/ai-development) page."] },
  { q: "Where should a business start with AI?", a: ["With one well-defined problem that has a measurable outcome and accessible data. A short feasibility check on sample data shows whether it is worth building. Our [AI project evaluation checklist](/resources/templates/ai-project-evaluation-checklist) helps you prepare."] },
  { q: "Can AI help retail and ecommerce businesses?", a: ["Possible uses include drafting product information, triaging customer support, supporting demand forecasts and connecting order and inventory workflows. Outputs that customers see are usually approved by staff first."] },
  { q: "How is AI used in logistics and supply chains?", a: ["Typically for forecasting support, exception handling, document processing and linking warehouse, order and transport systems. People keep control of commitments to customers and suppliers."] },
  { q: "Is AI suitable for life sciences and healthcare organisations?", a: ["For document processing, knowledge management, administration and reporting, it can be, provided health and research data is protected under UK GDPR. AI should not make independent clinical decisions."] },
  { q: "Will AI work with our existing ERP, CRM or ecommerce platform?", a: ["In most cases, through APIs, middleware or connectors. We agree what AI can read, whether it can write back and which approvals apply. See our [ERP and CRM integration services](/services/enterprise-cloud/erp-crm-development)."] },
  { q: "Should we build custom AI or use an existing tool?", a: ["If an existing product meets your needs, use it. Custom AI makes sense when your process, data or integration needs are specific. Our article on [custom AI software versus off-the-shelf tools](/resources/blog/custom-ai-software-vs-off-the-shelf-ai-tools) sets out the trade-offs."] },
  { q: "How do we arrange a consultation?", a: ["Use our [contact page](/contact), call or email us with a brief outline of the problem and the systems involved. We will suggest a first step such as a discovery call or a [strategy session](/services/ai-services/ai-consulting-strategy)."] },
];
