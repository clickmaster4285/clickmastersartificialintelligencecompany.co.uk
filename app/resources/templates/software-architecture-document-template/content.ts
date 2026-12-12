/*
 * Copy for /resources/templates/software-architecture-document-template (Dec 2026 SEO task).
 * British English, for UK readers.
 *
 * Accuracy rules:
 *   • "Where it is" must match the real file, version 2.0 (UK edition, 12 Dec 2026):
 *     public/resources/templates/files/software-architecture-document-template.docx
 *     19 numbered sections + Appendix A (worked example), B (review checklist), C (ADR format);
 *     A4, ~26 pages. The PDF is the same document exported from Microsoft Word.
 *   • The FieldServe example matches Appendix A of the file.
 *   • No statistics, guarantees or compliance claims; UK GDPR only as an obligation to consider.
 *   • Content must stay distinct from the scope and SRS template pages.
 *   • Links: published pages only (checked 12 Dec 2026).
 */

export const ARCH_SEO = {
  /** The layout appends " | ClickMasters". */
  title: "Software Architecture Document Template",
  description:
    "Free software architecture document template (Word and PDF) to record system context, components, integrations, security, deployment and architecture decisions.",
  ogTitle: "Software Architecture Document Template (Word and PDF)",
};

export const PDF_FILE = "software-architecture-document-template.pdf";

export const TOC = [
  { id: "what-is", label: "What is a SAD?" },
  { id: "included", label: "What’s included" },
  { id: "how-to-write", label: "How to write one" },
  { id: "views", label: "Architecture views" },
  { id: "patterns", label: "Patterns" },
  { id: "architecture-vs-design", label: "Architecture vs design" },
  { id: "quality", label: "Security & scalability" },
  { id: "use-template", label: "Using the template" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "download", label: "Download" },
  { id: "faq-heading", label: "FAQ" },
];

/** `where` names the real section of the Word file. */
export const COMPONENTS: { name: string; use: string; where: string }[] = [
  { name: "System overview", use: "What the system does, who uses it, its main capabilities and the business drivers behind it.", where: "1. Introduction and goals (1.2, 1.3)" },
  { name: "Architecture goals and constraints", use: "Ranked, measurable quality goals, plus technical, organisational and regulatory constraints and planning assumptions.", where: "1.4 Quality goals; 4. Constraints and assumptions" },
  { name: "Stakeholders and architectural concerns", use: "Who needs what from the architecture, mapped to the sections that answer each concern.", where: "2. Stakeholders and architectural concerns" },
  { name: "Architecturally significant requirements", use: "The requirements that shape the design, and quality attribute scenarios with measurable responses.", where: "3. Architecturally significant requirements" },
  { name: "System context and boundaries", use: "Users and external systems, how they interact, and what is inside or outside the system.", where: "5. System context (C4 level 1)" },
  { name: "Architecture views and diagrams", use: "Diagram placeholders for context, containers, components, data model and deployment, with notation guidance.", where: "5, 6, 7, 9.2 and 11" },
  { name: "Application components and responsibilities", use: "Deployable containers with technology and communication, and internal components for complex containers.", where: "6. Containers (C4 level 2); 7. Components (C4 level 3)" },
  { name: "Runtime behaviour", use: "Step-by-step descriptions of the most important or risky flows.", where: "8. Runtime view: key flows" },
  { name: "Data architecture", use: "Data stores, ownership, backup and retention, the core data model and personal data handling.", where: "9. Data architecture" },
  { name: "API and integration architecture", use: "Each integration’s direction, style, authentication and failure handling, plus API conventions such as versioning and errors.", where: "10. Integration and API architecture" },
  { name: "Infrastructure and deployment", use: "Environments, hosting, network and the build and release pipeline.", where: "11. Deployment and infrastructure" },
  { name: "Security architecture", use: "Authentication, authorisation, encryption, secrets, network and API security, audit logging, roles and threats with mitigations.", where: "12. Security architecture" },
  { name: "Scalability, performance, availability and reliability", use: "Scaling approach per component, availability target, RPO and RTO, backups, restore testing and monitoring.", where: "13. Performance, scalability and resilience" },
  { name: "Technology decisions", use: "The technology stack with the reason for each choice and a link to its decision record.", where: "15. Technology stack" },
  { name: "Architecture risks and assumptions", use: "Risks and technical debt with impact, likelihood, plan and owner.", where: "4.2 Assumptions; 17. Risks and technical debt" },
  { name: "Architecture decision records", use: "A log of significant decisions with context, options, consequences and status, plus a one-page ADR format.", where: "16. Architecture decision records; Appendix C" },
];

export const EXTRAS = [
  "14. Cross-cutting concepts: error handling, logging, configuration, validation, time zones, accessibility and testing",
  "18. Glossary and 19. review schedule and approval",
  "Appendix A: a worked example (a field service management platform)",
  "Appendix B: an architecture review checklist",
  "Cover page, revision history, automatic table of contents and purple guidance notes throughout",
];

export const STEPS = [
  { title: "Define the system’s purpose and business context", text: "Explain what the system is for and why it is being built or changed now.", example: "“Replace paper job sheets so engineers can record work on site and invoices are raised the same day.”" },
  { title: "Identify stakeholders and their concerns", text: "List who will rely on the document and what each needs to know.", example: "Operations care about deployment and recovery; the security lead about access control and data protection." },
  { title: "Establish functional and quality requirements", text: "Pick out the requirements that shape the design and rank the quality goals.", example: "“Engineers must work without signal” drives an offline-first mobile app; security is ranked above performance." },
  { title: "Define system boundaries and external dependencies", text: "Draw the context: users, external systems and what the system does not own.", example: "Staff sign-in is delegated to the organisation’s identity provider; invoicing stays in the accounting system." },
  { title: "Identify major components and responsibilities", text: "Break the system into containers (web app, API, database, queue) and give each one clear responsibility.", example: "API: business rules and authorisation. Worker: invoices and emails in the background." },
  { title: "Document data flows and integrations", text: "Describe key runtime flows and every integration’s protocol, authentication and failure handling.", example: "Completed job → queue → worker → accounting API, with retries and an alert after repeated failures." },
  { title: "Select appropriate architecture patterns", text: "Choose the simplest patterns that meet the goals, and record why in a decision record.", example: "ADR-001: modular monolith rather than microservices, because one small team owns one product." },
  { title: "Record infrastructure and deployment decisions", text: "Document environments, hosting region, networking and the release pipeline.", example: "Production in a UK cloud region; releases through CI/CD with manual approval and automatic rollback." },
  { title: "Address security, performance and scalability", text: "Explain how the design meets each quality goal, with targets and the mechanisms used.", example: "Stateless API instances scale horizontally; RPO 15 minutes and RTO 4 hours agreed with the business." },
  { title: "Review and maintain the documentation", text: "Review with developers, operations and security, then update the document with each significant change.", example: "Review at every major release and whenever a new decision record is accepted." },
];

export const VIEWS = [
  { name: "System context view", what: "The system as one box, its users and the external systems it depends on.", when: "Always. It is the view non-technical stakeholders read first." },
  { name: "Container (application structure) view", what: "Deployable units such as web apps, APIs, mobile apps, databases and queues, and how they communicate.", when: "Almost always. It shows the main technology choices and responsibilities." },
  { name: "Component view", what: "Main modules inside one container and their dependencies.", when: "Only for containers complex enough that developers need a map." },
  { name: "Data flow view", what: "How data moves through the system for a specific scenario, step by step.", when: "For important, risky or regulated flows, such as payments or personal data." },
  { name: "Deployment view", what: "Where containers run: environments, cloud services, regions and network zones.", when: "When operations, security or cost reviewers need to understand the infrastructure." },
  { name: "Integration view", what: "External systems, protocols, authentication, synchronous or asynchronous style and failure handling.", when: "When the system depends on several third-party or internal services." },
];

export const PATTERNS = [
  { name: "Monolithic", use: "A new product built by one team, or most internal business systems.", tradeoffs: "Simplest to build, test, deploy and debug. Can become hard to change if module boundaries are not kept clear; a modular monolith reduces that risk." },
  { name: "Layered", use: "Business applications with clear presentation, business logic and data access concerns.", tradeoffs: "Familiar and easy to reason about. Changes can ripple through every layer, and layers can become thin pass-throughs if overused." },
  { name: "Microservices", use: "Large systems owned by several independent teams that need to deploy and scale parts separately.", tradeoffs: "Independent deployment and scaling, at the cost of network calls, distributed data, more infrastructure and more demanding monitoring. Rarely the right starting point for a small team." },
  { name: "Event-driven", use: "Workflows where several parts react to the same business event, or integrations that must tolerate outages.", tradeoffs: "Loose coupling and resilience. Harder to trace end to end, and needs careful handling of ordering, duplicates and eventual consistency." },
  { name: "Serverless", use: "Spiky or infrequent workloads, scheduled jobs and event handlers.", tradeoffs: "No servers to manage and pay-per-use pricing. Cold starts, execution limits, provider lock-in and costs at sustained high volume need weighing." },
  { name: "Client-server", use: "Web and mobile applications where clients call a central API.", tradeoffs: "Clear separation of user interface and business logic. The server is a central dependency, so its availability and scaling must be planned." },
];

export const COMPARE_ROWS: string[][] = [
  ["Purpose", "Describe the overall structure of the system and the reasons for key decisions", "Describe how individual parts will be built"],
  ["Level of detail", "High level: views, responsibilities, interfaces", "Detailed: classes, functions, schemas, algorithms"],
  ["System-wide structure", "Central: context, containers, deployment", "Assumed from the architecture"],
  ["Component-level design", "Main components and dependencies only", "Internal design of each component"],
  ["Technology decisions", "Platform, languages, databases, hosting, with rationale", "Libraries and implementation choices within those"],
  ["Implementation details", "Avoided; links to code and specifications", "Included"],
  ["Main audience", "Architects, technical leads, operations, security, senior stakeholders", "Developers and reviewers of a specific feature or module"],
  ["Typical stage of use", "Early in the project and maintained throughout the system’s life", "Before and during the build of each feature"],
];

export const QUALITY = [
  { title: "Authentication and authorisation", text: "Decide who signs in how (for example, staff through the organisation’s identity provider with multi-factor authentication) and enforce permissions on the server for every request." },
  { title: "Role-based access", text: "Define roles and what each can and cannot access, including ownership checks so users only see their own records." },
  { title: "Data protection and encryption", text: "Encrypt data in transit and at rest, minimise what is stored and, where personal data is processed, record how the design supports your UK GDPR obligations such as retention and access control." },
  { title: "Network and API security", text: "Keep databases on private networks, restrict administrative access, validate input, rate-limit APIs and manage secrets in a vault rather than in code." },
  { title: "Application performance", text: "Set measurable targets for key journeys, then design caching, pagination and background processing to meet them." },
  { title: "Horizontal and vertical scaling", text: "Vertical scaling (larger servers) is simple but limited; horizontal scaling (more instances) needs stateless services. Document which parts scale how and at what trigger." },
  { title: "Database performance", text: "Plan indexing, query patterns, connection limits and, if needed, read replicas or separate reporting stores." },
  { title: "Monitoring and logging", text: "Use structured logs with correlation IDs, keep personal data out of logs, and define alerts with a named responder." },
  { title: "Backup and recovery", text: "Agree a recovery point objective (RPO) and recovery time objective (RTO) with the business, and test restores regularly." },
  { title: "Availability and resilience", text: "Identify single points of failure, use health checks and redundancy where the availability target requires it, and design integrations to fail gracefully." },
];

export const AUDIENCES = [
  { who: "Software architects", text: "Record structure and decisions in a consistent format that others can review." },
  { who: "Solution architects", text: "Show how a solution fits the wider estate: integrations, identity, hosting and data." },
  { who: "Technical leads", text: "Give the team a shared map of responsibilities, conventions and decisions." },
  { who: "CTOs", text: "Review risks, technology choices and running costs before committing." },
  { who: "Development teams", text: "Onboard new developers faster and keep design discussions grounded in agreed decisions." },
  { who: "Enterprise IT departments", text: "Meet architecture review and security assessment requirements with a complete record." },
  { who: "Startups building new platforms", text: "Make early decisions deliberately and keep a record for future engineers and investors’ technical due diligence." },
  { who: "Businesses modernising legacy applications", text: "Document the current and target architecture and the steps between them." },
  { who: "Organisations commissioning custom software", text: "Ask suppliers to complete it so you understand, and own, what is being built." },
];

export const USE_STEPS = [
  "Download the Word file to edit, or the PDF to read and share.",
  "Review the 19 sections and three appendices; delete any that your system does not need.",
  "Complete purpose, quality goals, stakeholders and constraints before describing technology.",
  "Insert your diagrams in the dashed placeholders and fill in the container, component and data tables.",
  "Record every integration and dependency, including authentication and failure handling.",
  "Complete the security and resilience sections with your targets and mechanisms.",
  "Log significant decisions as ADRs using the format in Appendix C, and run the Appendix B checklist.",
  "Review the document with stakeholders and update it whenever the architecture changes.",
];

export const MISTAKES = [
  { mistake: "Writing documentation without understanding requirements", fix: "Start from ranked quality goals and architecturally significant requirements; every major decision should trace back to one." },
  { mistake: "Missing system boundaries", fix: "Draw the context view first and state what the system does not own." },
  { mistake: "Unclear component responsibilities", fix: "Give each container and component one sentence of responsibility. If you cannot, the boundary probably needs rethinking." },
  { mistake: "Ignoring external integrations", fix: "List every integration with its protocol, authentication, owner and what happens when it fails." },
  { mistake: "Overlooking security requirements", fix: "Document authentication, authorisation, encryption, secrets and audit logging as part of the design, not as an afterthought." },
  { mistake: "Choosing complex patterns unnecessarily", fix: "Prefer the simplest pattern that meets the goals. Adopt microservices or event-driven designs only when a goal or constraint justifies the extra operational cost." },
  { mistake: "Failing to record important decisions", fix: "Write a short ADR whenever a decision is costly to reverse, including the options you rejected and why." },
  { mistake: "Letting the documentation go out of date", fix: "Review it at each major release, link to code and specifications instead of copying them, and assign an owner." },
];

export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is a Software Architecture Document?", a: ["A Software Architecture Document (SAD) describes the high-level structure of a software system: its context, main building blocks, how they communicate, where they run and how the design meets goals such as security and scalability. It also records the reasons behind significant technical decisions."] },
  { q: "What should a Software Architecture Document include?", a: ["Typically quality goals and constraints, stakeholder concerns, a system context, container and component views, key runtime flows, data, integrations, deployment, security, scalability and resilience, the technology stack, architecture decision records, and risks. Include only the views your system needs."] },
  { q: "Is a Software Architecture Document the same as a technical design document?", a: ["Not quite. The architecture document covers system-wide structure and major decisions. A technical (detailed) design document explains how a specific component or feature will be implemented. Larger projects usually have one architecture document and several design documents that sit beneath it."] },
  { q: "Who is responsible for writing software architecture documentation?", a: ["Usually the software or solution architect, or the technical lead on smaller teams. Developers, operations and security specialists contribute to their sections, and a named owner keeps the document current."] },
  { q: "What diagrams should be included in a software architecture document?", a: ["Most systems need a context diagram and a container diagram. Add component diagrams for complex containers, a deployment diagram for infrastructure, and sequence or data flow diagrams for important scenarios. Every diagram should have a clear purpose and a consistent notation."] },
  { q: "What is the difference between software architecture and system architecture?", a: ["Software architecture focuses on the structure of the software itself: components, responsibilities, interfaces and patterns. System architecture is broader and can include hardware, networks, infrastructure, people and processes. In cloud-based business applications the two overlap considerably."] },
  { q: "How often should software architecture documentation be updated?", a: ["Whenever the architecture changes significantly: a new container, integration, data store, hosting change or accepted decision record. A scheduled review at each major release, or every few months for systems in active development, helps keep it accurate."] },
  { q: "Can this architecture document template be used for enterprise software projects?", a: ["Yes. It includes the sections enterprise reviews usually expect, such as stakeholder concerns, constraints, integration and security architecture, resilience targets, decision records and formal approval. Smaller projects can remove sections they do not need."] },
];

export const RELATED = [
  { label: "Software project scope document template", href: "/resources/templates/software-project-scope-document-template", kind: "Template" },
  { label: "Software requirements specification (SRS) template", href: "/resources/templates/software-requirements-specification-template", kind: "Template" },
  { label: "API documentation template", href: "/resources/templates/api-documentation-template", kind: "Template" },
  { label: "Monolith vs microservices: how to choose", href: "/resources/guides/monolith-vs-microservices", kind: "Guide" },
  { label: "REST API design guide", href: "/resources/guides/rest-api-design-guide", kind: "Guide" },
  { label: "PostgreSQL database design guide", href: "/resources/guides/postgresql-database-design", kind: "Guide" },
];

export const SERVICES = [
  { title: "Custom software development", href: "/services/software-development/custom-software-development" },
  { title: "Microservices architecture", href: "/services/software-development/microservices-architecture" },
  { title: "Cloud and DevOps", href: "/services/enterprise-cloud/cloud-devops" },
  { title: "Database design", href: "/services/enterprise-cloud/database-design" },
  { title: "Enterprise and cloud solutions", href: "/services/enterprise-cloud" },
  { title: "ERP and CRM development", href: "/services/enterprise-cloud/erp-crm-development" },
];
