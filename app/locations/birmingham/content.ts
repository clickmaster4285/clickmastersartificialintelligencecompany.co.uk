/*
 * /locations/birmingham content (14 Dec 2026, from the owner's "Birmingham AI Development
 * Location Page" brief; report: seo-reports/location-birmingham-2026-12-14.md).
 *
 * Accuracy rules: ClickMasters delivers remotely. No Birmingham office, address, staff, clients,
 * partnerships, projects, awards or testimonials are claimed, and there is no LocalBusiness or
 * city schema. West Midlands context is limited to verifiable facts (the region's automotive and
 * manufacturing base described qualitatively, the Manufacturing Technology Centre in Coventry,
 * WMG at the University of Warwick, Birmingham's Clean Air Zone) and is not presented as
 * ClickMasters' work. Distinct from London and Manchester: automotive, quality inspection and
 * supply-chain focus, a data-flow view of integration, and a different labelled example.
 */

export const PATH = "/locations/birmingham";

export const SEO = {
  title: "AI Development Company in Birmingham",
  description:
    "AI development for Birmingham and West Midlands businesses, delivered remotely: custom AI, automation, machine learning and ERP and CRM integration.",
};

export const CRUMBS = [
  { name: "Locations", path: "/locations" },
  { name: "Birmingham", path: PATH },
];

export const MTC = "https://www.the-mtc.org/";
export const WMG = "https://warwick.ac.uk/fac/sci/wmg/";
export const CAZ = "https://www.brumbreathes.co.uk/";

export const HERO = {
  eyebrow: "Birmingham · delivered remotely",
  title: "AI Development Company",
  titleAccent: "in Birmingham",
  lead:
    "ClickMasters works with businesses in Birmingham and the wider West Midlands to plan, build and integrate AI: from forecasting and quality inspection on the factory floor to document processing, customer support and reporting in the office. We deliver remotely across the UK, with requirements agreed up front and working software reviewed with you throughout.",
  audience:
    "For Birmingham business owners, operations and supply-chain managers, engineering leads and CTOs who want AI grounded in their own data and systems.",
};

export const SERVICES = [
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development", text: "AI software designed around your own workflows and data, with acceptance criteria agreed before build." },
  { title: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy", text: "Decide which use cases are worth funding, and in what order, before anything is built." },
  { title: "AI automation", href: "/services/ai-services/ai-automation", text: "Cut manual handling in order processing, scheduling, invoicing and reporting, with people handling exceptions." },
  { title: "AI integration", href: "/services/ai-services/ai-development", text: "Bring AI into the applications your teams already use, as part of our AI development services." },
  { title: "AI agent development", href: "/services/ai-services/ai-agent-development", text: "Agents that work through multi-step tasks across systems, restricted to approved actions." },
  { title: "Generative AI development", href: "/services/ai-services/generative-ai-development", text: "Drafting, summarising and answering questions from your specifications, procedures and records." },
  { title: "Machine learning", href: "/services/ai-services/machine-learning", text: "Forecasting, anomaly detection and classification models trained on your operational data." },
  { title: "ERP and CRM integration", href: "/services/enterprise-cloud/erp-crm-development", text: "Clean, reliable data flows between your ERP, CRM and shop-floor systems for AI to build on." },
];

/** Sector context: illustrative challenges and AI applications, not completed projects. */
export const SECTORS = [
  {
    title: "Manufacturing and engineering",
    href: "/industries/manufacturing",
    challenge: "Tight margins, machine downtime and quality issues that are expensive to catch late.",
    ai: "Predictive maintenance, visual inspection and production scheduling support.",
  },
  {
    title: "Automotive and mobility",
    challenge: "Suppliers working to demanding quality, traceability and delivery requirements from vehicle makers.",
    ai: "Defect detection, traceability document handling and demand forecasting for parts.",
  },
  {
    title: "Logistics and supply chain",
    href: "/industries/logistics",
    challenge: "A central location for national distribution, with heavy booking volumes and changing schedules.",
    ai: "Booking and document automation, demand forecasting and exception alerts.",
  },
  {
    title: "Financial and professional services",
    href: "/industries/finance",
    challenge: "Large regional teams in banking, insurance, accountancy and law processing documents at volume.",
    ai: "Document extraction, review support and enquiry triage, with professionals approving outputs.",
  },
  {
    title: "Healthcare and life sciences",
    href: "/industries/healthcare",
    challenge: "Administrative pressure across providers and research organisations handling sensitive data.",
    ai: "Administrative automation and knowledge assistants, with clinical and scientific decisions left to people.",
  },
  {
    title: "Retail and e-commerce",
    href: "/industries/ecommerce",
    challenge: "Retailers balancing stock across channels and handling high customer-service volumes.",
    ai: "Stock and demand forecasting, product data enrichment and draft replies for agents.",
  },
  {
    title: "Education and training",
    href: "/industries/edtech",
    challenge: "Universities, colleges and training providers fielding enquiries and managing large bodies of content.",
    ai: "Enquiry routing, knowledge assistants over approved policies and content support for staff.",
  },
];

export const CONTEXT = [
  {
    title: "Manufacturing innovation",
    text: "The Manufacturing Technology Centre in Coventry works with manufacturers on developing and adopting new production technologies, a useful reference point before scoping AI on the shop floor.",
    link: { label: "The MTC", href: MTC },
  },
  {
    title: "Automotive and manufacturing research",
    text: "WMG at the University of Warwick works with industry on manufacturing and automotive research, reflecting the depth of engineering expertise across the West Midlands.",
    link: { label: "WMG", href: WMG },
  },
  {
    title: "Clean Air Zone",
    text: "Birmingham's Clean Air Zone affects which vehicles can enter the city centre without a charge. Fleet planning and routing tools should treat it as a rule to apply, not something a model is expected to know.",
    link: { label: "Brum Breathes", href: CAZ },
  },
];

export const USE_CASES = [
  {
    title: "Predictive maintenance and equipment monitoring",
    text: "Machine readings and maintenance logs are used to flag equipment likely to need attention.",
    data: "Sensor or PLC data with history, and recorded failures.",
    href: "/services/ai-services/machine-learning",
  },
  {
    title: "Quality inspection and defect detection",
    text: "Cameras and computer vision models check parts or products and flag likely defects for an inspector.",
    data: "Labelled images of good and defective items, in consistent lighting.",
    href: "/services/ai-services/computer-vision-development",
  },
  {
    title: "Supply chain forecasting and operational reporting",
    text: "Demand, lead times and stock levels are forecast, and reports summarise what changed and why.",
    data: "Sales, orders and stock history from your ERP.",
    href: "/services/ai-services/predictive-analytics",
  },
  {
    title: "Document processing and data extraction",
    text: "Purchase orders, delivery notes, certificates of conformity and invoices are turned into draft records.",
    data: "Sample documents and the correct values from past records.",
    href: "/services/ai-services/ai-automation",
  },
  {
    title: "Customer support automation",
    text: "Enquiries are classified and routed, and agents receive draft replies based on order data and policies.",
    data: "Past enquiries with their categories, plus approved policy content.",
    href: "/services/ai-services/ai-automation",
  },
  {
    title: "AI-assisted business intelligence",
    text: "Managers ask questions of approved data in plain language and receive charts with links to the source figures.",
    data: "Curated, documented data views rather than raw tables.",
    href: "/services/ai-services/ai-development",
  },
  {
    title: "Internal knowledge assistants",
    text: "Staff find answers in specifications, work instructions and policies, with the source document shown.",
    data: "Current, approved documents with clear access permissions.",
    href: "/services/ai-services/rag-development",
  },
];

export const SUITABILITY =
  "Whether any of these suits your business depends on the data you hold, how easily your systems can be connected, and what level of accuracy the task really needs. We check those three things on real samples before recommending a build.";

export const EXAMPLE = {
  title: "Hypothetical example: visual defect detection at an automotive component supplier",
  intro: "This is an example scenario, not a ClickMasters client or a measured result.",
  points: [
    "A West Midlands supplier of machined parts wants to catch surface defects earlier than final inspection. Inspectors currently check a sample by eye.",
    "Feasibility starts with images: the team captures labelled photos of good and defective parts under consistent lighting, and tests whether a model can separate them reliably.",
    "In a pilot, the model flags suspect parts on one line. Inspectors review every flag, and their decisions are recorded to measure accuracy and improve the model.",
    "Results are compared with the defect and rework rates agreed at the start before any wider rollout. Inspectors keep the final say on every rejected part.",
  ],
};

export const INTEGRATION = {
  intro:
    "AI is most useful when it works inside the systems your teams already rely on: ERP, CRM, manufacturing execution or maintenance systems, databases and internal tools. A well-designed integration follows the same path every time:",
  flow: [
    { title: "Trigger", text: "A record changes, a document arrives or a user asks a question." },
    { title: "Permissions", text: "The integration checks what this user or service is allowed to access, before any data is retrieved." },
    { title: "Data and validation", text: "Only the data the task needs is fetched through APIs or middleware, then checked for completeness and format." },
    { title: "AI step", text: "The model classifies, extracts, forecasts or answers; for document questions, retrieval (RAG) supplies the approved sources." },
    { title: "Rules and approval", text: "Business rules check the output; anything sensitive or uncertain goes to a person to approve." },
    { title: "Write back and log", text: "Approved results return to the system of record through its API, with an audit trail." },
  ],
  after:
    "For a deeper look at integration patterns and architecture, see our [AI integration planning guide](/resources/guides/ai-integration-planning-guide). Where the connections between your ERP, CRM and other systems need work first, our [ERP and CRM integration services](/services/enterprise-cloud/erp-crm-development) handle that layer.",
};

export const STEPS = [
  {
    title: "Business discovery",
    rows: [
      { label: "We look at", text: "The process, the people involved, your systems and a measurable objective." },
      { label: "You receive", text: "A shared problem statement and baseline." },
    ],
    risk: "Choosing a solution before defining the problem",
  },
  {
    title: "Requirements and feasibility",
    rows: [
      { label: "We look at", text: "Functional and non-functional needs, and real data samples." },
      { label: "You receive", text: "Requirements and a go or no-go recommendation." },
    ],
    risk: "Funding an idea the data cannot support",
  },
  {
    title: "Data readiness and architecture",
    rows: [
      { label: "We look at", text: "Data quality and access, the AI approach, integration design and security." },
      { label: "You receive", text: "A solution design, data plan and acceptance criteria." },
    ],
    risk: "Costly redesign late in the project",
  },
  {
    title: "AI development and integration",
    rows: [
      { label: "We look at", text: "Sprint-based build, connected to your systems and reviewed with you." },
      { label: "You receive", text: "Working software at every sprint review." },
    ],
    risk: "No visibility until the end",
  },
  {
    title: "Testing and evaluation",
    rows: [
      { label: "We look at", text: "Accuracy on real past cases, permissions, failure handling and misuse." },
      { label: "You receive", text: "Evidence against the agreed criteria." },
    ],
    risk: "Going live on impressions",
  },
  {
    title: "Deployment and improvement",
    rows: [
      { label: "We look at", text: "Staged rollout, training, monitoring and regular improvements." },
      { label: "You receive", text: "A supported system that improves with use." },
    ],
    risk: "Quality drifting after launch",
  },
];

export const WHY = [
  { title: "Custom where it counts", text: "We build bespoke AI only where it adds value, and recommend existing tools when they already do the job." },
  { title: "Business-system integration", text: "AI connected to your ERP, CRM and operational systems through their APIs, with validation, logging and error handling." },
  { title: "Practical automation", text: "Automation designed around exceptions and approvals, so people stay in control of what matters." },
  { title: "Requirements-led delivery", text: "Agreed requirements and acceptance criteria, tested on real cases before rollout." },
  { title: "Transparent remote working", text: "A shared project board, regular sprint reviews and direct access to the engineers on your project." },
  { title: "Support after launch", text: "Monitoring, updates and improvements as your data and operations change." },
];

export const FAQS = [
  { q: "Can ClickMasters provide AI development services to Birmingham businesses remotely?", a: ["Yes. We work with businesses in Birmingham and across the West Midlands remotely, as we do throughout the UK, using video calls, a shared project board and regular sprint reviews. We do not have a Birmingham office; if an in-person workshop would genuinely help, we discuss it as part of the plan."] },
  { q: "How can AI support manufacturing businesses?", a: ["Common uses include predictive maintenance, visual quality inspection, demand and production forecasting, and automating documents such as purchase orders and certificates. The best starting point is usually a costly, well-measured problem where good data already exists."] },
  { q: "Can AI help with predictive maintenance?", a: ["It can, when you have machine data with enough history and a record of past failures or interventions. A feasibility check on that data shows whether failures can be anticipated reliably. Engineers should always decide what action to take. See our [machine learning services](/services/ai-services/machine-learning)."] },
  { q: "Can AI integrate with existing ERP systems?", a: ["Usually, yes, through the ERP's APIs, an integration layer or a controlled connector. The ERP stays the system of record, permissions are checked before data is used, and AI starts by suggesting changes for people to confirm."] },
  { q: "What is involved in developing a custom AI solution?", a: ["Discovery, requirements and a feasibility check on real data, then architecture, development and integration in sprints, followed by testing against agreed criteria, a staged rollout and ongoing monitoring. Our [custom AI development planning guide](/resources/guides/custom-ai-development-planning-guide) explains each step."] },
  { q: "Can AI automate logistics and supply chain workflows?", a: ["Many steps can be automated, such as reading booking requests and delivery documents, forecasting demand and flagging exceptions. Rules decide what runs automatically, and unusual or high-value cases go to people. See our [AI automation services](/services/ai-services/ai-automation)."] },
  { q: "How should a business assess its AI project requirements?", a: ["Define the problem and how you measure it today, list the users, inputs and outputs, identify the systems and data involved, set the accuracy the task needs, and decide where people must review results. Our [AI project requirements template](/resources/templates/ai-project-requirements-template) gives a structure."] },
  { q: "How can a Birmingham business get started with AI development?", a: ["Contact us through our [contact page](/contact), by phone or by email with a short outline of the problem, the systems and data involved and any deadlines. We will suggest a practical next step, such as a discovery call, a feasibility check on sample data or an [AI strategy session](/services/ai-services/ai-consulting-strategy)."] },
];
