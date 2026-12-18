/*
 * /hire/nodejs-developers: the Hire Node.js Developers page.
 * Content from "ClickMasters Hire Node.js Developers Page: SEO Content Pack" (2 Dec 2026)
 * and its hire-nodejs-developers-schema.json. Edit copy here; page.jsx only renders it.
 *
 * This page owns "hire Node.js developers (UK)", "Node.js developers for hire", "hire dedicated
 * Node.js developers", "Node.js backend / API developers", "remote Node.js developers" and
 * "Express.js developers for hire". "Node.js development services/company" belongs to
 * /technologies/nodejs: this page never uses it in headings, does not re-explain Node.js and
 * links there once for technology depth. The full-stack profile is written from the backend side
 * so it does not compete with /hire/react-developers.
 * Inline links use [anchor](/path) and render through <RichText>; `code` spans are supported in
 * body copy (not in FAQs, which are also used verbatim in JSON-LD).
 * VERIFY comments mark items the pack says need owner confirmation (section 15).
 */

export const PATH = "/hire/nodejs-developers";

export const SEO = {
  // The site title template appends " | ClickMasters" (58 characters rendered; CAU-05 cut it from 66).
  title: "Hire Node.js Developers UK | Backend & APIs",
  description:
    "Hire Node.js developers for UK projects: backend, API and real-time engineers for SaaS and enterprise systems, as a developer, team or project.",
  ogTitle: "Hire Node.js Developers | ClickMasters",
  ogDescription:
    "Node.js and TypeScript backend developers for APIs, integrations, SaaS and real-time systems, working with your team.",
};

/** /contact pre-fills the enquiry from ?service= (see ScopingCallBlock). */
export const CONTACT_HREF = `/contact?service=${encodeURIComponent("hiring Node.js developers")}#contact-form`;

export const HERO = {
  eyebrow: "Hire Node.js Developers UK",
  title: "Hire Node.js Developers",
  titleAccent: "to Build Scalable Backend Applications",
  lead:
    "The backend is where your business rules, data and integrations live, and where reliability problems usually start. When you hire a Node.js developer through ClickMasters, you get an engineer who designs and builds APIs, server-side applications, integrations and real-time services that are secure, tested and maintainable.",
  audience:
    "Whether you need one backend specialist to strengthen your team, want to hire Node.js programmers for an ongoing roadmap, or need a small team to build a new SaaS backend, we start with your architecture, data and existing systems, then recommend the skills that fit.",
  // Hero trust row: condensed from the pack's five hero bullets.
  stats: [
    { label: "Developers", value: "Node.js backend and API engineers" },
    { label: "Data", value: "PostgreSQL, MongoDB, MySQL, Redis" },
    { label: "Builds", value: "SaaS, enterprise and real-time backends" },
    { label: "Engagement", value: "Individual, dedicated, team or project" },
  ],
  figureAlt: "Node.js developer building a backend API connected to a database and third-party services",
};

export const BUILD = {
  title: "Hire Node Developers for Backend Development",
  intro:
    "Node.js is a strong fit for I/O-heavy work: APIs, integrations and many simultaneous connections. It is not automatically the best choice for every workload; long-running, CPU-intensive computation such as heavy numerical processing is often better handled by worker threads, a separate service or another language. The Node.js developers for hire through ClickMasters work on:",
  headers: ["What they build", "Business purpose", "Technical requirements the developer must handle"],
  rows: [
    ["Custom backend applications", "Business logic behind a bespoke system", "Layered structure, validation, permissions, audit logging"],
    ["REST APIs", "Exposing data and actions to web, mobile and partner apps", "Resource design, versioning, pagination, consistent errors, OpenAPI documentation"],
    ["GraphQL APIs (where appropriate)", "Flexible data access for data-rich screens or several clients", "Schema design, resolver performance (avoiding N+1 queries), query depth limits, authorisation per field"],
    ["SaaS application backends", "The engine of a subscription product", "Multi-tenancy, organisation and user management, billing webhooks, feature flags"],
    ["Enterprise software backends", "Long-lived internal and B2B systems", "Single sign-on, granular roles, auditability, integration with core systems"],
    ["Real-time applications", "Live dashboards, chat, tracking", "WebSockets or Server-Sent Events, scaling connections across instances"],
    ["CRM and ERP backends", "Customer, sales, stock or finance processes", "Transactional consistency, data migration, integration with accounting and email platforms"],
    ["E-commerce backends", "Catalogue, orders, payments and stock", "Idempotent payment handling, stock reservation, webhooks, caching for peak traffic"],
    ["Authentication and authorisation systems", "Secure sign-in and access control", "Sessions or tokens, OAuth 2.0 / OpenID Connect, multi-factor flows, role- or attribute-based access"],
    ["Microservices and distributed applications", "Independently deployable parts of a larger system", "Service boundaries, messaging, retries, observability across services"],
    ["API integrations and automation", "Connecting your platforms and removing manual work", "Webhooks, queues, retries with backoff, rate-limit handling, reconciliation. Related: [AI automation services](/services/ai-services/ai-automation)."],
    ["AI-powered application backends", "Serving LLM, retrieval and agent features securely", "Provider SDKs, streaming, timeouts and cost controls; works with [AI developers](/hire/ai-developers)"],
    ["Data-driven web applications", "Reporting and analytics behind dashboards", "Efficient queries, aggregation, caching, export jobs"],
    ["Existing Node.js application modernisation", "Making an ageing backend safe to change", "Upgrading to a current LTS release and Express 5, moving callbacks to `async`/`await`, adding TypeScript and tests"],
  ],
  handoff:
    "If you would prefer to hand over the whole system rather than hire people, see our [custom software development](/services/software-development/custom-software-development) service.",
};

export const SPECIALISATIONS = {
  title: "Hire a Node.js Developer for Your Project",
  intro:
    "Node.js software developers share a runtime, but their day-to-day strengths differ. Matching the profile to the problem saves time on both sides, so start from the developer your project actually needs.",
  items: [
    { id: "nodejs-backend-developer", icon: "backend", title: "Node.js Backend Developer", text: "Builds server-side logic, business rules, data processing and the APIs that expose them.", choose: "You need a backend built or extended and the API consumers already exist or are being built by others.", lookFor: "Clean separation of routes, business logic and data access; sound error handling; database skills." },
    { id: "nodejs-api-developer", icon: "api", title: "Node.js API Developer", text: "Specialises in designing, securing and documenting APIs and integrations used by other teams, partners or customers.", choose: "Your API is a product in itself, or you are integrating many third-party systems.", lookFor: "Versioning strategy, OpenAPI documentation, validation, rate limiting and backwards compatibility." },
    { id: "nodejs-typescript-developer", icon: "typescript", title: "Node.js and TypeScript Developer", text: "Builds type-safe backend services in which request bodies, database models and service interfaces are typed and validated.", choose: "The codebase will grow, several developers share it, or mistakes are expensive. For most new business backends, TypeScript is the sensible default.", lookFor: "Runtime validation of external input alongside static types (types alone do not validate incoming data)." },
    { id: "full-stack-nodejs-developer", icon: "fullstack", title: "Full-Stack Node.js Developer", text: "Works across a Node.js backend and a frontend such as React or Next.js, where they have genuine experience on both sides.", choose: "A small team or MVP needs versatility, or features cut across API, database and interface.", lookFor: "Backend depth first (data modelling, security, testing). If frontend depth matters more, see [hire React developers](/hire/react-developers)." },
    { id: "nodejs-microservices-developer", icon: "microservices", title: "Node.js Microservices Developer", text: "Works on independently deployable services, the communication between them and the operational concerns of distributed systems.", choose: "You already run, or genuinely need, several services owned by different teams. A well-structured modular application is often a better starting point. Related: [microservices architecture](/services/software-development/microservices-architecture).", lookFor: "Experience with message queues, idempotency, distributed tracing and failure handling." },
    { id: "nodejs-realtime-developer", icon: "realtime", title: "Node.js Real-Time Application Developer", text: "Builds live features with WebSockets, Server-Sent Events and pub/sub messaging.", choose: "Users need to see changes as they happen, such as tracking, collaboration, chat or live dashboards.", lookFor: "Experience scaling connections across several server instances, handling reconnection and keeping message ordering sensible." },
  ],
  cta: {
    text: "Not sure which profile fits your backend? Describe the system and we will recommend the right Node.js skills.",
    label: "Discuss Your Backend Project",
  },
};

export const FRAMEWORKS = {
  title: "Node.js, Express.js, NestJS or Fastify: What Should You Hire For?",
  intro:
    "Node.js is a JavaScript runtime: it runs JavaScript on the server. Express.js, NestJS and Fastify are frameworks that run on Node.js and give structure to web applications and APIs. Which one your project uses changes the experience you should hire for.",
  headers: ["", "Express.js", "NestJS", "Fastify"],
  rows: [
    ["What it is", "Minimal, unopinionated web framework for Node.js (version 5 is current)", "Structured framework built with TypeScript, using modules, controllers and dependency injection; runs on Express by default or Fastify", "Low-overhead web framework with schema-based validation and a plugin architecture"],
    ["Structure", "You decide the architecture", "Conventions built in", "Plugins and schemas; architecture largely yours"],
    ["Best suited to", "Small to medium APIs, existing codebases, teams who want flexibility", "Larger, long-lived backends and teams who value consistent structure", "Performance-sensitive APIs and teams who like schema-first validation"],
    ["What to hire for", "Strong Node.js fundamentals and discipline in structuring code", "NestJS patterns (modules, providers, guards, interceptors) plus TypeScript", "Fastify plugins, JSON Schema validation and its lifecycle hooks"],
  ],
  takeaway:
    "If you are looking for Express.js developers for hire to work on an existing product, check they know Express 5, which changed how errors from `async` handlers are handled and removed several older APIs. If your backend uses NestJS, hire for NestJS experience explicitly; it is learnable for a strong Node.js developer, but the conventions matter. Our [Node.js development](/technologies/nodejs) page explains backend architecture in more depth.",
};

// VERIFY (pack 15.1): NestJS, Fastify, BullMQ, Jest, Vitest, Supertest, Playwright and Socket.IO are
// presented as project-dependent skills, never as ClickMasters' standard stack. Confirm with the
// engineering team (the /technologies/nodejs page deliberately does not name them yet).
export const SKILLS = {
  title: "Skills to Look For When You Hire Node.js Developers",
  intro:
    "The exact mix depends on your architecture and scope: an integration service needs different depth from a multi-tenant SaaS backend.",
  groups: [
    {
      icon: "typescript", title: "JavaScript and TypeScript",
      items: [
        "Modern JavaScript and ES modules.",
        "Promises and `async`/`await`, including running work in parallel safely and handling rejections.",
        "Event-driven programming with emitters, and callbacks in older code.",
        "TypeScript for typed services, models and API contracts.",
        "Consistent error handling: typed errors, central handlers and no swallowed failures.",
      ],
    },
    {
      icon: "node", title: "Node.js runtime",
      items: [
        "How the event loop enables non-blocking I/O, and what blocks it (synchronous CPU-heavy code, large JSON parsing).",
        "Streams and buffers for large files and data transfers without exhausting memory.",
        "Process management: graceful shutdown, clustering or multiple instances, worker threads for CPU-bound tasks.",
        "Awareness of LTS releases and upgrade paths; production systems should run on a supported LTS version.",
      ],
    },
    {
      icon: "architecture", title: "Backend frameworks",
      items: [
        "Express.js, NestJS or Fastify, chosen to suit the application, team and existing code.",
        "Middleware design, routing, dependency management and configuration per environment.",
      ],
    },
    {
      icon: "api", title: "API development",
      items: [
        "REST architecture, and GraphQL where relevant.",
        "API versioning, request validation and consistent error responses.",
        "Authentication and authorisation enforced on every request.",
        "Rate limiting and abuse protection.",
        "API documentation, typically OpenAPI.",
      ],
    },
    {
      icon: "database", title: "Database engineering",
      items: [
        "MongoDB, PostgreSQL, MySQL and Redis, according to the data model.",
        "Schema design, indexing and query optimisation.",
        "Transactions and data validation.",
        "Migrations that can be run and rolled back safely.",
      ],
    },
    {
      icon: "test", title: "Testing and quality",
      items: [
        "Unit and integration tests, with Jest, Vitest or the built-in Node.js test runner.",
        "API tests with Supertest or similar, against a real test database where possible.",
        "End-to-end tests with Playwright where the backend supports a user-facing journey.",
        "Linting, type checking and code review as everyday practice.",
      ],
    },
  ],
};

export const ECOSYSTEM = {
  title: "The Node.js Ecosystem Your Developer May Work With",
  intro: "No application uses all of these. On an existing system, your developer works with what you already have.",
  groups: [
    { area: "Runtime and languages", logos: ["Node.js", "TypeScript"], items: [["Node.js", "JavaScript runtime for servers, APIs, tools and scripts"], ["JavaScript, TypeScript", "The language, and its typed superset for safer large codebases"]] },
    { area: "Backend frameworks", items: [["Express.js", "Minimal web framework; the most widely used in Node.js"], ["NestJS", "Opinionated, TypeScript-first framework for structured applications"], ["Fastify", "Low-overhead framework with schema-based validation"]] },
    { area: "API technologies", items: [["REST", "Resource-based HTTP APIs; the default for most integrations"], ["GraphQL", "Client-defined queries for data-rich interfaces"], ["WebSockets", "Two-way, persistent connections for real-time features (servers use libraries such as `ws` or Socket.IO)"]] },
    { area: "Databases and caching", logos: ["PostgreSQL", "MongoDB", "Redis"], items: [["MongoDB", "Document database for flexible or varied data"], ["PostgreSQL, MySQL", "Relational databases for structured data, relationships and transactions"], ["Redis", "In-memory store for caching, sessions, rate limits and queues"]] },
    { area: "Messaging and background processing", items: [["BullMQ", "Job and message queue for Node.js, using Redis by default"], ["Message queues, event-driven processing, background jobs", "Moving slow or failure-prone work out of request handling and decoupling services"]] },
    { area: "Authentication and security", items: [["Session-based authentication", "Server-side sessions, often the simplest secure option for web apps"], ["JWT (where appropriate)", "Signed tokens, useful between services or for APIs; needs careful expiry and revocation design"], ["OAuth 2.0 and OpenID Connect", "Sign-in with identity providers and single sign-on"], ["Role-based access control", "Permissions by role, enforced on the server"]] },
    { area: "Cloud and deployment", logos: ["AWS", "Docker"], items: [["AWS", "Hosting, managed databases, queues and serverless. See [AWS cloud development](/technologies/aws-cloud)."], ["Docker, CI/CD", "Consistent environments and automated test and release pipelines"], ["Reverse proxies", "TLS termination, load balancing and request limits in front of Node.js"], ["Monitoring and logging", "Structured logs, metrics, tracing and alerts"]] },
  ],
};

export const ASSESSMENT = {
  title: "How to Assess a Node.js Developer",
  intro:
    "Experienced Node.js developers are recognised by how they reason about failure, data and load, not by the number of packages they know. Useful questions:",
  items: [
    { q: "What blocks the event loop, and how would you notice?", look: "Look for examples and for profiling, not theory alone." },
    { q: "How do you handle an error in an `async` route handler?", look: "Good answers cover central error handling and Express 5 behaviour (or the framework in use)." },
    { q: "A third-party API is slow and sometimes fails. How do you call it?", look: "Expect timeouts, retries with backoff, idempotency and queueing." },
    { q: "How would you design pagination and filtering for a large collection?", look: "Look for indexes and cursor-based pagination where appropriate." },
    { q: "Where do you validate input, and how?", look: "At the boundary, with schemas, regardless of TypeScript types." },
    { q: "How do you keep secrets out of code and logs?", look: "Environment configuration, a secrets manager and log redaction." },
    { q: "How do you test code that talks to a database?", look: "Integration tests against a real test database, not only mocks." },
    { q: "Have you upgraded a Node.js backend to a new LTS version?", look: "Upgrade experience shows care for long-term maintenance." },
  ],
  outro:
    "When we propose a developer, we explain how their experience matches your requirement, and you can discuss your system with them before the engagement begins.",
};

export const SAAS = {
  title: "Node.js Developers for SaaS and Enterprise Backends",
  intro:
    "Node.js enterprise development and SaaS backends share one theme: many users and organisations relying on the same system, with their data kept apart. Node.js does not make an application scalable by itself; architecture, data design and operations do. What your developer works on:",
  items: [
    ["SaaS application architecture", "a modular structure that lets features grow without tangling; stateless services that can run as several instances."],
    ["Multi-tenant backends", "tenant identification on every request, tenant-aware queries and tests that prove one customer cannot see another's data."],
    ["User and organisation management", "invitations, roles within each organisation and single sign-on for enterprise customers."],
    ["Subscription and billing integrations", "payment provider webhooks handled idempotently, with plan limits enforced in the backend."],
    ["Role-based permissions", "enforced server-side for every action."],
    ["Enterprise API development", "versioned, documented APIs that other teams and partners can rely on."],
    ["CRM and ERP integrations", "syncing customers, orders and invoices with reconciliation and clear error reporting. Related: [ERP and CRM development](/services/enterprise-cloud/erp-crm-development)."],
    ["Workflow automation", "approvals, notifications and scheduled processes."],
    ["Reporting and analytics APIs", "aggregation queries, caching and asynchronous exports for large reports."],
    ["Background processing", "queues for email, document generation, imports and synchronisation."],
    ["Third-party platform integrations", "payments, messaging, maps and identity providers."],
  ],
  considerations:
    "Tenant isolation, data security, horizontal scalability, reliability under partial failure (retries, timeouts, dead-letter queues) and maintainability over years. For a new product, see our [MVP and SaaS development](/services/software-development/mvp-saas-development) service.",
};

export const REALTIME = {
  title: "Real-Time and Event-Driven Applications",
  intro: "Node.js handles many idle, open connections efficiently, which makes it a common choice for:",
  uses: [
    { icon: "dashboard", label: "Real-time dashboards and live status updates" },
    { icon: "bell", label: "Live notifications" },
    { icon: "chat", label: "Chat and messaging" },
    { icon: "collab", label: "Collaborative applications such as shared boards or documents" },
    { icon: "event", label: "Event-driven integrations triggered by webhooks or messages" },
    { icon: "queue", label: "Background jobs and asynchronous processing" },
  ],
  tradeoffsTitle: "Technologies and trade-offs your developer should understand",
  tradeoffs: [
    ["WebSockets", "give two-way communication but need sticky sessions or a shared pub/sub layer (often Redis) when running several instances, and careful handling of reconnection and authentication."],
    ["Server-Sent Events", "are simpler for one-way server-to-browser updates, such as progress or streamed AI responses."],
    ["Queues and event-driven architecture", "decouple producers and consumers, absorb spikes and allow retries, at the cost of eventual consistency and more moving parts to monitor."],
    ["Infrastructure:", "load balancers and proxies must support long-lived connections; connection counts, memory per connection and message rates should be measured under realistic load."],
  ],
};

export const DATABASES = {
  title: "Node.js and Your Databases",
  intro:
    "Database choice should follow your data model, relationships, workload and operational needs, not the framework. A capable Node.js developer works with:",
  items: [
    ["MongoDB", "for document-shaped or varied data, with schema validation and indexes designed for actual queries."],
    ["PostgreSQL", "for relational data, transactions, reporting and constraints that protect integrity."],
    ["MySQL", "for relational workloads and existing systems built on it."],
    ["Redis", "for caching, sessions, rate limiting and queues, with clear rules on what happens when cached data is stale."],
    ["Schema design and migrations", "that are versioned and reversible."],
    ["Query optimisation and indexing", "based on query plans and real usage."],
    ["Transactions and data consistency,", "including what to do when work spans a database and an external API."],
    ["Connection pooling", "sized for the number of instances, so scaling out does not exhaust database connections."],
    ["Secure database access:", "least-privilege credentials, parameterised queries or a query builder/ORM, no direct database access from the browser."],
  ],
  more: "Our [database design and development](/services/enterprise-cloud/database-design) service covers data architecture in more depth.",
};

export const FRONTEND = {
  title: "Working With Your Frontend: React, Next.js and Mobile",
  intro:
    "Node.js is a server-side runtime; React is a library for building user interfaces that runs in the browser (and, with frameworks such as Next.js, partly on the server). Most products need both, and the backend developer's job is to make the frontend's work straightforward:",
  items: [
    ["React frontends:", "APIs shaped around what screens need, with predictable errors. If you need frontend specialists too, [hire React developers](/hire/react-developers) alongside your backend engineers."],
    // Pack 15.4: /technologies/nextjs is now indexable, so the suggested Next.js link is added here.
    ["Next.js applications:", "a separate Node.js API, or server-side code within Next.js, with a clear decision about which logic lives where. See [Next.js development](/technologies/nextjs)."],
    ["Mobile apps:", "the same API serving Android and iOS apps, with token-based sign-in, push notifications and versioning that keeps older app releases working. For the app itself, [hire Flutter developers](/hire/flutter-developers)."],
    ["REST and GraphQL APIs", "documented and agreed with frontend developers before building."],
    ["Authentication and session management:", "secure cookies or tokens, single sign-on and logout that works across devices."],
    ["File uploads:", "direct-to-storage uploads with validation and virus scanning where needed."],
    ["Real-time communication", "for live updates in the interface."],
    ["API contracts and documentation,", "ideally generated from code or schema so they stay accurate."],
    ["Error handling", "that gives the frontend useful, safe messages."],
    ["Frontend and backend testing:", "contract tests so API changes do not silently break the interface."],
  ],
};

export const QUALITY = {
  title: "Security, Performance and Code Quality",
  intro:
    "No system can be made completely secure, but well-known practices remove the most common risks. Your Node.js developer should apply:",
  items: [
    ["Input validation and sanitisation", "of every request body, query and header at the boundary."],
    ["Authentication and authorisation", "checked on every request, never trusted from the client."],
    ["Secure API design", "following guidance such as the OWASP API Security Top 10."],
    ["Rate limiting", "and request size limits to reduce abuse."],
    ["Dependency management:", "lockfiles, automated vulnerability alerts and regular updates; supported LTS Node.js versions."],
    ["Secrets and environment configuration", "in a secrets manager or environment, never in code."],
    ["Secure database access", "with least-privilege accounts and parameterised queries."],
    ["Error handling and logging", "that records what is needed for diagnosis without leaking personal data or secrets."],
    ["Monitoring and alerting", "on errors, latency and resource use."],
    ["Performance profiling", "to find real bottlenecks before optimising."],
    ["Efficient asynchronous processing,", "moving slow work to background jobs."],
    ["Testing and code reviews", "on every change."],
    ["Maintainable architecture", "with clear modules and documentation."],
  ],
  note: "Specific regulatory or certification requirements are assessed for each project; we do not claim certifications.",
};

export const ENGAGEMENT = {
  title: "Ways to Hire Node.js Developers",
  items: [
    { icon: "developer", title: "Individual Node.js developer", text: "A backend specialist works on a defined task, such as an integration, a performance fix or an API module, alongside your team.", suits: "A contained backend task where your team owns the wider system and reviews the work." },
    { icon: "dedicated", title: "Dedicated Node.js developer", text: "A named developer works on your backend on an ongoing basis under an agreed allocation. When you hire dedicated Node.js developers, your product owner or technical lead sets priorities and the developer joins your planning and code review.", suits: "An ongoing backend roadmap where knowledge of your system builds up." },
    { icon: "team", title: "Node.js development team", text: "Backend developers combined with frontend, database, QA and DevOps roles, with a technical lead. See how we shape a [dedicated development team](/hire/dedicated-team).", suits: "A new product or large platform where backend, frontend and data work depend on each other." },
    { icon: "project", title: "Project-based Node.js development", text: "We deliver a clearly defined backend or API scope, taking responsibility for planning and delivery.", suits: "A defined API or backend deliverable with clear requirements." },
  ],
  headers: ["", "Individual", "Dedicated", "Team", "Project-based"],
  rows: [
    ["Typical scope", "Contained backend task", "Ongoing backend roadmap", "New product or large platform", "Defined API or backend deliverable"],
    ["Who directs day-to-day work", "Your team", "Your team", "Shared, with our technical lead", "ClickMasters, against agreed scope"],
    ["Flexibility", "High", "High", "High", "Lower; changes via change control"],
    ["Your involvement", "Direction and code review", "Priorities and reviews", "Priorities, progress reviews, approvals", "Requirements, milestones, acceptance"],
    ["Commercial basis", "Time and materials", "Time and materials", "Time and materials", "Fixed price or time and materials"],
  ],
  note: "Rates, availability and terms are confirmed in a written proposal. Our [hire developers](/hire) page compares models across all technologies. To add one specialist to your existing team under your own leadership, see [IT staff augmentation](/hire/staff-augmentation).",
  cta: { text: "Ready to talk about your backend?", label: "Hire Node.js Developers" },
};

export const WORKFLOW = {
  title: "How Our Node.js Developers Work",
  steps: [
    { title: "Requirements discovery", text: "What the system must do, who calls it, data involved and non-functional needs such as load, availability and security." },
    { title: "Backend architecture assessment", text: "For existing systems, a review of code structure, Node.js and dependency versions, tests, data model and deployment." },
    { title: "Technology and framework selection", text: "Express, NestJS or Fastify, database and hosting, justified against your requirements and team." },
    { title: "Database and API design", text: "Data model, API contracts and documentation agreed with you and your frontend developers." },
    { title: "Implementation and integration", text: "Short iterations, usually two-week sprints, with reviews of working endpoints and features." },
    { title: "Testing and security review", text: "Unit, integration and API tests; dependency checks; review of authentication, authorisation and input handling." },
    { title: "Performance and reliability validation", text: "Load testing where it matters, timeouts, retries and failure scenarios." },
    { title: "Deployment coordination", text: "Working with your CI/CD, environments and hosting, or setting them up with our [cloud and DevOps](/services/enterprise-cloud/cloud-devops) engineers." },
    { title: "Documentation and ongoing improvement", text: "Where included in scope: API docs, runbooks and iterative improvements." },
  ],
  role:
    "A product owner or technical lead who sets priorities, agrees API and architecture decisions, attends progress reviews, provides access and approves releases.",
};

export const INDUSTRIES = {
  title: "Node.js Developers for Your Industry",
  intro: "Security and regulatory requirements differ by sector and are assessed for each engagement.",
  items: [
    { icon: "health", title: "Healthcare and health technology", text: "Appointment and patient-communication APIs and integrations with clinical or booking systems, with careful handling of health data. See [healthcare software development](/industries/healthcare)." },
    { icon: "finance", title: "Financial services", text: "Onboarding and account APIs, payment provider integrations and audit logging, where idempotency and traceability are essential. See [finance software development](/industries/finance)." },
    { icon: "edtech", title: "Education and EdTech", text: "Learning platform backends, live classroom features and integrations with school or university systems. See [EdTech software development](/industries/edtech)." },
    { icon: "cart", title: "E-commerce and retail", text: "Order, stock and payment services that stay reliable during traffic peaks. See [e-commerce development](/industries/ecommerce)." },
    { icon: "property", title: "Real estate", text: "Property listing APIs, portal feeds and tenant or agent portals. See [real estate software development](/industries/real-estate)." },
    { icon: "logistics", title: "Logistics and transportation", text: "Real-time tracking, carrier API integrations and event-driven status updates. See [logistics software development](/industries/logistics)." },
    { icon: "enterprise", title: "Enterprise SaaS", text: "Multi-tenant backends with single sign-on and enterprise integrations. See [enterprise SaaS development](/industries/enterprise-saas)." },
    { icon: "briefcase", title: "Professional services", text: "Client portals, document workflows and integrations with practice management tools." },
  ],
};

export const WHY = {
  title: "Why Hire Node.js Developers Through ClickMasters?",
  items: [
    { icon: "compass", title: "Backend planning around the business", text: "We start with what the system must do and who depends on it." },
    { icon: "architecture", title: "The right Node.js architecture", text: "Express, NestJS or Fastify, monolith or services, chosen for your scale and team." },
    { icon: "api", title: "API-first engineering where it suits", text: "Contracts agreed before code, so frontend and partner work can proceed in parallel." },
    { icon: "fullstack", title: "Database and frontend integration", text: "Backend developers working closely with database specialists and React and Next.js developers." },
    { icon: "test", title: "Maintainable, testable code", text: "TypeScript, automated tests and documentation as standard expectations." },
    { icon: "shield", title: "Security and performance from the start", text: "Considered from the first design decision, not left to the end." },
    { icon: "chat", title: "Collaboration with internal teams", text: "Your repositories, tools and standards." },
    { icon: "flex", title: "Flexible engagement", text: "Individual, dedicated, team or project, reviewed as your needs change." },
  ],
  about: "Learn more [about ClickMasters](/about).",
};

/** 19 FAQs (16 before audit CAU-05, which added 3). The FAQPage JSON-LD is built from this same array, so text matches exactly. */
export const FAQS = [
  { q: "How can I hire Node.js developers in the UK?", a: ["Tell us about your backend, stack and team. We recommend the Node.js profile and engagement model that fit, propose suitable developers and agree scope, responsibilities and terms in writing. You can talk to the developer before work begins. Remote Node.js developers collaborate with UK clients by video call and shared tools, with overlapping hours agreed up front."] },
  { q: "What skills should I look for when hiring a Node.js developer?", a: ["Strong asynchronous JavaScript and TypeScript, understanding of the event loop, experience with your framework (Express, NestJS or Fastify), API design, database skills, security habits such as input validation and secrets management, and automated testing. Ask how they handle slow or failing external services; the answer is revealing."] },
  { q: "Can I hire dedicated Node.js developers?", a: ["Yes. A dedicated Node.js developer works on your backend on an ongoing basis under an agreed allocation, joining your planning, repositories and code review while your product owner or technical lead sets priorities."] },
  // Final 22-page SEO task (Dec 2026).
  { q: "Can I hire a dedicated Node.js development team?", a: ["Yes. A dedicated Node.js development team typically combines backend developers with QA and, where needed, a DevOps engineer and a technical lead, working only on your product and to your priorities."] },
  { q: "What types of applications can Node.js developers build?", a: ["REST and GraphQL APIs, SaaS and enterprise backends, real-time applications, CRM, ERP and e-commerce backends, authentication systems, microservices, integrations and automation, AI-powered application backends and data-driven web applications."] },
  { q: "What is the difference between Node.js and Express.js?", a: ["Node.js is a JavaScript runtime that runs code on the server. Express.js is a minimal web framework that runs on Node.js and provides routing and middleware for building web applications and APIs. You can use Node.js without Express, and other frameworks such as NestJS and Fastify are alternatives."] },
  { q: "Is Node.js suitable for enterprise applications?", a: ["Yes, for I/O-heavy systems such as APIs, integrations and real-time services, provided they are built with TypeScript, a clear modular structure, automated tests, observability and a supported LTS version. CPU-intensive processing may be better placed in worker threads or a separate service."] },
  { q: "Can Node.js developers build REST APIs?", a: ["Yes. REST APIs are one of the most common uses of Node.js. A good developer adds validation, authentication and authorisation, versioning, consistent error responses, rate limiting and OpenAPI documentation."] },
  { q: "Can Node.js work with MongoDB and PostgreSQL?", a: ["Yes. Node.js has mature drivers and libraries for both, as well as MySQL and Redis. MongoDB suits document-shaped data; PostgreSQL suits relational data and transactions. The choice should follow your data model and workload."] },
  { q: "Can Node.js support real-time applications?", a: ["Yes. Node.js handles many open connections efficiently, so it is widely used for WebSockets, Server-Sent Events, live dashboards, notifications and chat. Running several instances needs a shared pub/sub layer and load balancers that support long-lived connections."] },
  { q: "Can Node.js developers work with React and Next.js?", a: ["Yes. Node.js backends commonly serve React and Next.js frontends through REST or GraphQL APIs, with agreed contracts, authentication and real-time updates. Full-stack Node.js developers can work on both sides where they have the experience. If you would rather we deliver the whole application, see [web application development](/services/software-development/web-application-development)."] },
  { q: "What is the difference between a Node.js developer and a full-stack developer?", a: ["A Node.js developer focuses on the backend: APIs, business logic, data, integrations and security. A full-stack developer also builds the frontend, often in React or Next.js. Full-stack developers suit small teams and MVPs; backend specialists suit complex, integration-heavy or high-load systems."] },
  { q: "Can Node.js be used for SaaS application development?", a: ["Yes. Node.js is widely used for SaaS backends: multi-tenant data handling, user and organisation management, billing webhooks, background jobs and APIs. Tenant isolation, security and scalability depend on the architecture, not on Node.js alone."] },
  { q: "How do Node.js developers approach application security?", a: ["By validating all input, enforcing authentication and authorisation on every request, keeping secrets out of code, using least-privilege database access, rate limiting, keeping dependencies and the Node.js version up to date, logging safely and reviewing code. Project-specific compliance requirements are assessed separately."] },
  { q: "Can a Node.js developer improve an existing backend?", a: ["Yes. Typical work includes upgrading to a current LTS release and Express 5, replacing callbacks with async/await, adding TypeScript and tests, fixing performance bottlenecks, improving error handling and moving slow work to background jobs. A technical assessment usually comes first."] },
  { q: "How much does it cost to hire a Node.js developer?", a: ["It depends on the profile (backend, API, full-stack or real-time), the engagement model, how long the work runs and the state of the existing system. An upgrade or performance review of an older backend usually starts with a short technical assessment. Rates and terms are confirmed in a written proposal; we do not publish fixed prices."] },
  { q: "Can I hire Node developers for a fixed-scope project?", a: ["Yes. Project-based Node.js development suits a defined API or backend deliverable with clear requirements: we agree scope and milestones and take responsibility for delivery, with changes handled through change control. Where the scope is still evolving, an individual or dedicated developer working under your direction is usually more flexible."] },
  { q: "How quickly can I hire a Node.js developer?", a: ["It depends on the profile you need and current availability, so we confirm a proposed start date in writing rather than promise one in advance. Having repository and environment access, a short summary of the system and a named reviewer ready shortens onboarding once the engagement is agreed."] },
  { q: "What should I prepare before hiring a Node.js developer?", a: ["A summary of what the backend does, your current stack and versions, repository and environment access arrangements, API documentation if it exists, known issues, security requirements, who will review the work, and your preferred engagement model and start date."] },
];

export const FINAL_CTA = {
  title: "Hire Node.js Developers",
  titleAccent: "for Your Backend Project",
  body: {
    text: "Tell us about your backend and we will recommend the Node.js skills and engagement model that fit. It helps to include the points listed here. Our contact form opens your email app with your details filled in, ready to send.",
  },
  bring: [
    "What the system does and who or what uses it (web app, mobile app, partners)",
    "Your current stack: Node.js version, framework, database, hosting",
    "Integrations and data involved",
    "Known problems such as performance, reliability or technical debt",
    "Security or regulatory requirements",
    "Whether you want an individual, dedicated developer, team or project, and when you want to start",
  ],
};

/** Service node for the JSON-LD graph (hire-nodejs-developers-schema.json). No prices, ratings or availability. */
export const SCHEMA_SERVICE = {
  name: "Hire Node.js Developers",
  serviceType: ["Node.js developer hiring"],
  description:
    "Node.js and TypeScript backend developers engaged as an individual developer, a dedicated developer, a Node.js development team or a defined project.",
  catalogName: "Node.js developer specialisations",
  catalog: SPECIALISATIONS.items.map((s) => s.title),
};
