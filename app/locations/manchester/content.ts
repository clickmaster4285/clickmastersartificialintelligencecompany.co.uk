/*
 * /locations/manchester content (14 Dec 2026, from the owner's "Manchester AI Development
 * Location Page" brief; report: seo-reports/location-manchester-2026-12-14.md).
 *
 * Accuracy rules: ClickMasters delivers remotely. No Manchester office, address, staff,
 * clients, partnerships, projects, awards or testimonials are claimed, and there is no
 * LocalBusiness or city schema. Manchester-specific material is limited to verifiable context
 * (sector mix described qualitatively, MediaCityUK, the University of Manchester's advanced
 * materials research, the national Made Smarter programme for SME manufacturers) and is not
 * presented as ClickMasters' work. Distinct from /locations/london: manufacturing and
 * integration focus, a dedicated systems-integration section and a labelled hypothetical example.
 */

export const PATH = "/locations/manchester";

export const SEO = {
  title: "AI Development Company in Manchester",
  description:
    "AI development for Manchester businesses, delivered remotely: custom AI, automation, machine learning and integration with ERP, CRM and production systems.",
};

export const CRUMBS = [
  { name: "Locations", path: "/locations" },
  { name: "Manchester", path: PATH },
];

export const MADE_SMARTER = "https://www.madesmarter.uk/";
export const GRAPHENE = "https://www.graphene.manchester.ac.uk/";
export const MEDIACITY = "https://www.mediacityuk.co.uk/";

export const HERO = {
  eyebrow: "Manchester · delivered remotely",
  title: "AI Development Company",
  titleAccent: "in Manchester",
  lead:
    "ClickMasters helps businesses in Manchester and across Greater Manchester plan and build AI that works with the systems they already run: production and maintenance data, ERP and CRM platforms, document workflows and customer channels. We deliver remotely across the UK, so you work directly with the engineers building your solution, with regular reviews of their progress.",
  audience:
    "For Manchester business owners, operations and engineering leads, CTOs and finance teams looking for practical AI with measurable results.",
};

export const SERVICES = [
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development", text: "AI applications designed around your own processes and data, built to agreed acceptance criteria." },
  { title: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy", text: "Find the use cases worth pursuing, check data readiness and set a realistic roadmap." },
  { title: "AI automation", href: "/services/ai-services/ai-automation", text: "Reduce manual handling in orders, invoices, scheduling and reporting, with exceptions routed to people." },
  { title: "AI integration", href: "/services/ai-services/ai-development", text: "Add AI capabilities to the applications your teams already use, as part of our AI development services." },
  { title: "AI agent development", href: "/services/ai-services/ai-agent-development", text: "Agents that complete multi-step tasks across systems, limited to approved actions." },
  { title: "Generative AI development", href: "/services/ai-services/generative-ai-development", text: "Drafting, summarising and question answering over your manuals, policies and records." },
  { title: "Machine learning", href: "/services/ai-services/machine-learning", text: "Models for forecasting, anomaly detection and predictive maintenance on your operational data." },
  { title: "ERP and CRM integration", href: "/services/enterprise-cloud/erp-crm-development", text: "Dependable integration between ERP, CRM and production systems, so AI has clean data to work with." },
];

/** Sector context: illustrative challenges and AI opportunities, not completed projects. */
export const SECTORS = [
  {
    title: "Technology and software",
    href: "/industries/enterprise-saas",
    challenge: "Software and digital businesses, including the media and digital cluster around MediaCityUK in Salford, competing to ship AI features.",
    ai: "In-product AI features, support automation and internal tooling, evaluated before release.",
  },
  {
    title: "Advanced manufacturing and engineering",
    href: "/industries/manufacturing",
    challenge: "Unplanned downtime, quality variation and paperwork across production, maintenance and suppliers.",
    ai: "Predictive maintenance, quality anomaly detection and supplier document processing.",
  },
  {
    title: "Financial and professional services",
    href: "/industries/finance",
    challenge: "Document-heavy work in accountancy, legal and financial firms, with strict accuracy expectations.",
    ai: "Document extraction, review support and enquiry triage, with professionals signing off outputs.",
  },
  {
    title: "Healthcare and life sciences",
    href: "/industries/healthcare",
    challenge: "Administrative load, complex records and sensitive personal data.",
    ai: "Administrative automation and knowledge assistants, keeping clinical and scientific judgement with people.",
  },
  {
    title: "Retail and e-commerce",
    href: "/industries/ecommerce",
    challenge: "Online retailers managing large catalogues, returns and seasonal demand.",
    ai: "Demand forecasting, product data enrichment and customer service drafting.",
  },
  {
    title: "Logistics and supply chain",
    href: "/industries/logistics",
    challenge: "Warehousing and distribution operations handling bookings, documents and changing schedules.",
    ai: "Booking and document automation, exception alerts and forecasting for capacity planning.",
  },
  {
    title: "Education and training",
    href: "/industries/edtech",
    challenge: "Colleges, universities and training providers with high enquiry volumes and large bodies of policy and course content.",
    ai: "Enquiry routing and knowledge assistants over approved content, with staff oversight.",
  },
];

export const CONTEXT = [
  {
    title: "Manufacturing support",
    text: "Made Smarter is a national programme that helps SME manufacturers adopt digital technologies. If you are a manufacturer, it is worth checking what support may be available before scoping an AI project.",
    link: { label: "Made Smarter", href: MADE_SMARTER },
  },
  {
    title: "Materials and engineering research",
    text: "The University of Manchester's research in advanced materials, including the National Graphene Institute, is part of the city's engineering landscape and a reminder that many local firms hold specialised technical data.",
    link: { label: "Graphene at Manchester", href: GRAPHENE },
  },
  {
    title: "Digital and media cluster",
    text: "MediaCityUK in Salford brings together media and digital organisations, many of which handle large content libraries where search, tagging and summarisation can help.",
    link: { label: "MediaCityUK", href: MEDIACITY },
  },
];

export const APPLICATIONS = [
  {
    title: "Predictive maintenance and equipment monitoring",
    text: "Sensor readings and maintenance history are used to flag equipment that is likely to need attention, so work can be planned rather than reactive.",
    note: "Needs reliable sensor data and a record of past failures; engineers decide what action to take.",
  },
  {
    title: "AI-assisted document processing",
    text: "Purchase orders, delivery notes, certificates and invoices are read and key fields extracted into draft records.",
    note: "A person verifies drafts before posting; unusual documents go to an exceptions queue.",
  },
  {
    title: "Internal knowledge assistants",
    text: "Staff ask questions of approved manuals, procedures and policies and get answers with the source shown.",
    note: "Content must be current and permissions respected; answers are a starting point, not an authority.",
  },
  {
    title: "Customer enquiry automation",
    text: "Incoming enquiries are classified, prioritised and routed, with draft replies prepared for agents.",
    note: "Agents send replies; complaints and sensitive cases always go to a person.",
  },
  {
    title: "Business reporting and data analysis",
    text: "Managers ask questions of approved data and get summaries and charts with links to the underlying figures.",
    note: "Numbers come from controlled queries, not the model's memory; results are checked before use.",
  },
  {
    title: "Workflow automation across applications",
    text: "Hand-offs between systems and teams, such as order to production to dispatch, run with fewer manual steps.",
    note: "Rules decide what runs unattended; exceptions are queued for people to resolve.",
  },
];

export const EXAMPLE = {
  title: "Hypothetical example: predictive maintenance at a Greater Manchester engineering firm",
  intro: "This is an example scenario, not a ClickMasters client or a measured result.",
  points: [
    "A precision engineering business wants fewer unplanned stoppages on its CNC machines. Machine data is already logged, and maintenance history sits in its ERP.",
    "Discovery confirms which machines have enough history, and a feasibility check on past data shows whether failures can be anticipated at all.",
    "A model flags machines with unusual patterns. Alerts appear in the maintenance team's existing tools, with the readings that triggered them.",
    "Engineers decide what to do; their feedback is recorded and used to improve the model. Results are compared against the downtime baseline agreed at the start.",
  ],
};

export const INTEGRATION = {
  intro:
    "Most of the value of AI comes from connecting it to the systems where work already happens. We keep those systems as the record of truth and choose the simplest integration approach that meets the need.",
  approaches: [
    { title: "APIs", text: "Direct, permission-scoped calls to your ERP, CRM or other application to read data and write approved results back." },
    { title: "Middleware", text: "An integration layer that coordinates several systems, transforms data and handles retries, logging and errors in one place." },
    { title: "Events", text: "Systems publish events such as \"order received\" or \"machine alarm\", and AI services react without slowing the source system." },
    { title: "Retrieval (RAG)", text: "AI answers questions from approved documents and records, retrieving only what each user is allowed to see." },
    { title: "Custom connectors", text: "For older or heavily customised systems without suitable APIs, a controlled connector or read-only data view." },
  ],
  after:
    "Our [AI integration planning guide](/resources/guides/ai-integration-planning-guide) explains these approaches in detail, and our article on [AI integration with ERP, CRM and existing software](/resources/blog/ai-integration-for-businesses-erp-crm) covers the wider picture. For the data flows between systems themselves, see our [ERP and CRM integration services](/services/enterprise-cloud/erp-crm-development).",
};

export const STEPS = [
  {
    title: "Business discovery",
    rows: [
      { label: "Focus", text: "The process, the people, the current systems and a measurable objective with a baseline." },
      { label: "Output", text: "A problem statement everyone agrees on." },
    ],
    risk: "Starting from technology instead of the problem",
  },
  {
    title: "Requirements and feasibility",
    rows: [
      { label: "Focus", text: "What the solution must do, how well, and whether the data can support it, tested on real samples." },
      { label: "Output", text: "Requirements and a clear go or no-go view." },
    ],
    risk: "Committing budget to an idea the data cannot support",
  },
  {
    title: "Data and architecture planning",
    rows: [
      { label: "Focus", text: "Data preparation, the AI approach, integration design, security and acceptance criteria." },
      { label: "Output", text: "A solution design and data plan." },
    ],
    risk: "Expensive changes discovered late",
  },
  {
    title: "AI development and integration",
    rows: [
      { label: "Focus", text: "Sprint-based build, connected to your systems, reviewed with you regularly." },
      { label: "Output", text: "Working software at every sprint review." },
    ],
    risk: "No visibility until the end",
  },
  {
    title: "Testing and evaluation",
    rows: [
      { label: "Focus", text: "Quality on real past cases, plus permission, failure and misuse tests." },
      { label: "Output", text: "Evidence against the agreed criteria." },
    ],
    risk: "Launching on impressions",
  },
  {
    title: "Deployment and improvement",
    rows: [
      { label: "Focus", text: "Staged rollout, training, monitoring and ongoing improvements." },
      { label: "Output", text: "A supported system that keeps getting better." },
    ],
    risk: "Silent decline in quality after launch",
  },
];

export const WHY = [
  { title: "Requirements-led", text: "We start from your process, objectives and constraints, and agree acceptance criteria before building." },
  { title: "The right type of AI", text: "We choose between existing models, retrieval, fine-tuning and classic machine learning on evidence, and say so when an off-the-shelf tool is the better choice." },
  { title: "Practical integration", text: "AI connected to your ERP, CRM and operational systems through their APIs, with validation, logging and error handling." },
  { title: "Controls by design", text: "Permissions, audit trails, human review and fallbacks are part of the build." },
  { title: "Open, remote delivery", text: "A shared project board, regular sprint reviews and direct contact with the engineers on your project." },
  { title: "Support after launch", text: "Monitoring, updates and improvements as your data and processes change." },
];

export const FAQS = [
  { q: "Can ClickMasters provide AI development services to Manchester businesses remotely?", a: ["Yes. We work with businesses in Manchester and across Greater Manchester remotely, as we do across the UK, using video calls, a shared project board and regular sprint reviews. We do not have a Manchester office; if an in-person workshop would genuinely help, we discuss it as part of the plan."] },
  { q: "What AI solutions can businesses implement?", a: ["Common starting points include document processing, enquiry classification and routing, internal knowledge assistants, reporting over approved data, workflow automation, forecasting and predictive maintenance. The right choice depends on your processes, data and objectives."] },
  { q: "Can AI be integrated into existing manufacturing systems?", a: ["Often, yes. AI can use data from machine logs, maintenance systems and your ERP, provided it can be accessed reliably through APIs, exports or a controlled read-only view. We assess each system first, and alerts or suggestions are returned to the tools your teams already use."] },
  { q: "Can AI automate business workflows?", a: ["Yes, for well-defined, repetitive steps such as data entry, document handling and routing. Rules decide what can run unattended, and exceptions or sensitive decisions are passed to people. See our [AI automation services](/services/ai-services/ai-automation)."] },
  { q: "Is custom AI development suitable for small and medium-sized businesses?", a: ["It can be, when the problem is specific and valuable enough. Many SMEs start with an existing tool or a small, focused integration and only build custom software where it clearly pays off. Our [custom AI development planning guide](/resources/guides/custom-ai-development-planning-guide) helps you decide."] },
  { q: "Can AI connect with ERP and CRM platforms?", a: ["Yes, usually through the platforms' APIs, an integration layer or a custom connector. The ERP and CRM stay the systems of record, and AI starts by suggesting updates for people to confirm."] },
  { q: "What information is needed to start an AI project?", a: ["A short description of the problem and who it affects, the systems and data involved, how you measure the process today, any constraints such as deadlines or data protection requirements, and who will own the solution. Our [AI project requirements template](/resources/templates/ai-project-requirements-template) is a useful starting point."] },
  { q: "How can a Manchester business discuss an AI development project?", a: ["Contact us through our [contact page](/contact), by phone or by email with a brief outline. We will suggest a practical next step, such as a discovery call, a feasibility check on sample data or an AI strategy session."] },
];
