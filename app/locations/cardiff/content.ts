/*
 * /locations/cardiff content (14 Dec 2026, from the owner's "Create and SEO Optimise the Cardiff
 * AI Development Location Page" brief; report: seo-reports/location-cardiff-2026-12-14.md).
 *
 * Accuracy rules: ClickMasters delivers remotely. No Cardiff office, branch, address, staff,
 * clients, partnerships, projects, awards or testimonials are claimed, and there is no
 * LocalBusiness or city schema. Local context is paraphrased from the Cardiff Capital Region's
 * priority sectors and Cardiff University's "Work with us" page (both checked 14 Dec 2026). Business
 * Wales, named in the brief, showed a maintenance page (403) on 14 Dec 2026, so it is not linked. No
 * statistics or company names are repeated. Distinct from the other city pages: sectors grouped
 * into three clusters, use cases with "data involved" and "decision owner", a Welsh-language note,
 * engagement options, a four-stage integration flow and a media-archive example.
 */

export const PATH = "/locations/cardiff";

export const SEO = {
  title: "AI Development Company in Cardiff",
  description:
    "AI development services for Cardiff and South Wales businesses: custom AI, automation, AI agents and system integration, delivered remotely.",
};

export const CRUMBS = [
  { name: "Locations", path: "/locations" },
  { name: "Cardiff", path: PATH },
];

export const SOURCES = {
  ccr: "https://www.cardiffcapitalregion.wales/about-ccr/#priority-sectors",
  university: "https://www.cardiff.ac.uk/work-with-us",
};

export const IMAGES = {
  hero: {
    src: "/assets/industries/finance/finance-analytics-dashboard-laptop.webp", width: 1200, height: 800,
    alt: "Laptop showing an analytics dashboard with summary figures and a bar chart, representing financial operations reporting",
    caption: "Reporting, documents and enquiries: where many AI projects begin.",
  },
  code: {
    src: "/assets/industries/enterprise-saas/enterprise-saas-code-on-monitors.webp", width: 1200, height: 800,
    alt: "Two monitors showing application source code above a keyboard in a dimly lit workspace",
  },
};

export const HERO = {
  eyebrow: "Cardiff · South Wales · remote delivery",
  title: "AI Development Company",
  titleAccent: "in Cardiff",
  lead:
    "ClickMasters helps businesses in Cardiff and across South Wales turn promising AI ideas into dependable software. We assess where AI fits, build custom AI solutions and automations, and connect them to the systems your teams already use. We work remotely, as we do for organisations throughout the UK.",
  audience:
    "For Cardiff business owners, finance and operations leaders, product and engineering teams, and managers in health, media, energy and professional services.",
};

export const INTRO = {
  heading: "AI solutions for Cardiff and South Wales businesses",
  paragraphs: [
    "Whether you run a professional services firm in the city centre, a fintech product team, a production company or an engineering business elsewhere in the region, the questions about AI tend to be the same: where would it save real time, is our data good enough, and how would it fit with what we already run?",
    "Our role is to answer those questions honestly and then deliver. We scope the requirement, test it on your data, build the software around the model, integrate it with your platforms and evaluate it before launch, with remote collaboration throughout.",
  ],
};

export const WHY_EXPLORING = {
  intro:
    "South East Wales has a mix of financial, digital, creative, health and industrial businesses, many of them handling high volumes of documents, data and customer contact. That mix is why AI development is on the agenda for so many Cardiff organisations.",
  reasons: [
    { title: "Regulated, document-heavy work", text: "Financial and professional services teams spend significant time reading, checking and filing." },
    { title: "Product expectations", text: "Digital and fintech customers increasingly expect search, assistance and automation built into software." },
    { title: "Content at volume", text: "Media and creative businesses manage large archives of footage, scripts and assets that are hard to search." },
    { title: "Data from operations", text: "Manufacturing, energy and health organisations collect data they rarely have time to analyse fully." },
  ],
  context: [
    { text: "The Cardiff Capital Region lists compound semiconductors, fintech, cybersecurity and analytics, the creative economy, medtech, and energy and environment among its priority sectors.", link: { label: "Cardiff Capital Region priority sectors", href: SOURCES.ccr } },
    { text: "Cardiff University offers businesses access to its research, specialist facilities, innovation centres and Knowledge Transfer Partnerships.", link: { label: "Cardiff University: work with us", href: SOURCES.university } },
  ],
};

/** Sectors grouped into three clusters; illustrative, not completed projects. */
export const CLUSTERS = [
  {
    name: "Money, services and operations",
    sectors: [
      { title: "Financial and professional services", href: "/industries/finance", text: "Document review, enquiry handling and reporting with professional sign-off." },
      { title: "Fintech", text: "AI features, search and workflow automation inside financial products, built with strong controls." },
      { title: "Logistics and business operations", href: "/industries/logistics", text: "Order, scheduling and back-office workflows connected across systems." },
    ],
  },
  {
    name: "Knowledge, technology and creativity",
    sectors: [
      { title: "Digital technology and software", href: "/industries/enterprise-saas", text: "Custom AI features and assistants added to existing platforms." },
      { title: "Creative industries, media and communications", text: "Searchable archives, content workflow support and admin automation." },
      { title: "Education and research", href: "/industries/edtech", text: "Knowledge search across large collections and help with administration." },
    ],
  },
  {
    name: "Health, making and energy",
    sectors: [
      { title: "Healthcare and life sciences", href: "/industries/healthcare", text: "Administrative automation and knowledge management with strict data protection." },
      { title: "Advanced manufacturing and engineering", href: "/industries/manufacturing", text: "Maintenance, quality and production insight from machine and inspection data." },
      { title: "Energy, sustainability and renewables", text: "Analysis of operational and asset data, forecasting support and technical documents." },
    ],
  },
];

export const USE_CASES = [
  {
    sector: "Financial and professional services",
    items: ["Intelligent document processing", "Customer enquiry classification", "Internal knowledge assistants", "Reporting and workflow automation"],
    data: "Contracts, forms, correspondence, policies, case records.",
    owner: "Qualified staff approve anything affecting a client, a payment or compliance.",
  },
  {
    sector: "Digital technology and fintech",
    items: ["Custom AI-powered software features", "RAG-based knowledge assistants", "AI agents for business workflows", "Integration with existing software platforms"],
    data: "Product data, help content, tickets, event logs, APIs.",
    owner: "Product owners decide what ships; credit and financial decisions are never delegated to AI.",
  },
  {
    sector: "Healthcare and life sciences",
    items: ["Research document organisation", "Administrative process automation", "Knowledge management", "Data processing and operational reporting"],
    data: "Protocols, research papers, referral and booking records, operational data.",
    owner: "Clinicians and researchers make every clinical and scientific decision.",
  },
  {
    sector: "Creative industries and media",
    items: ["Content workflow assistance", "Document and asset organisation", "Search and knowledge management", "Repetitive administrative automation"],
    data: "Scripts, transcripts, footage metadata, contracts, schedules.",
    owner: "Editors and producers own creative and editorial choices.",
  },
  {
    sector: "Manufacturing and engineering",
    items: ["Predictive maintenance", "Quality inspection support", "Production data analysis", "Supply chain workflow automation"],
    data: "Sensor readings, maintenance logs, inspection results, ERP records.",
    owner: "Engineers confirm findings before parts are rejected or work is scheduled.",
  },
  {
    sector: "Energy and sustainability",
    items: ["Operational data analysis", "Asset monitoring", "Forecasting support", "Automated technical documentation"],
    data: "Asset telemetry, weather and output data, inspection reports.",
    owner: "Operators and engineers make operational and safety decisions.",
  },
];

export const WELSH_NOTE = {
  title: "Working with Welsh-language content",
  text:
    "Many Cardiff organisations publish in Welsh and English. AI can help with bilingual workflows, such as drafting, search or classification, but quality in Welsh varies between models. We test Welsh-language performance on your own content during feasibility, and recommend review by fluent speakers for anything published.",
};

export const EXAMPLE = {
  title: "Hypothetical example: making a production archive searchable",
  intro: "This is an example scenario, not a ClickMasters client or a measured result.",
  points: [
    "A media production company holds years of scripts, transcripts, shot logs and release forms across shared drives. Finding a past clip or checking its permissions takes hours.",
    "Discovery agrees which collections are in scope and who may see what. Release forms and contracts stay under their existing access controls.",
    "Transcripts and metadata are indexed, and a search assistant answers questions such as where a location or topic appears, linking to the exact file and timecode.",
    "Producers rate search results during a pilot. Rights and clearance decisions remain with the production team, and the assistant never edits the archive.",
  ],
};

export const SERVICES = [
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development", text: "AI software designed around your process, data and users." },
  { title: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy", text: "Find and prioritise opportunities, then plan the first project." },
  { title: "AI automation", href: "/services/ai-services/ai-automation", text: "Automate document, enquiry and data-entry steps with clear exceptions." },
  { title: "AI integration", href: "/services/ai-services/ai-development", text: "Add AI to the platforms you run, as part of our AI development services." },
  { title: "AI agents development", href: "/services/ai-services/ai-agent-development", text: "Agents for multi-step tasks, with scoped permissions and logs." },
  { title: "Generative AI development", href: "/services/ai-services/generative-ai-development", text: "Drafting, summarising and answers grounded in your own material." },
  { title: "Machine learning solutions", href: "/services/ai-services/machine-learning", text: "Models for forecasting, classification and anomaly detection." },
  { title: "ERP and CRM AI integration", href: "/services/enterprise-cloud/erp-crm-development", text: "Clean ERP and CRM data flows that AI can rely on." },
];

/** Ways to engage; no prices or fixed durations are stated. */
export const ENGAGEMENTS = [
  { title: "Discovery and feasibility", text: "Requirements assessment and a test on sample data, ending with a recommendation." },
  { title: "Pilot", text: "A working solution for one process or team, measured against a baseline." },
  { title: "Full build and rollout", text: "Production software, integration, testing and staged implementation." },
  { title: "Ongoing support", text: "Monitoring, maintenance and improvements after launch." },
];

export const FLOW = {
  intro:
    "Integration is where many AI projects succeed or stall. We design the whole path from your data to the people who use the result, with a safeguard at each stage.",
  stages: [
    { title: "Your systems", text: "ERP, CRM, finance, ticketing, document and operational platforms.", guard: "Read access only to the data the task needs." },
    { title: "Integration layer", text: "APIs, middleware or connectors that fetch, map and validate data.", guard: "Validation against business rules; no screen-scraping." },
    { title: "AI service", text: "The model, retrieval or agent logic that produces the output.", guard: "Inputs and outputs logged; prompts and models versioned." },
    { title: "People and records", text: "Results shown to staff or written back to the system of record.", guard: "Approval before sensitive changes; easy override and rollback." },
  ],
  after:
    "Our [AI integration planning guide](/resources/guides/ai-integration-planning-guide) explains these choices in more detail.",
};

export const STEPS = [
  {
    title: "Business discovery",
    rows: [
      { label: "Purpose", text: "Understand the process, its users and systems, and how success will be measured." },
      { label: "Output", text: "A defined problem and current baseline." },
    ],
    risk: "Vague goals that cannot be tested",
  },
  {
    title: "Requirements and feasibility",
    rows: [
      { label: "Purpose", text: "Set detailed requirements and try an approach on your sample data." },
      { label: "Output", text: "A go, adjust or stop recommendation." },
    ],
    risk: "Discovering data gaps after the build starts",
  },
  {
    title: "Data readiness and architecture",
    rows: [
      { label: "Purpose", text: "Confirm data quality and access, pick the AI approach and design integration and security." },
      { label: "Output", text: "Architecture and acceptance criteria." },
    ],
    risk: "Security and integration as afterthoughts",
  },
  {
    title: "AI development and integration",
    rows: [
      { label: "Purpose", text: "Build in short iterations, connected to your systems and demonstrated often." },
      { label: "Output", text: "Working software you can review as it grows." },
    ],
    risk: "Hand-overs that surprise users",
  },
  {
    title: "Testing and evaluation",
    rows: [
      { label: "Purpose", text: "Measure accuracy on real cases and test permissions, failures and misuse." },
      { label: "Output", text: "Evidence against the acceptance criteria." },
    ],
    risk: "Confidence built on a polished prototype",
  },
  {
    title: "Deployment and ongoing improvement",
    rows: [
      { label: "Purpose", text: "Roll out in stages, train users, monitor quality and cost, and improve." },
      { label: "Output", text: "A maintained system with clear ownership." },
    ],
    risk: "Silent loss of accuracy over time",
  },
];

export const WHY = [
  { title: "Practical scoping", text: "We define success in business terms before any code is written." },
  { title: "Tested on your data", text: "Feasibility checks reduce the risk of building on weak foundations." },
  { title: "Complete software", text: "Interfaces, integrations, admin tools and logging, not just a model." },
  { title: "People stay accountable", text: "Approval steps and audit trails wherever outputs carry risk." },
  { title: "Candid advice", text: "We will say so when an existing tool or simple rule is the better choice." },
  { title: "Support beyond launch", text: "Monitoring and improvement as your data and processes change." },
];

export const REMOTE = {
  intro:
    "ClickMasters has no office in Cardiff. We work with Cardiff and South Wales businesses remotely, using the same approach we use with clients in every part of the UK.",
  points: [
    { title: "Remote workshops", text: "Discovery and design sessions by video with your team." },
    { title: "Shared progress", text: "A project board everyone can see and regular reviews of working software." },
    { title: "Secure collaboration", text: "Access-controlled data sharing, limited to what each task needs." },
    { title: "Direct line to engineers", text: "You speak with the people building your solution." },
  ],
};

export const FAQS = [
  { q: "Is there a ClickMasters office in Cardiff?", a: ["No. We do not have a Cardiff office. We support Cardiff and South Wales organisations remotely, with video workshops, a shared project board and regular demonstrations."] },
  { q: "What AI development services can Cardiff businesses access?", a: ["AI strategy consulting, custom AI development, AI automation, AI integration, AI agents, generative AI, machine learning and ERP or CRM integration. See an overview of our [AI development services](/services/ai-services/ai-development)."] },
  { q: "How can AI help financial and professional services firms?", a: ["Typical uses are extracting data from documents, classifying enquiries, searching internal knowledge and automating reports. Professionals review anything that affects clients, payments or compliance."] },
  { q: "Can you build AI features into a fintech or software product?", a: ["Yes. We build features such as search, assistants, classification and agents into existing platforms, with permission controls, logging and evaluation. Credit, lending and other financial decisions are not handed to AI."] },
  { q: "Can AI work with Welsh-language content?", a: ["It can help with bilingual drafting, search and classification, but model quality in Welsh varies. We test performance on your own content and recommend review by fluent speakers before anything is published."] },
  { q: "How might media and creative businesses use AI?", a: ["Common examples include searchable archives, transcript and metadata organisation, content workflow support and automating administrative tasks. Creative and editorial decisions stay with your team."] },
  { q: "Will AI integrate with our ERP, CRM or other systems?", a: ["Usually, through APIs, middleware or connectors. Your existing system remains the source of truth, and AI typically starts by suggesting updates for approval. Read about our [ERP and CRM integration services](/services/enterprise-cloud/erp-crm-development)."] },
  { q: "How do we know whether our AI idea is feasible?", a: ["A short feasibility check on sample data tests whether the approach works before you commit to a full build. Our [AI project evaluation checklist](/resources/templates/ai-project-evaluation-checklist) lists the questions to answer first."] },
  { q: "How can a Cardiff business get started?", a: ["Get in touch through our [contact page](/contact), by phone or by email with a short description of the problem and the systems involved. We will suggest a first step, such as a discovery call or an [AI strategy session](/services/ai-services/ai-consulting-strategy)."] },
];
