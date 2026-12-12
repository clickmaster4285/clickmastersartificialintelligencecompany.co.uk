/*
 * Copy for /resources/templates/software-project-scope-document-template (Dec 2026 SEO task).
 * British English, for UK readers.
 *
 * Accuracy rules:
 *   • "Where it is" must match the real file, version 2.0 (UK edition, 12 Dec 2026):
 *     public/resources/templates/files/software-project-scope-document-template.docx
 *     13 numbered sections + Appendix A (worked example) + Appendix B (checklist), A4, ~20 pages.
 *     The PDF is the same document exported from Microsoft Word.
 *   • The OrderPoint example matches Appendix A of the file.
 *   • No statistics, client names, guarantees or invented capabilities.
 *   • Links: published pages only (checked 12 Dec 2026).
 */

export const SCOPE_SEO = {
  /** The layout appends " | ClickMasters". */
  title: "Software Project Scope Document Template",
  description:
    "Free software project scope document template in Word and PDF. Define objectives, deliverables, exclusions, responsibilities and sign-off before development.",
  ogTitle: "Software Project Scope Document Template (Word and PDF)",
};

export const PDF_FILE = "software-project-scope-document-template.pdf";

export const TOC = [
  { id: "what-is", label: "What is a scope document?" },
  { id: "included", label: "What’s included" },
  { id: "how-to-write", label: "How to write one" },
  { id: "fr-nfr", label: "Functional vs non-functional" },
  { id: "exclusions", label: "Exclusions" },
  { id: "scope-vs-requirements", label: "Scope vs requirements" },
  { id: "use-template", label: "Using the template" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "download", label: "Download" },
  { id: "faq-heading", label: "FAQ" },
];

/** Section: what is included. `where` names the real section of the Word file. */
export const COMPONENTS: { name: string; use: string; where: string }[] = [
  { name: "Project overview and background", use: "A one-minute summary for senior stakeholders, plus the current situation, the problem and why it needs solving now.", where: "1. Project summary; 2. Background and business problem" },
  { name: "Business objectives", use: "What the organisation wants to achieve, stated as outcomes rather than features.", where: "3. Objectives and success criteria" },
  { name: "Project goals and success criteria", use: "A measure, a baseline, a target and a date for each objective, so success can be demonstrated.", where: "3. Objectives and success criteria (table)" },
  { name: "Scope of work", use: "The areas the project will deliver, each with an ID so it can be referenced in deliverables and change requests.", where: "5.1 In scope" },
  { name: "Functional requirements", use: "A high-level summary of capabilities with MoSCoW priorities and a column to reference the detailed SRS.", where: "5.2 Functional requirements summary" },
  { name: "Non-functional requirements", use: "Performance, security, data protection, availability, scalability and accessibility, with targets to agree.", where: "5.3 Non-functional requirements summary" },
  { name: "Deliverables", use: "Tangible outputs (software, documentation, data migration, training), each with a format, acceptance criteria and owner.", where: "6. Deliverables" },
  { name: "Project exclusions", use: "Items people might expect but will not receive, with a reason and whether they are planned for later.", where: "7. Out of scope and exclusions (plus a list of common exclusions)" },
  { name: "Assumptions and constraints", use: "Unconfirmed planning assumptions with owners, and fixed limits such as budget, deadlines, hosting and regulation.", where: "9. Assumptions and constraints" },
  { name: "Integrations and dependencies", use: "Each third-party system, its purpose, owner and whether access has been confirmed.", where: "5.4 Integrations and dependencies" },
  { name: "Roles and responsibilities", use: "Stakeholders with decision rights, client-side responsibilities and a RACI matrix.", where: "4. Stakeholders, roles and responsibilities" },
  { name: "Milestones and timeline", use: "Indicative phases with dependencies, including those that rely on the client.", where: "8. Milestones and timeline (indicative)" },
  { name: "Acceptance criteria", use: "How the project and each deliverable will be accepted, the UAT period and who signs off.", where: "11. Acceptance criteria" },
  { name: "Risks and dependencies", use: "Risks with likelihood, impact, mitigation and owner.", where: "10. Risks" },
  { name: "Approval and sign-off", use: "Change control process, approval threshold and change log, followed by a sign-off table.", where: "12. Change control; 13. Approval and sign-off" },
];

export const EXTRAS = [
  "Cover page for project, client, supplier, owner, sponsor, version and status",
  "Revision history and an automatic table of contents",
  "Purple guidance notes in every section and grey placeholders to replace",
  "Appendix A: a fully worked example (a B2B ordering portal)",
  "Appendix B: a scope review checklist to use before sign-off",
];

/** How to write: 10 steps with software examples. */
export const STEPS = [
  { title: "Define the business problem", text: "Describe what is going wrong today and what it costs, without naming a solution.", example: "“Trade customers order by phone and email; staff re-key every order, and around one in twenty needs correcting.”" },
  { title: "Identify stakeholders", text: "List who funds, decides, supplies information, builds, tests and supports the system, and who has the final say on scope.", example: "Sponsor: managing director. Product owner: operations manager. Subject matter experts: two customer service staff." },
  { title: "Establish project objectives", text: "Turn the problem into measurable outcomes with a baseline and a target.", example: "“Reduce average order processing time from 12 minutes to 4 within three months of go-live.”" },
  { title: "Summarise functional requirements", text: "List the capabilities the system must provide and prioritise them. Keep detail for the SRS.", example: "“Customers can reorder from their order history” (Must); “Managers can export sales by region” (Should)." },
  { title: "Define non-functional requirements", text: "Agree the qualities the system needs and how they will be checked.", example: "Sign-in required for all account data; WCAG 2.2 AA for customer pages; personal data handled under UK GDPR." },
  { title: "List deliverables and exclusions", text: "Name every output the client will receive and everything they will not.", example: "Included: portal, admin guide, data migration. Excluded: native apps, data cleansing, support after warranty." },
  { title: "Identify integrations and dependencies", text: "Record each external system, who owns it and whether access is confirmed.", example: "Accounting system API: owned by client IT; sandbox access requested, not yet confirmed." },
  { title: "Agree milestones and responsibilities", text: "Set indicative phases and show which ones depend on the client.", example: "UAT (weeks 11–12) depends on the client providing two testers for ten working days." },
  { title: "Define acceptance criteria", text: "Agree what ‘done’ means for the project and each deliverable before work starts.", example: "“All Must items pass UAT and there are no open critical or high-severity defects.”" },
  { title: "Review and approve the scope", text: "Walk through the document with every stakeholder, resolve gaps, then sign it off and put change control in place.", example: "Sponsor, product owner and delivery lead sign version 1.0; changes over an agreed threshold go back to the sponsor." },
];

export const FR_EXAMPLES = [
  { term: "Registration and authentication:", text: "users can create an account, sign in, sign out and reset a forgotten password." },
  { term: "Product management:", text: "staff can add, edit, price and archive products in the catalogue." },
  { term: "Reporting dashboards:", text: "managers can see orders and revenue by period, customer and product." },
  { term: "Payment integration:", text: "customers can pay by card through a third-party payment provider and receive a receipt." },
];

export const NFR_EXAMPLES = [
  { term: "Performance:", text: "key pages respond within a time agreed with the technical lead, under expected peak load." },
  { term: "Security:", text: "access is enforced by role on the server; security testing takes place before go-live." },
  { term: "Availability:", text: "the service meets an agreed availability target outside planned maintenance." },
  { term: "Scalability:", text: "the system supports forecast users and data volumes without redesign." },
  { term: "Accessibility:", text: "customer-facing pages aim to meet WCAG 2.2 level AA." },
];

/** Exclusions: type, example. */
export const EXCLUSION_TYPES: string[][] = [
  ["Out-of-scope features", "Native iOS and Android apps; multi-currency pricing"],
  ["Future enhancements", "Customer loyalty scheme, planned for phase 2 subject to approval"],
  ["Unsupported or unlisted integrations", "Any system not listed in the integrations table, such as the warehouse management system"],
  ["Client responsibilities", "Cleansing legacy data; writing product descriptions; providing UAT testers"],
  ["Third-party costs", "Hosting fees, software licences, payment provider charges, domain names"],
  ["Post-launch services", "Support and maintenance after the warranty period, covered by a separate agreement"],
];

/** Scope vs requirements comparison. */
export const COMPARE_ROWS: string[][] = [
  ["Main purpose", "Agree what the project will and will not deliver, by whom and under what conditions", "Specify exactly what the software must do and the qualities it must have"],
  ["Level of detail", "Summary: usually a few pages", "Detailed: every requirement written as a testable statement"],
  ["Project boundaries", "Central: in scope, out of scope and exclusions", "Assumes the boundaries are already agreed"],
  ["Functional requirements", "High-level capabilities with priorities", "Full requirements with IDs and acceptance criteria"],
  ["Technical specifications", "Only constraints, e.g., required hosting or technology", "Interfaces, data and non-functional targets; design is in a separate technical document"],
  ["Deliverables", "Listed with format, owner and acceptance criteria", "Rarely listed; focuses on system behaviour"],
  ["Typical users", "Sponsors, clients, project managers, delivery leads", "Business analysts, designers, developers, testers"],
  ["When it is used", "Before estimates are finalised and contracts signed; referenced throughout for change control", "During discovery and design; referenced during build and testing"],
];

export const AUDIENCES = [
  { who: "Software development companies", text: "Attach the scope to a proposal or statement of work so the client approves exactly what is being priced." },
  { who: "Project managers", text: "Use the deliverables, milestones and change control sections as the baseline for planning and reporting." },
  { who: "Business analysts", text: "Agree boundaries and priorities first, then expand the requirement summaries into a full SRS." },
  { who: "Startup founders", text: "Decide what the first release includes, and what waits, before asking developers for quotes." },
  { who: "Product owners", text: "Record priorities and acceptance criteria you can hold the delivery team to." },
  { who: "Internal IT teams", text: "Agree scope and responsibilities with business departments before committing people and budget." },
  { who: "Businesses hiring external developers", text: "Compare supplier proposals against one document and make exclusions and your own responsibilities explicit." },
];

export const USE_STEPS = [
  "Download the Word file (or the PDF if you only want to read or print it).",
  "Read “About this template” and review the 13 sections; delete any that do not apply.",
  "Replace the grey placeholders and overwrite or delete the example rows.",
  "Add your project-specific scope items and requirement summaries, linking to your SRS where one exists.",
  "Confirm every deliverable and exclusion with the delivery lead.",
  "Check assumptions, constraints, dependencies and risks, and give each an owner.",
  "Share the draft with the sponsor, product owner, delivery lead and subject matter experts.",
  "Obtain sign-off in section 13 before development begins, then manage changes through section 12.",
];

export const MISTAKES = [
  { mistake: "Vague deliverables", fix: "Name each deliverable, its format and its acceptance criteria. “A working website” is not a deliverable; “ordering portal deployed to production, passing UAT” is." },
  { mistake: "Missing exclusions", fix: "List what people might reasonably expect but will not get, such as mobile apps, data cleansing or support after launch." },
  { mistake: "Unclear acceptance criteria", fix: "Agree what ‘complete’ means, the UAT period and who signs off before work starts." },
  { mistake: "Ignoring third-party integrations", fix: "List every external system with an owner, and confirm access and API terms during discovery." },
  { mistake: "Unrealistic timelines", fix: "Keep dates indicative until estimates are agreed, and show the dependencies, especially those on the client." },
  { mistake: "Missing stakeholder responsibilities", fix: "State what the client must provide and how quickly, such as reviews, data, content and testers." },
  { mistake: "Treating assumptions as confirmed requirements", fix: "Record assumptions separately, with an owner and a status, and confirm them before relying on them." },
  { mistake: "Allowing changes without scope review", fix: "Route every change through change control so its impact on cost and time is assessed and approved." },
];

/** FAQs. Plain text; [anchor](/path) links are rendered by RichText. */
export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is a software project scope document?", a: ["It is a short document that records what a software project will deliver, what it will not, who is responsible for what, how the work will be accepted and how changes will be managed. Stakeholders sign it off before development starts so that cost, timeline and expectations rest on the same agreement."] },
  { q: "Is a project scope document the same as a software requirements document?", a: ["No. The scope document sets the boundaries, deliverables, responsibilities and approval process, and summarises requirements. A software requirements specification describes each requirement in testable detail. They work together; our [SRS template](/resources/templates/software-requirements-specification-template) covers the detailed side."] },
  { q: "What should a software project scope document include?", a: ["At minimum: a summary and background, measurable objectives, in-scope items, deliverables with acceptance criteria, exclusions, stakeholders and responsibilities, indicative milestones, assumptions, constraints, risks, change control and sign-off. A summary of functional and non-functional requirements and a list of integrations are also strongly advised."] },
  { q: "How do I write a scope document for a software development project?", a: ["Start with the business problem and objectives, agree who decides what, then list what is included, delivered and excluded. Add dependencies, milestones, assumptions and risks, agree acceptance criteria and review the draft with every stakeholder before sign-off. The step-by-step section on this page walks through each stage with examples."] },
  { q: "Why are project exclusions important?", a: ["Exclusions make expectations explicit. When something is written down as out of scope, a later request for it is clearly a change, so its cost and time can be assessed and approved rather than absorbed. Without exclusions, assumed features are a common source of disputes and scope creep."] },
  { q: "Who should approve a software project scope document?", a: ["Usually the project sponsor (who owns the budget), the product owner (who owns priorities and acceptance) and the delivery lead or supplier (who commits to delivering it). For larger projects, finance, security or legal representatives may also review it."] },
  { q: "Can a project scope document change after development begins?", a: ["Yes, but only through change control. Each change should be requested in writing, assessed for its impact on scope, cost and time, approved at the right level and recorded in the change log, with the document version updated."] },
  { q: "Is this software project scope template suitable for custom software development?", a: ["Yes. It was written for custom software projects such as web applications, portals, internal business systems, integrations and mobile apps, whether delivered by an in-house team or an external supplier. Delete the sections that do not apply to smaller projects."] },
];

export const RELATED = [
  { label: "Software requirements specification (SRS) template", href: "/resources/templates/software-requirements-specification-template", kind: "Template" },
  { label: "How to write a software requirements specification", href: "/resources/guides/software-requirements-specification-guide", kind: "Guide" },
  { label: "MVP development planning template", href: "/resources/templates/mvp-development-planning-template", kind: "Template" },
  { label: "Software development cost calculator", href: "/resources/free-tools/software-development-cost-calculator", kind: "Free tool" },
  { label: "Custom software vs off-the-shelf software", href: "/resources/guides/custom-software-vs-off-the-shelf-software", kind: "Guide" },
];
