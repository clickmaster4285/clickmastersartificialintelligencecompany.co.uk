/*
 * /resources/case-studies/multi-tenant-saas-architecture (inventory E44).
 * Rewritten 5 Dec 2026 as a long-form illustrative case study.
 *
 * Content integrity: this is an ILLUSTRATIVE scenario (classification "illustrative" in
 * ./entries.ts): a conceptual multi-tenant SaaS architecture. No client, deployment, tenant
 * count, duration, revenue or performance result is claimed. Components are recommended
 * architecture, not a verified implementation; technologies and providers are examples only.
 *
 * The downloadable Word document is generated from this file: npm run case-study:docx
 * Re-run it after editing, or the download will drift from the page.
 */
import type { Article } from "./articles";

export const MULTI_TENANT_SAAS: Article = {
  crumb: "Multi-Tenant SaaS Architecture",
  industryLabel: "SaaS and subscription software",
  banner:
    "Conceptual SaaS architecture. This page shows how ClickMasters would design a multi-tenant SaaS platform. It does not describe a specific client or live deployment; components are recommended architecture, technologies are examples, and no results are claimed.",
  title: "Designing a Scalable Multi-Tenant SaaS Architecture",
  intro:
    "A **multi-tenant SaaS architecture** lets many independent organisations, known as tenants, use one shared software product. Each organisation signs in to the same application, yet sees only its own data, users, settings and resources. The infrastructure, code and releases are shared; the information is not.\n\nGetting this right is the foundation of a sustainable subscription business. It lets a SaaS company onboard new customers without building new environments, release one version to everyone and keep costs in step with growth. Getting it wrong risks the most damaging failure a SaaS product can have: one customer seeing another's data. This illustrative case study explains how our [SaaS development](/services/softwaredevelopment/mvp-saas-development) approach designs tenant identity, data isolation, subscriptions and scaling, for founders, technology businesses, enterprise software teams and companies moving from single-customer software to a multi-tenant model.",
  heroLink: { label: "Explore SaaS development", href: "/services/softwaredevelopment/mvp-saas-development" },
  mobileToc: true,
  glance: [
    { label: "Type", value: "Illustrative case study (conceptual SaaS architecture)" },
    { label: "Audience", value: "SaaS founders, product teams and businesses moving to multi-tenancy" },
    { label: "Core principle", value: "Shared platform, isolated tenant data, enforced on every request" },
    { label: "Tenancy models", value: "Pool, bridge and silo, compared with a hybrid option" },
  ],
  sections: [
    {
      title: "Project Overview",
      toc: "Project overview",
      variant: "highlight",
      md: "This conceptual project describes a **business SaaS application designed to serve many independent organisations from one platform**. It could be a scheduling tool, a compliance product, a field service system or a B2B portal: the architecture is the same. The platform must support:\n\n- **Organisation onboarding**, so new customers can sign up or be provisioned without engineering work;\n- **tenant-specific accounts**, with each organisation's users, data and history kept separate;\n- **user management**, where each customer's administrators invite and manage their own people;\n- **tenant-specific settings**, such as branding, workflows, time zones and integrations;\n- **permissions and access**, with roles defined within each organisation;\n- **shared application services**, so one codebase and one release serve every customer;\n- **isolated customer data**, enforced by the platform rather than by convention;\n- **subscription and plan management**, controlling features, limits and billing per tenant.\n\nBecause this is an illustrative scenario, no client, deployment, tenant count, project duration or results are claimed. The page sets out the architecture we would recommend and the reasoning behind it: the same tenancy decisions we make early in any [custom software development](/services/softwaredevelopment/custom-software-development) project that will serve more than one organisation.",
    },
    {
      title: "Business Challenges in Multi-Tenant SaaS",
      toc: "Business challenges",
      tone: "problem",
      md: "These challenges are common to almost every multi-tenant SaaS product. They describe the general problem, not the circumstances of a specific client.",
      cards: [
        { icon: "tenant", title: "Many organisations, one application", text: "Every feature, report and integration must work correctly for many customers at once, each with their own data and configuration." },
        { icon: "privacy", title: "Preventing cross-tenant access", text: "A single missing filter in one query or API can expose one customer's data to another, with serious legal and commercial consequences." },
        { icon: "settings", title: "Tenant-specific configuration", text: "Customers expect their own branding, workflows and settings without the product fragmenting into custom versions." },
        { icon: "invoice", title: "Different subscription plans", text: "Plans unlock different features, user numbers and usage limits, and these must be enforced consistently across the product." },
        { icon: "roles", title: "Controlling user permissions", text: "Each organisation has its own administrators and roles, and permissions must never extend beyond the user's own tenant." },
        { icon: "database", title: "Growing data volumes", text: "Data grows with every new tenant, and the largest customers can hold far more than the rest combined." },
        { icon: "noisy", title: "Noisy-neighbour problems", text: "One tenant's heavy import, report or integration can slow the platform for everyone sharing the same resources." },
        { icon: "scale", title: "Scaling without duplication", text: "Creating a separate copy of the system per customer is simple at first but multiplies cost, releases and support effort." },
        { icon: "monitor", title: "Operational visibility", text: "Without tenant-aware monitoring, teams cannot tell which customer is affected by an error, a slowdown or unusual usage." },
      ],
    },
    {
      title: "The Proposed SaaS Solution",
      toc: "Proposed solution",
      md: "The proposed architecture answers each challenge with a specific component. These are recommended components for this scenario, not a description of a verified implementation.",
      cards: [
        { icon: "database", title: "Centralised tenant registry", text: "One authoritative record of every tenant: status, plan, region, isolation model and settings. Every part of the platform resolves tenants from it." },
        { icon: "validation", title: "Tenant-aware authentication", text: "Users sign in to a specific organisation; their session carries a verified tenant identity rather than one supplied by the browser." },
        { icon: "onboarding", title: "Organisation onboarding", text: "Automated provisioning creates the tenant, its first administrator and its data storage, so new customers can start the same day." },
        { icon: "roles", title: "Tenant-specific user management", text: "Customer administrators invite, deactivate and manage their own users, reducing support requests to your team." },
        { icon: "permissions", title: "Role-based permissions", text: "Roles such as owner, admin, manager and member are defined per tenant and checked on the server for every action." },
        { icon: "settings", title: "Tenant-specific configuration", text: "Branding, workflows, notifications and integrations configured per tenant through settings, keeping one shared codebase." },
        { icon: "invoice", title: "Subscription and entitlement management", text: "Plans translate into entitlements: which features, how many seats and what usage each tenant may consume." },
        { icon: "api", title: "API access controls", text: "API keys and tokens are scoped to one tenant and specific permissions, with rate limits applied per tenant." },
        { icon: "monitor", title: "Centralised monitoring", text: "Logs, metrics and traces tagged with tenant identity, so issues can be traced to the customers they affect." },
        { icon: "scale", title: "Scalable application services", text: "Stateless services that scale horizontally, with background workers for heavy tasks, so capacity grows with demand." },
      ],
    },
    {
      title: "Multi-Tenant Architecture Models: Pool, Bridge and Silo",
      toc: "Tenancy models",
      md: "The most important architectural decision is how tenant data is separated. There are three common models, and many mature SaaS products combine them.\n\n### 1. Pool model: shared database\n\nAll tenants share the same database and tables. Every tenant-owned record carries a **tenant identifier**, and every query must be filtered by it. Tenant-aware access controls in the application are mandatory, and database-level controls such as [row-level security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) can provide a second line of protection if the application ever misses a filter. Resources are shared efficiently and onboarding is instant, but careful isolation and workload management are essential.\n\n### 2. Bridge model: schema per tenant\n\nTenants share the database server, but each has its own schema: a separate set of tables within the same database. This gives a stronger logical boundary than a shared table, and makes per-tenant export or restore simpler. The cost is schema lifecycle management: every migration must run against every schema, and very large numbers of schemas can strain some database engines and tooling.\n\n### 3. Silo model: database per tenant\n\nEach tenant receives a dedicated database, and sometimes dedicated infrastructure. This provides the strongest isolation, supports independent backup and recovery, and can meet tenant-specific requirements such as data residency or customer-managed keys. It introduces the most infrastructure, cost and operational overhead, and needs automation to remain manageable as the number of tenants grows.",
      diagram: "tenancy-models",
      after:
        "| Factor | Pool (shared database) | Bridge (schema per tenant) | Silo (database per tenant) |\n|---|---|---|---|\n| Isolation boundary | Tenant identifier on each row | Separate schema | Separate database or infrastructure |\n| Isolation strength | Relies on application and database controls | Stronger logical separation | Strongest separation |\n| Cost per tenant | Lowest | Moderate | Highest |\n| Onboarding speed | Instant: create a registry record | Fast: create and migrate a schema | Slower: provision a database |\n| Migrations | Once, for all tenants | Per schema, automated | Per database, automated |\n| Per-tenant backup and restore | Harder: requires filtered export | Simpler | Simplest |\n| Noisy-neighbour risk | Highest, needs quotas and limits | Moderate | Lowest |\n| Typical fit | Many small and medium tenants | Moderate tenant numbers with stronger separation needs | Enterprise or regulated tenants |\n\n> **No single model is best for every SaaS product.** The right choice depends on security and contractual requirements, cost targets, the expected number and size of tenants, and the team's capacity to operate the platform. A common approach is a **hybrid**: most tenants in a pooled model, with enterprise customers offered a dedicated database. Designing the tenant registry and data access layer for this from the start keeps that option open.",
    },
    {
      title: "High-Level System Architecture",
      toc: "System architecture",
      md: "The architecture is organised in layers. Tenant identity is established once, early in each request, and then carried through every layer below it.",
      diagram: "saas-architecture",
      after:
        "### What each layer does\n\n- **Customer organisations.** Each tenant's users access the product through the web app, mobile apps or the API.\n- **Tenant-aware frontend.** Shows each tenant's branding and enabled features, but never decides what data a user may see.\n- **Authentication and identity.** Verifies who the user is and which organisations they belong to, including single sign-on for enterprise tenants.\n- **Tenant context resolution.** Determines the active tenant from the verified session or token, checks it against the tenant registry and confirms it is active.\n- **API gateway and backend.** Applies authentication, per-tenant rate limits and routing before requests reach business logic.\n- **Application services.** The product's business logic, written once and shared by every tenant.\n- **Tenant isolation layer.** The data access layer that scopes every query, file path and cache key to the current tenant, and routes to the right database for pooled or dedicated tenants.\n- **Database and storage.** Relational data, files and caches, organised according to the chosen tenancy model.\n- **Monitoring and reporting.** Logs, metrics, traces and usage, all tagged with tenant identity.\n\n### Example technologies\n\nThe stack is chosen per product. As examples only: a web frontend built with [Next.js](/technologies/nextjs), a backend in [Node.js](/technologies/nodejs) or another mature framework, PostgreSQL for relational data with row-level security, object storage for files, a managed identity provider for sign-in, a billing provider such as Stripe, and a managed cloud platform such as [AWS](/technologies/aws-cloud). Our [cloud and DevOps](/services/enterprise-cloud/cloud-devops) team designs the infrastructure, deployment and monitoring around these choices.",
    },
    {
      title: "Tenant Identity and Isolation",
      toc: "Tenant isolation",
      md: "Tenant isolation is the defining requirement of a multi-tenant platform. It is not a single feature but a rule applied consistently at every layer.\n\n> **Authentication is not isolation.** Signing in proves who a user is. It does not prove that a particular invoice, file or record belongs to their organisation. An authenticated user at Tenant A must still be refused when they request a resource that belongs to Tenant B, whether they reach it through the interface, by editing an ID in the address bar or by calling the API directly. Filtering data in the frontend is never enough; isolation must be enforced on the server and, ideally, in the database.\n\n| Question | Proposed approach |\n|---|---|\n| How is a tenant identified? | Each tenant has a unique, non-guessable ID in the tenant registry; subdomains or custom domains are mapped to it, but never trusted alone |\n| How are users linked to an organisation? | A membership record connects each user to one or more tenants, with a role in each |\n| How is tenant context propagated? | The tenant is resolved from the verified session or token, stored in a request context object and passed to every service, never read from request parameters |\n| How are permissions checked? | Every action checks the user's role within the current tenant, and every record is checked against the current tenant before it is returned or changed |\n| How are database queries scoped? | A shared data access layer applies the tenant filter automatically; row-level security in the database rejects any query that misses it |\n| How are files separated? | Files are stored under tenant-specific paths and served through short-lived, permission-checked links |\n| How is cached data separated? | Every cache key includes the tenant ID, so one tenant's cached response can never be served to another |\n| How do background jobs keep tenant context? | Every job carries its tenant ID and re-establishes the tenant context before doing any work |\n| How do APIs prevent cross-tenant access? | API credentials are bound to one tenant; object IDs from other tenants return \"not found\" rather than revealing that they exist |\n\nThe [OWASP Multi-Tenant Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html) is a useful reference for teams reviewing these controls.",
    },
    {
      title: "Tenant Onboarding and Lifecycle",
      toc: "Tenant lifecycle",
      md: "A tenant's lifecycle runs from registration to closure. Automating it is what allows a SaaS business to grow without adding operational staff for every new customer.",
      flows: [
        { title: "Set up the tenant", numbered: true, steps: [
          { title: "Organisation registers", text: "Self-service sign-up or provisioning by your sales or support team" },
          { title: "Tenant account is created", text: "Registry record, data storage and defaults created automatically" },
          { title: "Initial administrator assigned", text: "The first user becomes the tenant's owner or administrator" },
          { title: "Organisation settings configured", text: "Name, branding, time zone, domain and integrations" },
          { title: "Subscription plan selected", text: "Trial or paid plan chosen; entitlements applied immediately" },
        ] },
        { title: "Operate and change", numbered: true, steps: [
          { title: "Users are invited", text: "Administrators invite colleagues, or enable single sign-on" },
          { title: "Roles and permissions assigned", text: "Each user receives a role within this organisation only" },
          { title: "Features follow entitlements", text: "Features and limits unlock according to the tenant's plan" },
          { title: "Usage is monitored", text: "Seats, storage, API calls and activity tracked per tenant" },
          { title: "Change, suspend or close", text: "Upgrades, downgrades, suspension, data export and deletion handled by defined processes" },
        ] },
      ],
      flowCaption: "Illustrative tenant lifecycle: automated set-up, then ongoing management through to export and closure.",
      after:
        "Offboarding deserves as much design as onboarding. A closing tenant should be able to export their data in a usable format, and deletion should follow an agreed timetable across the database, file storage, caches, search indexes and, eventually, backups.",
    },
    {
      title: "Subscription and Billing Architecture",
      toc: "Subscription and billing",
      md: "Subscriptions connect the commercial model to the product. The key design principle is to separate **billing** (what the customer pays, usually handled by a billing provider) from **entitlements** (what the tenant can use, enforced by your platform). The product checks entitlements, never prices.\n\n| Component | How it works |\n|---|---|\n| Subscription plans | Plans defined centrally, for example Starter, Professional and Enterprise, with monthly and annual options |\n| Feature entitlements | Each plan maps to a set of features; code checks \"is this feature enabled for this tenant?\" rather than \"which plan is this?\" |\n| User or seat limits | Seats counted per tenant; invitations beyond the limit prompt an upgrade |\n| Usage-based billing | Where appropriate, usage such as API calls, storage or transactions is metered per tenant and reported to the billing provider |\n| Billing provider integration | A provider handles payments, invoices and tax; webhooks keep the tenant's subscription status in step |\n| Subscription status | Trialling, active, past due, suspended or cancelled, stored in the tenant registry and checked on access |\n| Trial periods | Trials start with full or limited entitlements and convert, extend or expire automatically |\n| Upgrades and downgrades | Upgrades apply immediately; downgrades check that current usage fits the new plan first |\n| Payment failure handling | Reminders and retries, then a grace period, then restricted access, never immediate data loss |\n| Tenant-level usage tracking | Usage recorded per tenant for billing, fair-use limits and customer reporting |\n\nOur [SaaS development](/services/softwaredevelopment/mvp-saas-development#billing-heading) page covers subscription billing in more detail, and integration with finance systems follows the same patterns as our [ERP and CRM integration](/services/enterprise-cloud/erp-crm-development#integration-heading) work.",
    },
    {
      title: "Security and Governance",
      toc: "Security",
      md: "A multi-tenant platform concentrates many customers' data in one place, so security controls are designed around tenant boundaries. The controls below are proposed for this scenario; formal compliance and certification would depend on each organisation's own policies and assessments.",
      cards: [
        { icon: "permissions", title: "Tenant-aware authorisation", text: "Every request checks both the user's permission and that the resource belongs to their current tenant." },
        { icon: "roles", title: "Role-based access control", text: "Roles defined per tenant, with least privilege by default and clear separation of tenant admins from platform staff." },
        { icon: "database", title: "Database isolation", text: "Tenant scoping in the data access layer, reinforced by row-level security or separate schemas and databases." },
        { icon: "api", title: "Secure API access", text: "Tenant-bound API keys and tokens with scopes, expiry and rotation." },
        { icon: "hours", title: "Session management", text: "Secure session handling, expiry, re-authentication for sensitive actions and support for enterprise single sign-on." },
        { icon: "shield", title: "Encryption in transit and at rest", text: "Encrypted connections everywhere and encrypted databases, backups and file storage." },
        { icon: "cache", title: "Tenant-aware cache keys", text: "Tenant ID included in every cache key, so cached data cannot cross tenant boundaries." },
        { icon: "audit", title: "Audit logging", text: "Who did what, in which tenant and when, including administrative and support access." },
        { icon: "documents", title: "Secure file access", text: "Files served only through permission-checked, time-limited links scoped to the tenant." },
        { icon: "retention", title: "Backup and recovery", text: "Regular, tested backups, with per-tenant restore planned according to the tenancy model." },
        { icon: "quota", title: "Rate limiting", text: "Per-tenant and per-user limits protect the platform from abuse and accidental overload." },
        { icon: "scale", title: "Resource quotas", text: "Limits on storage, jobs and heavy operations per tenant, aligned with their plan." },
        { icon: "key", title: "Administrative access controls", text: "Platform staff access tenant data only when needed, with approval, time limits and full audit trails." },
      ],
      after:
        "The National Cyber Security Centre's [cloud security principles](https://www.ncsc.gov.uk/collection/cloud/the-cloud-security-principles), including separation between customers, are a useful framework for reviewing a SaaS platform's design. Our [SaaS development](/services/softwaredevelopment/mvp-saas-development#security-heading) page describes our wider security approach.",
    },
    {
      title: "Scalability and Performance",
      toc: "Scalability",
      md: "A multi-tenant platform must scale for the total workload of all tenants while protecting each tenant from the others. The proposed approach scales in stages, adding complexity only when the workload justifies it.\n\n- **Horizontal application scaling.** Stateless application servers behind a load balancer, with instances added or removed as demand changes.\n- **Database performance management.** Indexes that start with the tenant ID, query monitoring per tenant and regular review of the slowest queries.\n- **Connection pooling.** A pooler manages database connections efficiently, which matters especially for schema- and database-per-tenant models.\n- **Caching strategies.** Frequently read, rarely changed data cached with tenant-specific keys and sensible expiry.\n- **Background processing.** Imports, exports, reports and emails run in queues, with fair scheduling so one tenant cannot monopolise workers.\n- **Tenant-level rate limits.** API and heavy-operation limits per tenant, aligned with their plan.\n- **Noisy-neighbour prevention.** Quotas, fair queues and the option to move a very heavy tenant to dedicated resources.\n- **Workload monitoring.** Per-tenant metrics show which customers drive load and help plan capacity.\n- **Read scaling where appropriate.** Read replicas for reporting and analytics, so heavy reads do not slow transactional work.\n- **Sharding only when justified.** Spreading tenants across several database clusters adds significant operational complexity, so it is introduced only when measured workload requires it.\n\n| Approach | Advantages | Trade-offs |\n|---|---|---|\n| Shared infrastructure | Lower cost per tenant, simpler operations, instant onboarding | Needs strong isolation controls, quotas and noisy-neighbour management |\n| Dedicated tenant resources | Strongest isolation, predictable performance, tenant-specific requirements | Higher cost, more infrastructure to operate and upgrade |\n| Hybrid | Efficient for most tenants, dedicated options for those who need them | Requires routing and automation designed in from the start |",
    },
    {
      title: "Data Architecture",
      toc: "Data architecture",
      md: "The data model makes tenant ownership explicit. Every tenant-owned table carries a tenant ID, and the tenant ID is part of the relationships and indexes, so data cannot be linked across tenants by accident.\n\n| Data area | Holds | Tenant relationship |\n|---|---|---|\n| Tenant registry | Tenant ID, name, status, plan, region, isolation model, database location | The root of the model |\n| Organisation records | Profile, branding, settings, domains, integrations | One per tenant |\n| Users and memberships | Identity, and membership of one or more tenants | Users link to tenants through memberships |\n| Roles and permissions | Role definitions and assignments | Scoped to a tenant |\n| Tenant-owned business records | The product's own data: projects, orders, cases, documents | Every row carries the tenant ID |\n| Subscriptions and entitlements | Plan, status, seats, limits, usage counters | One active subscription per tenant |\n| Audit history | Actor, action, record, time, tenant | Recorded per tenant, retained per policy |\n| File storage | Files under tenant-specific paths with metadata in the database | Paths and metadata scoped to the tenant |\n\n**Why consistent enforcement matters:** a tenant ID that is present but only sometimes checked gives a false sense of safety. The proposed design enforces tenant scoping in one shared data access layer, adds database-level protection, and includes tenant ID in composite keys and foreign keys so that cross-tenant relationships are rejected by the database itself.\n\n**Migrations** are backward compatible and released in steps (add, backfill, switch, remove), so existing tenants keep working throughout. For schema- or database-per-tenant models, an automated runner applies each migration to every tenant and reports any failure. **Backup and restore** plans state how a single tenant would be restored without affecting others, which is simple in a silo model and needs filtered export and import in a pooled one. Careful [database design](/services/enterprise-cloud/database-design) at this stage prevents expensive rework later.",
    },
    {
      title: "Testing and Quality Assurance",
      toc: "Testing",
      md: "Isolation failures rarely show up in ordinary feature testing, so the test plan deliberately tries to cross tenant boundaries. The scenarios below would form part of the test plan for a platform like this; they describe what would be tested, not results that have been achieved.\n\n| Scenario | Expected result |\n|---|---|\n| Tenant A requests Tenant B's records through the interface and API | Every request is refused; no data or existence information is revealed |\n| A user changes the tenant ID in a request, header or URL | The server ignores it and uses the verified tenant context |\n| Tenant-specific API endpoints are called with another tenant's credentials | Access is denied |\n| The same page or API response is requested by two tenants | Cached responses are never served across tenants |\n| Background jobs are queued for several tenants | Each job reads and writes only its own tenant's data |\n| A tenant exceeds its seat, usage or feature limits | Limits are enforced with a clear upgrade message |\n| A new organisation signs up | The tenant, administrator, storage and defaults are created correctly |\n| A tenant is suspended | Access is blocked as designed while data is preserved |\n| A database migration is applied | Existing tenants continue working before, during and after |\n| A single tenant is restored from backup | The tenant is restored without affecting others |\n| One tenant generates very high load | Other tenants' performance stays within agreed limits |\n\nAutomated isolation tests run on every release, so a new feature cannot quietly introduce a cross-tenant path. Security testing and an independent penetration test are recommended before launch.",
    },
    {
      title: "Implementation Roadmap",
      toc: "Implementation roadmap",
      md: "A multi-tenant platform is delivered in phases. Timescales depend on scope, existing systems and the chosen tenancy model, so they are agreed after discovery.",
      steps: [
        { title: "SaaS requirements discovery", text: "Agree the product scope, target customers, pricing model, compliance needs and expected growth." },
        { title: "Tenant and organisation modelling", text: "Define what a tenant is, how users relate to organisations and what each tenant can configure." },
        { title: "Isolation strategy selection", text: "Choose pool, bridge, silo or a hybrid, based on security, cost, scale and operational capacity." },
        { title: "Architecture and database design", text: "Design the tenant registry, data model, isolation layer, APIs and infrastructure." },
        { title: "Identity and access management", text: "Implement sign-in, memberships, roles, single sign-on and tenant context resolution." },
        { title: "Core application development", text: "Build the product features on the shared, tenant-aware foundations." },
        { title: "Subscription and billing integration", text: "Connect plans, entitlements, usage metering and the billing provider." },
        { title: "Tenant administration", text: "Build onboarding, tenant settings, user management, suspension, export and the internal admin console." },
        { title: "Security and performance testing", text: "Run isolation, security, load and noisy-neighbour tests, plus an independent penetration test." },
        { title: "Deployment and monitoring", text: "Launch with automated deployment, tenant-aware monitoring, alerting and a plan for ongoing releases." },
      ],
      after:
        "For an early-stage product, the same foundations can be laid in a lean first release; our guide to [building a SaaS MVP](/resources/guides/how-to-build-a-saas-mvp) explains how to keep scope focused without creating isolation problems that are costly to fix later. Businesses moving an existing single-customer system to multi-tenancy typically add tenant IDs and the isolation layer first, then migrate customers in stages.",
    },
    {
      title: "Potential Business Benefits",
      toc: "Potential benefits",
      md: "Because this is an illustrative scenario, the outcomes below are **potential benefits, not measured results**. Their extent would depend on the product, its customers and how the platform is operated.\n\n- **Lower cost per customer.** Shared infrastructure and a single codebase avoid maintaining a separate system for every client.\n- **Faster onboarding.** Automated provisioning lets new organisations start quickly, without engineering work.\n- **One release for everyone.** Improvements and fixes reach all customers at once.\n- **Trust through isolation.** Clear, enforced tenant boundaries support security reviews and enterprise sales conversations.\n- **Flexible commercial models.** Plans, entitlements and usage metering support trials, tiers and usage-based pricing.\n- **Room to grow.** A hybrid-ready design lets the platform serve both small customers and enterprises with dedicated requirements.",
    },
  ],
  faqs: [
    {
      q: "What is a multi-tenant SaaS architecture?",
      a: [
        "It is a design in which one software platform serves many customer organisations, called tenants. They share the application, infrastructure and releases, but each tenant's data, users and settings are kept separate and accessible only to that tenant.",
      ],
    },
    {
      q: "How does a multi-tenant SaaS application work?",
      a: [
        "When a user signs in, the platform identifies which organisation they belong to and attaches that tenant identity to every request. Permissions, database queries, files, caches and background jobs are all scoped to that tenant, so the same code serves every customer while each sees only their own information.",
      ],
    },
    {
      q: "What is the difference between single-tenant and multi-tenant SaaS?",
      a: [
        "Single-tenant SaaS gives each customer a separate instance of the application and database. Multi-tenant SaaS serves all customers from shared instances with logical separation. Single-tenancy offers simpler isolation but higher cost and more operational work per customer; multi-tenancy is more efficient but requires disciplined isolation design.",
      ],
    },
    {
      q: "How is customer data isolated in a multi-tenant platform?",
      a: [
        "Through several layers: a verified tenant context on every request, permission checks against that tenant, a data access layer that scopes every query, database controls such as row-level security or separate schemas and databases, tenant-specific file paths and cache keys, and automated tests that try to cross tenant boundaries.",
      ],
    },
    {
      q: "What is the difference between pool, bridge and silo architecture?",
      a: [
        "In the pool model, tenants share database tables and are separated by a tenant ID. In the bridge model, they share a database server but each has its own schema. In the silo model, each tenant has its own database or infrastructure. Isolation, cost and operational effort all increase from pool to silo.",
      ],
    },
    {
      q: "Is a shared database suitable for SaaS applications?",
      a: [
        "Yes, for many products it is the most practical choice, particularly with many small and medium tenants. It requires strict tenant scoping in the application, ideally reinforced by database controls such as row-level security, plus quotas to manage noisy neighbours. Customers with stricter requirements can be offered dedicated databases.",
      ],
    },
    {
      q: "How can SaaS applications support different subscription plans?",
      a: [
        "By mapping each plan to entitlements: enabled features, seat limits and usage allowances. The application checks entitlements rather than plan names, while a billing provider handles payments and invoices and keeps each tenant's subscription status up to date through webhooks.",
      ],
    },
    {
      q: "How do you scale a multi-tenant SaaS platform?",
      a: [
        "Start with stateless application servers that scale horizontally, efficient tenant-aware indexing, connection pooling, caching and background queues. Add per-tenant rate limits and quotas to prevent noisy neighbours, read replicas for reporting, and dedicated resources or sharding only when measured workload justifies the extra complexity.",
      ],
    },
    {
      q: "Can a SaaS platform support dedicated databases for enterprise customers?",
      a: [
        "Yes. A hybrid design keeps most tenants in a shared model and gives selected enterprise tenants a dedicated database or environment. The tenant registry records where each tenant's data lives, and the data access layer routes requests accordingly. It is much easier to support if planned from the start.",
      ],
    },
    {
      q: "How much does custom SaaS development cost?",
      a: [
        "It depends on the product's scope, the tenancy model, integrations, billing complexity, security and compliance requirements, and whether you are starting fresh or migrating an existing system. A focused MVP costs considerably less than a full enterprise platform. Our [SaaS development](/services/softwaredevelopment/mvp-saas-development#cost-heading) page explains the main cost factors, and we provide an estimate after discovery.",
      ],
    },
  ],
  download: {
    href: "/resources/case-studies/files/multi-tenant-saas-architecture.docx",
    fileName: "ClickMasters-Multi-Tenant-SaaS-Architecture-Case-Study.docx",
    label: "Download Case Study",
    format: "docx",
    text: "Get the full case study as an editable Word document, including the pool, bridge and silo comparison, system architecture, isolation design and testing scenarios, to share with your team.",
  },
  related: [
    {
      label: "Related case studies",
      links: [
        { label: "Building a Custom Customer Portal", href: "/resources/case-studies/customer-portal-development" },
        { label: "Developing an Offline Inspection App", href: "/resources/case-studies/offline-inspection-app" },
        { label: "From Spreadsheets to Custom Software", href: "/resources/case-studies/replace-spreadsheets-with-software" },
        { label: "SaaS Platform Development", href: "/resources/case-studies/saas-platform-development" },
        { label: "SaaS Subscription Billing", href: "/resources/case-studies/saas-subscription-billing" },
        { label: "Role-Based Access Control", href: "/resources/case-studies/role-based-access-control" },
      ],
    },
    {
      label: "Related services",
      links: [
        { label: "SaaS and MVP development", href: "/services/softwaredevelopment/mvp-saas-development" },
        { label: "Custom software development", href: "/services/softwaredevelopment/custom-software-development" },
        { label: "Database design", href: "/services/enterprise-cloud/database-design" },
        { label: "Cloud and DevOps", href: "/services/enterprise-cloud/cloud-devops" },
        { label: "ERP and CRM development", href: "/services/enterprise-cloud/erp-crm-development" },
        { label: "Enterprise SaaS industry", href: "/industries/enterprise-saas" },
      ],
    },
    {
      label: "Related guides",
      links: [
        { label: "How to build a SaaS MVP", href: "/resources/guides/how-to-build-a-saas-mvp" },
        { label: "REST API design guide", href: "/resources/guides/rest-api-design-guide" },
      ],
    },
  ],
  cta: {
    text: "Planning a SaaS product, or moving existing software to a multi-tenant model? Tell us about your customers, plans and security requirements, and we will help you design a scalable, secure multi-tenant architecture",
    href: "/contact",
  },
};
