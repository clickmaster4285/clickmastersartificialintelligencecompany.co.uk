/*
 * /technologies/nodejs: Node.js Development Services.
 * Content from the "ClickMasters Node.js Technology Page: SEO Content Pack" (1 Dec 2026).
 * Edit copy here; page.jsx only renders it.
 *
 * Boundary with /technologies/react and /technologies/nextjs: this page owns the
 * server side (standalone back ends, APIs, background jobs, queues, real-time servers,
 * the database layer). Every stack combination is described from the backend's point
 * of view. Avoid "React development services", "Next.js development services",
 * "server-side rendering" and "App Router" as targets here.
 * Exactly four contextual service links (ERP and CRM Development, Database Design and
 * Development, Web Application Development, Custom Software Development), plus one hiring
 * link to /hire/nodejs-developers in the WHY intro (that page owns "hire" phrasing).
 *
 * Inline links use [anchor](/path); **bold** and `code` are supported in body copy
 * (not in FAQs, which are also used verbatim in JSON-LD).
 * VERIFY comments mark claims that need owner confirmation (pack section 10).
 */

export const PATH = "/technologies/nodejs";

export const SEO = {
  // Rendered as "Node.js Development Services UK | ClickMasters" (46 chars; audit 1 Dec 2026: keep titles to 60).
  title: "Node.js Development Services UK",
  description:
    "Node.js development services for UK businesses: custom backends, REST APIs, SaaS and enterprise systems, real-time features, integrations and AI workflows.",
  ogTitle: "Node.js Development Services UK | ClickMasters",
  ogDescription:
    "Custom Node.js backends, APIs, real-time services and integrations, built for security and reliability.",
};

export const HERO = {
  eyebrow: "Node.js Development Company UK",
  title: "Node.js Development Services for",
  titleAccent: "Reliable Backends, APIs and Business Systems",
  lead:
    "Behind every useful application is a backend that does the real work: checking who users are and what they may do, applying business rules, storing data correctly, talking to other systems, and staying dependable when demand spikes. When the backend is well engineered, products are easier to grow, integrate and trust.",
  audience:
    "ClickMasters provides Node.js development services for UK businesses that need dependable server-side software. We design and build custom Node.js backends, REST and GraphQL APIs, SaaS and enterprise systems, real-time features, and integrations with payment, CRM, ERP and AI services. They are built on clear architecture and well-designed databases, with the security and monitoring needed to run them confidently in production.",
  // Verified facts only (pack: trust line under the CTAs).
  stats: [
    { label: "Runtime", value: "Node.js and TypeScript" },
    { label: "Data", value: "PostgreSQL, MongoDB, Redis" },
    { label: "Delivery", value: "Two-week sprints, weekly demos" },
    { label: "Enquiries", value: "We reply within a few hours" },
  ],
  figureAlt:
    "Diagram of the Node.js event loop handling many incoming requests while database, API and queue calls run asynchronously, with CPU-heavy work moved to worker threads and background jobs",
};

/** Hero diagram: requests → event loop → async I/O, with CPU work moved off the main thread. */
export const HERO_FLOW = {
  clients: ["Web app", "Mobile app", "Webhooks"],
  loop: "Node.js event loop",
  loopItems: ["Validate", "Authorise", "Business rules", "Respond"],
  io: ["PostgreSQL / MongoDB", "External APIs", "Redis and queues"],
  offload: "CPU-heavy work → worker threads and background jobs",
};

export const WHAT = {
  title: "What Is Node.js?",
  intro:
    "Node.js is an open-source, cross-platform **JavaScript runtime environment**. It lets JavaScript run on servers, rather than only in web browsers. It is not a programming language, since the language is JavaScript (or TypeScript, compiled to JavaScript). It is also not a front-end framework. It is the environment that executes server-side code and gives it access to networks, files, processes and operating-system features.",
  listIntro: "How it works:",
  items: [
    { title: "V8 engine", text: "Node.js runs JavaScript on V8, the high-performance engine originally built for Google Chrome, which compiles JavaScript to machine code." },
    { title: "Event-driven architecture", text: "Node.js responds to events, such as an incoming HTTP request, a database result or a message from a queue, and runs the code registered to handle them." },
    { title: "Non-blocking I/O", text: "When code waits for a database, file or network call, Node.js does not sit idle. It hands the wait to the operating system and carries on serving other requests, then resumes when the result arrives." },
    { title: "Asynchronous programming", text: "Developers express this with Promises and `async`/`await`, which keep asynchronous code readable." },
    { title: "Server-side applications and APIs", text: "This model suits web servers, REST and GraphQL APIs, integration services, command-line tools and background workers." },
    { title: "Real-time capability", text: "Because many open connections cost little while they are idle, Node.js is well suited to WebSockets, live updates and streaming." },
    { title: "Cross-platform", text: "The same code runs on Linux, Windows and macOS, in containers and on every major cloud platform." },
  ],
  // Review the version sentence every six months (pack section 9).
  limits:
    "**Strengths and limitations:** Node.js excels at **I/O-bound** work, where most of the time is spent waiting on databases, APIs and networks. Your JavaScript runs on a single main thread, so long **CPU-bound** tasks, such as large calculations, image or video processing or heavy data transformation, can block other requests if they run there. Well-designed Node.js systems move that work to **worker threads**, **background jobs** or **separate processing services**, which may be written in another language better suited to the task. Production systems should run an **Active LTS or Maintenance LTS** release of Node.js. At the time of writing, Node.js 26 is in Active LTS.",
};

export const WHY_NODE = {
  title: "Why Choose Node.js for Backend Development?",
  intro:
    "Node.js is a strong backend choice for many applications, but real-world performance always depends on architecture, workload, infrastructure and implementation quality, not on the runtime alone.",
  items: [
    { icon: "language", title: "JavaScript across front end and back end", text: "With a JavaScript or TypeScript front end, the same language runs on both sides. Teams can share validation rules, types and utilities, and developers can move between layers more easily." },
    { icon: "events", title: "Event-driven architecture", text: "Node.js applications respond naturally to events such as requests, messages, webhooks and timers. This maps well onto modern systems built around APIs, queues and integrations." },
    { icon: "io", title: "Non-blocking I/O", text: "While one request waits for a database, the same process can serve others, which makes efficient use of server resources for typical API workloads." },
    { icon: "concurrency", title: "Efficient handling of concurrent I/O workloads", text: "Applications with many simultaneous connections, such as APIs, chat, notifications and integration gateways, can be served with relatively modest infrastructure, provided CPU-heavy work is kept off the main thread." },
    { icon: "api", title: "API development", text: "Node.js has mature, well-supported frameworks and libraries for routing, validation, authentication and documentation, which makes it a natural fit for REST and GraphQL APIs." },
    { icon: "npm", title: "A large npm ecosystem", text: "The npm registry offers packages for almost any integration or utility. That speeds up development, but every dependency must be chosen carefully and kept up to date for security." },
    { icon: "realtime", title: "Real-time application support", text: "WebSockets, Server-Sent Events and pub/sub messaging are well supported, enabling live dashboards, notifications and collaborative features." },
    { icon: "micro", title: "Microservices and distributed systems", text: "Lightweight Node.js services start quickly and suit containerised deployment, which helps when a system genuinely benefits from independent services." },
    { icon: "cloud", title: "Cloud deployment flexibility", text: "Node.js runs on virtual machines, containers, Kubernetes and serverless platforms across AWS, Azure and Google Cloud." },
    { icon: "maintain", title: "Maintainability and developer productivity", text: "With TypeScript, a clear project structure and automated tests, Node.js codebases remain readable and safe to change as teams and features grow." },
    { icon: "frontend", title: "Integration with modern front-end frameworks", text: "React, Next.js and mobile apps all consume Node.js APIs naturally, and shared TypeScript types can keep the contract between them consistent." },
    { icon: "scale", title: "Application scalability", text: "Stateless Node.js services scale horizontally, by running more instances behind a load balancer, while caching and queues absorb peaks. Scalability is still a property of the overall design, not something Node.js provides by default." },
  ],
  other:
    "**When another technology may be better:** CPU-heavy numerical or machine-learning workloads are often better served by Python or other compiled languages. Teams with deep expertise and existing investment in Java, .NET, Python or PHP may be better served by extending what they have. We recommend Node.js where it fits the workload and the team.",
};

export const SERVICES = {
  title: "Our Node.js Development Services",
  intro:
    "From a single API to a multi-tenant platform, each service is designed around your business rules, your data and the systems your backend must talk to.",
  items: [
    {
      id: "custom-nodejs-backend-development",
      icon: "custom",
      title: "Custom Node.js backend development",
      paragraphs: ["Off-the-shelf platforms rarely capture the rules that make a business different, such as pricing logic, approval chains, eligibility checks or allocation algorithms. We build custom Node.js backends that implement those rules explicitly and testably. They process data reliably and integrate with the systems you already run. The architecture is designed around your domain, with clear modules for each business capability, so the system can grow without becoming tangled."],
    },
    {
      id: "nodejs-api-development",
      icon: "api",
      title: "Node.js API development",
      paragraphs: ["APIs are long-lived contracts, so we design them carefully. We create resource-oriented REST APIs and, where clients need flexible queries across related data, GraphQL APIs. Every API includes request validation, consistent error responses, authentication and authorisation, pagination and filtering, and a versioning strategy so existing clients keep working as the API evolves. Documentation is produced with OpenAPI (Swagger) or GraphQL schemas, and all communication is encrypted over HTTPS."],
    },
    {
      id: "nodejs-enterprise-development",
      icon: "enterprise",
      title: "Node.js enterprise application development",
      paragraphs: ["Enterprise backends must handle complex workflows, many integrations, fine-grained access control and years of change. We structure them as modular systems with well-defined boundaries, centralised authorisation, audit logging and automated tests, integrated with identity providers, finance, HR and reporting systems. For businesses running operations on integrated platforms, our [ERP and CRM Development](/services/enterprise-cloud/erp-crm-development) service brings these backend capabilities together into complete business management systems."],
    },
    {
      id: "nodejs-saas-backend-development",
      icon: "saas",
      title: "Node.js SaaS backend development",
      paragraphs: ["SaaS backends carry responsibilities that ordinary applications do not. We build Node.js SaaS backends with:"],
      list: [
        "Multi-tenant data isolation, through tenant-scoped queries, separate schemas or separate databases",
        "Account and organisation management",
        "User roles and permissions per tenant",
        "Subscriptions, plan limits and billing through a payment provider's API and webhooks",
        "Usage metering",
        "Background jobs that scale independently of the API",
      ],
      after: "Tenant isolation is enforced in the backend on every query, never assumed from the front end.",
    },
    {
      id: "nodejs-microservices-development",
      icon: "micro",
      title: "Node.js microservices development",
      paragraphs: ["Where a system genuinely needs independently deployable parts, for example because different teams own different domains or one component has very different scaling needs, we build Node.js microservices. They have clear service boundaries, communicate through APIs and message queues, and include distributed tracing and centralised logging. **Microservices are not automatically better.** They add network latency, deployment complexity and distributed failure modes. For many products, a well-structured **modular monolith** delivers clean boundaries with far less operational overhead, and can be split later if the need arises."],
    },
    {
      id: "nodejs-real-time-development",
      icon: "realtime",
      title: "Node.js real-time application development",
      // VERIFY (pack 10.3): WebSockets and Server-Sent Events are not named elsewhere on the site.
      paragraphs: ["Live dashboards, instant notifications, chat, collaborative editing and live tracking rely on pushing updates to users as events happen. We build real-time backends using WebSockets or Server-Sent Events, with pub/sub messaging (for example through Redis) so updates reach users across multiple server instances. Authentication, reconnection and message ordering are handled deliberately."],
    },
    {
      id: "nodejs-ecommerce-backend",
      icon: "ecommerce",
      title: "Node.js e-commerce backend development",
      paragraphs: ["Commerce backends must keep money and stock correct under pressure. We build Node.js services for product catalogues and pricing, customer accounts, baskets and orders, and inventory reservation. Transactions are used where consistency matters, payment provider integrations use idempotent requests and verified webhooks, and order workflows cover fulfilment, returns and refunds."],
    },
    {
      id: "nodejs-backend-modernisation",
      icon: "modernise",
      title: "Node.js backend modernisation",
      paragraphs: ["Many Node.js backends have aged into a liability: end-of-life Node.js versions, outdated or vulnerable dependencies, callback-style code, missing tests, or one large file of routes. We start with an assessment covering the runtime version, dependency risk, architecture, test coverage, performance and security. We then modernise incrementally: upgrading to a supported LTS release, replacing abandoned packages, introducing TypeScript and a layered structure, adding tests before refactoring, and migrating legacy APIs behind stable contracts so clients are not disrupted."],
    },
    {
      id: "nodejs-third-party-integration",
      icon: "integration",
      title: "Node.js third-party API integration",
      paragraphs: ["Businesses depend on many external systems. We integrate payment providers, CRM and ERP platforms, accounting software, email and SMS services, cloud storage, mapping and logistics APIs. Integrations include retries with back-off, timeouts, webhook signature verification, rate-limit handling and reconciliation jobs. Credentials are kept in secure secret stores."],
    },
    {
      id: "nodejs-ai-backend-development",
      icon: "ai",
      title: "Node.js AI application backend development",
      paragraphs: ["Node.js is a capable coordinator for AI-powered features. It manages application APIs, user context, permissions, calls to language model providers, retrieval services and queued background processing, then streams results back to users. The models themselves typically run through external AI services or separate infrastructure. Node.js orchestrates the workflow around them safely, as described in the AI section below."],
    },
  ],
};

export const ARCHITECTURE = {
  title: "Node.js Backend Architecture and Engineering Capabilities",
  intro:
    "These are the engineering practices behind a backend that stays correct, secure and operable long after launch.",
  items: [
    {
      icon: "rest",
      title: "REST API architecture",
      paragraphs: ["We design around resources such as `/customers` and `/orders/{id}`, using HTTP methods for their intended purposes (GET to read, POST to create, PUT or PATCH to update, DELETE to remove). Status codes are meaningful (201 Created, 400 Bad Request, 403 Forbidden, 404 Not Found, 409 Conflict). Every request is validated against a schema before it reaches business logic, and responses are consistent and paginated where appropriate."],
    },
    {
      icon: "express",
      title: "Express.js backend development",
      // VERIFY (pack 10.1, 10.4): Express.js is not named in the original service content; no other framework is named.
      paragraphs: ["Express is a minimal, widely used web framework for Node.js, now on its version 5 release line. It is a framework that runs *on* Node.js, not Node.js itself. We structure Express applications in clear layers:"],
      list: [
        "**Middleware** for cross-cutting concerns such as security headers, authentication, logging and parsing.",
        "**Routers** that map URLs to handlers.",
        "**Controllers** that translate HTTP into application calls.",
        "**Service layers** that hold business logic.",
        "**Data access layers** that talk to databases.",
      ],
      after: "Errors flow to a central error handler that logs them and returns safe, consistent responses. For larger systems, a more opinionated framework may be a better fit, and we choose with the team's long-term maintenance in mind.",
    },
    {
      icon: "async",
      title: "Asynchronous programming",
      paragraphs: ["Node.js code is built on Promises and `async`/`await`. Good asynchronous engineering means running independent operations in parallel rather than one after another, never blocking the event loop with synchronous heavy work, propagating errors properly so none are silently swallowed, handling unhandled rejections, and using streams for large files and datasets instead of loading everything into memory."],
    },
    {
      icon: "data",
      title: "Database architecture",
      paragraphs: ["We choose the database to suit the data. **PostgreSQL** or **MySQL** suit structured, relational and transactional data such as orders, accounts and finance. **MongoDB** suits documents whose structure varies. **Redis** suits caching, sessions and queues. Good database work means:"],
      list: [
        "Schema design that reflects the business",
        "Indexes that match real query patterns",
        "Transactions where several changes must succeed or fail together",
        "Validation at both application and database level",
        "Connection pooling",
        "Query optimisation guided by real execution plans",
      ],
      after: "Our [Database Design and Development](/services/enterprise-cloud/database-design) service covers data modelling, performance tuning and migration in depth.",
    },
    {
      icon: "auth",
      title: "Authentication and authorisation",
      paragraphs: ["We implement secure sign-in with hashed passwords, secure HTTP-only session cookies or short-lived JSON Web Tokens (JWT) with refresh-token rotation. We integrate OAuth 2.0 and OpenID Connect providers for single sign-on. Authorisation uses role-based access control (RBAC) and, where needed, finer-grained permissions, such as checking that a user can access *this* record rather than just *records of this type*."],
      callout: "**All of this is enforced in the backend.** User interfaces may hide options a user cannot use, but the API checks identity and permissions on every request, because anyone can call an API directly.",
    },
    {
      icon: "jobs",
      title: "Background processing",
      // VERIFY (pack 10.5): queue libraries are deliberately not named.
      paragraphs: ["Work that is slow, scheduled or must survive failures, such as sending emails, generating reports, processing uploads, syncing with external systems or running AI tasks, belongs in background jobs rather than API requests. We use job queues and scheduled tasks with retries and exponential back-off, idempotent job design so a retried job does not duplicate its effect, dead-letter handling for jobs that keep failing, and visibility into what is running, waiting or failed."],
    },
    {
      icon: "realtime",
      title: "Real-time communication",
      paragraphs: ["We use WebSockets for two-way communication, Server-Sent Events for one-way streams such as live feeds and AI responses, and pub/sub messaging to fan out events across instances. Connections are authenticated, messages are authorised per channel, and clients can resynchronise their state after reconnecting."],
    },
    {
      icon: "micro",
      title: "Microservices and modular architecture",
      paragraphs: ["We usually start with a **modular monolith**: one deployable application, divided into modules with explicit interfaces and no shared internals. That gives clear structure, simple deployment and straightforward transactions. When specific modules need independent scaling, release cycles or team ownership, they can be extracted into **microservices** communicating over APIs and message queues. This brings independent deployment, but also network failures, eventual consistency, distributed tracing and more infrastructure to run. The right answer depends on the team, the domain and the scale."],
    },
    {
      icon: "security",
      title: "API security",
      paragraphs: ["Our approach follows the **OWASP API Security Top 10 (2023)**, which highlights broken object-level authorisation as the leading API risk. In practice, that means:"],
      list: [
        "Schema validation on every input",
        "Object-level and function-level authorisation checks",
        "Rate limiting and request size limits to prevent resource abuse",
        "Secure HTTP headers and a strict CORS policy",
        "Secrets kept out of code and logs",
        "Automated dependency vulnerability scanning and regular updates",
        "Protection against injection and server-side request forgery",
        "Careful validation of data received from third-party APIs",
      ],
    },
    {
      icon: "testing",
      title: "Testing and quality assurance",
      // VERIFY (pack 10.6): only the runtime's built-in test runner is named.
      paragraphs: ["We use unit tests for business logic, integration tests against real database instances, API contract tests that verify endpoints, status codes and schemas, and end-to-end tests for critical journeys. Node.js also includes a stable built-in test runner. Tests, type checks, linting and security scans run in CI on every change."],
    },
    {
      icon: "logging",
      title: "Logging and monitoring",
      paragraphs: ["We use structured JSON logs with request and correlation IDs so a single user action can be traced across services. Application performance monitoring tracks latency, throughput and error rates, error tracking includes context, and health checks and alerts catch problems before users report them. OpenTelemetry-style tracing helps where several services are involved."],
    },
    {
      icon: "deploy",
      title: "Deployment and infrastructure",
      paragraphs: ["Node.js applications are packaged in containers and deployed to AWS, Azure or Google Cloud through CI/CD pipelines, with environment-specific configuration and secrets injected at runtime. Production readiness includes:"],
      list: [
        "Graceful shutdown",
        "Health and readiness checks",
        "Process restarts and horizontal scaling behind a load balancer",
        "Database migrations run as part of the deployment",
        "A tested rollback plan",
      ],
    },
  ],
};

export const ECOSYSTEM = {
  title: "Node.js and Modern Technology Ecosystems",
  intro: "These are the combinations we work with most, seen from the backend's point of view. No project needs all of them.",
  headers: ["Combination", "What the Node.js backend contributes", "When it makes sense"],
  rows: [
    ["Node.js and React", "Serves validated, authorised data and business operations to a React interface through APIs", "Interactive web applications and dashboards"],
    ["Node.js and Next.js", "A dedicated API or service layer behind Next.js for logic shared across channels, long-running work or independent scaling", "When business logic outgrows Next.js's own server functions, or serves web and mobile alike"],
    ["Node.js and Express.js", "A minimal framework for routing, middleware and HTTP handling", "Most REST APIs and integration services"],
    ["Node.js and MongoDB", "Document storage with flexible schemas, accessed through an ODM or the official driver", "Content, catalogues and data with varying structure"],
    ["Node.js and PostgreSQL", "Relational integrity, transactions and powerful queries", "Orders, finance, accounts and most business systems"],
    ["Node.js and MySQL", "A widely supported relational database", "Existing MySQL estates and conventional transactional systems"],
    ["Node.js and TypeScript", "Static types for models, API contracts and configuration", "Almost every backend expected to grow or be maintained long-term"],
    ["Node.js and REST APIs", "Resource-oriented HTTP APIs for any client", "The default for most business integrations"],
    ["Node.js and GraphQL", "A typed schema that lets clients request exactly the data they need", "Many related entities or several different clients"],
    ["Node.js and Redis", "Caching, sessions, rate limiting, pub/sub and job queues", "Reducing database load, real-time features and background processing"],
    ["Node.js and message queues", "Reliable, asynchronous communication between components", "Background jobs, event-driven workflows and microservices"],
    ["Node.js and cloud infrastructure", "Containers, managed databases, object storage and serverless functions", "Scalable, resilient production hosting"],
    ["Node.js and AI services", "Orchestration of model APIs, retrieval and agent tools with permissions and logging", "AI-powered features in business applications"],
  ],
  logos: ["Node.js", "TypeScript", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Docker", "AWS"],
  // VERIFY (pack 10.2): MERN is explained as a technology pattern, not offered as a branded service.
  mern: {
    title: "The MERN stack: MongoDB, Express.js, React and Node.js",
    intro: "The MERN stack is a popular way to build full-stack JavaScript applications:",
    parts: [
      { name: "MongoDB", text: "stores application data as flexible JSON-like documents." },
      { name: "Express.js", text: "provides the web framework for the API." },
      { name: "React", text: "builds the user interface in the browser." },
      { name: "Node.js", text: "runs the server-side code." },
    ],
    paragraphs: [
      "A request flows from the React interface to the Express API on Node.js, which applies validation, authorisation and business rules before reading or writing MongoDB, and returns JSON to the browser. Because JavaScript or TypeScript is used throughout, teams can share types and validation logic end to end.",
      "MERN suits products with evolving data models, rich interactive interfaces and teams that value one language across the stack. It is not right for every project. Systems with highly relational, transactional data often benefit from PostgreSQL instead of MongoDB, and public, search-dependent sites may use Next.js rather than a client-only React front end. Our [Web Application Development](/services/software-development/web-application-development) service combines front-end and backend engineering to choose and deliver the stack that fits.",
    ],
  },
};

export const AI = {
  title: "Node.js for AI-Powered Applications",
  intro:
    "AI features are mostly orchestration problems. A user's request has to be authenticated, enriched with the right context, sent to the right services, checked, stored and returned, often while streaming. Node.js is well suited to coordinating these workflows.",
  division:
    "**Node.js is not an AI model.** Language models, embeddings and specialised processing typically run through external AI providers or separate infrastructure, such as Python services. The Node.js backend manages everything around them.",
  listIntro: "Capabilities include:",
  items: [
    { icon: "server", title: "AI application backend services", text: "Services that expose AI features through secure, authorised APIs." },
    { icon: "plug", title: "LLM API integrations", text: "Provider SDKs or HTTP APIs, including prompt management, timeouts, retries, cost controls and fallback behaviour." },
    { icon: "agent", title: "AI agent orchestration", text: "Running agent loops, exposing your business systems as scoped tools, and enforcing what each agent may do." },
    { icon: "rag", title: "RAG application APIs", text: "Endpoints that receive a question, retrieve relevant passages from a vector database, call the model and return answers with citations, filtered by the user's permissions." },
    { icon: "document", title: "Document processing workflows", text: "Upload, queue, extract, validate and store, with progress updates and error handling." },
    { icon: "chat", title: "AI chatbot backends", text: "Conversation state, history, rate limits and hand-off to human staff." },
    { icon: "jobs", title: "Background AI processing", text: "Large or slow tasks, such as summarising thousands of records, run through job queues." },
    { icon: "workflow", title: "AI-powered business automation", text: "AI steps triggered from events such as new emails, orders or tickets." },
    { icon: "stream", title: "Real-time AI response delivery", text: "Model output streamed to the user token by token over Server-Sent Events or WebSockets." },
    { icon: "approval", title: "Human approval and review workflows", text: "AI-proposed actions held in a queue until an authorised person approves them, with a full audit trail." },
    { icon: "vector", title: "Vector database and external AI service integration", text: "Embedding pipelines, index updates and data synchronisation." },
  ],
};

export const APPLICATIONS = {
  title: "Practical Node.js Business Applications",
  note: "The following are illustrative development opportunities that show where Node.js backends fit well. They are not completed ClickMasters client projects.",
  headers: ["Application", "Business requirement", "Backend functionality", "Relevant integrations", "Potential value"],
  rows: [
    ["SaaS backend platform", "Serve many customers securely from one product", "Tenant-isolated APIs, roles, plan limits, usage metering", "Payment provider, email, identity provider", "A scalable, sellable product foundation"],
    ["CRM software", "Track customers, pipelines and activity in one place", "Contact and deal APIs, activity timelines, automations, permissions", "Email, calendar, telephony", "Better customer visibility and follow-up"],
    ["ERP system", "Connect finance, stock, purchasing and HR", "Modular business services, approval workflows, audit logs", "Accounting, payroll, banking", "One source of truth for operations"],
    ["E-commerce backend", "Keep products, stock and orders accurate across channels", "Catalogue, pricing, basket, order and inventory services", "Payments, marketplaces, couriers", "Fewer errors and faster fulfilment"],
    ["Customer management portal", "Let customers self-serve securely", "Account, document and case APIs with strict object-level authorisation", "CRM, document storage", "Lower service costs"],
    ["Enterprise API layer", "Expose legacy systems safely to new apps and partners", "API gateway pattern, versioned REST APIs, rate limiting, documentation", "Legacy databases, partner systems", "Faster delivery of new digital services"],
    ["Real-time dashboard", "See operational status as it happens", "Event ingestion, aggregation, WebSocket or SSE updates", "IoT feeds, operational systems", "Quicker responses to issues"],
    ["Booking and reservation system", "Prevent double-bookings and manual scheduling", "Availability engine, transactional reservations, reminders", "Calendars, payments, SMS", "Fewer errors and less admin"],
    ["Inventory management system", "Know stock levels across locations", "Stock movements, reservations, low-stock alerts, transfers", "Barcode scanners, suppliers, e-commerce", "Fewer stock-outs and less over-stocking"],
    ["Fleet management platform", "Track vehicles, drivers and jobs", "Location ingestion, job allocation, real-time status, compliance reminders", "Telematics, mapping", "Better utilisation and responsiveness"],
    ["AI-powered business application", "Use AI safely in everyday work", "LLM orchestration, RAG APIs, queued processing, approval workflows", "AI providers, vector database", "Productivity gains with control"],
    ["Payment and transaction integration", "Take payments reliably and reconcile them", "Idempotent payment requests, webhook verification, reconciliation jobs", "Payment providers, accounting", "Fewer failed or duplicated payments"],
    ["Learning management system", "Deliver courses and track progress", "Enrolment, progress tracking, assessments, certificates", "Video hosting, SSO, email", "Scalable training delivery"],
    ["Multi-tenant business application", "Serve several organisations or branches from one platform", "Tenant-aware data model, configurable workflows, per-tenant roles", "Identity providers, billing", "Lower cost per customer and consistent upgrades"],
  ],
};

export const PERFORMANCE = {
  title: "Node.js Performance and Scalability",
  intro: "Node.js can be very efficient, but only when the architecture respects how it works.",
  workloadTitle: "I/O-bound versus CPU-bound workloads",
  io: {
    title: "I/O-bound work",
    text: "Spends most of its time waiting, for database queries, API calls, file reads or network messages. This is where Node.js shines, because the event loop keeps serving other requests while it waits.",
  },
  cpu: {
    title: "CPU-bound work",
    text: "Keeps the processor busy, for example with image processing, large calculations, encryption of big files or complex data transformations. On the main thread, it blocks every other request.",
  },
  workloadOutro: "The solution is architectural: move CPU-heavy work to worker threads, background job processors or separate services.",
  practicesTitle: "Engineering practices",
  practices: [
    "**Event loop behaviour.** Keep each piece of synchronous work short, and monitor event loop delay as a key health metric.",
    "**Non-blocking I/O.** Use asynchronous APIs throughout, and avoid synchronous file or crypto calls in request handlers.",
    "**Efficient asynchronous operations.** Run independent calls in parallel, stream large payloads and set timeouts on every external call.",
    "**Database connection management.** Use connection pools sized for the database and the number of application instances.",
    "**Query optimisation.** Add indexes that match query patterns, avoid N+1 queries, paginate, and select only the fields needed.",
    "**Caching strategies.** Use Redis or in-memory caches for expensive, frequently read data, with clear expiry and invalidation rules.",
    "**Horizontal scaling.** Keep services stateless so more instances can be added, with shared state in databases or Redis.",
    "**Load balancing.** Distribute traffic across instances and remove unhealthy instances automatically.",
    "**Worker threads.** Use them for CPU-intensive JavaScript work inside the same service.",
    "**Background job processing.** Use it for slow or bulk work, so API responses stay fast.",
    "**API response optimisation.** Use compression, pagination, sensible payload sizes and HTTP caching headers where data allows.",
    "**Monitoring and performance analysis.** Profile under realistic load, trace slow requests, and measure before and after every optimisation.",
  ],
};

export const SECURITY = {
  title: "Node.js Security and Reliability",
  intro:
    "Node.js does not make an application secure or compliant on its own. Security comes from engineering practices applied consistently, and the OWASP API Security Top 10 is the reference point we use.",
  items: [
    "**Input validation.** Every request body, parameter and header is validated against a schema on the server.",
    "**Authentication.** We use proven libraries or identity providers, hashed passwords, multi-factor authentication where appropriate, and protection against credential stuffing.",
    "**Role-based authorisation** is applied to every endpoint and every object. Front-end controls never replace backend checks.",
    "**Secure session management** uses HTTP-only, secure, same-site cookies or short-lived tokens with rotation and revocation.",
    "**Rate limiting** on authentication, expensive endpoints and public APIs.",
    "**Secure HTTP headers,** a strict CORS policy and HTTPS everywhere.",
    "**Dependency vulnerability management** through automated scanning, lockfiles, prompt updates and a minimal dependency footprint.",
    "**Secrets and environment variable management** through secret stores and runtime injection. Secrets never go in source control.",
    "**Database access controls:** least-privilege database users, parameterised queries and encryption at rest where appropriate.",
    "**Error handling** that logs full detail internally and returns safe messages externally.",
    "**Logging and audit trails** that record who did what and when for sensitive actions.",
    "**Backup and recovery planning,** with automated backups and regularly tested restores.",
    "**Secure API integrations,** with verified webhooks, scoped API keys and validation of external data.",
    "**Production monitoring** with alerts on errors, latency, resource use and suspicious activity.",
  ],
  note: "Compliance obligations such as UK GDPR depend on how data is collected, processed, stored and governed across the whole system. No framework or runtime provides that on its own.",
};

export const WHY = {
  title: "Why Choose ClickMasters as Your Node.js Development Company?",
  intro: "Good backends come from understanding both the technology and the business it serves. We bring the two together. To add Node.js engineers to your own team instead, [hire Node.js developers](/hire/nodejs-developers).",
  items: [
    { icon: "custom", title: "Custom software engineering", text: "We build systems around your actual workflows, rules and data." },
    { icon: "server", title: "Backend application engineering", text: "Our Node.js developers design APIs, data layers, background processing and integrations for reliability, not just to make a demo work." },
    { icon: "scale", title: "Full-stack coherence", text: "Front end (React and Next.js), backend (Node.js, as well as Python and Laravel where they fit), database and infrastructure are designed together, so business logic lives in the right place and every layer agrees on the same contracts." },
    { icon: "api", title: "API development and integration", text: "Documented REST and GraphQL APIs and integrations with payments, CRM, ERP and cloud services." },
    { icon: "data", title: "Database architecture", text: "PostgreSQL, MySQL, MongoDB and Redis, each chosen for the job." },
    { icon: "saas", title: "SaaS development", text: "Including multi-tenant architecture, subscriptions and permissions." },
    { icon: "enterprise", title: "ERP and CRM experience", text: "Building integrated business management systems." },
    { icon: "agent", title: "AI application integration", text: "AI agents, RAG and LLM features, orchestrated securely from the backend." },
    { icon: "cloud", title: "Cloud and DevOps", text: "Docker, CI/CD and deployment on AWS, Azure or Google Cloud." },
    { icon: "honest", title: "Honest architecture advice", text: "We recommend a modular monolith, or a different technology entirely, when it suits you better." },
    { icon: "delivery", title: "Transparent delivery", text: "Two-week sprints with weekly demos, fixed-price or time-and-materials options, and ongoing support after launch." },
  ],
};

export const PROCESS = {
  title: "Our Node.js Development Process",
  intro: "The exact process depends on complexity. A security review or upgrade uses a few of these stages, while a new platform uses all of them.",
  steps: [
    { title: "Business requirements discovery", text: "We cover workflows, users, rules, data, integrations, volumes and compliance needs." },
    { title: "Technical architecture planning", text: "We decide on a modular monolith or services, the runtime and framework, hosting, and how scaling and resilience will work." },
    { title: "Database and API design", text: "We produce data models, indexes, API contracts (OpenAPI or GraphQL schema) and the versioning approach, agreed before build." },
    { title: "Backend environment setup", text: "We set up the repository structure, TypeScript, linting, test framework, CI pipeline and environments." },
    { title: "Node.js application development", text: "We build services, business logic and background jobs in two-week sprints, with weekly demos." },
    { title: "API and third-party integration", text: "We connect payments, CRM, ERP, AI and other external systems, with resilience built in." },
    { title: "Authentication and security implementation", text: "This covers identity, RBAC, object-level authorisation, validation, rate limiting and secrets management." },
    { title: "Testing and quality assurance", text: "We run unit, integration, API contract and end-to-end tests, plus security scanning." },
    { title: "Performance and reliability review", text: "We load-test, profile, tune queries and caching, and rehearse failure scenarios." },
    { title: "Deployment and ongoing maintenance", text: "We handle containerised deployment, monitoring, Node.js LTS upgrades, dependency updates and continuous improvement." },
  ],
};

// Plain text only (no `code` or **bold**): these strings are also the FAQPage JSON-LD.
export const FAQS = [
  { q: "What is Node.js, and why is it used for backend development?", a: ["Node.js is an open-source JavaScript runtime environment that runs JavaScript on servers, using Google's V8 engine. It is not a programming language or a front-end framework. Its event-driven, non-blocking I/O model lets one process handle many simultaneous requests while waiting on databases and networks, which makes it efficient for APIs, integrations and real-time features. Businesses also value using JavaScript or TypeScript across both front end and backend, and the large npm ecosystem."] },
  { q: "What are Node.js development services?", a: ["Node.js development services cover designing, building and maintaining server-side software with Node.js. That includes custom backends and business logic, REST and GraphQL APIs, SaaS platform backends, enterprise systems, real-time services, database integration, third-party integrations with payments, CRM and ERP, background processing and AI workflow orchestration. They also include modernisation of existing Node.js applications, such as upgrading to a supported LTS release, improving security and adding tests."] },
  { q: "Is Node.js suitable for enterprise applications?", a: ["Yes, for many enterprise workloads, especially APIs, integration layers and real-time services. Enterprise suitability depends on engineering discipline: a modular architecture with clear boundaries, TypeScript, centralised authorisation and audit logging, automated testing, structured logging and monitoring, supported LTS releases, and careful dependency management. CPU-intensive processing should be moved to worker threads or separate services. With these practices, Node.js systems can be maintained reliably by multiple teams over many years."] },
  { q: "Can Node.js be used to build REST APIs?", a: ["Yes, it is one of the most common uses of Node.js. A Node.js REST API typically uses a framework such as Express for routing and middleware. It maps HTTP methods to operations on resources, validates every request against a schema, authenticates users and checks permissions for each resource, and returns consistent status codes and error responses. Good APIs also include pagination, rate limiting, versioning and documentation with OpenAPI (Swagger), so other developers can integrate easily."] },
  { q: "What is the difference between Node.js and Express.js?", a: ["Node.js is the runtime that executes JavaScript on the server and provides low-level capabilities such as networking, files and processes. Express.js is a minimal web framework that runs on Node.js and makes building web servers and APIs easier, with routing, middleware and request and response helpers. You can build an HTTP server with Node.js alone, but Express removes repetitive work. Other Node.js frameworks exist, and the choice depends on the project's size and structure."] },
  { q: "Can Node.js and React work together to build full-stack applications?", a: ["Yes. React builds the user interface in the browser, and Node.js runs the backend API that the interface calls for data and actions. The MERN stack, made up of MongoDB, Express.js, React and Node.js, is a well-known example that uses JavaScript throughout, so teams can share types and validation. The backend remains responsible for validation, authorisation and business rules. Node.js also works with Next.js, mobile apps and other front ends, and React can work with non-Node back ends."] },
  { q: "Is Node.js suitable for SaaS application development?", a: ["Yes. Node.js is widely used for SaaS backends because SaaS products are API-heavy and integration-heavy. A Node.js SaaS backend handles multi-tenant data isolation, accounts and organisations, roles and permissions, subscriptions and billing through a payment provider's API and webhooks, usage metering, email notifications and background jobs. The database design and tenant isolation strategy are the most important decisions, and they must be enforced in the backend on every request."] },
  { q: "Can Node.js handle real-time applications?", a: ["Yes. Real-time features are a natural strength of Node.js, because its event-driven model handles many open connections efficiently. Using WebSockets or Server-Sent Events, a Node.js backend can push live notifications, chat messages, dashboard updates, location tracking and streamed AI responses. Running across multiple servers requires a pub/sub layer, such as Redis, to share events. Connections must be authenticated, messages authorised per channel and reconnections handled gracefully."] },
  { q: "Is Node.js suitable for AI-powered applications?", a: ["Yes, as the orchestration layer. Node.js is well suited to calling language model APIs, building RAG endpoints that query a vector database and return cited answers, running AI agents with scoped tools, queuing document processing and streaming responses to users. The AI models themselves usually run through external providers or separate services, often in Python for model training or heavy data science. Node.js manages permissions, context, logging, cost controls and human approval around them."] },
  { q: "How much does Node.js backend development cost in the UK?", a: ["Cost depends on scope rather than the runtime. The main factors are the complexity of business logic, the number of APIs and integrations, database design, authentication and permission requirements, security and compliance needs, real-time or background processing, testing depth, hosting and infrastructure, and ongoing maintenance and support. A focused API or upgrade costs far less than a multi-tenant SaaS platform. The most reliable way to get a realistic figure is a short project assessment, after which we provide a scoped estimate with fixed-price or time-and-materials options."] },
];

export const FINAL_CTA = {
  title: "Build a Backend Your Business",
  titleAccent: "Can Rely On",
  body: {
    text: "Your backend decides whether your product is secure, whether your data stays correct, and whether new features and integrations can be added without breaking what works. A purpose-built Node.js backend, designed around your processes and engineered for production, gives you that foundation. If your Node.js backend is one part of a wider system, our [[link]] service delivers the complete solution, from backend architecture and integrations to interfaces, deployment and support. Tell us what you need to build, integrate or modernise. We will review your requirements and recommend a practical architecture, including whether Node.js is the right fit.",
    link: { href: "/services/software-development/custom-software-development", anchor: "Custom Software Development" },
  },
  bring: ["What the backend must do, and for whom", "The systems, data and APIs it must connect to", "Expected volumes, security and compliance needs"],
};

export const SCHEMA_SERVICE = {
  name: "Node.js Development Services",
  alternateName: "Node.js Backend Development",
  serviceType: [
    "Node.js development services",
    "Custom Node.js backend development",
    "Node.js API development",
    "Node.js enterprise application development",
    "Node.js SaaS backend development",
    "Node.js microservices development",
    "Node.js real-time application development",
    "Node.js e-commerce backend development",
    "Node.js backend modernisation",
    "Node.js third-party API integration",
    "Node.js AI application backend development",
  ],
  description:
    "Node.js development services for UK businesses: custom backends, REST and GraphQL APIs, SaaS and enterprise systems, real-time features, third-party integrations and AI workflow orchestration, built on clear architecture with the security and monitoring needed for production.",
  catalogName: "Node.js development services",
  catalog: [
    "Custom Node.js backend development",
    "Node.js API development",
    "Node.js enterprise application development",
    "Node.js SaaS backend development",
    "Node.js microservices development",
    "Node.js real-time application development",
    "Node.js e-commerce backend development",
    "Node.js backend modernisation",
    "Node.js third-party API integration",
    "Node.js AI application backend development",
  ],
  relatedServicePath: "/services/software-development/custom-software-development",
};

/** Social sharing image (opengraph-image.tsx). */
type OgTone = "plain" | "purple" | "teal" | "sun";
export const OG: { title: string; accent: string; rows: [string, OgTone][][] } = {
  title: "Node.js Development Services",
  accent: "Reliable backends, APIs and business systems",
  rows: [
    [["Web", "plain"], ["Mobile", "plain"], ["Webhooks", "plain"]],
    [["Node.js event loop · REST & GraphQL", "purple"]],
    [["PostgreSQL", "teal"], ["MongoDB", "teal"], ["Redis", "teal"]],
    [["Worker threads · background jobs", "sun"]],
  ],
};
