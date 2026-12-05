/*
 * /technologies: Software Development Technologies pillar page.
 *
 * Replaces the noindex placeholder hub (SEO topical map implementation, 3 Dec 2026).
 * Every link below points to a live, indexable page that exists in the repository.
 * No client names, project results, certifications or statistics are claimed: the
 * stack combinations are typical patterns, labelled as such on the page.
 *
 * Keyword ownership: this hub targets the broad "software development technologies"
 * intent. Each child page owns its own "<technology> development (company|services) UK"
 * keyword, so the hub introduces each technology briefly and links to the child page
 * rather than competing with it.
 */

export const PATH = "/technologies";

export const SEO = {
  // Rendered as "Software Development Technologies & Tech Stack | ClickMasters" (59 chars).
  title: "Software Development Technologies & Tech Stack",
  description:
    "The technologies ClickMasters uses to build software and AI for UK businesses: React, Next.js, Node.js, Python, Laravel, Flutter and AWS, and how we choose.",
  ogTitle: "Software Development Technologies & Tech Stack | ClickMasters",
  ogDescription:
    "React, Next.js, Node.js, Python AI, Laravel, Flutter and AWS: what each technology is good at, how they fit together and how we choose a stack for your project.",
};

export const HERO = {
  eyebrow: "Technologies",
  title: "Software Development Technologies",
  titleAccent: "Chosen for the Problem, Not the Trend",
  lead:
    "We build web platforms, mobile apps, back-end systems and AI features with a small set of mature, widely supported technologies. This page explains what each one is good at, how they fit together in a real system and how we decide which to use for your project.",
  audience:
    "Written for founders, product owners and technical leads in UK organisations who want to understand a proposed stack before committing to it.",
  primaryCta: { label: "Discuss your technology choices", href: "/contact" },
  secondaryCta: { label: "See the technologies", href: "#stack-heading" },
  figureLabel: "How the layers fit",
  figureAlt:
    "Diagram of a typical application: React, Next.js and Flutter interfaces call Node.js, Laravel and Python services, which run on AWS.",
};

/** Layers of a typical system, shown in the hero figure. */
export const LAYERS: { label: string; items: { name: string; href: string }[] }[] = [
  { label: "Web and mobile interfaces", items: [
    { name: "React", href: "/technologies/react" },
    { name: "Next.js", href: "/technologies/nextjs" },
    { name: "Flutter", href: "/technologies/flutter" },
  ] },
  { label: "Back ends, APIs and AI services", items: [
    { name: "Node.js", href: "/technologies/nodejs" },
    { name: "Laravel", href: "/technologies/laravel" },
    { name: "Python AI", href: "/technologies/python-ai" },
  ] },
  { label: "Cloud infrastructure", items: [
    { name: "AWS", href: "/technologies/aws-cloud" },
  ] },
];

export const SELECTION = {
  title: "How We Choose a Technology Stack",
  intro:
    "There is rarely one correct stack. A good choice fits the problem, the people who will maintain it and the budget for running it. These are the questions we work through with you during discovery, before any code is written.",
  items: [
    { icon: "fit", title: "Fit to the problem", text: "A content-heavy public website, a real-time dispatch tool and a document-reading AI assistant have different needs. We start from what the system must do, then choose tools that make that easy." },
    { icon: "team", title: "Who will maintain it", text: "If your own team will take over, we favour technologies they already know or can hire for in the UK market, and we document the decisions so nothing depends on us." },
    { icon: "longevity", title: "Maturity and long-term support", text: "We use open, well-established technologies with active maintenance, regular security releases and large communities, rather than tools that may be abandoned." },
    { icon: "security", title: "Security and data protection", text: "Authentication, access control, encryption and UK GDPR obligations shape where data lives and which managed services are appropriate." },
    { icon: "cost", title: "Running cost and scale", text: "Hosting, licences and the effort to operate the system matter as much as the build. We size infrastructure to your real workload and plan for growth without over-engineering." },
    { icon: "integration", title: "What it must connect to", text: "Existing ERP, CRM, finance, identity and payment systems often decide the integration approach, and sometimes the language of the back end." },
  ],
};

export type TechCard = {
  icon: string;
  name: string;
  href: string;
  anchor: string;
  what: string;
  bestFor: string;
  pairs: string;
  /** Related commercial pages, written as [anchor](/path) links. */
  related: string;
};

export const STACK: { title: string; intro: string; items: TechCard[] } = {
  title: "The Technologies We Build With",
  intro:
    "Seven technologies cover most of the work we do. Each has its own page with services, use cases, architecture notes and FAQs; the summaries below explain where each one fits.",
  items: [
    {
      icon: "react",
      name: "React",
      href: "/technologies/react",
      anchor: "React development services",
      what: "A JavaScript library for building interactive user interfaces from reusable components.",
      bestFor: "Dashboards, customer portals, admin tools and single-page applications where users spend time working inside the interface.",
      pairs: "Next.js for routing and server rendering; Node.js or Laravel for the API behind it.",
      related: "Used across our [web application development](/services/softwaredevelopment/web-application-development) work. Need extra front-end capacity? See [hiring React developers](/hire/react-developers).",
    },
    {
      icon: "nextjs",
      name: "Next.js",
      href: "/technologies/nextjs",
      anchor: "Next.js development services",
      what: "A React framework that adds server rendering, routing, data fetching and performance tooling.",
      bestFor: "Public websites and web applications that must load quickly and be indexable by search engines, as well as full-stack products and SaaS front ends.",
      pairs: "React components, a Node.js or Python API, and AWS or another managed host.",
      related: "A common foundation for [MVP and SaaS development](/services/softwaredevelopment/mvp-saas-development) and customer-facing web platforms.",
    },
    {
      icon: "node",
      name: "Node.js",
      href: "/technologies/nodejs",
      anchor: "Node.js development services",
      what: "A JavaScript runtime for servers, used to build APIs, integrations and real-time back ends.",
      bestFor: "REST and real-time APIs, integration layers between business systems, and teams that want one language across front end and back end.",
      pairs: "React or Next.js front ends, PostgreSQL databases and AWS hosting.",
      related: "Central to our [custom software development](/services/softwaredevelopment/custom-software-development) and [microservices architecture](/services/softwaredevelopment/microservices-architecture) work. See also [hiring Node.js developers](/hire/nodejs-developers).",
    },
    {
      icon: "python",
      name: "Python for AI",
      href: "/technologies/python-ai",
      anchor: "Python AI development services",
      what: "The main language of machine learning and data work, with mature libraries for models, data processing and AI application development.",
      bestFor: "Machine learning models, retrieval-augmented generation (RAG), AI agents, document processing and data pipelines.",
      pairs: "A Node.js or Laravel application that calls the Python AI service through an API, and cloud hosting for models and data.",
      related: "The engine behind our [AI development services](/services/aiservices/ai-development), including [RAG development](/services/aiservices/rag-development) and [machine learning](/services/aiservices/machine-learning).",
    },
    {
      icon: "laravel",
      name: "Laravel",
      href: "/technologies/laravel",
      anchor: "Laravel development services",
      what: "A PHP framework with built-in authentication, queues, database tooling and testing support.",
      bestFor: "Business applications, customer and staff portals, CRM and ERP-style systems, and modernising existing PHP software.",
      pairs: "A React or Blade front end, MySQL or PostgreSQL, and managed hosting on AWS.",
      related: "Often a good fit for [ERP and CRM development](/services/enterprise-cloud/erp-crm-development) and internal business systems.",
    },
    {
      icon: "flutter",
      name: "Flutter",
      href: "/technologies/flutter",
      anchor: "Flutter app development services",
      what: "Google's open-source UI toolkit for building Android, iOS, web and desktop apps from one codebase.",
      bestFor: "Cross-platform mobile apps that need a consistent interface, offline support and access to device features, without two separate native codebases.",
      pairs: "A Node.js or Laravel API and cloud services for authentication, storage and notifications.",
      related: "One of the main options in our [mobile app development](/services/softwaredevelopment/mobile-app-development) work, alongside React Native. See also [hiring Flutter developers](/hire/flutter-developers).",
    },
    {
      icon: "aws",
      name: "AWS",
      href: "/technologies/aws-cloud",
      anchor: "AWS cloud development services",
      what: "Amazon Web Services, a cloud platform for compute, managed databases, storage, networking and AI services.",
      bestFor: "Hosting production applications, cloud migration, serverless back ends, and secure, scalable infrastructure with automated deployment.",
      pairs: "Any of the technologies above, deployed through CI/CD pipelines and infrastructure as code.",
      related: "Part of our [cloud application development and DevOps](/services/enterprise-cloud/cloud-devops) service and the wider [enterprise cloud services](/services/enterprise-cloud).",
    },
  ],
};

export const COMBINATIONS = {
  title: "How the Technologies Fit Together",
  intro:
    "Most systems combine several of these technologies, each doing the job it is best at. The patterns below are typical starting points, not fixed recipes; the right combination depends on your requirements.",
  note: "These are illustrative architecture patterns, not descriptions of specific client projects.",
  items: [
    {
      icon: "web",
      title: "Customer-facing web platform",
      stack: "Next.js and React, a Node.js API, PostgreSQL, hosted on AWS",
      text: "Server-rendered pages load quickly and can be indexed, React components handle the interactive parts, and a Node.js API connects to your database and back-office systems. Related service: [web application development](/services/softwaredevelopment/web-application-development).",
    },
    {
      icon: "mobile",
      title: "Mobile app with a secure back end",
      stack: "Flutter app, a Node.js or Laravel API, cloud storage and notifications",
      text: "One Flutter codebase serves Android and iOS users, while the API handles authentication, business rules and integrations, so web and mobile share the same data. Related service: [mobile app development](/services/softwaredevelopment/mobile-app-development).",
    },
    {
      icon: "ai",
      title: "AI assistant on your own documents",
      stack: "Python retrieval and model service, a React interface, AWS hosting",
      text: "A Python service finds relevant passages in your documents and passes them to a language model, while a React interface shows answers with their sources. Related service: [RAG development](/services/aiservices/rag-development).",
    },
    {
      icon: "business",
      title: "Internal business system",
      stack: "Laravel or Node.js, a relational database, role-based access, managed hosting",
      text: "Replaces spreadsheets and disconnected tools with one system for orders, stock, customers or approvals, integrated with finance and other software you already run. Related solutions: [ERP software](/solutions/erp-software) and [CRM software](/solutions/crm-software).",
    },
  ],
};

export const DECISION = {
  title: "Which Technology Suits Which Need?",
  intro: "A quick guide to where each technology is usually the strongest choice. Your requirements may point somewhere else, and we will explain why if they do.",
  headers: [{ label: "If you need" }, { label: "Often suited" }, { label: "Why" }, { label: "Worth considering instead" }],
  rows: [
    ["A fast, search-friendly public website or web app", "Next.js", "Server rendering and built-in performance tooling", "React alone for app-only interfaces behind a login"],
    ["A rich, interactive dashboard or portal", "React", "Reusable components for complex screens", "Next.js if some pages must also rank in search"],
    ["APIs, integrations and real-time features", "Node.js", "Handles many concurrent connections; one language with the front end", "Laravel where the team is PHP-based"],
    ["A business application with standard building blocks", "Laravel", "Authentication, queues and database tooling included", "Node.js for heavily real-time or JavaScript-only teams"],
    ["Machine learning, RAG or AI agents", "Python", "The main ecosystem for AI and data libraries", "Calling a hosted model from Node.js for simple features"],
    ["One app for Android and iOS", "Flutter", "One codebase with a consistent interface", "Native development for heavy platform-specific features"],
    ["Secure, scalable hosting", "AWS", "Broad range of managed services and UK regions", "Another major cloud if you already use one"],
  ],
};

export const INTEGRATION = {
  title: "Integration, Data and Security Considerations",
  items: [
    { icon: "api", title: "APIs and integrations", text: "Most projects connect to something: accounting, CRM, payment, identity or logistics systems. We design the integration layer early, with clear contracts, error handling and logging. See our [REST API design guide](/resources/guides/rest-api-design-guide)." },
    { icon: "database", title: "Databases and data modelling", text: "Relational databases such as PostgreSQL suit most business data; we choose document or search stores only where the data needs it. Our [database design and development](/services/enterprise-cloud/database-design) service covers modelling and migration." },
    { icon: "architecture", title: "Architecture and scale", text: "A well-structured single application is often the right start; services can be split out later when there is a clear reason. Read [monolith vs microservices](/resources/guides/monolith-vs-microservices) for the trade-offs." },
    { icon: "security", title: "Security and UK GDPR", text: "Access control, encryption in transit and at rest, secrets management and data residency are decided at the architecture stage, not added at the end." },
  ],
};

export const RESOURCES = {
  title: "Related Guides, Tools and Templates",
  links: [
    { label: "How to Build a RAG Application", href: "/resources/guides/how-to-build-a-rag-application", kind: "Guide" },
    { label: "PostgreSQL Database Design Guide", href: "/resources/guides/postgresql-database-design", kind: "Guide" },
    { label: "Monolith vs Microservices: How to Choose", href: "/resources/guides/monolith-vs-microservices", kind: "Guide" },
    { label: "Cloud Hosting Cost Planner", href: "/resources/free-tools/cloud-hosting-cost-planner", kind: "Free tool" },
    { label: "API Integration Checker", href: "/resources/free-tools/api-integration-checker", kind: "Free tool" },
    { label: "Software Architecture Document Template", href: "/resources/templates/software-architecture-document-template", kind: "Template" },
    { label: "Migrating an On-Premises Application to AWS", href: "/resources/case-studies/on-premise-to-aws-migration", kind: "Illustrative case study" },
  ],
};

export const FAQS: { q: string; a: string[] }[] = [
  {
    q: "Which technology stack is best for a new web application?",
    a: ["There is no single best stack. For many UK business web applications, a [Next.js](/technologies/nextjs) or [React](/technologies/react) front end with a [Node.js](/technologies/nodejs) API and a PostgreSQL database is a strong, well-supported starting point. A PHP team or a system with many standard business features may be better served by [Laravel](/technologies/laravel). We recommend a stack after understanding your requirements, team and budget."],
  },
  {
    q: "Can you work with the technology we already use?",
    a: ["Often, yes. If your existing system is built on one of the technologies on this page, we can extend or modernise it. If it uses something else, we will tell you honestly whether we are the right team, and what a phased migration would involve if one is justified."],
  },
  {
    q: "Do we have to use AWS?",
    a: ["No. AWS is the cloud platform we cover in most depth, but the applications we build are not tied to it. If you already run on another major cloud or a managed hosting provider, we can deploy there. Our [cloud and DevOps service](/services/enterprise-cloud/cloud-devops) covers the options."],
  },
  {
    q: "Why use Python for AI features if the rest of the system is JavaScript or PHP?",
    a: ["Python has the most mature libraries for machine learning, retrieval and data processing. A common pattern is to run the AI work as a separate Python service that the main application calls through an API, so each part uses the language that suits it. See [Python AI development](/technologies/python-ai)."],
  },
  {
    q: "Will we own the code and be able to maintain it ourselves?",
    a: ["Yes. The technologies we use are open and widely known, the code lives in your repository, and we document architecture and deployment so your own developers or another supplier can take over."],
  },
];

export const FINAL_CTA = {
  title: "Not Sure Which Stack Fits Your Project?",
  titleAccent: "Ask Before You Commit.",
  body: {
    text: "Tell us what you are building, who will use it and what it must connect to. We will recommend a technology stack, explain the trade-offs in plain English and outline the next step. Start by [[link]].",
    link: { anchor: "describing your project to our team", href: "/contact" },
  },
  bring: ["What the system must do", "Existing systems and data", "Who will maintain it", "Budget and timeline constraints"],
  links: [
    { label: "All services", href: "/services" },
    { label: "Software development services", href: "/services/softwaredevelopment" },
    { label: "Hire developers", href: "/hire" },
    { label: "Industries we serve", href: "/industries" },
  ],
};

export const SCHEMA = {
  listName: "Software development technologies",
};
