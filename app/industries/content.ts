/*
 * /industries: Industry Software Development pillar page.
 *
 * Rebuilt in the SEO topical map implementation (3 Dec 2026). The previous hub was
 * about 340 words with generic headings, did not link to any of the eight industry
 * pages, and carried unverified compliance wording (HIPAA, SOC 2) and sectors with
 * no page of their own. Removed copy is kept in
 * seo-topical-map-implementation-2026/_backup/app/industries/page.jsx.
 *
 * Rules: no client names, statistics, certifications or results. Case studies linked
 * here are illustrative scenarios and are labelled as such. Every link target exists.
 *
 * Keyword ownership: this hub targets "industry software development UK" (broad,
 * navigational). Each child page owns "<sector> software development UK".
 */

export const PATH = "/industries";

export const HERO = {
  eyebrow: "Industries",
  title: "Industry Software Development",
  titleAccent: "and AI Solutions for UK Organisations",
  lead:
    "Software works best when it is shaped around how a sector actually operates: its regulations, its data, its customers and the systems it already depends on. We build custom software, AI features and integrations for eight sectors, each with its own page explaining the challenges, suitable solutions and how we approach a project.",
  audience:
    "Choose your sector below, or read on to see how the same building blocks, such as portals, automation, analytics and AI assistants, are applied differently in each.",
  primaryCta: { label: "Discuss your sector's challenges", href: "/contact" },
  secondaryCta: { label: "Browse industries", href: "#sectors-heading" },
  figureLabel: "Sectors we serve",
};

export type Industry = {
  id: string;
  icon: string;
  name: string;
  href: string;
  /** Descriptive anchor for the link to the child page. */
  anchor: string;
  challenge: string;
  solutions: string;
  useCases: string[];
  /** Related services and solutions, written as [anchor](/path) links. */
  related: string;
};

export const SECTORS: { title: string; intro: string; items: Industry[] } = {
  title: "Software and AI by Sector",
  intro:
    "Each summary below describes the problems we most often hear about in that sector, the kinds of software that address them and where to read more. The use cases are typical examples, not descriptions of completed client projects.",
  items: [
    {
      id: "healthcare",
      icon: "health",
      name: "Healthcare and MedTech",
      href: "/industries/healthcare",
      anchor: "healthcare software development",
      challenge:
        "Clinical and administrative staff lose time to manual paperwork, booking and referral processes spread across disconnected systems, while patient data must be handled under UK GDPR and sector-specific data rules.",
      solutions:
        "Patient and clinic management systems, secure portals, document processing that reads referrals and letters, and integrations between existing clinical and administrative tools, with access control and audit trails designed in.",
      useCases: ["Appointment, referral and waiting-list workflows", "Summarising and classifying incoming documents for staff review", "Secure patient or practitioner portals"],
      related:
        "Related: [web application development](/services/softwaredevelopment/web-application-development), [RAG development](/services/aiservices/rag-development) for answers drawn from approved documents, and the illustrative [clinic management software case study](/resources/case-studies/clinic-management-software).",
    },
    {
      id: "finance",
      icon: "finance",
      name: "Finance and Fintech",
      href: "/industries/finance",
      anchor: "financial software development",
      challenge:
        "Financial services teams handle high volumes of documents, checks and reconciliations, and every automated decision has to be explainable and auditable for regulators and customers.",
      solutions:
        "Document automation for onboarding and statements, risk and anomaly analytics, client portals and CRM workflows, and integrations with core banking, payment and accounting platforms.",
      useCases: ["Extracting and checking data from financial documents", "Flagging unusual transactions for human review", "Client onboarding and relationship management"],
      related:
        "Related: [NLP development](/services/aiservices/nlp-development), [predictive analytics](/services/aiservices/predictive-analytics) and [custom CRM software](/solutions/crm-software).",
    },
    {
      id: "ecommerce",
      icon: "cart",
      name: "E-commerce and Retail",
      href: "/industries/ecommerce",
      anchor: "e-commerce software development",
      challenge:
        "Online retailers juggle stock across channels, rising support volumes and product catalogues that are hard to search, often with a storefront, marketplace listings and back office that do not share data.",
      solutions:
        "Custom storefront and back-office features, product search and recommendations, support automation, and stock, order and ERP integrations so every channel works from the same numbers.",
      useCases: ["Real-time stock across warehouses and channels", "Answering order and returns questions automatically", "Better on-site search and product discovery"],
      related:
        "Related: [inventory management software](/solutions/inventory-management), [ERP software](/solutions/erp-software) and [machine learning development](/services/aiservices/machine-learning).",
    },
    {
      id: "edtech",
      icon: "education",
      name: "EdTech and E-learning",
      href: "/industries/edtech",
      anchor: "EdTech software development",
      challenge:
        "Training providers, schools and course businesses outgrow off-the-shelf platforms when they need custom accreditation rules, reporting or learner journeys, and want to add AI support without compromising learner data.",
      solutions:
        "Learning management systems built around your courses and rules, learner and tutor portals, AI study assistants grounded in course material, and automated reporting.",
      useCases: ["Courses, assessments and certification tracking", "Course-specific AI assistants for learners", "Enrolment and progress reporting for administrators"],
      related:
        "Related: [LMS development](/solutions/lms-development), [MVP and SaaS development](/services/softwaredevelopment/mvp-saas-development) for new learning products, and [RAG development](/services/aiservices/rag-development).",
    },
    {
      id: "real-estate",
      icon: "home",
      name: "Real Estate and PropTech",
      href: "/industries/real-estate",
      anchor: "real estate software development",
      challenge:
        "Agents, landlords and property managers track leads, viewings, tenancies and maintenance in separate tools, making it hard to respond quickly or see a portfolio clearly.",
      solutions:
        "Property CRM and lead management, listings and tenant portals, maintenance request workflows and automated reminders, connected to the systems you already use.",
      useCases: ["Lead capture and follow-up for enquiries", "Tenant portals for requests and documents", "Portfolio and lease dashboards"],
      related:
        "Related: [CRM software](/solutions/crm-software), [web application development](/services/softwaredevelopment/web-application-development) for portals, and [AI automation](/services/aiservices/ai-automation).",
    },
    {
      id: "logistics",
      icon: "truck",
      name: "Supply Chain and Logistics",
      href: "/industries/logistics",
      anchor: "logistics software development",
      challenge:
        "Logistics operations depend on timely information about vehicles, stock and deliveries, yet data often arrives late, by phone or in spreadsheets, and planning is done by hand.",
      solutions:
        "Fleet tracking and dispatch, route planning, warehouse and inventory workflows, customer delivery updates and demand forecasting, integrated with ERP and carrier systems.",
      useCases: ["Live vehicle and delivery visibility", "Warehouse picking and stock control", "Forecasting demand to plan capacity"],
      related:
        "Related: [fleet management software](/solutions/fleet-management), [inventory and warehouse management](/solutions/inventory-management) and [predictive analytics](/services/aiservices/predictive-analytics).",
    },
    {
      id: "enterprise-saas",
      icon: "saas",
      name: "Enterprise SaaS",
      href: "/industries/enterprise-saas",
      anchor: "enterprise SaaS development",
      challenge:
        "Software companies selling to larger organisations face demands for tenant isolation, single sign-on, audit logs, integrations and AI features, often on top of an architecture designed for a smaller product.",
      solutions:
        "Multi-tenant architecture, enterprise features such as role-based access and audit trails, AI integration into existing products, and phased modernisation of ageing code.",
      useCases: ["Adding enterprise-grade access control and audit logs", "Embedding AI features into an existing SaaS product", "Modernising a monolith in stages"],
      related:
        "Related: [MVP and SaaS development](/services/softwaredevelopment/mvp-saas-development), [microservices architecture](/services/softwaredevelopment/microservices-architecture) and the illustrative [multi-tenant SaaS architecture case study](/resources/case-studies/multi-tenant-saas-architecture).",
    },
    {
      id: "manufacturing",
      icon: "factory",
      name: "Manufacturing",
      href: "/industries/manufacturing",
      anchor: "manufacturing software development",
      challenge:
        "Manufacturers need reliable information from the shop floor, but machine data, quality checks and production plans are often recorded on paper or in separate systems that do not talk to each other.",
      solutions:
        "Maintenance and quality systems, visual inspection with computer vision, production planning tools, shop-floor data capture and ERP integration.",
      useCases: ["Predicting maintenance needs from equipment data", "Automated visual quality inspection", "Digital checklists and inspections on tablets"],
      related:
        "Related: [computer vision development](/services/aiservices/computer-vision-development), [ERP software](/solutions/erp-software) and the illustrative [offline field inspection app case study](/resources/case-studies/offline-inspection-app).",
    },
  ],
};

export const SHARED = {
  title: "What Changes from Sector to Sector",
  intro:
    "Many projects use the same building blocks. What differs is the data involved, the rules it must follow and the systems it has to fit around. These are the questions we ask early in every industry project.",
  items: [
    { icon: "shield", title: "Data protection and regulation", text: "Which personal or sensitive data is involved, which regulations and sector rules apply, and where data may be stored and processed." },
    { icon: "plug", title: "Existing systems", text: "Which systems hold the source of truth, and how new software should exchange data with them without double entry." },
    { icon: "users", title: "The people using it", text: "Clinicians, drivers, learners, tenants and finance teams work in very different conditions, from busy wards to vehicles with poor signal." },
    { icon: "check", title: "Human oversight", text: "Where AI is involved, which decisions it may automate and which must stay with a person, and how to review its output." },
  ],
};

export const BUILDING_BLOCKS = {
  title: "Building Blocks We Apply Across Industries",
  items: [
    { title: "Custom software", text: "Systems built around your workflows rather than generic tools. See [custom software development](/services/softwaredevelopment/custom-software-development)." },
    { title: "AI and automation", text: "Assistants, document processing and prediction, designed with human review. See [AI development services](/services/aiservices/ai-development)." },
    { title: "Ready-to-customise solutions", text: "ERP, CRM, LMS, inventory and fleet systems adapted to your sector. See [all solutions](/solutions)." },
    { title: "Technologies", text: "Mature, widely supported stacks chosen for each project. See [the technologies we use](/technologies)." },
  ],
};

export const RESOURCES = {
  title: "Illustrative Case Studies and Guides",
  note: "Case studies are worked, illustrative scenarios showing how we would approach a problem. They do not describe named clients or claim measured results.",
  links: [
    { label: "Clinic Management Software for a Private Practice", href: "/resources/case-studies/clinic-management-software", kind: "Case study (illustrative)" },
    { label: "Customer Self-Service Portal for a B2B Supplier", href: "/resources/case-studies/customer-portal-development", kind: "Case study (illustrative)" },
    { label: "Offline-First Field Inspection App", href: "/resources/case-studies/offline-inspection-app", kind: "Case study (illustrative)" },
    { label: "Multi-Tenant SaaS Architecture", href: "/resources/case-studies/multi-tenant-saas-architecture", kind: "Case study (illustrative)" },
    { label: "How to Prepare Your Business for AI Adoption", href: "/resources/guides/how-to-prepare-for-ai-adoption", kind: "Guide" },
    { label: "All case studies and use cases", href: "/resources/case-studies", kind: "Library" },
  ],
};

export const FAQS: { q: string; a: string[] }[] = [
  {
    q: "Do you only work with the eight industries listed?",
    a: ["No. These are the sectors where we have written detailed guidance. The same approach applies to professional services, hospitality, the public sector and others. [Tell us about your organisation](/contact) and we will say honestly whether we are a good fit."],
  },
  {
    q: "Do you build industry software from scratch or customise existing products?",
    a: ["Both. Some organisations need a [custom system](/services/softwaredevelopment/custom-software-development) built around unusual workflows; others are better served by adapting a ready-made foundation such as our [ERP](/solutions/erp-software), [CRM](/solutions/crm-software) or [LMS](/solutions/lms-development) solutions. We recommend whichever costs less to own over time."],
  },
  {
    q: "How do you handle sector regulations and sensitive data?",
    a: ["We identify the data involved and the rules that apply during discovery, then design access control, encryption, retention and audit trails into the architecture. We do not claim formal certifications we do not hold; where your sector requires specific accreditation, we will discuss how it affects the project."],
  },
  {
    q: "Can AI be used safely in a regulated industry?",
    a: ["Often, yes, if it is scoped carefully. Common safe starting points are AI that drafts, summarises or classifies for a person to review, rather than AI that makes final decisions. Our [AI consulting and strategy](/services/aiservices/ai-consulting-strategy) service helps decide where AI fits."],
  },
];

export const FINAL_CTA = {
  title: "Tell Us How Your Sector Works.",
  titleAccent: "We Will Shape the Software Around It.",
  body: {
    text: "Share the processes that slow your team down, the systems you depend on and the rules you must follow. We will suggest a practical first step and explain what it would involve. Start by [[link]].",
    link: { anchor: "contacting our team about your industry project", href: "/contact" },
  },
  bring: ["Your sector and team size", "Systems you use today", "The problem you most want solved", "Any regulatory requirements"],
  links: [
    { label: "All services", href: "/services" },
    { label: "All solutions", href: "/solutions" },
    { label: "Technologies", href: "/technologies" },
    { label: "UK locations", href: "/locations" },
  ],
};
