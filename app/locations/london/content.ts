/*
 * /locations/london content (14 Dec 2026, from the owner's "London AI Development Location Page"
 * brief; report: seo-reports/location-london-2026-12-14.md).
 *
 * Accuracy rules: ClickMasters delivers remotely. No London office, address, staff, clients,
 * projects, awards or testimonials are claimed, and no LocalBusiness or city schema is used.
 * London-specific material is limited to verifiable context (the capital's sector mix,
 * UK-wide regulators many London firms answer to, TfL charging zones, the GLA's London
 * Datastore) and is written as context, not as claims about ClickMasters' work.
 * Capabilities are those already stated on the site (remote delivery, sprint reviews, UK GDPR
 * by design, UK cloud hosting where needed, integration layers, evaluation and monitoring).
 */

export const PATH = "/locations/london";

export const SEO = {
  title: "AI Development Company in London",
  description:
    "Custom AI development, automation and integration for London businesses, delivered remotely by ClickMasters: strategy, AI agents, ERP and CRM integration.",
};

export const CRUMBS = [
  { name: "Locations", path: "/locations" },
  { name: "London", path: PATH },
];

export const FCA_AI = "https://www.fca.org.uk/publication/corporate/ai-update.pdf";
export const FCA_DUTY = "https://www.fca.org.uk/firms/consumer-duty";
export const LONDON_DATASTORE = "https://data.london.gov.uk/";

export const HERO = {
  eyebrow: "London · delivered remotely",
  title: "AI Development Company",
  titleAccent: "in London",
  lead:
    "ClickMasters helps London businesses explore, plan and build practical AI: custom AI applications, automation, AI agents and integration with the ERP, CRM and other systems you already run. We work remotely, with the same team and process we use across the UK, with direct access to the engineers building your solution and regular reviews of their progress.",
  audience:
    "For London business owners, CTOs, product and operations leaders who want AI that fits their workflows, data and compliance obligations.",
};

export const SERVICES = [
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development", text: "Bespoke AI applications built around your processes, data and systems, with acceptance criteria agreed before build." },
  { title: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy", text: "Prioritise use cases, check readiness and agree a roadmap before committing budget." },
  { title: "AI automation", href: "/services/ai-services/ai-automation", text: "Automate document handling, triage and data entry, with people reviewing the steps that matter." },
  { title: "AI integration", href: "/services/ai-services/ai-development", text: "Connect AI models to the software you already use, as part of our wider AI development services." },
  { title: "AI agent development", href: "/services/ai-services/ai-agent-development", text: "Agents that carry out multi-step tasks across your tools, within tight permissions and approval steps." },
  { title: "Generative AI development", href: "/services/ai-services/generative-ai-development", text: "Drafting, summarisation and assistants grounded in your own content and rules." },
  { title: "Machine learning", href: "/services/ai-services/machine-learning", text: "Forecasting, scoring and classification models trained on your structured data." },
  { title: "ERP and CRM integration", href: "/services/enterprise-cloud/erp-crm-development", text: "Reliable data flows between your ERP, CRM and other systems, the foundation most AI projects depend on." },
];

/** Sector context: illustrative challenges and AI applications, not completed projects. */
export const SECTORS = [
  {
    title: "Financial and professional services",
    href: "/industries/finance",
    challenge: "High volumes of documents, client communications and checks, under close regulatory scrutiny.",
    ai: "Document review support, enquiry triage, reconciliation checks and drafting, with a person accountable for each outcome.",
  },
  {
    title: "Technology and SaaS",
    href: "/industries/enterprise-saas",
    challenge: "Product teams under pressure to add AI features without compromising customer data or reliability.",
    ai: "In-product search, summarisation and classification, with per-customer data isolation and evaluation before release.",
  },
  {
    title: "Retail and e-commerce",
    href: "/industries/ecommerce",
    challenge: "Large catalogues, seasonal peaks and customer service queues.",
    ai: "Product data enrichment, demand forecasting and draft replies to customer enquiries.",
  },
  {
    title: "Healthcare",
    href: "/industries/healthcare",
    challenge: "Administrative load and sensitive patient information across many providers.",
    ai: "Administrative document processing and triage support, with clinical decisions left to clinicians.",
  },
  {
    title: "Property and real estate",
    href: "/industries/real-estate",
    challenge: "Fast-moving enquiries, viewings, tenancy paperwork and property data from many sources.",
    ai: "Enquiry qualification, document extraction and analysis that can draw on open data such as the London Datastore.",
  },
  {
    title: "Education",
    href: "/industries/edtech",
    challenge: "Admissions, student services and course content handled by stretched teams.",
    ai: "Knowledge assistants over approved policies, enquiry routing and content support, with staff oversight.",
  },
  {
    title: "Logistics and operations",
    href: "/industries/logistics",
    challenge: "Dense urban deliveries, tight time windows and London's road charging schemes.",
    ai: "Booking and document automation, and planning tools that factor in constraints such as the ULEZ and Congestion Charge.",
  },
];

export const USE_CASES = [
  {
    title: "Customer enquiry classification",
    text: "New enquiries from email, web forms or your CRM are classified by type, urgency and owner, and routed accordingly.",
    oversight: "Agents confirm or correct suggestions; complaints and vulnerable customers always go to a person.",
  },
  {
    title: "Internal knowledge assistants",
    text: "Staff ask questions and get answers drawn from approved policies, procedures and product information, with sources shown.",
    oversight: "Answers only use documents the user is allowed to see; outdated content must be kept out of the index.",
  },
  {
    title: "Document processing with human verification",
    text: "Invoices, contracts or application forms are read and key fields extracted into draft records.",
    oversight: "A person verifies each draft before it is posted; mismatches are flagged rather than guessed.",
  },
  {
    title: "AI-assisted business reporting",
    text: "Managers ask questions of approved data and receive summaries and charts, with links to the underlying figures.",
    oversight: "Figures come from controlled queries, not from the model's memory; reports are checked before circulation.",
  },
  {
    title: "Workflow automation",
    text: "Routine steps such as data entry, reminders and hand-offs between teams run automatically.",
    oversight: "Rules and thresholds decide what runs unattended; exceptions are queued for people.",
  },
  {
    title: "CRM and ERP data integration",
    text: "AI reads from and suggests updates to your CRM and ERP, so results land where work actually happens.",
    oversight: "Your systems stay the record of truth; writes go through their APIs, validation and permissions.",
  },
];

export const LIMITS =
  "AI outputs can be wrong, so every design starts with where errors would matter and who checks them. We enforce permissions in code before data reaches a model, log inputs and outputs for review, and build a fallback for when the AI service is unavailable. Projects involving personal data are designed with UK GDPR in mind, and can be hosted in UK cloud regions where data residency matters.";

export const STEPS = [
  {
    title: "Business discovery",
    rows: [
      { label: "What happens", text: "Video sessions to understand the problem, the people involved, current systems and what success looks like." },
      { label: "Output", text: "A clear problem statement and measurable objectives." },
    ],
    risk: "Solving the wrong problem",
  },
  {
    title: "Requirements and feasibility",
    rows: [
      { label: "What happens", text: "Functional and non-functional requirements, a look at real data samples, and an honest feasibility view." },
      { label: "Output", text: "Requirements, a go or no-go view, and the simplest approach that could work." },
    ],
    risk: "Building something the data cannot support",
  },
  {
    title: "Architecture and data assessment",
    rows: [
      { label: "What happens", text: "Choice of approach (existing models, retrieval, fine-tuning or classic ML), integration design and data checks." },
      { label: "Output", text: "Solution design, data plan and acceptance criteria." },
    ],
    risk: "Hard-to-change technical choices made late",
  },
  {
    title: "Development and integration",
    rows: [
      { label: "What happens", text: "Sprint-based build with a shared project board and regular reviews, integrated with your systems." },
      { label: "Output", text: "Working software you can review at every sprint." },
    ],
    risk: "Surprises at the end of the project",
  },
  {
    title: "Testing and evaluation",
    rows: [
      { label: "What happens", text: "Quality measured against real past cases, plus permission, failure and misuse testing." },
      { label: "Output", text: "Evidence the system meets the agreed criteria." },
    ],
    risk: "Launching on impressions rather than evidence",
  },
  {
    title: "Deployment and improvement",
    rows: [
      { label: "What happens", text: "Staged rollout to your chosen cloud or infrastructure, then monitoring, updates and improvements." },
      { label: "Output", text: "A supported system that improves with use." },
    ],
    risk: "Quality drifting unnoticed after launch",
  },
];

export const WHY = [
  { title: "Business problem first", text: "We start from your process and objectives, and will say when an existing tool would serve you better than custom development." },
  { title: "Integration with your systems", text: "We connect AI to your ERP, CRM and internal tools through their APIs, with validation, retries, logging and error handling." },
  { title: "Evidence before rollout", text: "Acceptance criteria are agreed up front and tested against real cases before anything goes live." },
  { title: "Controls built in", text: "Permissions, audit trails, human review and fallbacks are part of the design, not added afterwards." },
  { title: "Transparent remote delivery", text: "Sprint reviews, a shared project board and direct access to the engineers working on your project." },
  { title: "Support after launch", text: "Monitoring, updates and improvements once the system is in use, so it keeps working as your business changes." },
];

export const FAQS = [
  { q: "Can ClickMasters provide AI development services to London businesses remotely?", a: ["Yes. We deliver projects remotely across the UK, including London, using video calls, a shared project board and regular sprint reviews. We do not have a London office; when an in-person workshop would genuinely help, we discuss it as part of the project plan."] },
  { q: "What AI development services are available?", a: ["Custom AI development, AI strategy consulting, AI automation, AI integration, AI agent development, generative AI, machine learning and ERP or CRM integration. Each is described on its own service page, linked above."] },
  { q: "Can AI be integrated with existing ERP and CRM systems?", a: ["Usually, yes, provided the systems offer suitable APIs or another controlled way to read and write data. We assess each system first, keep it as the system of record, and start with AI suggesting changes for people to confirm. Our [AI integration planning guide](/resources/guides/ai-integration-planning-guide) explains the approach."] },
  { q: "How do businesses assess whether an AI project is feasible?", a: ["Define the problem and a measurable objective, check that the data exists and is good enough, confirm the systems can be connected, and test the core idea on real past cases before committing to a full build. Our [custom AI development planning guide](/resources/guides/custom-ai-development-planning-guide) sets out the steps."] },
  { q: "Can ClickMasters develop custom AI applications?", a: ["Yes. We build AI applications with their own interface, business rules, approval steps and audit trail where off-the-shelf tools do not fit. See our [custom AI development services](/services/ai-services/custom-ai-development)."] },
  { q: "What industries can benefit from AI solutions?", a: ["Any organisation that handles large volumes of documents, enquiries or data can benefit, including financial and professional services, technology, retail, healthcare, property, education and logistics. The right use case depends on your processes and data, not your sector alone."] },
  { q: "How is business data protected during AI development?", a: ["Access to your systems and data is agreed and limited to what the project needs. Permissions are enforced in code, inputs and outputs are logged securely, and AI providers' terms on data use and retention are reviewed. Projects are designed with UK GDPR in mind and can be hosted in UK cloud regions. Your own data protection obligations remain yours, so involve your data protection lead early."] },
  { q: "How can a London business start an AI development project?", a: ["Get in touch through our [contact page](/contact) with a short description of the problem, the systems and data involved, and any deadlines. We will suggest a next step, such as a discovery call, a feasibility check on sample data or an AI strategy session."] },
];
