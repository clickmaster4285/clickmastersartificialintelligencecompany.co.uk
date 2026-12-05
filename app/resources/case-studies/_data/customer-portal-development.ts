/*
 * /resources/case-studies/customer-portal-development (inventory C21).
 * Rewritten 5 Dec 2026 as a long-form illustrative case study.
 *
 * Content integrity: this is an ILLUSTRATIVE scenario (classification "illustrative" in
 * ./entries.ts): a conceptual customer portal implementation. No client, company name,
 * user count, deployment, quote, timeline, cost saving or ROI is claimed. The dashboard
 * visual is a labelled wireframe, not a screenshot. Benefits are potential outcomes.
 *
 * The downloadable Word document is generated from this file: npm run case-study:docx
 * Re-run it after editing, or the download will drift from the page.
 */
import type { Article } from "./articles";

export const CUSTOMER_PORTAL: Article = {
  crumb: "Customer Portal Development",
  industryLabel: "B2B and service businesses",
  banner:
    "Conceptual customer portal implementation. This page shows how ClickMasters would plan and build a custom customer portal. It does not describe a specific client engagement, and it reports no measured results.",
  title: "Building a Custom Customer Portal: Creating a Secure and Connected Digital Experience",
  intro:
    "As a business grows, the way it serves customers often stays where it started: in email threads, phone calls and attachments. Customers ask for copies of invoices, chase the status of orders and requests, and send updated contact details that someone must re-key into the CRM. Documents are shared as attachments that are quickly out of date. Each interaction is small, but together they create friction for customers and a steady stream of manual work for staff.\n\nThis illustrative case study shows how **customer portal development** could bring those interactions into one secure digital environment. It follows a conceptual implementation from requirements to launch: the features customers would use, the admin panel staff would rely on, the permissions that keep each organisation's data separate, and the integrations that connect the portal to existing CRM and ERP systems.",
  mobileToc: true,
  glance: [
    { label: "Type", value: "Illustrative case study (conceptual customer portal implementation)" },
    { label: "Users", value: "Customer organisations, their users and administrators, and internal staff" },
    { label: "Core capability", value: "Secure self-service for accounts, documents, orders, requests and support" },
    { label: "Integrations", value: "CRM, ERP, payments, email and document storage" },
  ],
  sections: [
    {
      title: "Executive Summary",
      toc: "Executive summary",
      variant: "highlight",
      md: "In this scenario, a growing business serves a mix of business customers and individual account holders. Customers contact the team by email and phone for routine information: order and request status, invoice copies, contract documents and account changes. Staff look up the answers in the CRM and ERP and reply by hand.\n\nThe proposed solution is a **custom customer portal**: a secure, responsive web application where customers sign in to see their own account, documents, orders, requests, invoices and support tickets, and where they can submit requests that flow straight into the right internal system. Business customers can manage their own users. Staff work from an admin panel that shows each request, its owner and its status.\n\nThe design priorities are **data isolation** (every customer sees only their own authorised information, enforced on the server), **integration** (the CRM and ERP remain the systems of record), **usability** (the portal must be easier than sending an email) and **maintainability**. Because this is a conceptual implementation, no user numbers, savings or return on investment are claimed. The case study explains the potential outcomes and how to measure them.",
    },
    {
      title: "The Business Challenge",
      toc: "The business challenge",
      tone: "problem",
      md: "The business in this scenario has good products, loyal customers and established systems. The friction lies in how customers and staff exchange information.",
      cards: [
        { icon: "inbox", title: "Disconnected customer communication", text: "Conversations are spread across personal inboxes, shared mailboxes and phone calls, so nobody has the full picture of what a customer has asked for." },
        { icon: "entry", title: "Manual customer account management", text: "Address changes, new contacts and billing updates arrive by email and are re-keyed into the CRM, with delays and occasional errors." },
        { icon: "faq", title: "Repeated customer enquiries", text: "The same questions arrive every day: where is my order, can I have a copy of that invoice, has my request been approved?" },
        { icon: "documents", title: "Difficult document sharing", text: "Contracts, certificates and reports are emailed as attachments. Customers cannot find the latest version, and large files bounce." },
        { icon: "visibility", title: "Limited order and request visibility", text: "Customers cannot see progress for themselves, so they chase, and staff spend time answering status questions instead of moving work forward." },
        { icon: "scattered", title: "Fragmented customer information", text: "Orders sit in the ERP, contacts in the CRM, tickets in a helpdesk and documents on a file share, with no single customer view." },
        { icon: "manual", title: "Dependence on staff intervention", text: "Even simple tasks need a member of staff, which limits service to office hours and makes busy periods harder to manage." },
      ],
    },
    {
      title: "Why Businesses Need a Custom Customer Portal",
      toc: "Why a custom portal",
      md: "A customer portal moves routine interactions from conversations into self-service, without removing the people customers value. Customers get answers when it suits them; staff spend their time on the conversations that need them.\n\nA **custom customer portal** becomes the right choice when the portal needs to reflect how the business actually works:\n\n- **Business-specific data.** Customers need to see information that lives in your ERP, CRM and other systems, presented in a way that makes sense for your products and services.\n- **Complex account structures.** Business customers have several sites, departments and users, each with different responsibilities and access.\n- **Distinctive workflows.** Requests, approvals and service processes are specific to your operation and part of your customer experience.\n- **Brand and experience.** The portal is a visible part of your service, so it should look and behave like your business, not a generic template.\n- **Long-term ownership.** You control the roadmap, the data and the integrations, rather than adapting to a vendor's priorities.\n\nCustom portal development is a form of [custom software development](/services/softwaredevelopment/custom-software-development): designed around your processes and built to integrate with the systems you already use.",
    },
    {
      title: "Understanding Customer Portal Requirements",
      toc: "Portal requirements",
      md: "A portal is only used if it solves real problems for customers better than email or the phone. The requirements phase therefore starts with customers and the staff who serve them, not with a feature list.\n\n### How requirements are gathered\n\n- **Enquiry analysis.** A sample of recent emails and calls is categorised to show which questions and requests are most common.\n- **Customer interviews.** A small number of customers of different types explain what they need, when, and on which devices.\n- **Staff workshops.** Customer service, finance and operations describe the requests they handle and the systems they use.\n- **Systems review.** For each piece of information a customer might see, the system of record, the API available and the update frequency are identified.\n- **Access model.** Who belongs to which organisation, which roles exist and which information each role may see.\n\n### What the requirements cover\n\n| Area | Questions answered |\n|---|---|\n| Users and roles | Who signs in? Which organisations, users, administrators and staff roles exist? |\n| Information | Which records will customers see, and where does each one come from? |\n| Actions | What can customers do: submit, update, approve, pay, download? |\n| Workflows | What happens internally after each customer action, and who owns it? |\n| Integrations | Which systems are read and written, and how current must data be? |\n| Non-functional | Security, accessibility, performance, availability and data retention |\n\nOur guide to [writing a software requirements specification](/resources/guides/software-requirements-specification-guide) explains how to document this at the right level of detail.",
    },
    {
      title: "The Proposed Custom Customer Portal Solution",
      toc: "The proposed solution",
      md: "The proposed solution is a secure, responsive customer portal backed by an internal admin panel and an integration layer.\n\n- **The customer portal** gives each signed-in user a personalised dashboard and self-service access to their account, documents, orders, requests, invoices and support tickets.\n- **The admin panel** gives staff a single place to manage customers, review and process requests, publish documents, configure workflows and see reports.\n- **The integration layer** connects the portal to the CRM, ERP, payment provider, email service and document storage, so information is shown from, and changes are written to, the right system of record.\n- **The security model** isolates each customer organisation's data, enforces permissions on the server and records an audit trail.\n\nThe first release focuses on the interactions that generate the most enquiries, typically order and request status, invoices and documents, then adds requests, messaging and further features in later phases. This is [web application development](/services/softwaredevelopment/web-application-development) shaped around customers' everyday tasks.",
      diagram: "portal-dashboard",
    },
    {
      title: "Customer Portal Core Features",
      toc: "Core features",
      md: "Each feature below addresses a specific friction point identified in the requirements phase. Features that do not solve a real customer or staff problem are left for later releases.",
      cards: [
        { icon: "validation", title: "Secure registration and login", text: "Invitation-based or verified registration, strong passwords, multi-factor authentication and single sign-on for business customers where needed." },
        { icon: "dashboard", title: "Personalised customer dashboard", text: "Open orders, recent requests, outstanding invoices and notifications at a glance, tailored to the user's role." },
        { icon: "roles", title: "Account profile management", text: "Customers update contact details, addresses and preferences; changes are validated and synchronised to the CRM." },
        { icon: "documents", title: "Customer document library", text: "Contracts, certificates, reports and statements in one place, always the current version, with access controlled per document." },
        { icon: "status", title: "Order and service tracking", text: "Live status of orders, deliveries, projects or service visits, drawn from the system that manages them." },
        { icon: "form", title: "Support request management", text: "Structured forms for common requests, so the right information is captured first time and routed automatically." },
        { icon: "ticket", title: "Ticket submission and tracking", text: "Customers raise tickets, add comments and attachments, and follow progress without chasing by email." },
        { icon: "invoice", title: "Invoices and payment history", text: "Invoices, credit notes and statements to download, payment history and, where appropriate, secure online payment." },
        { icon: "notify", title: "Notifications and alerts", text: "Email and in-portal alerts when an order ships, a request changes status or a new document is available, with user preferences." },
        { icon: "chat", title: "Customer messaging", text: "Secure messages linked to a specific order, request or ticket, so conversations stay with the work they relate to." },
        { icon: "faq", title: "Knowledge base and FAQs", text: "Searchable help articles and guides that answer common questions before a request is raised." },
        { icon: "search", title: "Search and filtering", text: "Find any order, document or ticket quickly by reference, date, status or site." },
        { icon: "feedback", title: "Customer feedback", text: "Short ratings and comments after a request is closed, giving the business a continuous view of service quality." },
      ],
    },
    {
      title: "Role-Based Access and Permissions",
      toc: "Roles and permissions",
      md: "Most customer portals serve two kinds of customer: individuals with a single account, and business customers with several users who need different levels of access. The permission model is designed explicitly, because it determines who can see what.\n\n| Role | What they can do | Typical restrictions |\n|---|---|---|\n| Individual customer | View and manage their own account, documents, orders and tickets | Only their own records |\n| Business organisation account | The container for a company's sites, users and records | Data isolated from every other organisation |\n| Organisation user | View and act on records for the sites or departments assigned to them | Cannot see other users' restricted documents or change users |\n| Customer administrator | Invite and remove users, assign roles, manage company details | Cannot exceed the permissions the business grants their organisation |\n| Internal support staff | Manage customers, requests and tickets for their assigned accounts or teams | Actions logged; sensitive changes may need a second approval |\n| Internal administrator | Configure workflows, roles, content and integrations | Restricted to a small number of named staff |\n\n**Permission-based document access** goes one level further: a document can be visible to a whole organisation, to specific roles such as finance contacts, or to named users only. The same rules apply in the document list, in search results, in notifications and in downloads.",
    },
    {
      title: "Customer Portal Admin Panel",
      toc: "Admin panel",
      md: "The admin panel is the internal side of the portal. A portal that is pleasant for customers but awkward for staff quickly falls out of date, so the admin panel is designed with the same care.",
      cards: [
        { icon: "crm", title: "Customer management", text: "Search customers and organisations, see their users, activity and open items, and switch to a read-only view of what the customer sees." },
        { icon: "roles", title: "Account administration", text: "Create organisations, invite users, reset access, suspend accounts and manage organisation-level settings." },
        { icon: "documents", title: "Document management", text: "Upload and publish documents to the right organisation, role or user, replace versions and set expiry or review dates." },
        { icon: "form", title: "Request management", text: "A queue of customer requests with owners, due dates and statuses, filtered by team, priority or account." },
        { icon: "ticket", title: "Support ticket management", text: "Respond to tickets, add internal notes, reassign and close, with full conversation history." },
        { icon: "workflow", title: "Workflow configuration", text: "Configure request types, form fields, routing rules, approval steps and notification templates without code changes." },
        { icon: "dashboard", title: "Reporting and analytics", text: "Volumes by request type, time to respond and resolve, portal adoption and feedback scores." },
        { icon: "permissions", title: "User permission management", text: "Manage internal roles and what each can see and do, with changes recorded in the audit log." },
      ],
    },
    {
      title: "CRM, ERP and Third-Party Integrations",
      toc: "Integrations",
      md: "A portal is only as useful as the information behind it. Rather than creating another place where customer data is stored and maintained by hand, the portal connects to the systems the business already relies on. Each integration has a clear direction, frequency and system of record.\n\n| System | Data exchanged | Direction |\n|---|---|---|\n| CRM (for example HubSpot, Salesforce or Dynamics 365) | Organisations, contacts, account owners, cases | Read; approved contact updates written back |\n| ERP or order system (for example Sage, Microsoft Dynamics or NetSuite) | Orders, deliveries, invoices, statements, stock or service status | Read; new orders or requests written where agreed |\n| Payment gateway (for example Stripe or GoCardless) | Card or Direct Debit payments against invoices | Portal initiates; gateway confirms |\n| Email and messaging services | Notifications, invitations and password resets | Portal sends |\n| Document storage (for example SharePoint or cloud storage) | Contracts, certificates, reports | Read; customer uploads stored securely |\n| Helpdesk | Tickets and responses | Two-way synchronisation |\n| Existing business APIs | Anything specific to the business, such as service schedules | Agreed per integration |\n\nIntegrations use official APIs, scoped credentials and retry and error handling, so a temporary outage in one system does not break the portal. Where data must be fast to display, a synchronised copy is held in the portal's database and refreshed on a schedule or by events; where it must be exact, it is read live. Our [ERP and CRM development](/services/enterprise-cloud/erp-crm-development#integration-heading) page explains integration patterns in more detail.",
    },
    {
      title: "Customer Portal Technical Architecture",
      toc: "Technical architecture",
      md: "The architecture separates the parts customers see, the business logic that protects and processes their data, and the systems that store it. The diagram summarises the layers.",
      flows: [
        { title: "Frontend", steps: [
          { title: "Customer portal", text: "Responsive web application: login, dashboard, account, documents, orders, requests and tickets" },
          { title: "Admin panel", text: "Staff interface for customers, requests, documents, workflows and reports" },
          { title: "Accessible UI", text: "Clear navigation, forms with validation and support for keyboard and screen readers" },
        ] },
        { title: "Backend services and APIs", steps: [
          { title: "Authentication and authorisation", text: "Sign-in, sessions, roles and organisation scoping checked on every request" },
          { title: "Business logic", text: "Accounts, requests, tickets, documents and workflow rules" },
          { title: "Notification and file services", text: "Email and in-portal alerts; secure upload, scanning and download" },
          { title: "Integration services", text: "Connectors to CRM, ERP, payments, email and storage with retries and logging" },
        ] },
        { title: "Data and connected systems", steps: [
          { title: "Portal database", text: "Organisations, users, roles, requests, tickets, document metadata, activity and notifications" },
          { title: "File storage", text: "Encrypted object storage for documents and uploads" },
          { title: "Systems of record", text: "CRM, ERP, helpdesk and payment provider remain authoritative" },
        ] },
      ],
      flowCaption: "Customer portal architecture: the frontend never talks to business systems directly; every request passes through the backend, where identity and permissions are checked.",
      after:
        "### Frontend\n\nThe customer-facing application is a responsive web app built with a modern framework such as [React](/technologies/react) or [Next.js](/technologies/nextjs). It handles presentation only: it never decides on its own what a user is allowed to see.\n\n### Backend\n\nThe backend, for example built with [Node.js](/technologies/nodejs) or [Laravel](/technologies/laravel), exposes APIs for every portal action. Each API call identifies the user, determines their organisation and role, and applies the business rules before any data is returned or changed. Background jobs handle notifications, synchronisation with other systems and document processing.\n\n### Hosting\n\nThe portal runs on a managed cloud platform such as [AWS](/technologies/aws-cloud), with separate environments for development, testing and production, automated deployments, monitoring and alerting. Our guide to [REST API design](/resources/guides/rest-api-design-guide) covers the principles behind well-structured portal APIs.",
    },
    {
      title: "Database Design and Data Management",
      toc: "Database design",
      md: "A relational database such as PostgreSQL suits a customer portal well: the data is structured, highly connected and must remain consistent. The model centres on organisations, because almost every record belongs to one.\n\n| Entity | Holds | Key relationships |\n|---|---|---|\n| Organisations | Company details, settings, status | Has many users, sites, orders, requests and documents |\n| Users | Identity, contact details, preferences | Belongs to an organisation; has roles |\n| Roles and permissions | What each role can see and do | Assigned to users; checked on every request |\n| Orders and service requests | References, status, dates, lines | Belong to an organisation; linked to ERP records |\n| Documents and metadata | Title, type, version, visibility, storage location | Belong to an organisation; visible to roles or users |\n| Support tickets | Subject, status, messages, attachments | Belong to an organisation and a requesting user |\n| Activity history | Who did what, and when | Linked to users, organisations and records |\n| Notifications | Message, channel, read status | Linked to users and the record that triggered them |\n\nEvery query that returns customer data is scoped by organisation in the data access layer, not left to each screen. Foreign keys and constraints prevent orphaned or inconsistent records; indexes support the searches customers run most often; and synchronised data from other systems is clearly marked with its source and last update time. Careful [database design](/services/enterprise-cloud/database-design) at this stage makes later features far easier to add.",
    },
    {
      title: "Security, Privacy and Access Control",
      toc: "Security and access control",
      md: "A customer portal exposes business and personal data to the internet, so security is a design requirement rather than a final check. The most important principle is simple: **each customer must only ever be able to access their own authorised information.** A portal that shows one company's invoices to another is not just an embarrassment; it is a data breach with legal and commercial consequences.\n\n> **Why hiding a button is not security:** removing a menu item or hiding a document from a list stops honest users from seeing it, but anyone can call the portal's APIs directly or change an ID in a web address. Every request must therefore be checked on the server: who is this user, which organisation do they belong to, and are they allowed this specific record? If not, the server refuses, regardless of what the screen shows.",
      cards: [
        { icon: "validation", title: "Secure authentication", text: "Strong passwords, multi-factor authentication, secure password resets and single sign-on for business customers where appropriate." },
        { icon: "shield", title: "Server-side authorisation", text: "Every API call checks identity, organisation and role against the specific record requested before returning or changing data." },
        { icon: "permissions", title: "Organisation-level data isolation", text: "All queries are scoped by organisation in the data access layer, and isolation is covered by automated tests." },
        { icon: "roles", title: "Role-based access control", text: "Users act only within the permissions of their role, for both customers and internal staff." },
        { icon: "hours", title: "Secure sessions", text: "Secure, HTTP-only cookies, sensible timeouts, protection against cross-site request forgery and the ability to revoke sessions." },
        { icon: "form", title: "Input validation", text: "All input validated on the server, with protection against injection and cross-site scripting." },
        { icon: "documents", title: "Secure document uploads", text: "File type and size limits, malware scanning, private storage and time-limited download links." },
        { icon: "privacy", title: "Encryption", text: "TLS for all traffic, and encryption at rest for the database, backups and file storage where the platform supports it." },
        { icon: "audit", title: "Audit logs", text: "Sign-ins, permission changes, downloads and data changes recorded and protected from alteration." },
        { icon: "retention", title: "Backup and recovery", text: "Automated backups, tested restores and a documented recovery plan with agreed recovery objectives." },
      ],
      after:
        "Data protection obligations under UK GDPR are considered from the outset: only necessary personal data is collected, retention periods are defined, and processes are in place for data subject requests. The [ICO's guidance on security](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/security/a-guide-to-data-security/) and the [OWASP Top 10](https://owasp.org/www-project-top-ten/) are useful reference points. Our [web application development](/services/softwaredevelopment/web-application-development#security-heading) page describes our wider approach to web security.",
    },
    {
      title: "Responsive and Mobile-Friendly User Experience",
      toc: "Responsive UX",
      md: "Customers will use the portal from office desktops, laptops on the move and phones on site. The experience is designed for each context rather than simply shrunk.\n\n- **Task-first navigation.** The most common tasks, such as checking an order, downloading an invoice or raising a request, are reachable in one or two steps from the dashboard.\n- **Responsive layouts.** Tables become cards on small screens, filters collapse into a panel and key actions stay within reach.\n- **Accessible by design.** Clear contrast, readable text, labelled form fields, keyboard navigation and screen reader support, working towards WCAG 2.2 AA.\n- **Clear status and feedback.** Every request shows where it is and what happens next, so customers do not need to ask.\n- **Fast performance.** Pages load quickly on mobile connections, with data from slower systems loaded progressively.\n- **Consistent branding.** The portal looks and feels like the business, building confidence that customers are in the right place.\n\nUsability testing with real customers during design and before launch is the most reliable way to make sure the portal is easier than sending an email.",
    },
    {
      title: "Customer Journey and Portal Workflow",
      toc: "Customer journey",
      md: "The two workflows below show how a typical request moves through the portal: first from the customer's side, then from the side of the staff who process it.",
      flows: [
        { title: "Customer journey", numbered: true, steps: [
          { title: "Customer registration", text: "Invited by the business or registers with a verified email; linked to their organisation" },
          { title: "Secure authentication", text: "Signs in with password and multi-factor authentication or company single sign-on" },
          { title: "Personalised dashboard", text: "Sees open orders, requests, invoices and alerts relevant to their role" },
          { title: "Account and service information", text: "Views account details, documents, order history and service status" },
          { title: "Customer request or action", text: "Submits a request, raises a ticket, updates details or downloads a document" },
          { title: "Backend processing", text: "Server validates the request, checks permissions and applies business rules" },
          { title: "CRM / ERP integration", text: "Request created or record updated in the right system of record" },
          { title: "Status update", text: "Status changes as staff and systems progress the request" },
          { title: "Notification", text: "Customer alerted by email and in the portal, according to their preferences" },
          { title: "Customer follow-up", text: "Customer reviews the outcome, replies if needed and leaves feedback" },
        ] },
        { title: "Internal admin workflow", numbered: true, steps: [
          { title: "Staff login", text: "Single sign-on with role-based access to the admin panel" },
          { title: "Customer management", text: "Sees the customer, their organisation, history and open items" },
          { title: "Review customer request", text: "Checks the details captured by the request form and any attachments" },
          { title: "Assign responsible team", text: "Routing rules suggest an owner; staff confirm or reassign" },
          { title: "Process request", text: "Work is completed in the portal or in the connected system" },
          { title: "Update status", text: "Status and notes updated, visible to the customer where appropriate" },
          { title: "Notify customer", text: "Automatic notification sent, with a link to the request" },
          { title: "Close request", text: "Request closed, feedback invited and the activity recorded" },
        ] },
      ],
      flowCaption: "Customer and staff workflows: the same request is visible to both sides, so neither needs to chase the other by email.",
    },
    {
      title: "Development and Implementation Roadmap",
      toc: "Implementation roadmap",
      md: "Customer portal development is delivered in phases, with a working, tested release for a pilot group of customers before a wider launch. Durations depend on the number of features, integrations and customer types, so they are agreed after discovery rather than assumed.",
      steps: [
        { title: "Business requirements discovery", text: "Agree objectives, success measures and scope; analyse enquiries to find the interactions worth moving online first." },
        { title: "Customer journey mapping", text: "Map how each customer type would use the portal, step by step, including edge cases and exceptions." },
        { title: "Feature prioritisation", text: "Rank features by customer value, staff effort saved and complexity; define the first release and later phases." },
        { title: "UI/UX design", text: "Wireframes and interactive prototypes tested with real customers and staff before development begins." },
        { title: "Database and architecture planning", text: "Design the data model, permission model, integrations, hosting and security controls." },
        { title: "Frontend development", text: "Build the responsive customer portal and admin panel, component by component, against the agreed designs." },
        { title: "Backend and API development", text: "Build the APIs, business rules, workflows, notifications and file handling that power both interfaces." },
        { title: "Authentication and permissions", text: "Implement sign-in, multi-factor authentication, roles and organisation-level isolation, with automated tests." },
        { title: "Third-party integrations", text: "Connect CRM, ERP, payment, email and storage systems with field mappings, error handling and monitoring." },
        { title: "Data migration where required", text: "Load organisations, users, documents and history from existing systems, with reconciliation checks." },
        { title: "Testing and security review", text: "Functional, integration, performance and accessibility testing, plus a security review and penetration test." },
        { title: "Customer acceptance testing", text: "A pilot group of customers and staff use the portal for real tasks and give structured feedback." },
        { title: "Deployment planning", text: "Agree the launch approach, customer invitations, communication, support arrangements and rollback plan." },
        { title: "Maintenance and continuous improvement", text: "Monitor usage, performance and feedback; apply security updates and add features in planned releases." },
      ],
    },
    {
      title: "Testing and Quality Assurance",
      toc: "Testing and QA",
      md: "A customer portal is a public-facing system handling sensitive data, so testing covers far more than checking that buttons work.\n\n| Type of testing | What it checks |\n|---|---|\n| Unit and integration tests | Business rules, APIs and data access behave correctly, including edge cases |\n| Permission and isolation tests | Users cannot access another organisation's records, even by calling APIs directly or changing IDs |\n| End-to-end tests | Key customer and staff journeys work from start to finish |\n| Integration tests | Data flows correctly to and from CRM, ERP, payments and email, including failure scenarios |\n| Accessibility testing | Automated checks plus manual testing with keyboard and screen readers |\n| Performance testing | Pages and APIs remain responsive under expected and peak loads |\n| Security testing | Vulnerability scanning and an independent penetration test before launch |\n| User acceptance testing | Real customers and staff confirm the portal meets their needs |\n\nAutomated tests run on every change through a continuous integration pipeline, so later improvements do not reintroduce old problems. Permission and isolation tests are treated as release blockers: if they fail, the release does not go ahead.",
    },
    {
      title: "Business Benefits and Potential Operational Improvements",
      toc: "Potential benefits",
      md: "Because this is an illustrative scenario, the outcomes below are **potential benefits, not verified results**. Their size in a real project depends on customer adoption, the interactions moved online and the depth of integration. A baseline is recorded before launch so that changes can be measured.\n\n| Area | Potential improvement | How to measure it |\n|---|---|---|\n| Customer experience | Information and documents available at any time, without waiting for a reply | Customer satisfaction and portal feedback scores |\n| Routine enquiries | Fewer status and document requests by email and phone | Volume of routine enquiries by type, before and after |\n| Data quality | Customers maintain their own details, synchronised to the CRM | Errors and corrections in customer records |\n| Request handling | Requests arrive complete and routed to the right team | Time to first response and to resolution |\n| Visibility | Customers and staff see the same status for every request | Number of chasing messages per request |\n| Security and control | Documents shared securely with access controls and audit history | Audit log completeness; attachments sent by email |\n| Scalability | More customers served without the same growth in manual work | Requests handled per staff member over time |",
    },
    {
      title: "Custom Customer Portal vs Off-the-Shelf Portal Software",
      toc: "Custom vs off-the-shelf",
      md: "Off-the-shelf portal software, including portals bundled with CRM, helpdesk and ERP products, is the right choice for many businesses. The comparison below helps decide which route fits.\n\n| | Off-the-shelf or bundled portal | Custom customer portal |\n|---|---|---|\n| Time to launch | Faster, once configured | Longer; delivered in phases |\n| Upfront cost | Lower | Higher |\n| Ongoing cost | Subscriptions, often per user or per customer | Hosting, support and planned improvements; no per-user licence for software you own |\n| Fit to your processes | You adapt to the product's model | Built around your workflows and data |\n| Data from several systems | Usually strongest with the vendor's own product | Brings CRM, ERP and other systems together in one view |\n| Complex business accounts | Varies; often limited role structures | Organisation, site and role model designed for your customers |\n| Branding and experience | Theming within limits | Fully aligned with your brand and customer journey |\n| Control of roadmap | Vendor decides | You decide |\n| Main risk | Workarounds and limitations as needs grow | Poor scoping; needs a capable development partner |\n\nOur [custom software vs off-the-shelf software guide](/resources/guides/custom-software-vs-off-the-shelf-software) explores total cost of ownership in more depth, and the [cost section of our custom software page](/services/softwaredevelopment/custom-software-development#cost-heading) explains what drives budgets.",
    },
    {
      title: "When Should a Business Invest in Custom Portal Development?",
      toc: "When to invest",
      md: "A custom portal is a significant investment, so it should solve a significant problem. If several of the statements below apply, it is likely to be worth exploring:\n\n- [ ] A large share of customer contact is about status, documents or routine account changes.\n- [ ] Customers need information that lives in more than one of your systems.\n- [ ] Business customers have several users, sites or departments with different access needs.\n- [ ] Your request or service workflows are specific to your business and part of how you compete.\n- [ ] Sensitive documents are currently shared by email attachment.\n- [ ] A bundled portal from your CRM or ERP vendor does not fit how your customers work.\n- [ ] You want to offer service outside office hours without adding staff.\n- [ ] You expect to add customers, products or services that would multiply the manual workload.\n\nIf only one or two apply, a bundled portal from an existing vendor, or improvements to email templates and a good knowledge base, may be the better first step. An honest discovery phase should tell you which.",
    },
    {
      title: "Challenges and Important Technical Considerations",
      toc: "Challenges",
      md: "Planning for the difficult parts early is what separates a portal customers rely on from one they ignore.\n\n| Challenge | Why it matters | How it is addressed |\n|---|---|---|\n| Data isolation | A single permission mistake exposes one customer's data to another | Organisation scoping in the data layer, server-side checks and isolation tests as release blockers |\n| Integration complexity | Systems of record have different data models, limits and availability | Explicit field mappings, synchronisation strategy per data type, retries and monitoring |\n| Data quality | Duplicate or outdated CRM and ERP records surface in the portal | Data clean-up before launch and clear ownership of each record type |\n| Adoption | Customers keep emailing if the portal is not easier | Customer-led design, invitations with clear benefits and staff who point customers to the portal |\n| Scope creep | Every team wants its feature in the first release | Prioritised roadmap with a small, valuable first release |\n| Performance | Slow external systems can make the portal feel slow | Caching and synchronised copies where appropriate; progressive loading |\n| Security over time | New features and dependencies introduce new risks | Secure development practices, dependency updates and periodic penetration tests |\n| Ownership | Portals decline without someone responsible | A named product owner and a planned budget for improvements |",
    },
  ],
  faqs: [
    {
      q: "What is customer portal development?",
      a: [
        "Customer portal development is the design and build of a secure web application where customers sign in to manage their account and interact with a business: viewing orders and documents, raising requests and tickets, downloading invoices and updating their details. A custom portal is built around the business's own processes and connected to its existing systems.",
      ],
    },
    {
      q: "How much does a custom customer portal cost?",
      a: [
        "Cost depends mainly on the number of features, the complexity of permissions and the number and quality of integrations with CRM, ERP and other systems. A focused first release covering a few high-value interactions is considerably smaller than a full portal. The [cost section of our custom software page](/services/softwaredevelopment/custom-software-development#cost-heading) explains the main factors, and a discovery phase produces an estimate for your actual scope.",
      ],
    },
    {
      q: "How long does it take to build a customer portal?",
      a: [
        "Timescales depend on scope, integrations and how quickly decisions can be made. Phased delivery allows a first release to reach a pilot group of customers before the full portal is complete. A realistic timeline is agreed after discovery rather than promised in advance.",
      ],
    },
    {
      q: "Can a customer portal integrate with our CRM and ERP?",
      a: [
        "Yes. Most modern CRM and ERP systems provide APIs that allow a portal to read orders, invoices and account information and to write back approved updates. Each integration is designed with a clear system of record, synchronisation approach and error handling.",
      ],
    },
    {
      q: "How do you make sure customers only see their own data?",
      a: [
        "Every request to the portal is checked on the server against the user's identity, organisation and role before any data is returned. All data queries are scoped by organisation, and automated tests confirm that one organisation's users cannot access another's records, even by calling APIs directly.",
      ],
    },
    {
      q: "Can business customers manage their own users?",
      a: [
        "Yes. Customer administrators can invite and remove users and assign roles within their organisation, limited to the permissions the business grants that organisation. This reduces admin work for your team and keeps access up to date.",
      ],
    },
    {
      q: "Will the portal work on mobile devices?",
      a: [
        "Yes. The portal is designed responsively, so customers can check orders, download documents and raise requests on phones and tablets as well as desktops. Accessibility is considered throughout, working towards WCAG 2.2 AA.",
      ],
    },
    {
      q: "Should we build a custom portal or use the one included with our CRM?",
      a: [
        "If your customers only need information held in that CRM and its portal fits your processes, the bundled option is often the sensible first step. A custom portal becomes worthwhile when customers need information from several systems, when account structures or workflows are complex, or when the portal is an important part of your customer experience.",
      ],
    },
    {
      q: "Is this case study based on a real client?",
      a: [
        "No. This is an illustrative case study, a conceptual customer portal implementation that shows how ClickMasters approaches this type of project. It does not describe a specific client, and the benefits described are potential outcomes rather than verified results.",
      ],
    },
  ],
  download: {
    href: "/resources/case-studies/files/customer-portal-development.docx",
    fileName: "ClickMasters-Customer-Portal-Development-Case-Study.docx",
    label: "Download Case Study",
    format: "docx",
    text: "Get the full case study as an editable Word document, including the feature set, permissions model, workflows, architecture and roadmap, to share with your team.",
  },
  related: [
    {
      label: "Related case studies",
      links: [
        { label: "From Spreadsheets to Custom Software", href: "/resources/case-studies/replace-spreadsheets-with-software" },
        { label: "Document Management System with Search and Retention", href: "/resources/case-studies/document-management-system" },
        { label: "AI Chatbots and Intelligent Agents for Customer Support", href: "/resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows" },
        { label: "Integrating ERP with an E-commerce Platform", href: "/resources/case-studies/erp-ecommerce-integration" },
        { label: "Enterprise System Integration", href: "/resources/case-studies/enterprise-system-integration" },
      ],
    },
    {
      label: "Guides",
      links: [
        { label: "Custom software vs off-the-shelf software", href: "/resources/guides/custom-software-vs-off-the-shelf-software" },
        { label: "REST API design guide", href: "/resources/guides/rest-api-design-guide" },
        { label: "How to write a software requirements specification", href: "/resources/guides/software-requirements-specification-guide" },
      ],
    },
    {
      label: "Services",
      links: [
        { label: "Custom software development", href: "/services/softwaredevelopment/custom-software-development" },
        { label: "Software development services", href: "/services/softwaredevelopment" },
        { label: "Web application development", href: "/services/softwaredevelopment/web-application-development" },
        { label: "Database design", href: "/services/enterprise-cloud/database-design" },
        { label: "ERP and CRM development", href: "/services/enterprise-cloud/erp-crm-development" },
      ],
    },
  ],
  cta: {
    text: "Planning a customer portal? Tell us how your customers interact with you today and which systems hold their information, and we will give you an honest view of whether a custom portal, a bundled portal or a simpler step is right for you",
    href: "/contact",
  },
};
