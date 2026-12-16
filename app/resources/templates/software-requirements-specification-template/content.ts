/*
 * Copy for /resources/templates/software-requirements-specification-template (Dec 2026 SEO
 * task). American English, for US readers.
 *
 * Accuracy rules:
 *   • "Where it is in the template" must match the real file
 *     (public/resources/templates/files/software-requirements-specification-template.docx):
 *     Version 2.0 (US edition): 19 numbered sections, appendices A and B, starter rows NFR-001 to NFR-012.
 *     Components the file has no dedicated section for are marked "add if needed".
 *   • The booking platform example (BookWell) matches Appendix A of the file.
 *   • No performance benchmarks, client names, counts, awards or guarantees.
 *   • Links: published pages only (checked 12 Dec 2026).
 */

export const SRS_SEO = {
  /** Absolute <title>: the brand suffix would push it past ~65 characters. */
  title: "Software Requirements Specification Template | Free SRS Template",
  description:
    "Free Software Requirements Specification (SRS) template in Word. Document scope, user roles, functional and non-functional requirements, and acceptance criteria.",
  ogTitle: "Free Software Requirements Specification (SRS) Template (Word)",
};

export const TOC = [
  { id: "what-is-srs", label: "What is an SRS?" },
  { id: "included", label: "What's included" },
  { id: "fr-vs-nfr", label: "Functional vs non-functional" },
  { id: "example", label: "SRS example" },
  { id: "how-to-write", label: "How to write an SRS" },
  { id: "best-practices", label: "Best practices" },
  { id: "documents", label: "SRS vs BRD, FRD, TDD" },
  { id: "download", label: "Download" },
  { id: "faq-heading", label: "FAQ" },
];

/** Section 3. `where` names the real section of the Word file. */
export const COMPONENTS: { name: string; use: string; where: string }[] = [
  { name: "Document overview", use: "Names the document, its owner, sponsor, version, status and confidentiality so everyone knows which draft they are reading.", where: "Cover page details; revision history" },
  { name: "Project purpose and objectives", use: "States the problem, who has it and why it matters now, plus goals with a baseline, a target and a date.", where: "1. Introduction (1.2 Background; 1.3 Goals and success measures)" },
  { name: "Scope of the software", use: "Lists what the release will and will not deliver, and how work is phased.", where: "2. Scope (in scope, out of scope, release phases)" },
  { name: "Stakeholder information", use: "Records who uses, pays for, approves, builds and supports the system, and who signs off.", where: "3. Stakeholders" },
  { name: "User classes and roles", use: "Describes each type of user, their tasks, permissions and characteristics that affect design.", where: "4. Users and roles" },
  { name: "Functional requirements", use: "Describes what the system must do, one testable statement per row, with an ID, MoSCoW priority and acceptance criteria.", where: "7. Functional requirements" },
  { name: "Non-functional requirements", use: "Describes how well the system must work, with a target to agree and a verification method for each.", where: "8. Non-functional requirements (NFR-001 to NFR-012 starter set)" },
  { name: "System features", use: "Groups related requirements by feature, and summarizes the key user journeys they support.", where: "5.3 Key user journeys; 7.2 onward, one subsection per feature" },
  { name: "External interface requirements", use: "Covers user interfaces, software and API integrations, hardware and communication channels.", where: "9. External interface requirements" },
  { name: "Technical and system constraints", use: "Records fixed limits such as budget, deadlines, technologies, hosting and data residency.", where: "5.2 Operating environment; 12. Constraints" },
  { name: "Data requirements", use: "Lists main entities, personal or sensitive data, migration, retention, deletion and backups.", where: "10. Data requirements" },
  { name: "Security requirements", use: "Defines authentication, authorization, encryption, audit logging and testing before launch.", where: "8. NFR-002 and NFR-003; 8.1 Security notes" },
  { name: "Integration requirements", use: "Records each connected system’s purpose, direction, method, frequency, error handling and owner.", where: "9.2 Software interfaces and integrations" },
  { name: "Assumptions and dependencies", use: "Makes assumptions visible, with the impact if one proves wrong, an owner and a status.", where: "13. Assumptions and dependencies; 14. Risks" },
  { name: "Acceptance criteria", use: "Defines how each requirement is judged complete, the test levels and what must pass before go-live.", where: "Acceptance criteria column in 7; 15. Acceptance and testing approach" },
  { name: "Appendices and supporting references", use: "Holds references, open questions, definitions and a worked example to copy from.", where: "1.5 References; 17. Open questions; 18. Glossary; Appendices A and B" },
];

export const EXTRAS = [
  "6. Business rules, with a worked example for each calculation or threshold",
  "8.2 Privacy and regulatory requirements, with US examples such as CCPA/CPRA, HIPAA, PCI DSS and ADA/Section 508",
  "11. Reporting and analytics, and 16. a requirements traceability matrix",
  "19. Approval, a change control process and a change log",
  "Appendix A: a complete worked example (an online appointment booking platform)",
  "Appendix B: a requirement quality checklist with vague vs clear examples",
];

/** Section 4 comparison table. */
export const FR_NFR_ROWS: string[][] = [
  ["Question it answers", "What must the system do?", "How well must the system do it?"],
  ["Focus", "Behavior, features and user tasks", "Qualities such as performance, security and usability"],
  ["Typical wording", "“The system must allow a patient to cancel a booking.”", "“Search results must load within an agreed time under expected load.”"],
  ["How it is verified", "Functional tests against acceptance criteria", "Performance, security, accessibility and other specialist testing"],
  ["If it is missing", "A feature is absent or works differently than expected", "The product works but is slow, insecure, hard to use or hard to maintain"],
  ["Who usually defines it", "Business stakeholders and product owners, with analysts", "Architects, security and operations staff, with the business"],
];

export const FR_EXAMPLES = [
  { term: "Authentication:", text: "A registered user must be able to sign in with an email address and password." },
  { term: "Registration:", text: "A new user must be able to create an account and verify their email address before first sign-in." },
  { term: "Payments:", text: "A customer must be able to pay a deposit by card at checkout and receive a receipt by email." },
  { term: "Search:", text: "A user must be able to search products by name and filter results by category and price." },
  { term: "Reporting:", text: "A manager must be able to export monthly sales by region as a CSV file." },
  { term: "Notifications:", text: "The system must email the account owner when a password is changed." },
  { term: "Role-based operations:", text: "Only users with the Approver role may approve refunds above the agreed limit." },
];

export const NFR_EXAMPLES = [
  { term: "Performance:", text: "Key pages respond within a target your team sets and agrees, measured under expected peak load." },
  { term: "Security:", text: "Permissions are enforced on the server, not only hidden in the interface." },
  { term: "Scalability:", text: "The system supports the forecast number of users and records for the next two years without redesign." },
  { term: "Availability:", text: "The service meets an agreed availability target outside published maintenance windows." },
  { term: "Reliability:", text: "Data is backed up daily and can be restored within an agreed recovery time." },
  { term: "Usability:", text: "Interfaces aim to meet WCAG 2.2 level AA." },
  { term: "Maintainability:", text: "Code follows agreed standards and every release is documented." },
  { term: "Compatibility:", text: "The web app works in the current versions of the browsers your users rely on." },
];

/** Section 5: worked example (Appendix A of the file). */
export const EXAMPLE = {
  overview:
    "BookWell is a web platform that lets independent clinics publish their availability and lets patients book, reschedule and cancel appointments online. It replaces phone-only booking and a shared spreadsheet.",
  objectives: [
    ["G-01", "Reduce phone calls about booking changes", "Share of reschedules made online", "Measured in the first month", "Target agreed with the clinic owner"],
    ["G-02", "Reduce missed appointments", "No-show rate per month", "Measured before launch", "Target agreed with the clinic owner"],
  ],
  roles: [
    ["Patient", "Books, reschedules and cancels their own appointments", "Own appointments and profile only"],
    ["Receptionist", "Manages the daily schedule and books on behalf of patients", "All appointments at their clinic"],
    ["Practitioner", "Views their schedule and sets working hours", "Own schedule; read-only patient contact details"],
    ["Clinic administrator", "Manages services, staff accounts and settings", "Everything at their clinic"],
  ],
  functional: [
    ["FR-001", "A patient must be able to create an account using an email address and password.", "Must", "Given a new email address, when the patient submits a valid form, then an account is created and a verification email is sent."],
    ["FR-002", "A patient must be able to book an available slot for a selected service and practitioner.", "Must", "Given an open slot, when the patient confirms, then the slot is reserved and is no longer shown as available to others."],
    ["FR-003", "A patient must be able to cancel a booking up to the clinic’s cancellation cutoff.", "Must", "Given a booking outside the cutoff, when the patient cancels, then the slot is released and a confirmation email is sent."],
    ["FR-004", "The system must send an appointment reminder before each booking.", "Should", "Given a confirmed booking, when the reminder time set by the clinic is reached, then one reminder is sent by email."],
    ["FR-005", "A receptionist must be able to book on behalf of a patient.", "Must", "Given a signed-in receptionist, when they book for an existing patient, then the booking appears in that patient’s account."],
    ["FR-006", "A clinic administrator must be able to export appointments for a date range as CSV.", "Could", "Given a date range, when the administrator exports, then the file contains one row per appointment in that range."],
  ],
  nonFunctional: [
    ["NFR-001", "Security", "Users must sign in before viewing any appointment data; each role sees only the data listed in the roles table, enforced on the server.", "Role-based access tests and code review"],
    ["NFR-002", "Privacy", "Patient data is limited to what booking needs; access to records is logged.", "Data-flow review with the clinic’s privacy lead"],
    ["NFR-003", "Performance", "Availability search returns results within the target agreed with the clinic, under the expected Monday-morning peak.", "Load test against agreed volumes"],
    ["NFR-004", "Accessibility", "The booking journey aims to meet WCAG 2.2 level AA.", "Automated checks plus keyboard and screen-reader testing"],
    ["NFR-005", "Compatibility", "Booking works on current mobile and desktop browsers used by the clinic’s patients.", "Cross-browser test matrix"],
  ],
  constraints: [
    "Must integrate with the clinic’s existing email service for notifications.",
    "Hosting must be in the United States.",
    "Phase 1 budget and launch date are fixed; online payment is out of scope for phase 1.",
    "Health information is handled under the clinic’s privacy obligations; legal review confirms which regulations apply.",
  ],
  acceptance: [
    "All Must requirements pass their acceptance criteria in a staging environment.",
    "No open critical or high-severity defects.",
    "The clinic owner signs off user acceptance testing with two receptionists and five test patients.",
  ],
};

/** Section 6. */
export const AUDIENCES = [
  { who: "Startup founders", text: "Turn an idea into a brief a development team can estimate, and decide early what waits for a later release." },
  { who: "Product managers", text: "Keep one agreed source for scope and priorities, and trace each feature back to a business goal." },
  { who: "Business analysts", text: "Structure elicitation notes into numbered, testable requirements with business rules and data needs." },
  { who: "Project managers", text: "Base estimates, plans and change control on an approved baseline rather than on memory." },
  { who: "Development teams", text: "Understand intended behavior, constraints and integrations before design and build decisions are made." },
  { who: "Software agencies", text: "Agree scope with a client in writing and use the acceptance section to define when work is complete." },
  { who: "Enterprise IT teams", text: "Capture security, data, integration and compliance needs alongside features, for review by several departments." },
  { who: "Clients commissioning software", text: "Compare vendor proposals against the same requirements and check delivery against agreed criteria." },
];

/** Section 7. */
export const BENEFITS = [
  { title: "Clear project scope", text: "In-scope and out-of-scope lists show exactly what a release covers." },
  { title: "Stakeholder alignment", text: "Business, design, development and testing work from the same written baseline." },
  { title: "Less ambiguity", text: "Numbered, specific statements leave less room for different interpretations." },
  { title: "Requirement traceability", text: "IDs let you link each requirement to goals, designs, code and test cases." },
  { title: "Better planning", text: "Prioritized requirements give teams a sounder basis for estimates and release plans." },
  { title: "More effective testing", text: "Testers can write test cases directly from acceptance criteria." },
  { title: "Defined acceptance", text: "Everyone knows in advance what must pass before go-live." },
  { title: "Controlled change", text: "A change log shows what changed, when, why and who approved it." },
];

/** Section 8. */
export const STEPS = [
  { title: "Identify stakeholders", text: "List the people who use, pay for, approve, build, support and are affected by the system. Note who has the final say on scope." },
  { title: "Understand business objectives", text: "Write down the problem, why it matters now and how success will be measured, with a baseline wherever you have one." },
  { title: "Define the scope", text: "Agree what this release includes and, just as important, what it excludes. Record assumptions and dependencies alongside." },
  { title: "Identify user roles", text: "Describe each type of user, what they need to do and what they may see or change. Permissions shape many later requirements." },
  { title: "Gather functional requirements", text: "Use interviews, workshops, current-process walkthroughs and existing documents. Write one testable statement per requirement and group them by feature." },
  { title: "Document non-functional requirements", text: "Cover security, performance, availability, accessibility, compatibility and maintainability. Agree how each will be verified." },
  { title: "Define integrations and interfaces", text: "For each external system, note the purpose, data direction, frequency, error handling and owner." },
  { title: "Document constraints", text: "Record budget, deadlines, regulatory obligations, required technologies and hosting requirements that limit design choices." },
  { title: "Write acceptance criteria", text: "Add criteria to each requirement (Given / When / Then works well) and describe how user acceptance testing will run." },
  { title: "Review and validate", text: "Walk through the draft with users, developers and testers. Resolve open questions, then approve a version and log every change after that." },
];

/** Section 9. */
export const PRACTICES = [
  "Write one requirement per statement, in plain language.",
  "Give every requirement a unique ID that never changes or gets reused.",
  "Use “must” for mandatory requirements and set a priority for each.",
  "Make each requirement testable, with acceptance criteria.",
  "Keep functional and non-functional requirements in separate sections.",
  "Describe what is needed, not how to build it, unless it is a genuine constraint.",
  "Record dependencies and assumptions with an owner.",
  "Maintain version history and approve changes formally.",
  "Involve users, developers and testers in reviews.",
  "Update the document whenever scope changes, not at the end.",
];

export const VAGUE_VS_CLEAR: string[][] = [
  ["The system should be fast.", "Availability search must return results within the response time agreed in NFR-003, under the agreed peak load."],
  ["The app must be user-friendly.", "A first-time patient must be able to complete a booking without help; verified by usability testing with five participants."],
  ["Reports should be flexible.", "A manager must be able to filter the appointments report by clinic, practitioner and date range, and export it as CSV."],
  ["The system must be secure.", "Each role can view only the records listed in the roles table; access rules are enforced on the server and verified by tests."],
  ["Notifications as needed.", "The system must email the patient a confirmation within the booking transaction and a reminder at the time set by the clinic."],
];

/** Section 10. */
export const DOC_ROWS: string[][] = [
  ["Software Requirements Specification (SRS)", "What the software must do and the qualities it must have", "Business analyst or product owner, with the delivery team", "Before design and build; maintained throughout", "Business, design, development, testing"],
  ["Business Requirements Document (BRD)", "Why the project exists: business needs, objectives and expected benefits", "Business sponsor or business analyst", "Early, often before a solution is chosen", "Executives and business stakeholders"],
  ["Functional Requirements Document (FRD)", "Detailed system behavior: functions, rules, inputs and outputs", "Business or systems analyst", "After the BRD; some teams merge it into the SRS", "Analysts, designers and developers"],
  ["Technical Design Document (TDD)", "How the system will be built: architecture, components, data and technology choices", "Architect or technical lead", "After requirements are stable enough to design against", "Developers, architects and operations"],
  ["Software Test Plan", "How the software will be tested: scope, approach, environments, schedule and exit criteria", "QA lead or test manager", "During design and build, before testing starts", "Testers, developers and release managers"],
];

/** Section 11. */
export const LIFECYCLE = [
  { stage: "Discovery and planning", text: "Goals, scope and priorities become the basis for estimates, phasing and the release plan." },
  { stage: "UI/UX design", text: "Roles, user journeys and functional requirements tell designers which screens and flows are needed." },
  { stage: "Software architecture", text: "Non-functional requirements, integrations, data and constraints drive architecture and technology decisions." },
  { stage: "Frontend development", text: "Requirements and acceptance criteria define what each screen must do, including validation and accessibility." },
  { stage: "Backend development", text: "Business rules, data requirements and permissions define the logic, data model and access control." },
  { stage: "API integration", text: "The integrations table sets out each connection’s purpose, data direction, frequency and error handling." },
  { stage: "QA and testing", text: "Test cases trace back to requirement IDs, and acceptance criteria define pass and fail." },
  { stage: "Deployment and maintenance", text: "The approved SRS and change log tell support teams what the system was meant to do and why it changed." },
];

/** Section 15. Plain text; links in [anchor](/path) form are rendered by RichText. */
export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is a Software Requirements Specification (SRS)?", a: ["An SRS is a document that describes what a software system must do and the qualities it must have, such as security, performance and accessibility. It gives business stakeholders and the development team a shared, written reference for scope, design, testing and acceptance."] },
  { q: "What should an SRS document include?", a: ["Most SRS documents cover the purpose and goals, scope, users and roles, functional requirements, non-functional requirements, data, integrations, constraints, assumptions and acceptance criteria. Our template adds business rules, reporting, a traceability matrix, risks, open questions, a glossary, a change log and a worked example. Include only what your project needs."] },
  { q: "Is an SRS template suitable for startups?", a: ["Yes. A startup rarely needs a long document, but a short SRS for the first release helps founders agree scope with developers, get comparable estimates and keep nice-to-have features out of the MVP. Delete the sections that do not apply."] },
  { q: "What is the difference between functional and non-functional requirements?", a: ["Functional requirements describe what the system does, such as letting a user book an appointment. Non-functional requirements describe how well it does it, such as security, response time, availability and accessibility. Both need to be testable."] },
  { q: "How is an SRS different from a BRD?", a: ["A Business Requirements Document explains the business need and expected benefits, usually before a solution is chosen. An SRS describes the software that will meet that need in enough detail to design, build and test it. Many projects use a short BRD followed by an SRS."] },
  { q: "Who prepares an SRS document?", a: ["Usually a business analyst or product owner writes it, with input from business stakeholders, users, developers, testers and security or operations staff. A named owner should keep it up to date, and a named approver signs off each version."] },
  { q: "When should an SRS be created?", a: ["Start it after the business goals are clear and before detailed design, estimating or development begins. In agile projects, a lighter SRS can set the overall scope and non-functional requirements, with detail added to user stories each iteration."] },
  { q: "How detailed should software requirements be?", a: ["Detailed enough that a developer can build each requirement and a tester can verify it without guessing. If two people could read a requirement and expect different results, it needs more detail or an acceptance criterion."] },
  { q: "Can an SRS document be updated during development?", a: ["Yes. Requirements often change as teams learn more. Record each change in the change log with the date, reason and approver, and check how it affects estimates, designs and tests before agreeing to it."] },
  { q: "What are examples of functional requirements?", a: ["Typical examples are user sign-in, account registration, booking or ordering, card payment, search and filters, email notifications, report exports and role-based approvals, each written as a single testable statement with an ID."] },
  { q: "Why are acceptance criteria important in an SRS?", a: ["Acceptance criteria state the conditions a requirement must meet to be accepted. They turn requirements into test cases, reduce disputes about whether work is finished and make user acceptance testing faster to plan."] },
  { q: "Can the SRS template be customized for different software projects?", a: ["Yes. The Word file is free to edit: rename, remove or add sections for web applications, internal systems, portals, SaaS products or mobile apps. For AI projects, our [AI project requirements template](/resources/templates/ai-project-requirements-template) adds sections on data, evaluation and human oversight."] },
];

export const RELATED_RESOURCES = [
  { label: "How to write a software requirements specification", href: "/resources/guides/software-requirements-specification-guide", kind: "Guide" },
  { label: "Software Requirements Generator", href: "/resources/free-tools/software-requirements-generator", kind: "Free tool" },
  { label: "Software project scope document template", href: "/resources/templates/software-project-scope-document-template", kind: "Template" },
  { label: "Test case and defect log template", href: "/resources/templates/test-case-and-defect-log-template", kind: "Template" },
  { label: "Software architecture document template", href: "/resources/templates/software-architecture-document-template", kind: "Template" },
  { label: "Software development cost calculator", href: "/resources/free-tools/software-development-cost-calculator", kind: "Free tool" },
  { label: "From spreadsheets to custom software", href: "/resources/case-studies/replace-spreadsheets-with-software", kind: "Case study" },
  { label: "Building a custom customer portal", href: "/resources/case-studies/customer-portal-development", kind: "Case study" },
];

export const SERVICES = [
  { title: "Custom software development", href: "/services/software-development/custom-software-development", text: "Software built around documented requirements, from discovery to support." },
  { title: "Web application development", href: "/services/software-development/web-application-development", text: "Portals, dashboards and business systems for the browser." },
  { title: "MVP and SaaS development", href: "/services/software-development/mvp-saas-development", text: "A focused first release, scoped from your requirements." },
  { title: "AI development", href: "/services/ai-services/ai-development", text: "AI features and solutions defined with clear evaluation criteria." },
  { title: "AI consulting and strategy", href: "/services/ai-services/ai-consulting-strategy", text: "Help deciding where AI fits before requirements are written." },
  { title: "ERP and CRM development", href: "/services/enterprise-cloud/erp-crm-development", text: "Enterprise systems and integrations with existing tools." },
];
