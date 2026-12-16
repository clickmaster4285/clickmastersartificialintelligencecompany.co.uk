/*
 * /locations/edinburgh content (14 Dec 2026, from the owner's "Edinburgh AI Development Location
 * Page" brief; report: seo-reports/location-edinburgh-2026-12-14.md).
 *
 * Accuracy rules: ClickMasters delivers remotely. No Edinburgh office, branch, address, staff,
 * clients, partnerships, research collaborations, projects, awards or testimonials are claimed,
 * and there is no LocalBusiness or city schema. Edinburgh context is limited to verifiable facts
 * (the University of Edinburgh's Bayes Centre, The Data Lab, the City of Edinburgh Council's
 * visitor levy) and is not presented as ClickMasters' work. Distinct from the other city pages:
 * financial services, life sciences and tourism focus, use cases grouped by what they do,
 * a readiness check (data quality, privacy, testing, oversight), an integration "layers" view
 * and a different labelled example.
 */

export const PATH = "/locations/edinburgh";

export const SEO = {
  title: "AI Development Company in Edinburgh",
  description:
    "AI development for Edinburgh businesses, delivered remotely: custom AI, automation, machine learning and integration, planned around privacy and your data.",
};

export const CRUMBS = [
  { name: "Locations", path: "/locations" },
  { name: "Edinburgh", path: PATH },
];

export const BAYES = "https://bayes-centre.ed.ac.uk/";
export const DATA_LAB = "https://thedatalab.com/";
export const VISITOR_LEVY = "https://www.edinburgh.gov.uk/visitorlevy";

export const HERO = {
  eyebrow: "Edinburgh · delivered remotely",
  title: "AI Development Company",
  titleAccent: "in Edinburgh",
  lead:
    "ClickMasters plans, builds and integrates AI for Edinburgh organisations in financial services, technology, life sciences, tourism and beyond. We deliver remotely across the UK and design every solution around your data, the privacy obligations that come with it, and the people who need to stay in control of the results.",
  audience:
    "For Edinburgh founders, operations and finance leaders, product owners and CTOs who want AI that is useful, explainable and properly integrated.",
};

export const SERVICES = [
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development", text: "AI software shaped around your processes, built when ready-made tools fall short." },
  { title: "AI strategy consulting", href: "/services/ai-services/ai-consulting-strategy", text: "Choose the right first use case, check readiness and build a realistic roadmap." },
  { title: "AI automation", href: "/services/ai-services/ai-automation", text: "Automate repeatable steps in documents, enquiries and reporting, with clear exception handling." },
  { title: "AI integration", href: "/services/ai-services/ai-development", text: "Embed AI in the systems your teams already use, within our AI development services." },
  { title: "AI agent development", href: "/services/ai-services/ai-agent-development", text: "Agents that complete defined multi-step tasks, using only the tools and permissions you allow." },
  { title: "Generative AI development", href: "/services/ai-services/generative-ai-development", text: "Summaries, drafts and answers grounded in your own approved content." },
  { title: "Machine learning", href: "/services/ai-services/machine-learning", text: "Classification, forecasting and anomaly detection on well-understood historical data." },
  { title: "ERP and CRM integration", href: "/services/enterprise-cloud/erp-crm-development", text: "Clean connections between your CRM, ERP and other platforms, so AI works from reliable data." },
];

/** Sector context: illustrative challenges and AI applications, not completed projects. */
export const SECTORS = [
  {
    title: "Financial services and fintech",
    href: "/industries/finance",
    challenge: "Investment, insurance, banking and fintech firms balancing efficiency with regulatory expectations.",
    ai: "Document analysis, customer communication drafting and anomaly flagging, with decisions kept explainable.",
  },
  {
    title: "Technology and software",
    href: "/industries/enterprise-saas",
    challenge: "Software companies and start-ups adding AI to products while managing cost, reliability and data.",
    ai: "In-product search, summarisation and assistants, plus support and engineering tooling.",
  },
  {
    title: "Life sciences and healthcare",
    href: "/industries/healthcare",
    challenge: "Research organisations and providers handling sensitive data and large volumes of literature and records.",
    ai: "Literature and document search, data preparation and administrative automation, with experts making decisions.",
  },
  {
    title: "Education and research",
    href: "/industries/edtech",
    challenge: "Universities, colleges and research groups with heavy administration and complex data.",
    ai: "Enquiry handling, knowledge assistants and research data processing support.",
  },
  {
    title: "Professional services",
    challenge: "Legal, accountancy and advisory firms where time spent on reading and drafting limits capacity.",
    ai: "Document review support, precedent search and first drafts for professionals to check.",
  },
  {
    title: "Tourism and hospitality",
    challenge: "Hotels, venues and operators facing sharp seasonal peaks in bookings and guest enquiries.",
    ai: "Enquiry classification, draft replies, demand forecasting and review analysis.",
  },
  {
    title: "Retail and e-commerce",
    href: "/industries/ecommerce",
    challenge: "Retailers managing product information, stock and customer service across channels.",
    ai: "Product data enrichment, demand forecasting and customer service support.",
  },
];

export const CONTEXT = [
  {
    title: "Data science and AI research",
    text: "The University of Edinburgh's Bayes Centre brings together data science and AI teams, and The Data Lab is Scotland's innovation centre for data science and AI.",
    links: [
      { label: "Bayes Centre", href: BAYES },
      { label: "The Data Lab", href: DATA_LAB },
    ],
  },
  {
    title: "Visitor levy",
    text: "The City of Edinburgh Council has introduced a visitor levy. Accommodation businesses should treat it as a defined business rule in booking, pricing and reporting systems; AI tools should apply that rule, not infer it.",
    links: [{ label: "Council guidance", href: VISITOR_LEVY }],
  },
];

export const USE_CASE_GROUPS = [
  {
    title: "Understand documents and data",
    items: [
      { title: "AI-assisted document analysis", text: "Extract, compare and summarise key terms and figures from contracts, reports and applications." },
      { title: "Data analysis and business reporting", text: "Plain-language summaries of approved figures, with links back to the source data." },
      { title: "Research data processing", text: "Clean, structure and tag research or survey data where the data and its permitted use allow it." },
    ],
  },
  {
    title: "Answer and route",
    items: [
      { title: "Internal knowledge assistants", text: "Staff get answers from approved policies and procedures, with the source shown." },
      { title: "Customer enquiry classification", text: "Enquiries sorted by topic and urgency and routed to the right team, with draft replies." },
    ],
  },
  {
    title: "Automate and connect",
    items: [
      { title: "Workflow automation", text: "Hand-offs, follow-ups and routine updates run automatically under agreed rules." },
      { title: "CRM and ERP integration", text: "AI reads from and proposes updates to your CRM and ERP, so results appear where work happens." },
    ],
  },
];

export const READINESS = [
  { title: "Data quality", text: "Is the data complete, consistent and representative of the cases the AI will see? Poor data is the most common reason AI projects stall." },
  { title: "Privacy", text: "Is there a lawful basis for using personal data, is processing minimised, and is a data protection impact assessment needed? Sensitive data needs extra care." },
  { title: "Testing", text: "Has the solution been tested on real past cases against agreed accuracy targets, including edge cases and misuse?" },
  { title: "Human oversight", text: "Who reviews outputs, which decisions stay with people, and how can someone challenge or correct a result?" },
];

export const EXAMPLE = {
  title: "Hypothetical example: handling seasonal guest enquiries for a hotel group",
  intro: "This is an example scenario, not a ClickMasters client or a measured result.",
  points: [
    "A small hotel group sees guest enquiries rise sharply in peak season. Staff answer the same questions about bookings, accessibility and cancellations many times a day.",
    "Discovery reviews past enquiries and agrees which categories can receive a drafted reply and which must always go to a person, such as complaints and accessibility requests.",
    "In a pilot, the system classifies enquiries and drafts replies from approved policy content and booking data. Staff edit and send every reply; nothing is sent automatically.",
    "Response times and correction rates are compared with the baseline before the group decides on any further automation. Guest personal data is handled under its existing privacy policy.",
  ],
};

export const INTEGRATION = {
  intro:
    "The right integration depends on your requirements and existing infrastructure: what the AI must read and change, which systems hold that data and how they expose it, and how sensitive it is. Most well-designed integrations have the same layers:",
  layers: [
    { title: "Your systems", text: "CRM, ERP, databases, document stores and line-of-business applications remain the systems of record." },
    { title: "Connection", text: "APIs for direct access; middleware when several systems, mappings or workflows are involved; connectors for older platforms." },
    { title: "Permissions and validation", text: "Each request is checked against the user's access rights, and inputs and outputs are validated against business rules." },
    { title: "AI", text: "Models for classification, extraction or prediction, and retrieval-augmented generation (RAG) for answers from your documents." },
    { title: "Monitoring", text: "Accuracy, errors, response times, cost and user feedback tracked over time, with alerts for drift." },
  ],
  after:
    "Our [AI integration planning guide](/resources/guides/ai-integration-planning-guide) explains each layer in detail, and [AI integration for ERP and CRM systems](/resources/blog/ai-integration-for-businesses-erp-crm) shows practical patterns.",
};

export const STEPS = [
  {
    title: "Business discovery",
    rows: [
      { label: "Focus", text: "The process, its users and systems, and a measurable goal." },
      { label: "Deliverable", text: "A problem statement and baseline." },
    ],
    risk: "Unclear success measures",
  },
  {
    title: "Requirements and AI feasibility",
    rows: [
      { label: "Focus", text: "Requirements, privacy considerations and a test on real data samples." },
      { label: "Deliverable", text: "A clear recommendation on whether to proceed." },
    ],
    risk: "Building something the data cannot support",
  },
  {
    title: "Data readiness and architecture planning",
    rows: [
      { label: "Focus", text: "Data quality and access, the approach, integration and security design." },
      { label: "Deliverable", text: "An architecture and acceptance criteria." },
    ],
    risk: "Late changes to design",
  },
  {
    title: "AI development and integration",
    rows: [
      { label: "Focus", text: "Iterative build connected to your systems, reviewed with you." },
      { label: "Deliverable", text: "Working software at each sprint review." },
    ],
    risk: "Hidden progress",
  },
  {
    title: "Testing and evaluation",
    rows: [
      { label: "Focus", text: "Accuracy, permissions, privacy controls, failure handling and misuse." },
      { label: "Deliverable", text: "Results against the agreed criteria." },
    ],
    risk: "Releasing untested behaviour",
  },
  {
    title: "Deployment and continuous improvement",
    rows: [
      { label: "Focus", text: "Phased rollout, training, monitoring and improvement." },
      { label: "Deliverable", text: "A supported, monitored system." },
    ],
    risk: "Performance slipping unnoticed",
  },
];

export const WHY = [
  { title: "Custom development where it fits", text: "Bespoke AI for distinctive workflows, and honest advice when an existing tool is enough." },
  { title: "Integration planning", text: "Your systems and data are assessed early, so the solution fits your infrastructure." },
  { title: "Business requirements first", text: "Objectives, users, constraints and acceptance criteria agreed before build." },
  { title: "Practical implementation", text: "Permissions, validation, human review and monitoring designed in from the start." },
  { title: "Transparent remote delivery", text: "Shared project board, regular reviews and direct access to the engineers on your project." },
  { title: "Support after launch", text: "Ongoing monitoring and improvement as your data and processes change." },
];

export const FAQS = [
  { q: "Can ClickMasters provide AI development services to Edinburgh businesses remotely?", a: ["Yes. We work with Edinburgh organisations remotely, as we do across the UK, using video calls, a shared project board and regular sprint reviews. We do not have an Edinburgh office or branch."] },
  { q: "What AI development services are available?", a: ["Custom AI development, AI strategy consulting, AI automation, AI integration, AI agent development, generative AI, machine learning and ERP or CRM integration. Our [AI development services](/services/ai-services/ai-development) page gives an overview."] },
  { q: "How can AI support financial services businesses?", a: ["Common uses include document analysis, drafting customer communications for review, enquiry triage, anomaly flagging and reporting support. Regulated firms remain responsible for meeting their regulatory obligations, so outputs that affect customers need clear explanations, testing and human review."] },
  { q: "Can AI help healthcare and life sciences organisations?", a: ["Yes, particularly with administration, literature and document search, and preparing data for analysis. Health data is special category data under data protection law and needs extra safeguards. Software intended for a medical purpose may be regulated as a medical device, so clinical uses need specialist assessment; clinical and scientific decisions stay with qualified people."] },
  { q: "Can AI integrate with existing business software?", a: ["Usually, through APIs, middleware or controlled connectors, depending on your systems. Your existing software remains the system of record, permissions are enforced before data is used, and AI typically starts by suggesting actions for people to confirm. See our [ERP and CRM integration services](/services/enterprise-cloud/erp-crm-development)."] },
  { q: "What should businesses assess before starting an AI project?", a: ["The problem and how it is measured, data quality and access, privacy obligations, the systems involved, who reviews outputs, running costs and ownership after launch. Our [AI governance framework guide](/resources/guides/ai-governance-framework-for-businesses) and [AI project requirements template](/resources/templates/ai-project-requirements-template) help structure this."] },
  { q: "Is custom AI development suitable for smaller organisations?", a: ["Sometimes. Many smaller organisations get more value from an existing tool or a simple integration first, and build custom software only where the benefit is clear. Our [custom AI development planning guide](/resources/guides/custom-ai-development-planning-guide) explains how to decide."] },
  { q: "How can an Edinburgh business discuss an AI project with ClickMasters?", a: ["Contact us through our [contact page](/contact), by phone or by email with a short outline of the problem, the systems and data involved and any deadlines. We will suggest a practical next step, such as a discovery call, a feasibility check on sample data or an [AI strategy session](/services/ai-services/ai-consulting-strategy)."] },
];
