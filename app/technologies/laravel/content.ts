/*
 * /technologies/laravel: Laravel Development Services.
 * Content from the "ClickMasters Laravel Technology Page: SEO Content Pack" (1 Dec 2026).
 * Edit copy here; page.jsx only renders it.
 *
 * Boundary with /technologies/nodejs: keep this page PHP- and Laravel-specific
 * (Eloquent, Artisan, Sanctum, Horizon, Blade, Livewire); headings always say
 * "Laravel ...", never generic "Backend development services".
 * Exactly four contextual links (ERP and CRM Development, Web Application
 * Development, Database Design and Development, Custom Software Development).
 *
 * Inline links use [anchor](/path); **bold** and `code` are supported in body copy
 * (not in FAQs, which are also used verbatim in JSON-LD).
 * Review the Laravel 13 / PHP sentences when Laravel 14 is released (expected early 2027).
 * VERIFY comments mark claims that need owner confirmation (pack section 10).
 */

export const PATH = "/technologies/laravel";

export const SEO = {
  // Rendered as "Laravel Development Services UK | ClickMasters" (46 chars; audit 1 Dec 2026: keep titles to 60).
  title: "Laravel Development Services UK",
  description:
    "Laravel development services for UK businesses: custom PHP web applications, secure APIs, SaaS platforms, CRM and ERP systems, upgrades and support.",
  ogTitle: "Laravel Development Services UK | ClickMasters",
  ogDescription:
    "Custom Laravel applications, APIs, SaaS platforms and business systems, plus upgrades and long-term support.",
};

export const HERO = {
  eyebrow: "Laravel Development Company UK",
  title: "Laravel Development Services for",
  titleAccent: "Secure, Scalable Business Applications",
  lead:
    "A great deal of business software runs on PHP, and Laravel has become the framework many teams choose when they want PHP applications that are well-structured, secure by default and enjoyable to maintain. It suits the systems businesses depend on every day: customer portals, operational platforms, CRMs, booking systems, subscription products and the APIs that connect them.",
  audience:
    "ClickMasters provides Laravel development services for UK businesses that need software built around how they actually work. We design and build custom Laravel applications, secure backends and REST APIs, with carefully modelled databases, background processing for heavy work, and integrations with the systems you already use. We also upgrade, modernise and support existing Laravel applications, so your software stays secure and current as the framework moves forward.",
  // Verified facts only (pack: trust line under the CTAs).
  stats: [
    { label: "Framework", value: "Laravel and PHP" },
    { label: "Data", value: "MySQL, PostgreSQL, Redis" },
    { label: "Delivery", value: "Two-week sprints, weekly demos" },
    { label: "Enquiries", value: "We reply within a few hours" },
  ],
  figureAlt:
    "Laravel request lifecycle: a request enters through middleware and the router to a controller, which uses a service layer and Eloquent models to read and write MySQL or PostgreSQL, while slow work is dispatched to Redis queue workers",
};

/** Hero diagram: the Laravel request lifecycle. */
export const HERO_FLOW = {
  request: "HTTP request",
  lifecycle: ["Middleware", "Router", "Controller", "Service layer"],
  eloquent: "Eloquent models",
  data: ["MySQL / PostgreSQL", "Redis cache"],
  queue: "Slow work → queued jobs and workers",
  response: "Blade, Livewire, Inertia or JSON response",
};

export const WHAT = {
  title: "What Is Laravel?",
  intro:
    "**Laravel is an open-source web application framework written in PHP.** PHP is the programming language. Laravel is a structured collection of tools and conventions built with it, providing the features almost every web application needs, so developers can concentrate on what makes your application different. Laravel is not a programming language. It is a framework that makes PHP development faster, more consistent and more maintainable.",
  listIntro: "The core building blocks are:",
  items: [
    { title: "MVC architecture", text: "Code is organised into **Models** (data and business entities), **Views** (what users see) and **Controllers** (which handle requests and coordinate the response)." },
    { title: "The request lifecycle", text: "Every request enters through a single entry point, passes through **middleware**, is matched by the **router** to a controller or action, and returns a response. This makes the flow predictable and easy to extend." },
    { title: "Routing", text: "Routes map URLs and HTTP methods to code, with groups for shared prefixes, middleware and naming." },
    { title: "Controllers", text: "Controllers contain request-handling logic, ideally kept thin by delegating to services." },
    { title: "Middleware", text: "Middleware filters requests for authentication, CSRF protection, rate limiting, logging and more." },
    { title: "The service container and dependency injection", text: "Laravel automatically supplies the classes and services a component needs, which makes code modular and testable." },
    { title: "Eloquent ORM", text: "Database tables are represented as PHP model classes with relationships, so data can be queried and saved expressively and safely." },
    { title: "Database migrations", text: "Schema changes are written as version-controlled code, so every environment's database stays consistent." },
    { title: "Authentication", text: "First-party starter kits and packages provide registration, login, password reset and API tokens." },
    { title: "Queues and scheduled jobs", text: "Slow tasks run in the background, and recurring tasks are scheduled in code." },
    { title: "API development", text: "API routes, JSON responses, API resources and token authentication make Laravel a strong API backend." },
  ],
  role:
    "**Laravel's role.** Laravel can deliver a complete **full-stack application**, rendering pages on the server with Blade or Livewire, or with a React, Vue or Svelte front end through Inertia. It can also act purely as an **API backend** for separate web front ends, such as React or Next.js, and for mobile apps.",
};

export const WHY_LARAVEL = {
  title: "Why Choose Laravel for Web Application Development?",
  intro: "Laravel's value comes from its conventions and ecosystem. These are the reasons businesses choose it, followed by the limits worth weighing.",
  items: [
    { icon: "expressive", title: "Expressive PHP development", text: "Laravel's readable syntax and consistent conventions make code easier to write, review and hand over." },
    { icon: "structure", title: "Structured application architecture", text: "Every Laravel project follows a familiar structure. New developers can find their way around quickly, which reduces dependence on any one person." },
    { icon: "mvc", title: "MVC design patterns", text: "A clear separation of data, presentation and request handling keeps responsibilities distinct as the application grows." },
    { icon: "routing", title: "Built-in routing", text: "Expressive routes, route groups, model binding and named routes keep URL handling organised." },
    { icon: "eloquent", title: "Eloquent ORM", text: "Relationships, scopes and query building in PHP reduce repetitive SQL while still allowing raw queries where performance demands them." },
    { icon: "migrations", title: "Database migrations", text: "Version-controlled schema changes mean development, testing and production databases never drift apart." },
    { icon: "auth", title: "Authentication and authorisation support", text: "Starter kits, Sanctum for API tokens and SPAs, and **policies and gates** for permissions provide a solid foundation. They still need to be configured correctly for each application." },
    { icon: "middleware", title: "Middleware", text: "Cross-cutting concerns such as authentication, throttling and logging are handled consistently in one place." },
    { icon: "queues", title: "Queues and background jobs", text: "Emails, file processing, imports and integrations run asynchronously, using drivers such as Redis or a database." },
    { icon: "cache", title: "Caching", text: "A unified caching API over Redis, Memcached, database or file stores speeds up expensive operations." },
    { icon: "testing", title: "Testing capabilities", text: "Laravel is built with testing in mind. It supports PHPUnit and Pest, with helpers for HTTP requests, databases, queues and fakes." },
    { icon: "api", title: "API development", text: "API resources, validation, rate limiting and token authentication support clean, secure REST APIs. Laravel 13 adds first-party JSON:API resources." },
    // VERIFY (pack 10.1): ecosystem tools are described as Laravel capabilities, not confirmed company tooling.
    { icon: "ecosystem", title: "Ecosystem and package integrations", text: "A rich first-party ecosystem exists for queues (Horizon), real-time (Reverb), billing (Cashier), search (Scout) and more, alongside thousands of Composer packages." },
    { icon: "maintain", title: "Application maintainability", text: "A predictable annual release cycle, documented upgrade guides and strong conventions make long-term maintenance manageable." },
    { icon: "scale", title: "Scalable deployment architecture", text: "Stateless application servers, queue workers, Redis and managed databases allow Laravel applications to scale horizontally." },
  ],
  limitsTitle: "Limitations to weigh honestly",
  limits: [
    "Laravel's conventions and abstraction add some overhead compared with minimal frameworks. That is rarely significant for business applications, but it matters at extreme scale.",
    "PHP's traditional request-per-process model makes persistent real-time connections a job for dedicated tools (such as Reverb), not the main application.",
    "CPU-heavy AI and data science work is usually better handled by specialised Python services.",
    "Teams with no PHP experience may be more productive in a stack they already know.",
  ],
  limitsOutro: "Laravel does not make an application secure or scalable by itself. It provides strong tools that must be used well.",
};

export const SERVICES = {
  title: "Our Laravel Development Services",
  intro:
    "From a new business platform to an ageing PHP application that needs rescuing, each service is planned around your processes, your data and the systems Laravel must connect to.",
  items: [
    {
      id: "custom-laravel-web-application-development",
      icon: "custom",
      title: "Custom Laravel web application development",
      paragraphs: ["Many businesses outgrow spreadsheets and generic tools long before they find software that fits. We build custom Laravel web applications around your processes, such as operational platforms, customer and supplier portals, approval workflows, scheduling systems and internal tools, with the roles, rules and reports your teams actually need."],
    },
    {
      id: "laravel-backend-development",
      icon: "backend",
      title: "Laravel backend development",
      paragraphs: ["The backend is where your business rules live. We implement application logic in dedicated service and action classes rather than bloated controllers, handle database operations through Eloquent and the query builder with transactions where consistency matters, and use middleware, policies and validation to protect every entry point. The result is a Laravel backend architecture that is clear, testable and ready to grow."],
    },
    {
      id: "laravel-api-development",
      icon: "api",
      title: "Laravel API development",
      paragraphs: ["We build REST APIs with Laravel for web front ends, mobile apps and partner integrations. **API resources** shape consistent JSON responses, **form requests** validate input, **Sanctum** or **Passport** handle authentication, and a versioning strategy keeps existing clients working as the API evolves. Errors return predictable, documented responses, and rate limiting protects the service."],
    },
    {
      id: "laravel-enterprise-development",
      icon: "enterprise",
      title: "Laravel enterprise application development",
      paragraphs: ["Enterprise applications need fine-grained permissions, auditable changes, integrations with identity, finance and reporting systems, and a structure that several developers can work in safely. We organise larger Laravel applications into **domain modules**, enforce authorisation through policies, log significant actions, and connect to enterprise systems through queued, resilient integrations."],
    },
    {
      id: "laravel-saas-development",
      icon: "saas",
      title: "Laravel SaaS application development",
      paragraphs: ["Laravel's mature authentication, queues and billing integrations make it well suited to subscription products. We build Laravel SaaS platforms with:"],
      // VERIFY (pack 10.4): payment providers are not named; Cashier is an example only.
      list: [
        "**Multi-tenancy,** using a shared database with tenant scoping, separate schemas or separate databases, chosen for your isolation and cost needs",
        "**Account and team management**",
        "**Per-tenant roles and permissions**",
        "**Subscription billing** through a payment provider (for example using Laravel Cashier)",
        "**Usage limits and onboarding flows**",
      ],
    },
    {
      id: "laravel-crm-development",
      icon: "crm",
      title: "Laravel CRM development",
      paragraphs: ["A custom CRM built in Laravel can match your sales process exactly. It can manage leads and pipelines, customer records and contacts, sales stages and tasks, a full communication history, reporting dashboards, and integrations with email, calendars and telephony. Automation such as follow-up reminders and lead assignment runs through Laravel queues and the scheduler."],
    },
    {
      id: "laravel-erp-development",
      icon: "erp",
      title: "Laravel ERP development",
      paragraphs: ["Laravel can underpin ERP systems that connect business processes, such as finance-related workflows (quotes, invoices and approvals), inventory and purchasing, employee operations (leave, timesheets and onboarding), reporting and integrations with accounting and payroll software. ERP projects are scoped module by module around your priorities, so no module is assumed. Our [ERP and CRM Development](/services/enterprise-cloud/erp-crm-development) service covers the full journey of designing and implementing business management systems."],
    },
    {
      id: "laravel-ecommerce-development",
      icon: "ecommerce",
      title: "Laravel e-commerce development",
      paragraphs: ["For businesses whose requirements go beyond standard platforms, such as trade pricing, complex product configuration, B2B accounts or custom fulfilment, we build Laravel e-commerce applications. They include product catalogues, customer accounts, baskets and checkout, order and inventory management, and payment provider integrations with verified webhooks. Transactions protect stock and order integrity."],
    },
    {
      id: "laravel-modernisation",
      icon: "modernise",
      title: "Laravel application modernisation",
      // VERIFY (pack 10.3): confirm legacy plain-PHP / older-framework migration is offered.
      paragraphs: ["Ageing PHP applications create risk. They run on unsupported PHP or Laravel versions, use abandoned packages, lack tests, and are understood by very few people. We assess the codebase, then plan a staged modernisation. That can mean upgrading through Laravel versions using the official upgrade guides, moving legacy plain-PHP or older-framework code into Laravel incrementally, refactoring towards services and policies, upgrading dependencies, and adding automated tests before risky changes, so behaviour is protected throughout."],
    },
    {
      id: "laravel-maintenance-support",
      icon: "support",
      title: "Laravel maintenance and support",
      // VERIFY (pack 10.6): confirm support for applications you did not build, and any SLA terms.
      paragraphs: ["Laravel releases a major version every year and provides security fixes for two years, so long-term support needs planning. Our Laravel maintenance covers:"],
      list: [
        "Bug fixing",
        "Framework and PHP upgrades",
        "Security updates and dependency audits",
        "Performance monitoring and tuning",
        "Backup checks",
        "Ongoing improvements as your business changes",
      ],
    },
  ],
};

export const ARCHITECTURE = {
  title: "Laravel Architecture and Technical Capabilities",
  intro: "These are the Laravel features we rely on, and how we use them to keep applications clear, testable and safe to change.",
  items: [
    { icon: "mvc", title: "MVC architecture", text: "**Models** represent business data and relationships, **views** (Blade templates, Livewire components or a JavaScript front end) present it, and **controllers** receive requests and coordinate responses. In larger applications, we add **service** and **action** classes for business logic, keeping controllers thin and logic reusable across web, API, console and queue entry points." },
    { icon: "routing", title: "Routing and middleware", text: "We organise routes by area (web, API, admin) using route groups that share prefixes, middleware and naming. Route model binding resolves records automatically, returning a 404 when a record is missing. Middleware handles authentication, permission checks, rate limiting, locale and logging, so these rules are applied consistently rather than repeated in every controller." },
    { icon: "eloquent", title: "Eloquent ORM", text: "Eloquent models define relationships (one-to-many, many-to-many and polymorphic), query scopes for reusable filters, casts for typed attributes, and accessors for computed values. **Eager loading** prevents the classic N+1 problem, where loading a list triggers hundreds of extra queries. For heavy reporting, we use the query builder or optimised raw SQL. Eloquent is a productivity tool, not a reason to ignore the database." },
    { icon: "migrations", title: "Database migrations and seeders", text: "Every schema change is a migration in version control, reviewed like any other code and applied automatically on deployment. **Seeders** and **factories** create consistent reference data and realistic test data, so development, testing and production environments stay aligned." },
    { icon: "container", title: "Service container and dependency injection", text: "Laravel's service container resolves dependencies automatically, and **service providers** register how services are built, for example which payment gateway or storage driver to use. Coding against interfaces makes it easy to swap implementations and to substitute fakes in tests." },
    { icon: "auth", title: "Authentication and authorisation", text: "Laravel's **starter kits** provide registration, login, password reset and email verification. Kits are available for React, Vue and Svelte (through Inertia) and Livewire, with an option for WorkOS AuthKit. **Sanctum** provides lightweight authentication for single-page applications, mobile apps and token-based APIs. **Passport** provides a full OAuth2 server when third parties need delegated access. **Gates and policies** define who can do what with which record. Authorisation is always enforced on the server, never just by hiding buttons." },
    { icon: "queues", title: "Laravel queues and background jobs", text: "Jobs move slow work out of the request, such as sending emails and notifications, generating PDFs, processing uploads, importing data and calling external APIs. Queue workers process jobs with **retries**, **back-off**, **timeouts** and failed-job handling. **Horizon** provides monitoring for Redis queues, and the **scheduler** runs recurring tasks defined in code." },
    { icon: "events", title: "Laravel events and notifications", text: "**Events and listeners** decouple workflows. For example, an `OrderPlaced` event can trigger invoicing, stock updates and confirmation emails independently. **Notifications** deliver messages through email, SMS, Slack-style channels or the database. **Broadcasting** (for example with Laravel Reverb, a first-party WebSocket server) pushes real-time updates to users." },
    { icon: "cache", title: "Caching and performance", text: "We cache expensive queries, computed values and configuration in Redis. Cache keys and tags are designed so that **invalidation** is reliable when data changes. Combined with database optimisation and query profiling, this keeps response times low without serving stale data." },
    { icon: "resources", title: "Laravel API resources", text: "**API resources** transform Eloquent models into the exact JSON structure clients should see. This separates internal database models from public API representations, hides sensitive fields, and keeps responses consistent even as the database evolves. Laravel 13 also provides first-party **JSON:API resources** for APIs that follow that specification." },
    { icon: "testing", title: "Testing and quality assurance", text: "We use **unit tests** for business logic, **feature tests** that make real HTTP requests to the application, and **integration tests** against a real database. Laravel's fakes for queues, mail, notifications, storage and HTTP keep tests fast and isolated. Tests run with PHPUnit or Pest in a CI pipeline, alongside static analysis and code style checks." },
    { icon: "files", title: "File storage and integrations", text: "Laravel's filesystem abstraction works the same with local disks and cloud object storage. We implement secure uploads with validated file types and sizes, private storage, temporary signed URLs for downloads, and document management features. External services, such as payments, accounting, CRM, email and mapping, are integrated through Laravel's HTTP client with timeouts, retries and queued processing." },
  ],
};

export const FRONTEND = {
  title: "Laravel with Modern Frontend Technologies",
  intro:
    "Laravel works with many front-end approaches. The right one depends on how interactive the interface is, who will maintain it, and whether other clients (such as mobile apps) need the same backend.",
  optionsTitle: "Four architecture options",
  headers: ["Option", "How it works", "Advantages", "Trade-offs", "Best for"],
  rows: [
    ["1. Laravel with Blade", "Server-rendered HTML templates, styled with Tailwind CSS", "Simple, fast to build, excellent for SEO, one codebase", "Rich interactivity needs extra JavaScript", "Content sites, admin panels, forms-based business apps"],
    ["2. Laravel with Livewire", "Dynamic interfaces written as PHP components that update without full page reloads", "Interactive UIs with little custom JavaScript; ideal for PHP-focused teams", "Each interaction makes a server round trip; less suited to highly complex client-side behaviour", "Dashboards, CRUD-heavy internal tools, CRMs"],
    ["3. Laravel with Inertia and React, Vue or Svelte", "A JavaScript single-page-style front end using Laravel's routing and controllers, with no separate API needed", "Modern component-based UI (often with TypeScript) while keeping one application and Laravel's authentication", "Front-end and back-end are coupled; not ideal if other clients need a public API", "SaaS products and rich business applications"],
    ["4. Laravel as an API backend", "Laravel exposes REST (or GraphQL) APIs to a separate React or Next.js front end and mobile apps", "Independent front-end and back-end teams, one API for many clients", "Two applications to build, deploy and secure; API design becomes critical", "Multi-channel products, public APIs, Next.js marketing and app combinations"],
  ],
  note:
    "**Not every Laravel project needs a separate front end.** Blade and Livewire deliver many business applications faster and with less complexity. We choose a separate React or Next.js front end when a product's interactivity, channels or team structure justify it.",
  // VERIFY (pack 10.7): GraphQL with Laravel is via community packages; confirm before promoting.
  related:
    "**Related technologies:** React, Next.js, Vue.js and TypeScript for interfaces; Tailwind CSS for styling (used across Laravel's starter kits); REST APIs as the default integration contract; and GraphQL through community packages where clients need flexible queries. When Laravel powers a broader platform with separate front ends, our [Web Application Development](/services/software-development/web-application-development) service brings the front-end and back-end work together under one plan.",
  logos: ["Laravel", "Vue.js", "React", "Next.js", "TypeScript", "Tailwind CSS"],
};

export const DATABASE = {
  title: "Laravel Database and Backend Architecture",
  intro:
    "Good Laravel applications start with good data design. The database should reflect how the business works and how the application will be used, including the volumes, query patterns, reporting needs and growth expected.",
  items: [
    "**Relational database design:** entities, relationships and constraints modelled from business rules, normalised where integrity matters.",
    "**MySQL and PostgreSQL integration:** both are fully supported by Laravel. MySQL is common in PHP hosting, and PostgreSQL offers advanced types and features.",
    "**Eloquent relationships** that mirror the data model, with foreign keys enforced in the database as well as the code.",
    "**Database indexing** designed around real queries, including filters, sorting and joins.",
    "**Query optimisation:** eager loading, selecting only needed columns, chunking large datasets, and profiling slow queries.",
    "**Database transactions** so that multi-step operations, such as an order and its stock updates, succeed or fail together.",
    "**Data validation** at the request level (form requests) and the database level (constraints).",
    "**Redis caching** for expensive reads, sessions and rate limiting.",
    "**Database migrations** for repeatable, reviewable schema changes.",
    "**Background processing** to keep heavy writes and imports out of user requests.",
    "**Database backups:** automated backups, with regular test restores.",
    "**Data integrity** through constraints, transactions, soft deletes where appropriate, and audit trails.",
    "**Multi-tenant application architecture:** tenant scoping on every query, separate schemas or separate databases, chosen for isolation, compliance and cost.",
  ],
  outro:
    "For in-depth data modelling, performance tuning and migration work, our [Database Design and Development](/services/enterprise-cloud/database-design) service works alongside our Laravel development.",
  logos: ["MySQL", "PostgreSQL", "Redis", "Docker", "AWS", "Azure"],
};

export const AI = {
  title: "Laravel for AI-Powered Business Applications",
  // VERIFY (pack 10.2): confirm whether you have used the Laravel AI SDK or prefer Python AI services.
  intro:
    "Laravel is increasingly used as the application and business logic layer for AI-enabled software. Laravel 13 introduced a first-party Laravel AI SDK, giving a unified, provider-agnostic API for text generation, tool-calling agents, embeddings, images, audio and vector-store integrations. Laravel 13 also added semantic and vector search capabilities.",
  division:
    "**Laravel itself is not an AI model.** Inference is provided by external model providers or by specialised Python AI services, which Laravel calls through APIs.",
  listIntro: "What Laravel contributes:",
  items: [
    { icon: "plug", title: "AI API integrations", text: "Integrations with LLM providers, managed through queued jobs, timeouts, retries and cost controls." },
    { icon: "sparkle", title: "LLM-powered workflows", text: "Drafting, summarising and classifying inside existing Laravel screens and processes." },
    { icon: "chat", title: "AI chatbot backends", text: "Backends that store conversations, apply permissions and hand off to staff." },
    { icon: "rag", title: "RAG integrations", text: "Sending users' questions to a retrieval service, or using vector search, and returning cited answers." },
    { icon: "agent", title: "AI agent interfaces and orchestration integrations", text: "Agents call Laravel endpoints as tools under strict authorisation." },
    { icon: "document", title: "Document processing workflows", text: "Upload, queue, extract, validate and store, with progress tracking." },
    { icon: "events", title: "Intelligent business automation", text: "Automation triggered by Laravel events." },
    { icon: "crm", title: "AI-powered CRM and ERP features", text: "Lead scoring, email summaries, forecast inputs and anomaly flags." },
    { icon: "content", title: "AI-generated content workflows", text: "Generated content with editorial review before publication." },
    { icon: "approval", title: "Human approval and review processes", text: "AI proposals held in a queue until an authorised user approves them, with an audit trail." },
  ],
  python:
    "**Laravel and Python AI services.** For custom machine learning, deep learning or self-hosted models, Laravel typically calls a Python AI service over a secure internal API, or sends long-running work through a queue. Laravel keeps users, permissions, data and workflows, and Python provides the specialised AI processing.",
};

export const SECURITY = {
  title: "Laravel Security and Application Reliability",
  intro:
    "Laravel includes strong security features, but security comes from **correct configuration, implementation, testing and maintenance**. No framework guarantees it.",
  items: [
    "**Authentication:** proven starter kits or Fortify, with optional multi-factor authentication.",
    "**Authorisation:** gates and policies checked for every action and record.",
    "**Role-based access control:** roles and permissions modelled to match your organisation.",
    "**CSRF protection:** enabled by default for web forms, and never disabled without a reason.",
    "**Input validation:** form requests validate every input on the server.",
    "**SQL injection prevention:** Eloquent and the query builder use parameter binding. Raw queries are reviewed and always parameterised.",
    "**Secure password handling:** strong hashing (bcrypt or Argon2) through Laravel's hashing services.",
    "**API rate limiting:** named rate limiters protect logins, APIs and expensive endpoints.",
    "**Secure file uploads:** type and size validation, private storage and signed download URLs, with no execution of uploaded files.",
    "**Session security:** secure, HTTP-only, same-site cookies, with sessions regenerated on login.",
    "**Environment variable management:** secrets live in environment configuration, never in source control. Debug mode is always off in production.",
    "**Dependency security:** Composer audits, prompt updates and supported Laravel and PHP versions.",
    "**Database access controls:** least-privilege database users per environment.",
    "**Logging and monitoring:** structured logs, error tracking and alerts, with audit trails for sensitive actions.",
    "**Backup and recovery:** automated, encrypted backups with tested restores.",
    "**Secure API integrations:** signed webhooks, scoped credentials and validated external data.",
  ],
  note: "We align with OWASP guidance for web and API security. Regulatory obligations, such as UK GDPR, depend on how your data is collected, processed and governed across the whole system, not on the framework.",
};

export const PERFORMANCE = {
  title: "Laravel Performance and Scalability",
  intro:
    "Scalability depends on architecture and workload: how much data, how many users, what they do, and how heavy each request is. Laravel provides the tools, and engineering decides the outcome.",
  items: [
    "**Route and configuration caching:** Artisan commands compile routes and configuration for faster bootstrapping in production.",
    "**Application caching:** cache expensive queries and computed results, with reliable invalidation.",
    "**Redis** for caching, sessions, queues and rate limiting.",
    "**Queue workers** that scale independently of web servers, so heavy jobs never slow down user requests.",
    "**Database indexing and query optimisation,** guided by query logs and execution plans.",
    "**Eager loading** to eliminate N+1 queries.",
    "**Horizontal scaling:** stateless application servers behind a **load balancer**, with sessions, cache and files stored centrally.",
    "**Background processing** for imports, exports, reports and integrations.",
    "**Application monitoring** of response times, slow queries, queue backlogs and errors.",
    "**Production deployment practices:** zero-downtime deployments, OPcache, optimised Composer autoloading and automated migrations. For specific high-throughput workloads, Laravel Octane can keep the application in memory between requests.",
  ],
  note: "We do not promise request capacities in advance. We load-test against your expected usage and design for the headroom you need.",
};

export const APPLICATIONS = {
  title: "Practical Laravel Business Applications",
  note: "The following are illustrative opportunities that show where Laravel fits well. They are not completed ClickMasters client projects.",
  headers: ["Application", "Business challenge", "Laravel functionality", "Relevant integrations", "Potential value"],
  rows: [
    ["Custom CRM platform", "Generic CRMs do not fit the sales process", "Pipelines, contacts, activity history, automation through queues and the scheduler", "Email, calendar, telephony", "Better follow-up and visibility"],
    ["ERP system", "Finance, stock and operations in separate tools", "Modular domains, approval workflows, reporting", "Accounting, payroll, banking", "One source of truth"],
    ["SaaS application", "Launch a subscription product", "Multi-tenancy, teams, roles, subscription billing", "Payment provider, email", "A sellable, scalable product"],
    ["E-commerce platform", "Complex B2B pricing and products", "Catalogue, customer-specific pricing, orders, inventory", "Payments, couriers, ERP", "Online sales that fit the business model"],
    ["Customer portal", "Customers phone for routine requests", "Secure accounts, documents, case tracking, notifications", "CRM, document storage", "Lower service costs"],
    ["Enterprise management system", "Complex approvals across departments", "Policies, audit logs, workflow states, reporting", "SSO, HR, finance", "Faster, accountable processes"],
    ["Booking application", "Double-bookings and manual scheduling", "Availability rules, transactional bookings, reminders", "Calendars, payments, SMS", "Fewer errors and less admin"],
    ["Inventory management platform", "Stock levels unclear across locations", "Stock movements, transfers, alerts, barcode-friendly screens", "Suppliers, e-commerce, ERP", "Fewer stock-outs"],
    ["Employee management system", "HR processes on paper and email", "Leave, timesheets, onboarding checklists, document storage", "Payroll, identity provider", "Less admin and better records"],
    ["Business automation platform", "Repetitive manual data handling", "Event-driven jobs, scheduled imports, notifications", "Email, spreadsheets, APIs", "Time saved on routine work"],
    ["API-driven application", "Mobile apps and partners need data", "Versioned REST API, Sanctum tokens, API resources", "Mobile apps, partner systems", "One backend for every channel"],
    ["Document management system", "Files scattered and uncontrolled", "Secure uploads, versions, permissions, signed links, search", "Cloud storage, e-signature", "Control and auditability"],
    ["Subscription management platform", "Manual renewals and invoicing", "Plans, renewals, dunning, invoices, customer self-service", "Payment provider, accounting", "Reliable recurring revenue processes"],
    ["AI-enabled business application", "Teams want AI help within existing tools", "AI SDK or Python AI API calls, queued processing, approval workflows", "LLM providers, vector search", "Productivity gains with oversight"],
  ],
};

export const WHY = {
  title: "Why Choose ClickMasters as Your Laravel Development Company?",
  intro: "We combine Laravel engineering with an understanding of the business systems it runs.",
  items: [
    { icon: "business", title: "Business-first engineering", text: "We start from your operational requirements, including workflows, roles, rules and reports, and design the Laravel architecture to fit them." },
    { icon: "custom", title: "Custom software and web application experience", text: "Across operational platforms, portals and SaaS products." },
    { icon: "frontend", title: "Laravel developers with full-stack range", text: "Blade and Livewire, or Vue.js and React front ends, chosen for each project." },
    { icon: "api", title: "Backend and API engineering", text: "Clean service layers, documented REST APIs and resilient integrations." },
    { icon: "eloquent", title: "Database design", text: "MySQL and PostgreSQL, with Redis for caching and queues." },
    { icon: "erp", title: "ERP and CRM development", text: "Laravel is one of our backend choices for business management systems." },
    { icon: "saas", title: "SaaS development", text: "Multi-tenancy, permissions and subscription billing." },
    { icon: "agent", title: "AI integration", text: "External LLM providers and Python AI services, connected securely to Laravel workflows." },
    { icon: "cloud", title: "Cloud and DevOps", text: "Docker, CI/CD and deployment on AWS, Azure or Google Cloud." },
    { icon: "support", title: "Long-term support", text: "Upgrades, security updates and improvements on a planned schedule." },
    { icon: "delivery", title: "Transparent delivery", text: "Two-week sprints with weekly demos, fixed-price or time-and-materials options, and ongoing support." },
  ],
};

export const PROCESS = {
  title: "Our Laravel Development Process",
  intro: "The workflow adapts to scope. An upgrade or security review uses a few of these stages, while a new platform uses all of them.",
  steps: [
    { title: "Business requirements discovery", text: "We map processes, users, roles, data and integrations, and agree measurable goals." },
    { title: "Technical feasibility assessment", text: "We confirm Laravel fits, and identify constraints such as hosting, existing systems and data migration." },
    { title: "Application architecture planning", text: "We choose the front-end option (Blade, Livewire, Inertia or API), module structure, tenancy model and hosting." },
    { title: "Database and API design", text: "We produce data models, migrations, indexes and API contracts, agreed before build." },
    { title: "Laravel environment setup", text: "We set up the repository, local environment, CI pipeline, code standards and staging environment." },
    { title: "Backend implementation", text: "We build models, services, controllers, jobs and policies in two-week sprints with weekly demos." },
    { title: "Frontend and integration development", text: "We build interfaces and connect third-party systems with resilient, queued integrations." },
    { title: "Authentication and security implementation", text: "This covers authentication, roles, policies, rate limits, upload handling and secrets." },
    { title: "Testing and quality assurance", text: "We run unit, feature and integration tests, plus manual testing of key journeys." },
    { title: "Performance optimisation", text: "We profile queries, add caching and load-test against expected usage." },
    { title: "Deployment planning", text: "We plan zero-downtime releases, migrations, queue workers, monitoring and rollback." },
    { title: "Ongoing maintenance and improvements", text: "We provide framework and PHP upgrades, security patches and new features." },
  ],
};

// Plain text only (no `code` or **bold**): these strings are also the FAQPage JSON-LD.
export const FAQS = [
  { q: "What is Laravel, and why is it used for web development?", a: ["Laravel is an open-source web application framework written in PHP. It provides ready-made, well-tested building blocks for routing, database access through the Eloquent ORM, migrations, authentication, validation, queues, caching and testing, organised in a clear MVC architecture. Developers use it to build business applications, customer portals, SaaS products, e-commerce systems and APIs faster and more consistently than with plain PHP, while keeping code readable and maintainable."] },
  { q: "What are Laravel development services?", a: ["Laravel development services cover designing, building, integrating and maintaining software with the Laravel framework. That includes custom web applications, backend systems and business logic, REST APIs for web and mobile front ends, enterprise applications, SaaS platforms, CRM and ERP systems, and e-commerce backends. It also includes modernising older PHP applications, upgrading Laravel versions, and ongoing maintenance and support, including security updates and performance improvements."] },
  { q: "Is Laravel suitable for enterprise application development?", a: ["Yes, when it is engineered with enterprise needs in mind. Laravel provides a structured architecture, migrations for controlled schema changes, robust queues for background processing, authentication with fine-grained policies, events for decoupled workflows, and strong testing tools. For enterprise use, we add modular domain organisation, audit logging, single sign-on integration, resilient integrations, monitoring, and planned upgrades within Laravel's support windows. With this discipline, Laravel can run complex business systems reliably."] },
  { q: "Can Laravel be used to develop SaaS applications?", a: ["Yes. Laravel is a popular choice for SaaS platforms. It supports user accounts and teams, multi-tenancy through tenant-scoped data, separate schemas or separate databases, roles and permissions per tenant, and subscription billing with a payment provider, for example through Laravel Cashier. Queues handle onboarding emails, usage processing and integrations. Starter kits with React, Vue, Svelte or Livewire front ends provide a fast foundation for the customer-facing application."] },
  { q: "What is the difference between Laravel and PHP?", a: ["PHP is a programming language used to build server-side web software. Laravel is a framework written in PHP. It is a structured set of tools, conventions and libraries that handle common needs such as routing, database access, authentication, validation, queues and testing. You can build applications in plain PHP, but Laravel provides a consistent architecture and secure defaults that make applications faster to build and easier to maintain. Laravel 13 requires PHP 8.3 or later."] },
  { q: "Can Laravel work with React and Next.js?", a: ["Yes, in two main ways. With Inertia, Laravel serves a React (or Vue or Svelte) front end directly, using Laravel's routing and authentication without a separate API. This is ideal for many SaaS and business apps. Alternatively, Laravel acts as an API backend, using Sanctum for authentication, for a separate React or Next.js front end and for mobile apps. The second option suits multi-channel products or independent front-end teams, but adds a second application to maintain."] },
  { q: "Is Laravel suitable for CRM and ERP development?", a: ["Yes. Laravel's strengths match business management systems well: relational data modelling with Eloquent, policies for detailed permissions, queues and scheduling for automation, events for workflows, notifications, and file handling for documents. A custom Laravel CRM or ERP can follow your exact sales, finance, inventory or HR processes, include the reports you need, and integrate with accounting, payroll, email and e-commerce systems. Modules are scoped to your priorities rather than included by default."] },
  { q: "How secure is Laravel for business applications?", a: ["Laravel provides strong built-in protections: CSRF protection, parameter binding against SQL injection, secure password hashing, encrypted cookies, output escaping in Blade, rate limiting, and authorisation through gates and policies. However, security depends on correct implementation and ongoing care. That means validating every input, enforcing authorisation on every action, configuring production safely, securing uploads, keeping Laravel, PHP and packages updated, and monitoring the application. No framework makes an application secure automatically."] },
  { q: "Can you upgrade or modernise an existing Laravel application?", a: ["Yes. We start by assessing the current Laravel and PHP versions, dependencies, code quality, test coverage, and any security or performance issues. Upgrades follow Laravel's official upgrade guides one major version at a time, with dependencies updated or replaced, deprecated code refactored, and automated regression tests added around critical features first. For older plain-PHP or legacy-framework applications, we plan a staged migration into Laravel that keeps the business running throughout."] },
  { q: "How much does Laravel development cost in the UK?", a: ["Cost depends on scope rather than the framework. The main factors are application complexity, the number of features and modules, database architecture, API and third-party integrations, authentication and permission requirements, front-end approach and design, security and testing depth, hosting and infrastructure, and ongoing maintenance. An upgrade or a focused API costs far less than a multi-tenant SaaS platform or ERP system. The most reliable starting point is a project assessment, after which we provide a scoped estimate with fixed-price or time-and-materials options."] },
];

export const FINAL_CTA = {
  title: "Build Your Next Business Application",
  titleAccent: "with Laravel",
  body: {
    text: "The right Laravel application gives your team software that fits how they work, gives your customers a reliable experience, and gives your business a platform that can be extended, integrated and maintained for years. Whether you need a new system, an API for your mobile app, or help rescuing an ageing PHP application, good architecture and good engineering make the difference. If your Laravel application is part of a broader system, our [[link]] service delivers business-specific software end to end, from architecture and integrations to deployment and support. What you can expect: a clear assessment of your requirements, an honest recommendation on architecture (including whether Laravel is the best fit), transparent estimates and regular, visible progress.",
    link: { href: "/services/software-development/custom-software-development", anchor: "Custom Software Development" },
  },
  bring: ["What you want to build, upgrade or support", "Your current Laravel and PHP versions, if any", "The systems and data it must connect to"],
};

export const SCHEMA_SERVICE = {
  name: "Laravel Development Services",
  alternateName: "Laravel PHP Development",
  serviceType: [
    "Laravel development services",
    "Custom Laravel web application development",
    "Laravel backend development",
    "Laravel API development",
    "Laravel enterprise application development",
    "Laravel SaaS application development",
    "Laravel CRM development",
    "Laravel ERP development",
    "Laravel e-commerce development",
    "Laravel application modernisation",
    "Laravel maintenance and support",
  ],
  description:
    "Laravel development services for UK businesses: custom PHP web applications, secure backends and REST APIs, SaaS platforms, CRM and ERP systems and e-commerce, plus upgrades, modernisation and long-term maintenance of existing Laravel applications.",
  catalogName: "Laravel development services",
  catalog: [
    "Custom Laravel web application development",
    "Laravel backend development",
    "Laravel API development",
    "Laravel enterprise application development",
    "Laravel SaaS application development",
    "Laravel CRM development",
    "Laravel ERP development",
    "Laravel e-commerce development",
    "Laravel application modernisation",
    "Laravel maintenance and support",
  ],
  relatedServicePath: "/services/software-development/custom-software-development",
};

/** Social sharing image (opengraph-image.tsx). */
type OgTone = "plain" | "purple" | "teal" | "sun";
export const OG: { title: string; accent: string; rows: [string, OgTone][][] } = {
  title: "Laravel Development Services",
  accent: "Secure, scalable business applications",
  rows: [
    [["Blade", "plain"], ["Livewire", "plain"], ["Inertia", "plain"], ["API", "plain"]],
    [["Laravel · Eloquent · Sanctum", "purple"]],
    [["MySQL", "teal"], ["PostgreSQL", "teal"], ["Redis", "teal"]],
    [["Queues · scheduler · upgrades", "sun"]],
  ],
};
