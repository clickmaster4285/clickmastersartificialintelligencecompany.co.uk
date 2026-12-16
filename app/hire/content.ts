/*
 * /hire: the Hire Developers pillar page.
 * Content from "ClickMasters Hire Developers Pillar Page: SEO Content Pack" (1 Dec 2026)
 * and its hire-pillar-schema.json. Edit copy here; page.jsx only renders it.
 *
 * This page owns "hire software developers", "hire dedicated developers" and "hire remote
 * developers". "Dedicated development team" phrasing belongs to /hire/dedicated-team, so the
 * team model card here stays at one paragraph and links there. Technology and service depth is linked,
 * not repeated. /hire/* sub-pages are linked from the body only once live (pack 14.2):
 * /hire/ai-developers (AI Developers role), /hire/dedicated-team (team model card) and
 * /hire/react-developers (Frontend technology entry), /hire/nodejs-developers (Backend
 * technology entry) and /hire/flutter-developers (Mobile technology entry) are linked.
 * Inline links use [anchor](/path) and render through <RichText>; **bold** is supported.
 * VERIFY comments mark claims the pack says need owner confirmation (section 18).
 */

export const PATH = "/hire";

export const SEO = {
  // The site title template appends " | ClickMasters".
  title: "Hire Software Developers UK | Dedicated Teams",
  description:
    "Hire software developers for UK projects: React, Node.js, Python and AI, Flutter, cloud and database engineers, as a dedicated developer, team or project.",
  ogTitle: "Hire Software Developers and Development Teams | ClickMasters",
  ogDescription:
    "Find the right developers for your product: frontend, backend, full-stack, mobile, AI, cloud and database engineers, engaged in the way that suits you.",
};

/** /contact pre-fills the enquiry from ?service= (see ScopingCallBlock). */
export const CONTACT_HREF = `/contact?service=${encodeURIComponent("hiring developers")}#contact-form`;

export const HERO = {
  eyebrow: "Hire Developers UK",
  title: "Hire Software Developers",
  titleAccent: "for Your Next Digital Project",
  lead:
    "Whether you need one specialist to strengthen your team or a complete squad to build a new product, ClickMasters helps UK businesses find the right software development expertise. That covers web applications and SaaS products, enterprise systems, mobile apps, AI-powered software, cloud infrastructure and the ongoing engineering behind them.",
  audience:
    "We start by understanding what you are building, your existing technology and how you want to work. Then we recommend the roles, skills and engagement model that fit, and confirm who is suitable and available before anything is agreed.",
  // Trust row: verified facts only (pack 1.4).
  stats: [
    { label: "Engineering", value: "Web, mobile, AI and cloud" },
    { label: "Delivery", value: "Two-week sprints, weekly progress reviews" },
    { label: "Commercials", value: "Fixed-price or T&M" },
    { label: "Confidentiality", value: "NDA on request" },
  ],
  figureAlt:
    "Eight developer roles feeding into three engagement models: a dedicated developer, a dedicated development team or project-based delivery",
  trust: [
    "React, Node.js, Python, Laravel, Flutter, AI and cloud engineering",
    "Two-week sprints with weekly progress reviews",
    "Fixed-price or time-and-materials",
    "NDA available on request",
    "Your bespoke code transfers to you under your agreement",
  ],
};

export const EXPERTISE = {
  title: "Find the Right Software Development Expertise",
  intro:
    "Hiring developers is rarely just a question of headcount. A skilled engineer in the wrong technology, or a single developer on a project that needs architecture, testing and design, can cost more than it saves. The right choice depends on what you are building, what already exists and how much of the work you want to direct yourself.",
  questionsTitle: "Six questions that shape who you need",
  questions: [
    { icon: "tech", title: "Which technology fits the problem?", text: "A content-rich public website, a real-time dashboard, a cross-platform mobile app and a document-processing AI tool call for different stacks. Where you already have a codebase, its technology usually decides the skills required." },
    { icon: "complexity", title: "How complex is the project?", text: "A defined feature in a well-structured application may need one experienced developer. A new multi-tenant SaaS product needs architecture, backend, frontend, testing and DevOps skills, which rarely sit in one person." },
    { icon: "capacity", title: "How much capacity do you need, and for how long?", text: "Short bursts of work, a steady backlog and a fixed-scope build each suit a different model." },
    { icon: "architecture", title: "Who owns the technical architecture?", text: "If you have a technical lead, external developers can work within their direction. If not, you need someone who can make and document architecture decisions." },
    { icon: "lifecycle", title: "Where is the product in its lifecycle?", text: "An MVP rewards speed and focus. A mature platform rewards caution, regression testing and knowledge of the existing code." },
    { icon: "maintain", title: "Who will maintain it afterwards?", text: "If your own team will take over, documentation, code reviews and knowledge transfer must be built into the engagement from the start." },
  ],
  handoff:
    "If you would rather hand over the whole outcome than manage developers, our [end-to-end custom software development](/services/software-development/custom-software-development) service takes responsibility for delivery from discovery to support. This page focuses on choosing the people and the working arrangement.",
};

export const ROLES = {
  title: "Explore Developers by Role",
  intro:
    "Each role below describes what the developer does, the technologies involved and when you are likely to need them. Suitability and availability for a specific role are confirmed once we understand your requirements, technology and timescales.",
  // `id` values match the #fragment URLs in the ItemList JSON-LD.
  items: [
    {
      id: "frontend-developers", icon: "frontend", title: "Frontend Developers",
      text: "Frontend developers build everything your users see and interact with in the browser: page layouts, forms, dashboards, navigation, and the connection between the interface and your APIs.",
      responsibilities: "Component-based UI development, responsive layouts for mobile and desktop, state management, API integration, form validation, accessibility to WCAG guidelines, front-end performance and Core Web Vitals, and front-end testing.",
      technologies: "React, Next.js, TypeScript, modern CSS approaches and design-system components.",
      projects: "Customer portals, SaaS dashboards, admin panels, booking and ordering interfaces, marketing sites that need application features.",
      scenario: "Your backend is stable but the interface is slow, inconsistent or hard to change, and your team lacks front-end specialists.",
      more: "See the React and Next.js guidance in [Hire Developers by Technology](#technology).",
    },
    {
      id: "backend-developers", icon: "backend", title: "Backend Developers",
      text: "Backend developers build the server side: the APIs, business rules, data access, authentication and integrations that your applications depend on.",
      responsibilities: "REST and GraphQL API design, authentication and authorisation, database schema and queries, background jobs and queues, third-party integrations, logging, and security controls such as validation and rate limiting.",
      technologies: "Node.js and Express.js, Laravel (PHP), Python, with PostgreSQL, MySQL, MongoDB and Redis.",
      projects: "SaaS back ends, mobile app APIs, integration platforms, internal business systems, AI orchestration layers.",
      scenario: "You need a reliable API for a new mobile app, or an existing backend is struggling with performance, security or integration demands.",
    },
    {
      id: "full-stack-developers", icon: "fullstack", title: "Full-Stack Developers",
      text: "Full-stack developers work across the browser, the server and the database, which makes them valuable for small teams and for features that touch every layer.",
      responsibilities: "End-to-end feature delivery, from database changes and API endpoints to the interface, including tests and deployment.",
      technologies: "React with Node.js (including the MERN stack: MongoDB, Express.js, React and Node.js), Next.js full-stack applications, or Laravel with a JavaScript front end.",
      projects: "MVPs, internal tools, smaller SaaS products and teams that need flexible capacity.",
      scenario: "A start-up needs one or two developers who can take features from idea to production without hand-offs.",
      consider: "On larger or specialised systems, a full-stack developer is most effective alongside specialists in architecture, security or performance.",
      more: "Our [web application development](/services/software-development/web-application-development) service shows how frontend and backend engineering come together in complete products.",
    },
    {
      id: "mobile-app-developers", icon: "mobile", title: "Mobile App Developers",
      text: "Mobile developers build apps for iOS and Android, together with the APIs and services they rely on.",
      responsibilities: "Cross-platform app development, offline behaviour, push notifications, device features such as the camera and location, secure local storage, app store submission and ongoing updates as operating systems change.",
      technologies: "Flutter for iOS and Android from one codebase, connected to backend APIs.",
      projects: "Customer apps, field-service and delivery apps, booking apps, companion apps for an existing web platform.",
      scenario: "You have a web platform and customers now expect a mobile app, without funding two separate native codebases.",
      more: "For complete app projects, see our [mobile app development services](/services/software-development/mobile-app-development).",
    },
    {
      id: "ai-developers", icon: "ai", title: "AI Developers",
      text: "AI developers build software that uses language models, retrieval and automation to do useful work reliably, which takes more than calling a model API.",
      responsibilities: "LLM integration, prompt and output design, retrieval-augmented generation over your documents, AI agents that call your systems through controlled tools, evaluation, guardrails, cost control and logging.",
      technologies: "Python and Node.js, model APIs, vector databases, orchestration frameworks and evaluation tooling.",
      projects: "Internal knowledge assistants, document processing, customer support automation, AI features inside existing products.",
      scenario: "A proof of concept impressed stakeholders, but it needs evaluation, security and integration before real users can rely on it.",
      more: "Our [AI development services](/services/ai-services/ai-development) cover the full range of AI engineering. To add LLM, RAG, agent or machine learning specialists to your team, [hire AI developers](/hire/ai-developers).",
    },
    {
      id: "machine-learning-developers", icon: "ml", title: "Machine Learning Developers",
      text: "Machine learning developers build models that learn from your data to predict, classify or detect patterns, and the pipelines that keep those models accurate.",
      responsibilities: "Data preparation and feature engineering, model training and evaluation against agreed metrics, deployment behind an API, monitoring for drift, and retraining.",
      technologies: "Python and its data and ML ecosystem.",
      projects: "Demand forecasting, churn prediction, fraud and anomaly detection, document classification.",
      scenario: "You have years of operational data and a specific decision you want to improve, and need to know whether the data can support a reliable model.",
      consider: "The quality and quantity of your data determine what is achievable. A data assessment should come before any commitment to accuracy.",
      more: "Read more about our [machine learning development](/services/ai-services/machine-learning) work.",
    },
    {
      id: "cloud-and-devops-engineers", icon: "cloud", title: "Cloud and DevOps Engineers",
      text: "Cloud and DevOps engineers design the environments your software runs in and automate how it is built, tested and released.",
      responsibilities: "Cloud architecture, infrastructure as code, CI/CD pipelines, containers, monitoring and alerting, backups and disaster recovery, security configuration and cost control.",
      technologies: "AWS, Microsoft Azure and Google Cloud; Docker and Kubernetes; Terraform; CI/CD tooling.",
      projects: "Migrating off ageing servers, introducing automated deployments, preparing a product for growth, bringing cloud costs under control.",
      scenario: "Releases are manual and risky, and nobody is confident the backups would actually restore.",
      more: "Our [cloud and DevOps engineering](/services/enterprise-cloud/cloud-devops) page explains this work in detail.",
    },
    {
      id: "database-developers", icon: "database", title: "Database Developers",
      text: "Database developers design how your data is structured, stored, queried and protected, which shapes the performance and reliability of everything built on top.",
      responsibilities: "Data modelling, schema design, indexing and query tuning, migrations between versions or engines, replication and backups, reporting queries and integrations.",
      technologies: "PostgreSQL, MySQL, MongoDB and Redis.",
      projects: "New platforms with complex data, slow applications, consolidating data from several systems, moving between database engines.",
      scenario: "Reports time out and pages slow down as the business grows, and the cause is in the data layer rather than the code.",
      more: "See our [database design and development](/services/enterprise-cloud/database-design) service.",
    },
  ],
  cta: {
    text: "Not sure which role you need? Describe the problem and we will recommend the right mix of skills.",
    label: "Get a recommendation",
  },
};

const TECH_HEADERS = ["Technology", "The developer you may need", "Strong fit", "Limitations to weigh"];

export const TECH = {
  title: "Hire Developers by Technology",
  intro:
    "The technologies below are the ones represented across our services. Each has strengths and limitations, and the best choice depends on your project, existing code and team.",
  frontend: {
    title: "Frontend: React and Next.js",
    logos: ["React", "Next.js"],
    headers: TECH_HEADERS,
    rows: [
      ["React", "A React developer for interactive interfaces and component libraries", "Dashboards, portals, complex forms, single-page applications", "A library rather than a full framework, so routing, data fetching and SEO need deliberate choices"],
      ["Next.js", "A Next.js developer for fast, search-friendly React applications", "Public sites with application features, SaaS front ends, content-heavy platforms", "More architectural decisions (server versus client rendering, caching), and hosting must support its server features"],
    ],
    links: "Our [React development expertise](/technologies/react) and [Next.js application development](/technologies/nextjs) pages explain each in depth. To add React engineers to your team, [hire React developers](/hire/react-developers).",
  },
  backend: {
    title: "Backend: Node.js, Express.js, Laravel and Python",
    logos: ["Node.js", "Laravel"],
    headers: TECH_HEADERS,
    rows: [
      ["Node.js", "A Node.js backend developer", "APIs, real-time features, integrations, one language across front and back end", "CPU-heavy processing needs worker threads or a separate service"],
      ["Express.js", "A Node.js developer experienced with Express", "Lightweight REST APIs and services with full control over structure", "Minimal by design, so structure, validation and security conventions must be set by the team"],
      ["Laravel", "A Laravel (PHP) developer", "Business portals, admin systems, content-driven platforms, rapid delivery with a mature framework", "Best where PHP hosting and skills are already in place; less suited to heavy real-time workloads without extra components"],
      ["Python", "A Python developer", "Data processing, automation, AI and ML services, scripting and integrations", "Often paired with another backend for high-concurrency web APIs, depending on the framework"],
    ],
    links: "Learn more about [Node.js backend development](/technologies/nodejs) and [Laravel development](/technologies/laravel). To add backend engineers to your team, [hire Node.js developers](/hire/nodejs-developers).",
  },
  mobile: {
    title: "Mobile: Flutter",
    logos: ["Flutter"],
    text: "Flutter builds iOS and Android apps, and optionally web and desktop, from a single Dart codebase, with consistent UI across platforms. It suits most business apps and saves maintaining two native codebases. Apps that depend heavily on the newest platform-specific features, or on niche native SDKs, may need native modules or a native approach. See our [Flutter app development](/technologies/flutter) page, or [hire Flutter developers](/hire/flutter-developers) to join your team.",
  },
  ai: {
    title: "AI and Machine Learning",
    intro: "AI work spans several specialisms, and the developer you need depends on the problem:",
    items: [
      ["Python AI", "the main language for data, ML and AI engineering. See [Python and AI development](/technologies/python-ai)."],
      ["Generative AI", "applications that draft, summarise, extract or transform content using language models. See [generative AI development](/services/ai-services/generative-ai-development)."],
      ["RAG", "answering questions from your own documents with citations, which needs careful retrieval, chunking and evaluation. See [retrieval-augmented generation (RAG)](/services/ai-services/rag-development)."],
      ["LLM development and fine-tuning", "adapting models to your domain when prompting and retrieval are not enough. See [LLM development and fine-tuning](/services/ai-services/llm-development-fine-tuning)."],
      ["AI agents", "systems that plan and act through your tools and APIs, with permissions and human approval designed in. See [AI agent development](/services/ai-services/ai-agent-development)."],
      ["Machine learning", "predictive and classification models trained on your data (see the role above)."],
    ],
    limits: "AI output can be wrong, and models change over time. Good AI developers design evaluation, monitoring, fallbacks and human review, not just prompts.",
  },
  cloud: {
    title: "Cloud: AWS and Other Platforms",
    logos: ["AWS", "Microsoft Azure", "Google Cloud"],
    // /technologies/aws-cloud is now live, so the deferred link from pack 14.2 is added.
    text: "AWS offers the broadest range of managed services and suits most cloud-native products. Microsoft Azure often fits organisations built around Microsoft 365 and .NET, and Google Cloud is strong for data and analytics. A cloud engineer should recommend the platform from your requirements and existing estate, not personal preference. Cloud brings elasticity and managed services, but also costs that need active management and configuration that needs security expertise. See our [AWS cloud development](/technologies/aws-cloud) page.",
  },
  databases: {
    title: "Databases: PostgreSQL, MySQL, MongoDB and Redis",
    logos: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
    items: [
      ["PostgreSQL and MySQL", "relational databases for structured, connected data and reliable transactions. They are the default for most business systems."],
      ["MongoDB", "a document database for flexible, evolving data structures. It is less suited to highly relational, transaction-heavy data."],
      ["Redis", "in-memory storage for caching, sessions, rate limiting and job queues, used alongside a primary database rather than instead of one."],
    ],
  },
};

export const PROJECTS = {
  title: "Which Developers Does Your Project Need?",
  intro:
    "The scenarios below show typical skill mixes. Your discovery conversation will refine them.",
  labels: { requirements: "Typical requirements", roles: "Roles", tech: "Technology options", architecture: "Architecture considerations", model: "Engagement model" },
  items: [
    { icon: "custom", title: "Custom software development", requirements: "Software shaped around specific workflows, integrations with existing systems, role-based access.", roles: "Backend and full-stack developers, with a technical lead; a designer for user-facing parts.", tech: "React or Next.js with Node.js, Laravel or Python, plus PostgreSQL.", architecture: "Data model, permissions and integration points decided early.", model: "Project-based for defined scope; dedicated team for evolving systems." },
    { icon: "saas", title: "SaaS product development", requirements: "Multi-tenancy, subscriptions and billing, onboarding, admin tools, frequent releases.", roles: "Full-stack and backend developers, frontend specialist, DevOps engineer, QA.", tech: "Next.js or React with Node.js; PostgreSQL; cloud hosting with CI/CD.", architecture: "Tenant isolation, usage metering, security and release automation.", model: "Dedicated development team." },
    { icon: "rocket", title: "MVP development", requirements: "The smallest product that tests the core idea with real users, delivered quickly.", roles: "One or two full-stack developers, with design and product input.", tech: "Next.js or React with Node.js, or Laravel; managed database and hosting.", architecture: "Keep it simple, but avoid shortcuts in security and data structure that are expensive to undo.", model: "Project-based for the MVP, then a dedicated developer or team. Our [MVP and SaaS development](/services/software-development/mvp-saas-development) service covers this journey." },
    { icon: "enterprise", title: "Enterprise application development", requirements: "Single sign-on, audit trails, complex permissions, integration with core systems, long life.", roles: "Technical lead or architect, backend and frontend developers, QA, DevOps.", tech: "Node.js, Python or Laravel back ends; React or Next.js front ends; relational databases.", architecture: "Modular structure, observability and documentation for long-term maintenance.", model: "Dedicated team, often alongside in-house staff." },
    { icon: "crm", title: "CRM and ERP development", requirements: "Customers, sales, finance, stock or HR processes in connected systems; data migration from spreadsheets or legacy tools.", roles: "Backend developers with business-process experience, database developer, frontend developer.", tech: "Laravel or Node.js with PostgreSQL or MySQL; integrations with accounting and email platforms.", architecture: "A single source of truth for each data type, and careful migration.", model: "Project-based phases, then ongoing support. See [ERP and CRM development](/services/enterprise-cloud/erp-crm-development)." },
    { icon: "cart", title: "E-commerce development", requirements: "Product catalogue, checkout, payments, stock and order integrations, traffic peaks.", roles: "Frontend and backend developers, with DevOps support for scaling.", tech: "Next.js storefronts, Node.js or Laravel back ends, Redis caching, payment provider APIs.", architecture: "Performance under load, payment security and reliable order processing.", model: "Project-based build; dedicated developer for ongoing optimisation." },
    { icon: "web", title: "Web application development", requirements: "Browser-based tools for customers or staff, dashboards, workflows and reporting.", roles: "Full-stack or frontend and backend developers.", tech: "React or Next.js with Node.js, Laravel or Python.", architecture: "API design, authentication and responsive UI.", model: "Any of the three, depending on scope clarity." },
    { icon: "mobile", title: "Mobile application development", requirements: "iOS and Android apps, offline use, notifications, device features, app store releases.", roles: "Flutter developer, backend developer for the API, QA across devices.", tech: "Flutter with a Node.js, Laravel or Python API.", architecture: "API versioning so older app versions keep working; secure on-device storage.", model: "Project-based for the first release; dedicated developer for updates." },
    { icon: "ai", title: "AI-powered software development", requirements: "AI features embedded in a product or workflow, using your data securely.", roles: "AI developer, backend developer, with data and domain input from your side.", tech: "Python or Node.js, model APIs, vector databases.", architecture: "Evaluation, data protection, cost limits and human review.", model: "A time-boxed discovery or proof of concept, then project-based or dedicated." },
    { icon: "api", title: "API and system integration", requirements: "Connecting CRMs, finance systems, e-commerce platforms, partner APIs and internal databases.", roles: "Backend developer with integration experience.", tech: "Node.js or Python services, queues, webhooks.", architecture: "Retries, idempotency, error alerts and API rate limits. For larger estates, see our [microservices architecture](/services/software-development/microservices-architecture) work.", model: "Project-based or a dedicated developer for an integration backlog." },
    { icon: "automation", title: "Business automation", requirements: "Removing manual data entry, document handling and approvals.", roles: "Backend or Python developer, AI developer where documents or language are involved.", tech: "Python, Node.js, workflow tools and AI services.", architecture: "Exception handling and human approval for important decisions. See our [AI automation services](/services/ai-services/ai-automation).", model: "Project-based, often in small phases." },
    { icon: "modernise", title: "Existing software modernisation", requirements: "Updating outdated frameworks, improving performance and security, adding tests, moving to the cloud.", roles: "Senior developers in the existing technology, plus the target technology; DevOps engineer.", tech: "Depend on the current system; gradual migration is usually safer than a rewrite.", architecture: "Understand the code before changing it; add tests around critical behaviour first.", model: "Dedicated developer or team, starting with a technical assessment." },
  ],
};

// VERIFY (pack 18.3): confirm the dedicated developer and team models are offered as
// described (named individuals, minimum commitment, notice periods, replacement policy).
export const MODELS = {
  title: "Dedicated Developer, Development Team or Project-Based Delivery?",
  intro:
    "There are three common ways to engage developers through ClickMasters. The right model depends on how clearly the scope is defined, how much direction you want to provide and how long the need will last. All are agreed in writing, with fixed-price or time-and-materials terms as appropriate.",
  items: [
    { icon: "developer", tag: "One engineer", title: "Dedicated Developer", text: "One developer works on your product as part of your day-to-day workflow. You set priorities from your backlog, typically through your product owner or technical lead. The developer attends your stand-ups and planning, raises pull requests for review and reports progress regularly. This model suits ongoing work with a steady flow of tasks, such as a growing backlog, a product that needs a specialist skill your team lacks, or cover during busy periods. Because you direct the work, your team needs the capacity to prioritise, review and answer questions. It is usually charged on a time-and-materials basis." },
    { icon: "team", tag: "Several roles", title: "Dedicated Development Team", text: "A multi-disciplinary team works on your product. Depending on the requirement, it can include frontend, backend, mobile or AI developers, QA and DevOps support, with a technical lead coordinating architecture and quality and someone accountable for delivery. The team runs in two-week sprints with a progress review of working software every week. You stay in control of the product direction and priorities, while day-to-day technical coordination, code review and testing sit within the team. This model suits new products, major features and longer programmes of work. See how a [dedicated software development team](/hire/dedicated-team) is shaped and run." },
    { icon: "project", tag: "Defined scope", title: "Project-Based Development", text: "We deliver a defined scope against agreed deliverables and milestones. The project starts with discovery to clarify requirements and risks, then moves through design, implementation in sprints, testing, launch and handover. This model suits work that can be specified with reasonable confidence, such as an MVP, an integration or a defined application. It can be priced as fixed-price for the defined scope, with a change process for anything new, or as time-and-materials. Your involvement is highest in discovery, progress reviews and acceptance." },
  ],
  compareTitle: "Comparing the Three Models",
  headers: ["", "Dedicated developer", "Dedicated development team", "Project-based development"],
  rows: [
    ["Structure", "One engineer integrated into your team", "Several roles with a technical lead", "Delivery team responsible for an agreed scope"],
    ["Best suited for", "Ongoing backlog, skill gaps, extra capacity", "New products, major features, long programmes", "Defined projects such as MVPs, integrations or rebuilds"],
    ["Scope flexibility", "High: priorities change sprint by sprint", "High, within team capacity", "Lower: changes go through an agreed change process"],
    ["Client involvement", "High: you direct and review the work", "Medium–high: you set priorities and attend progress reviews", "Highest at discovery, progress reviews and acceptance"],
    ["Project management", "Usually yours", "Shared: product direction yours, delivery coordination ours", "Ours, with regular reporting"],
    ["Commercial basis", "Time-and-materials", "Usually time-and-materials", "Fixed-price or time-and-materials"],
    ["Key considerations", "You need someone to prioritise and review", "Needs a clear product owner on your side", "Needs a reasonably clear scope up front"],
  ],
  outro: "Models can change over time. Many projects start project-based for a first release and continue with a dedicated developer or team.",
  cta: {
    text: "Still deciding between a dedicated developer, a team or a fixed project? We will help you weigh it up.",
    label: "Compare options with us",
  },
};

export const EXTERNAL = {
  title: "Why Businesses Use External Development Expertise",
  gainTitle: "What you gain",
  gains: [
    ["Access to relevant skills", "that are hard to hire for permanently, such as AI, cloud or mobile expertise you need for a specific phase."],
    ["Additional engineering capacity", "for a launch, a backlog or a deadline, without long recruitment cycles."],
    ["Flexible support", "that can grow, shrink or change skill mix as the project moves from build to maintenance."],
    ["Specialist knowledge", "of architecture, security and performance that strengthens decisions as well as delivery."],
    ["Support for in-house teams,", "taking on specific workstreams so your own developers can focus on core work."],
    ["Less recruitment burden:", "no job adverts, interviews or onboarding of permanent staff for short-term needs."],
    ["Cross-functional delivery:", "design, development, testing and DevOps working together rather than sourced separately."],
    ["Structured workflows:", "sprints, reviews and progress updates that make progress visible."],
    ["Knowledge transfer", "through documentation, code reviews and handover, so the knowledge stays with you."],
  ],
  askTitle: "What it asks of you",
  ask:
    "External developers are not a shortcut around product ownership. To work well, you need to provide clear priorities and someone empowered to make decisions, timely answers to questions, access to systems and environments, and time to review progress and pull requests. Remote collaboration needs agreed overlap hours and communication habits. Costs should be compared against the full cost of permanent hiring and the value of the work, not just day rates. Where knowledge must stay in-house for the long term, plan the handover from the start.",
};

export const PROCESS = {
  title: "Our Developer Engagement Process",
  intro: "Here is what happens after you get in touch.",
  steps: [
    { title: "Initial project discussion", text: "A conversation about your goals, the problem you are solving, your existing team and technology, and any timescales or constraints. There is no obligation." },
    { title: "Requirement discovery", text: "We explore the work in more detail: features, users, integrations, data, non-functional needs such as security and performance, and how you prefer to work." },
    { title: "Technical assessment", text: "Where code already exists, we review the codebase, architecture, tests, deployment and documentation (under an NDA if you wish), so recommendations reflect reality." },
    { title: "Developer or team recommendation", text: "We recommend the roles, seniority, skills and engagement model that fit, explain why, and confirm who is suitable and available." },
    { title: "Scope and engagement planning", text: "We agree responsibilities, working hours and overlap, communication, tools, reporting and the definition of done, together with initial priorities or a project plan." },
    { title: "Commercial agreement", text: "A proposal or Statement of Work sets out the model, rates or price, milestones, IP and confidentiality terms. Nothing starts until it is agreed." },
    { title: "Developer onboarding", text: "Access is set up with least privilege, the developer or team learns your codebase, conventions and domain, and environments are confirmed to work." },
    { title: "Development and collaboration", text: "Work proceeds in sprints or agreed milestones, through your repository and task tracker, with regular updates and progress reviews." },
    { title: "Quality assurance and reviews", text: "Code review, automated tests, QA against acceptance criteria and regular review of progress, quality and fit, with issues raised early." },
    { title: "Ongoing improvement and support", text: "The engagement continues, scales or changes as needs evolve, or ends with a structured handover of code, documentation and knowledge." },
  ],
  cta: {
    text: "The first step is a conversation, with no obligation.",
    label: "Start the conversation",
  },
};

export const STANDARDS = {
  title: "Engineering Standards Our Developers Work To",
  intro:
    "Good developers are defined as much by their practices as by the technologies they know. These are the standards we apply, and why they matter to you.",
  headers: ["Practice", "What it means in practice", "Why it matters"],
  rows: [
    ["Software architecture", "Clear boundaries between modules, documented decisions and appropriate patterns for the scale of the system", "Changes stay cheap as the product grows"],
    ["Clean, maintainable code", "Consistent conventions, meaningful names, small focused functions, typed code where appropriate", "Any competent developer, including yours, can pick it up"],
    ["Git and version control", "Every change on a branch, small commits and meaningful messages", "Full history, easy rollback and clear accountability"],
    ["Code reviews", "Pull requests reviewed before merging, by our team, yours or both", "Defects and design problems caught early, and knowledge shared"],
    ["Testing and QA", "Automated unit and integration tests for important logic, end-to-end tests for key journeys, and manual QA against acceptance criteria", "Fewer regressions and confidence to release"],
    ["API development", "Consistent, versioned and documented APIs (for example with OpenAPI), with input validation", "Integrations are predictable and safe to change"],
    ["Database design", "Models based on how data is used, with indexes, constraints and migration scripts", "Performance and data integrity as volumes grow"],
    ["Application security", "Server-side authorisation, validated input, OWASP-aware practices, dependency scanning and no secrets in code", "Fewer vulnerabilities and less exposure of personal data"],
    ["Performance", "Measuring before optimising, caching where it helps, efficient queries and front-end performance budgets", "Fast experiences without wasted effort"],
    ["Documentation", "READMEs, setup guides, architecture notes and runbooks kept with the code", "Onboarding and handover do not depend on one person's memory"],
    ["CI/CD", "Automated build, test and deployment pipelines", "Releases become routine and reversible"],
    ["Cloud deployment", "Infrastructure defined as code, separate environments and managed services where sensible", "Reproducible, secure environments"],
    ["Monitoring", "Logs, metrics, error tracking and alerts", "Problems found before customers report them"],
    ["Knowledge transfer", "Pairing, walkthroughs, recorded decisions and handover sessions", "Your team can own the software"],
  ],
};

// VERIFY (pack 18.1–18.2): where developers are based and their working hours. Do not
// add "UK-based developers" or specific time zones until confirmed.
export const COLLAB = {
  title: "Working Alongside Your Existing Team",
  intro: "External developers work best when they are treated as part of the team, with clear boundaries.",
  withTitle: "Who our developers work with",
  with: [
    { icon: "devs", title: "In-house developers", text: "Shared repositories, coding conventions and review processes. We follow your standards where they exist and help establish them where they do not." },
    { icon: "product", title: "Product managers", text: "Priorities come from your product owner. Our developers help shape stories, estimate work and flag trade-offs." },
    { icon: "architecture", title: "Technical leads", text: "Architecture decisions are agreed with your lead. Significant changes are proposed and documented, not made unilaterally." },
    { icon: "design", title: "Designers", text: "Work from your designs and design system, with early feedback on feasibility and accessibility." },
    { icon: "qa", title: "QA engineers", text: "Shared acceptance criteria, test environments and defect workflows." },
    { icon: "stakeholders", title: "Business stakeholders", text: "Progress reviews in plain language, focused on outcomes rather than technical detail." },
  ],
  dailyTitle: "How collaboration works day to day",
  daily: [
    ["Communication", "agreed channels for quick questions and decisions, with regular video calls for planning and progress reviews."],
    ["Task management", "work tracked in your existing tool where you have one. If you do not, we agree a simple setup at the start."],
    ["Sprint planning", "two-week sprints with planning, progress reviews and retrospectives where the model suits them. Lighter check-ins work for small engagements."],
    ["Repository access", "your repositories, or ours with access for you, set out in the agreement."],
    ["Code reviews", "by default, every change goes through a pull request; you decide who must approve merges to your main branch."],
    ["Documentation and reporting", "progress summaries, time reports for time-and-materials work, and updated documentation with each significant change."],
    ["Time zones", "overlap hours and response expectations are agreed up front, so questions do not wait a day for an answer."],
    ["Responsibility boundaries", "a written split of who owns product decisions, architecture, code quality, testing, deployment and production support."],
  ],
  outro:
    "Businesses that mainly want to add individual engineers into their own team often call this team extension or [IT staff augmentation](/hire/staff-augmentation). The same principles apply.",
};

// VERIFY (pack 18.4–18.5): {{IP_TRANSFER_POINT}} in the terms, and that a DPA is offered
// where ClickMasters acts as a processor. Copy deliberately says "as set out in your agreement".
export const SECURITY = {
  title: "Security, Confidentiality and Intellectual Property",
  intro:
    "When developers join your project, they may see your code, data and plans. These protections are built into how we work. Your agreement should always state them explicitly.",
  items: [
    { icon: "repo", title: "Controlled repository access", text: "Individual named accounts, never shared logins, with access removed promptly when an engagement ends." },
    { icon: "least", title: "Least privilege", text: "Developers receive only the access their work requires. Production access is limited, logged and granted only where agreed." },
    { icon: "key", title: "Secure credentials", text: "Secrets held in password managers or secrets stores, never in code, chat messages or email." },
    { icon: "data", title: "Data protection", text: "Test environments use anonymised or synthetic data where possible. Where personal data must be processed, roles and responsibilities under UK GDPR are agreed in writing, including a data processing agreement where we act as a processor." },
    { icon: "confidential", title: "Confidentiality", text: "Our terms include confidentiality obligations covering source code, data, credentials and business plans. People who work on your project, including any subcontractors under our supervision, are bound by equivalent obligations." },
    { icon: "nda", title: "NDA", text: "We will sign a reasonable non-disclosure agreement before you share confidential details, if you ask us to." },
    { icon: "ip", title: "Source-code ownership and IP", text: "Under our terms, intellectual property created specifically for you (Bespoke IP) transfers to you at the point set out in your agreement. Pre-existing tools and reusable components (Background IP) remain ours, but you receive a perpetual, royalty-free licence to use and modify them as part of your software. Your agreement should state the transfer point and any exceptions clearly." },
    { icon: "oss", title: "Open source", text: "Open-source components remain under their own licences. We do not knowingly include licences that would require you to publish your proprietary code unless you agree in writing." },
    { icon: "handover", title: "Documentation and handover", text: "Documentation is a deliverable, and at the end of an engagement we can hand over code, credentials, documentation and knowledge in a structured way." },
  ],
  disclaimer:
    "This is a summary, not legal advice. The contract terms that apply to your engagement govern ownership and permitted use, and you may wish to take independent legal advice on them.",
  cta: {
    text: "Need an NDA before sharing details? Ask, and we will sign a reasonable one first.",
    label: "Request an NDA",
  },
};

export const INDUSTRIES = {
  title: "Development Expertise for Your Industry",
  intro:
    "Different sectors need different combinations of skills. These are typical requirements, not claims of sector certification or regulatory approval.",
  items: [
    { icon: "health", title: "Healthcare", text: "Developers who understand special category data, access controls, audit trails and integration with existing clinical and administrative systems: backend, security-minded cloud and AI developers for document automation. See our [healthcare software development](/industries/healthcare) page." },
    { icon: "finance", title: "Finance and FinTech", text: "Backend and database developers who design for accuracy, auditability and resilience, with secure integrations to payment and banking APIs and careful handling of financial data. See [finance and FinTech software](/industries/finance)." },
    { icon: "cart", title: "E-commerce", text: "Frontend developers for fast storefronts, backend developers for orders, stock and payments, and DevOps support for traffic peaks. See [e-commerce development](/industries/ecommerce)." },
    { icon: "education", title: "Education and EdTech", text: "Full-stack developers for learning platforms, assessment and reporting tools, mobile developers for learner apps, and AI developers for tutoring and content assistants, with attention to accessibility and safeguarding data. See [EdTech software development](/industries/edtech)." },
    { icon: "truck", title: "Logistics", text: "Backend developers for integrations and event processing, mobile developers for drivers and warehouse staff, and frontend developers for live tracking dashboards. See [logistics software development](/industries/logistics)." },
    { icon: "home", title: "Real estate", text: "Full-stack developers for listings, tenant and landlord portals, document handling and CRM integrations. See [real estate software development](/industries/real-estate)." },
    { icon: "saas", title: "Enterprise SaaS", text: "Teams with architecture, multi-tenant backend, frontend, DevOps and QA skills, able to ship frequently without disrupting customers. See [enterprise SaaS development](/industries/enterprise-saas)." },
    { icon: "briefcase", title: "Professional services", text: "Developers for client portals, document automation, time and billing integrations and secure file sharing. These are often modest systems where reliability and security matter more than scale." },
  ],
};

export const WHY = {
  title: "Why Work with ClickMasters?",
  items: [
    { icon: "stack", title: "Breadth across the stack", text: "Web, mobile, backend, AI, cloud and database engineering under one roof, so a project that needs several skills does not need several suppliers." },
    { icon: "ai", title: "AI engineering alongside conventional development", text: "Generative AI, RAG, agents and machine learning built into real business software, with the evaluation and controls that make them dependable." },
    { icon: "fit", title: "Recommendations based on fit", text: "We suggest the technology, roles and model your project needs, including a smaller engagement than you expected where that fits better." },
    { icon: "visible", title: "Structured, visible delivery", text: "Two-week sprints, weekly progress reviews and regular reporting." },
    { icon: "commercial", title: "Flexible commercial models", text: "Fixed-price or time-and-materials, agreed in writing before work starts." },
    { icon: "ip", title: "Clear terms on IP and confidentiality", text: "Bespoke IP transfers to you under your agreement, and an NDA is available on request." },
    { icon: "standards", title: "Engineering standards as standard", text: "Code review, testing, documentation and security practices are part of the work, not optional extras." },
  ],
  about: "Find out more [about ClickMasters](/about) and how we approach software for UK organisations.",
};

/** 15 FAQs. The FAQPage JSON-LD is built from this same array, so text matches exactly. */
export const FAQS = [
  { q: "How can I hire software developers in the UK?", a: ["There are three broad routes: recruit permanent staff, engage freelancers directly, or work with a software development company that provides developers or teams under a commercial agreement. Permanent hiring suits long-term core roles but takes time and carries employment costs. Freelancers can be flexible but need you to manage vetting, quality and continuity. With ClickMasters, you start with a conversation about your project. We assess the skills it needs, recommend a dedicated developer, team or project-based model, confirm suitability and availability, and agree terms in writing before work starts. Our developers work remotely with your team over video calls and your collaboration tools, and the engagement can be scaled or changed as your needs develop."] },
  { q: "Can I hire a dedicated software developer for my business?", a: ["Yes, subject to the skills required and availability. A dedicated developer works on your product as part of your team, taking tasks from your backlog, joining your planning and stand-ups, and submitting work through your repository for review. This suits a steady stream of work, a specific skill gap or extra capacity during busy periods. You direct priorities, so you need a product owner or technical lead who can prioritise and review. Dedicated developers are usually engaged on a time-and-materials basis, with regular time reports. We will recommend a team rather than one developer if the work needs skills, such as architecture, testing or DevOps, that one person cannot reasonably cover."] },
  { q: "What is the difference between a dedicated developer and a development team?", a: ["A dedicated developer is one engineer integrated into your workflow, and you usually provide the direction, prioritisation and technical leadership. A dedicated development team brings several roles together, such as frontend, backend, mobile or AI developers, QA and DevOps, with a technical lead coordinating architecture, code review and quality. You still own the product direction and priorities, but much of the day-to-day technical coordination sits within the team. Choose a developer when you have an established team and need more capacity or a particular skill. Choose a team when you are building something new or substantial, or lack internal technical leadership."] },
  { q: "Which types of software developers can I hire?", a: ["Our services cover frontend developers (React and Next.js), backend developers (Node.js and Express.js, Laravel and Python), full-stack developers (including MERN and Next.js full-stack), Flutter mobile app developers, AI developers (generative AI, RAG, LLM integration and fine-tuning, AI agents), machine learning developers, cloud and DevOps engineers (AWS, Azure and Google Cloud, CI/CD, Docker, Kubernetes, Terraform), and database developers (PostgreSQL, MySQL, MongoDB and Redis). The exact people proposed for an engagement depend on your requirements, the seniority needed and availability, which we confirm before anything is agreed. If you are unsure which role you need, describe the problem and we will recommend one."] },
  { q: "Can I hire React and Next.js developers?", a: ["Yes. React developers build interactive, component-based interfaces such as dashboards, portals and complex forms. Next.js developers build React applications with server rendering, routing and caching, which suit public, search-visible sites and SaaS front ends. When assessing your need, we consider whether you are starting fresh or extending an existing codebase, which React or Next.js version and router you use, how you manage state and data fetching, your design system and your accessibility requirements. Many projects also need backend capability, so we will discuss whether a frontend specialist or a full-stack developer is the better fit."] },
  { q: "Can I hire Node.js and MERN stack developers?", a: ["Yes. Node.js developers build APIs, backend services, integrations, background jobs and real-time features. MERN stack developers work across MongoDB, Express.js, React and Node.js, using JavaScript or TypeScript throughout. MERN suits products with evolving data and rich interfaces. For highly relational, transaction-heavy data, a Node.js back end with PostgreSQL is often a better fit, and we will say so. Good Node.js engineering also covers input validation, server-side authorisation, error handling, logging, tests and handling CPU-heavy work without blocking the server. We look for these practices as well as framework knowledge."] },
  { q: "Can I hire Python and AI developers?", a: ["Yes. Python developers handle data processing, automation, integrations and backend services. AI developers build applications using language models, retrieval-augmented generation over your documents, AI agents, and machine learning models trained on your data. Production AI involves more than model calls: evaluation against real examples, guardrails, data protection, cost and rate limits, monitoring and human review where outputs affect decisions. Where the problem is not yet clearly defined, we often recommend a short discovery or proof-of-concept phase to test feasibility with your data before committing to a larger engagement."] },
  { q: "Can I hire Flutter developers for mobile applications?", a: ["Yes. Flutter developers build iOS and Android apps from one codebase, which reduces duplicated effort and keeps the experience consistent across platforms. The work typically covers UI development, state management, API integration, offline behaviour, push notifications, device features, secure storage, testing on real devices and app store releases. Most apps also need a backend, so we will discuss whether you need a backend developer alongside the Flutter developer. If your app depends on very new platform-specific features or niche native SDKs, we will explain where native code or a native approach may be required."] },
  { q: "Can I hire developers for an existing software project?", a: ["Yes, and this is common. We usually start with a technical assessment of the codebase, architecture, tests, deployment process, documentation and known issues, under an NDA if you wish. That shows which skills are needed, what risks exist and how quickly new developers can become productive. Onboarding depends on code quality and documentation. Well-structured projects are quicker to pick up, while undocumented or fragile systems may need time spent on understanding and stabilising before new features. We will be candid about what we find, including where refactoring or testing should come before new development."] },
  { q: "Can your developers work with our in-house team?", a: ["Yes. Our developers can work within your team's processes: your repositories, branching strategy, code review rules, task tracker and sprint ceremonies. Before starting, we agree who owns product decisions, architecture, code approval, testing, deployment and production support, so responsibilities are clear. We follow your coding standards and help define them where they do not exist. Knowledge sharing works in both directions through code reviews, documentation and walkthroughs, so your team understands everything delivered. Where your team will take over the work, we plan the handover from the start rather than at the end."] },
  { q: "How does remote software development collaboration work?", a: ["Remote collaboration depends on clear habits rather than particular tools. At the start, we agree communication channels, overlap hours when your team and our developers are available together, response expectations, and the schedule of stand-ups, planning sessions and progress reviews. Work is tracked in a shared task board, code goes through your repository with pull requests, and progress is visible through weekly progress reviews of working software and written updates. Decisions are recorded in tickets or documentation, not left in calls. Our projects run remotely, with discovery workshops, sprint reviews and walkthroughs over video call, and you can reach us on our UK phone line."] },
  { q: "How do you assess which developer skills a project requires?", a: ["We start from the outcome you need, not a job title. We look at the product's purpose, users and features; the existing technology and code, if any; integrations; data and security requirements; expected scale; timescales; and what your in-house team already covers. Where code exists, a technical review shows its condition and which skills are needed to work on it safely. From this we recommend roles, seniority, technologies and an engagement model, explain the reasoning and note any risks or assumptions. If the requirement is still unclear, a short discovery phase is usually a better first step than committing to a team."] },
  { q: "Who owns the source code and intellectual property?", a: ["Under our terms, intellectual property created specifically for you (Bespoke IP) transfers to you at the point set out in your agreement, and we will sign any documents needed to confirm it. Your own materials remain yours throughout. Pre-existing tools, libraries and reusable components (Background IP) stay with us, but where they are part of your software you receive a non-exclusive, perpetual, worldwide, royalty-free licence to use, copy and modify them for your business, including through your own developers. Open-source components remain under their own licences. Your Statement of Work should confirm the transfer point and any exceptions, and you may wish to take independent legal advice."] },
  { q: "How long can I engage a dedicated developer?", a: ["The duration is agreed to suit the work. Engagements can cover a defined phase, such as a feature, a migration or a launch period, or continue on an ongoing basis while there is a backlog. The agreement sets out the expected duration, notice periods and how the engagement can be scaled up, down or changed in skill mix. For longer engagements, we recommend periodic reviews of priorities, quality and fit. If you plan to bring the work in-house eventually, we build documentation and knowledge transfer into the engagement so the transition is orderly."] },
  // Final 22-page SEO task (Dec 2026): three FAQs added before the cost question.
  { q: "Can I hire a software development company instead of individual developers?", a: ["Yes. With project-based delivery you hire ClickMasters as the development company responsible for the outcome: we assemble the team, manage the work and deliver against an agreed scope. With a dedicated developer or team, you direct the day-to-day priorities."] },
  { q: "Can I hire developers with payment processing experience?", a: ["You can request backend developers for payment integration work, such as connecting a payment gateway and handling webhooks, refunds and reconciliation. Card data carries security obligations under PCI DSS, so we scope which parts are handled by the gateway and which by your system before work starts."] },
  // VERIFY: "day-to-day environment administration" as a standalone engagement.
  { q: "Can I hire DevOps or system administration engineers?", a: ["Yes. Cloud and DevOps engineers can take on infrastructure automation, deployment pipelines, monitoring, backups and day-to-day environment administration, either alongside developers or as a separate engagement."] },
  { q: "How much does it cost to hire software developers in the UK?", a: ["Costs depend on the roles and seniority required, the technologies, how many developers are involved, the duration and time commitment, the engagement model, and how much management, QA and DevOps support is included. Dedicated developers and teams are usually charged on a time-and-materials basis at agreed rates. Project-based work can be fixed-price for a defined scope or time-and-materials. Third-party costs such as hosting, software licences and AI model usage are separate. We do not publish standard rates because they would not reflect your requirement. After an initial discussion, we provide a written proposal setting out the recommended team, the commercial basis and what is included."] },
];

export const FINAL_CTA = {
  title: "Tell Us What You Need",
  titleAccent: "to Build",
  body: {
    text: "The more you share, the more useful our first conversation will be. You do not need a full specification. A few notes on the points listed here are enough. An enquiry is the start of a technical discussion, not a commitment. We will come back with questions and, where we can help, a suggested way forward. Our contact form opens your email app with your details filled in, ready to send.",
  },
  bring: [
    "Your objectives: what you want to build or improve, and why",
    "The role or roles you think you need, or simply the problem",
    "Preferred or existing technology, if any",
    "Existing application details: what exists today and where the code lives",
    "Your preferred engagement model: dedicated developer, team, project-based or undecided",
    "A budget range, if you are happy to share one",
    "When you would like to start",
  ],
};

/** Service node for the JSON-LD graph (hire-pillar-schema.json). No prices, ratings or availability claims. */
export const SCHEMA_SERVICE = {
  name: "Hire Software Developers",
  serviceType: ["Software developer hiring and dedicated development teams"],
  description:
    "Dedicated developers, development teams and project-based software development for UK businesses, matched to project scope, technology and availability.",
  catalogName: "Developer engagement models and roles",
  catalog: [
    "Dedicated developer",
    "Dedicated development team",
    "Project-based software development",
    ...ROLES.items.map((r) => r.title),
  ],
};
