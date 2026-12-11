/*
 * Free Templates: the 14 available templates (Templates & UI Kits pack, 2 Dec 2026).
 *
 * Sources, so nothing here is invented:
 *   • title, seoTitle, description, who, includes, category: pack section 5.
 *   • about, steps, contents: copied from each file's own "About this template" section,
 *     headings or sheets (public/resources/templates/files/<file>).
 *   • File sizes are read from disk at build time (../_lib/files.ts), never hard-coded.
 *
 * Rules (pack sections 4 and 8):
 *   • Only templates whose file exists are listed. UI kits (#11–20) and the other planned
 *     resources are NOT listed or linked as available; the hub says UI kits are coming soon.
 *   • Do not claim Google Sheets support for the workbook formulas until it has been tested
 *     (they were tested in Microsoft Excel 16: 30 of 30 checks).
 *   • Licence wording must match the statement in the files (LICENCE below). Owner to confirm.
 */

export const TEMPLATES_BASE = "/resources/templates";
export const FILES_BASE = `${TEMPLATES_BASE}/files`;

/** Version date printed in every file ("Version 1.0 · December 2026"). */
export const TEMPLATES_UPDATED = "2026-12-02";

/** The statement printed in every file. Shown on the hub (#licence). */
export const LICENCE =
  "Free to use: you may copy, adapt and use this template for any purpose, including commercial projects, without attribution. Provided as is, without warranty. It is general guidance, not legal, financial or professional advice.";

export type TemplateCategory = "software" | "saas" | "ai";
export type TemplateFormat = "docx" | "xlsx" | "md";

export const TEMPLATE_CATEGORIES: { key: TemplateCategory; title: string; text: string }[] = [
  { key: "software", title: "Software Development Templates", text: "Requirements, scope, architecture, API documentation, and test cases with a defect log: the core documents for planning, building and testing software." },
  { key: "saas", title: "SaaS & Startup Templates", text: "MVP planning, product roadmaps, RICE feature prioritisation, user personas and launch checklists for product teams." },
  { key: "ai", title: "AI & Automation Templates", text: "Requirements, agent specifications, RAG architecture planning and evaluation for AI projects." },
];

export const FORMATS: Record<TemplateFormat, { label: string; short: string; mime: string; opensIn: string }> = {
  docx: {
    label: "Microsoft Word (.docx)", short: "Word",
    mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    opensIn: "Microsoft Word, Google Docs, LibreOffice Writer and Apple Pages.",
  },
  xlsx: {
    label: "Microsoft Excel (.xlsx)", short: "Excel",
    mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    opensIn: "Microsoft Excel, Google Sheets and LibreOffice Calc.",
  },
  md: {
    label: "Markdown (.md)", short: "Markdown",
    mime: "text/markdown",
    opensIn: "Any text editor, and it renders on GitHub and GitLab.",
  },
};

export type TemplateLink = { label: string; href: string };

export type Template = {
  slug: string;
  /** H1 and card title. */
  title: string;
  category: TemplateCategory;
  format: TemplateFormat;
  /** File name in public/resources/templates/files/. */
  file: string;
  /** <title> without the " | ClickMasters" suffix the layout adds. */
  seoTitle: string;
  /** Meta description; also the card description. */
  description: string;
  who: string;
  /** Pack summary of what is included. */
  includes: string;
  /** From the file's "About this template". */
  about: string;
  /** From the file's "How to use it". */
  steps: string[];
  /** Preview of the file's structure: Word/Markdown section headings, or Excel sheets. */
  contents: { name: string; text?: string }[];
  /** Related guides and tools (live pages only). */
  related: TemplateLink[];
  /** Optional "what to put in it" block, shown between "What Is Included" and "How to Use It". */
  fill?: { title: string; intro: string; items: { term: string; text: string }[]; outro?: string };
};

export const TEMPLATES: Template[] = [
  // ───────────── Software development ─────────────
  {
    slug: "software-requirements-specification-template",
    title: "Software Requirements Specification (SRS) Template",
    category: "software", format: "docx", file: "software-requirements-specification-template.docx",
    seoTitle: "Free SRS Template (Word)",
    description: "Free software requirements specification template in Word: goals, scope, roles, business rules, requirements with acceptance criteria, NFRs and change log.",
    who: "Business owners, product owners and analysts.",
    includes: "14 sections, 13 tables, worked example rows and a starter set of non-functional requirements.",
    about: "A structured template for describing what a software system must do and the qualities it must have, clearly enough to estimate, build and test it. Suitable for web applications, internal systems, portals and SaaS products.",
    steps: [
      "Complete sections 1 to 3 first: goals, scope and users shape everything else.",
      "Write requirements as clear, testable statements with IDs.",
      "Review the draft with users, developers and testers before approval.",
      "Keep the change log up to date after approval.",
    ],
    contents: [
      { name: "1. Introduction", text: "Purpose and background; goals and success measures" },
      { name: "2. Scope", text: "In scope; out of scope; assumptions and dependencies" },
      { name: "3. Users and roles" }, { name: "4. Business rules" }, { name: "5. Functional requirements" },
      { name: "6. Data requirements" }, { name: "7. Integrations" }, { name: "8. Non-functional requirements" },
      { name: "9. Reporting" }, { name: "10. Constraints" }, { name: "11. Acceptance and testing approach" },
      { name: "12. Open questions" }, { name: "13. Glossary" }, { name: "14. Approval and change log" },
    ],
    related: [
      { label: "How to Write a Software Requirements Specification (guide)", href: "/resources/guides/software-requirements-specification-guide" },
      { label: "Software Requirements Generator (free tool)", href: "/resources/free-tools/software-requirements-generator" },
    ],
  },
  {
    slug: "software-project-scope-document-template",
    title: "Software Project Scope Document Template",
    category: "software", format: "docx", file: "software-project-scope-document-template.docx",
    seoTitle: "Software Project Scope Template (Word)",
    description: "Agree what a software project will and will not deliver: objectives, deliverables, out-of-scope items, responsibilities, risks and change control.",
    who: "Sponsors and delivery leads.",
    includes: "10 sections, including an out-of-scope list, RACI-style roles, a change control checklist and sign-off.",
    about: "A short document that agrees what a software project will and will not deliver, so budget, timeline and expectations rest on the same understanding. Use it before detailed requirements, or as the scope schedule for a proposal.",
    steps: [
      "Complete it with the business sponsor and the delivery lead together.",
      "Keep it to a few pages; detail belongs in the SRS.",
      "Get it approved before estimates are finalised.",
      "Record any scope change through the change process in section 9.",
    ],
    contents: [
      { name: "1. Project summary" }, { name: "2. Objectives" }, { name: "3. Deliverables" }, { name: "4. In scope" },
      { name: "5. Out of scope" }, { name: "6. Stakeholders and responsibilities" }, { name: "7. Milestones (indicative)" },
      { name: "8. Assumptions, constraints and risks" }, { name: "9. Change control" }, { name: "10. Sign-off" },
    ],
    related: [
      { label: "How to Write a Software Requirements Specification (guide)", href: "/resources/guides/software-requirements-specification-guide" },
      { label: "Software Development Cost Calculator (free tool)", href: "/resources/free-tools/software-development-cost-calculator" },
    ],
  },
  {
    slug: "software-architecture-document-template",
    title: "Software Architecture Document Template",
    category: "software", format: "docx", file: "software-architecture-document-template.docx",
    seoTitle: "Software Architecture Document Template",
    description: "Document system context, containers, data, deployment, cross-cutting concerns and architecture decision records in one structured template.",
    who: "Architects and tech leads.",
    includes: "C4-level sections, quality goals, architecture decision records, risks and technical debt.",
    about: "Records the main structure of a system and the reasons behind key technical decisions, so new team members, reviewers and future maintainers understand it. Diagrams follow the levels of the C4 model (context, containers, components), a widely used approach for describing software architecture.",
    steps: [
      "Start with context and constraints, not technology.",
      "Keep diagrams simple and consistent; label every arrow.",
      "Record significant decisions as short decision records (section 9).",
      "Review the document whenever the architecture changes.",
    ],
    contents: [
      { name: "1. Introduction and goals" }, { name: "2. Constraints" }, { name: "3. System context (C4 level 1)" },
      { name: "4. Containers (C4 level 2)" }, { name: "5. Components (C4 level 3)" }, { name: "6. Data architecture" },
      { name: "7. Deployment and infrastructure" }, { name: "8. Cross-cutting concerns" },
      { name: "9. Architecture decision records" }, { name: "10. Risks and technical debt" }, { name: "11. Glossary" },
    ],
    related: [
      { label: "Monolith vs Microservices (guide)", href: "/resources/guides/monolith-vs-microservices" },
      { label: "PostgreSQL Database Design Guide", href: "/resources/guides/postgresql-database-design" },
    ],
  },
  {
    slug: "api-documentation-template",
    title: "API Documentation Template",
    category: "software", format: "md", file: "api-documentation-template.md",
    seoTitle: "Free API Documentation Template (Markdown)",
    description: "A Markdown template for REST API documentation: getting started, authentication, conventions, RFC 9457 errors, rate limits, endpoints, webhooks and changelog.",
    who: "Developers and API product owners.",
    includes: "10 sections with examples, an error table and an endpoint block.",
    about: "A Markdown template for the parts of API documentation that a specification cannot hold: getting started, authentication, errors, limits and change policy. Copy it into your repository (for example docs/api.md) and replace the examples.",
    steps: [
      "Copy it into your repository, for example as docs/api.md.",
      "Replace the example base URL, scopes and endpoints with your own.",
      "If you maintain an OpenAPI description, generate the endpoint reference from it and keep this document for the explanations.",
      "Update the changelog with every release.",
    ],
    contents: [
      { name: "1. Overview" }, { name: "2. Getting started" }, { name: "3. Authentication" }, { name: "4. Conventions" },
      { name: "5. Errors", text: "Problem Details format (RFC 9457)" }, { name: "6. Rate limits" }, { name: "7. Endpoints" },
      { name: "8. Webhooks (if offered)" }, { name: "9. Changelog" }, { name: "10. Support" },
    ],
    related: [
      { label: "REST API Design Guide", href: "/resources/guides/rest-api-design-guide" },
      { label: "API Integration Complexity Checker (free tool)", href: "/resources/free-tools/api-integration-checker" },
    ],
  },
  {
    slug: "test-case-and-defect-log-template",
    title: "Test Case and Defect Log Template",
    category: "software", format: "xlsx", file: "test-case-and-defect-log-template.xlsx",
    seoTitle: "Test Case Template and Bug Log (Excel)",
    description: "Excel workbook for test cases and defects with status dropdowns, colour coding and an automatic summary of pass rates and open defects.",
    who: "Testers, developers and product owners.",
    includes: "A Test cases sheet, a Defects sheet and a Summary sheet with formulas.",
    about: "Plan and record manual tests, track defects and see progress at a glance. The Summary sheet updates automatically from the Test cases and Defects sheets.",
    steps: [
      "Add test cases on the Test cases sheet, one row per case, grouped by feature.",
      "Record the actual result and status each time you run a test.",
      "Log failures on the Defects sheet and reference the test case ID.",
      "Use the Summary sheet in stand-ups and release decisions.",
    ],
    contents: [
      { name: "About", text: "Purpose and how to use the workbook" },
      { name: "Test cases", text: "Test ID, feature, requirement ID, steps, expected and actual result, status (dropdown), tester, date, defect ID" },
      { name: "Defects", text: "Defect ID, steps to reproduce, expected and actual, severity, priority, environment, status (dropdowns), assignee" },
      { name: "Summary", text: "Totals by status, executed %, pass rate, open defects and open critical or high defects, calculated automatically" },
    ],
    related: [
      { label: "How to Write a Software Requirements Specification (guide)", href: "/resources/guides/software-requirements-specification-guide" },
      { label: "How to Publish an App (guide)", href: "/resources/guides/how-to-publish-an-app" },
    ],
  },

  // ───────────── SaaS & startup ─────────────
  {
    slug: "mvp-development-planning-template",
    title: "MVP Development Planning Template",
    category: "saas", format: "docx", file: "mvp-development-planning-template.docx",
    seoTitle: "MVP Planning Template (Word)",
    description: "Plan a minimum viable product: problem, evidence, core journey, feature cut, foundations not to skip, success measures and phases.",
    who: "Founders and product teams.",
    includes: "10 sections, a foundations checklist and success measures.",
    about: "Helps founders and product teams define the smallest product that tests their core idea with real users, decide what to leave out, and agree how success will be measured.",
    steps: [
      "Work through the sections in order; each one narrows the scope.",
      "Be strict in section 5: if a first customer would use the product without a feature, it waits.",
      "Share the completed plan with your development team as the brief for estimates.",
    ],
    contents: [
      { name: "1. The problem" }, { name: "2. Evidence so far" }, { name: "3. Core user journey" }, { name: "4. Feature list" },
      { name: "5. Not in the MVP" }, { name: "6. Foundations not to skip" }, { name: "7. Success measures" },
      { name: "8. Phases" }, { name: "9. Risks and dependencies" }, { name: "10. Decision log" },
    ],
    related: [
      { label: "How to Build a SaaS MVP (guide)", href: "/resources/guides/how-to-build-a-saas-mvp" },
      { label: "Software Development Cost Calculator (free tool)", href: "/resources/free-tools/software-development-cost-calculator" },
    ],
  },
  {
    slug: "product-roadmap-template",
    title: "Product Roadmap Template (Now / Next / Later)",
    category: "saas", format: "xlsx", file: "product-roadmap-template.xlsx",
    seoTitle: "Product Roadmap Template (Excel)",
    description: "An outcome-based Now / Next / Later roadmap template with themes, success measures, confidence and status, plus an automatic summary.",
    who: "Product managers and founders.",
    includes: "A Roadmap sheet with dropdowns and example items, and a Summary sheet.",
    about: "An outcome-focused roadmap that communicates priorities without committing to dates you cannot yet support. Each item links to the problem it solves and how success will be measured.",
    steps: [
      "List outcomes and initiatives on the Roadmap sheet.",
      "Place each item in Now, Next or Later; only Now items need detailed scope.",
      "Review monthly and move items as you learn.",
      "Share the Summary view with stakeholders.",
    ],
    contents: [
      { name: "About", text: "Purpose and how to use the workbook" },
      { name: "Roadmap", text: "ID, horizon (Now / Next / Later), theme, outcome, initiative, success measure, owner, confidence, dependencies, status" },
      { name: "Summary", text: "Items by horizon, counted automatically" },
    ],
    related: [
      { label: "How to Build a SaaS MVP (guide)", href: "/resources/guides/how-to-build-a-saas-mvp" },
      { label: "SaaS MRR & ARR Calculator (free tool)", href: "/resources/free-tools/mrr-arr-calculator" },
    ],
  },
  {
    slug: "feature-prioritisation-rice-template",
    title: "Feature Prioritisation Template (RICE)",
    category: "saas", format: "xlsx", file: "feature-prioritisation-rice-template.xlsx",
    seoTitle: "RICE Prioritisation Template (Excel)",
    description: "Score features with Reach × Impact × Confidence ÷ Effort. Scores and ranks calculate automatically, with guards against invalid effort.",
    who: "Product managers.",
    includes: "A Prioritisation sheet with RICE formulas, ranking, dropdowns and example rows.",
    about: "Scores features with the RICE method: Reach × Impact × Confidence ÷ Effort. The score updates automatically and helps compare very different ideas consistently. Use it to inform decisions, not replace judgement.",
    steps: [
      "Reach: number of users or customers affected in a set period (e.g. per quarter).",
      "Impact: 3 = massive, 2 = high, 1 = medium, 0.5 = low, 0.25 = minimal.",
      "Confidence: 100%, 80% or 50% depending on the evidence behind your estimates.",
      "Effort: person-weeks (or person-months) of work across all roles; must be greater than 0.",
      "Sort by the RICE score, then sense-check the order with your team.",
    ],
    contents: [
      { name: "About", text: "The RICE method and how to score each factor" },
      { name: "Prioritisation", text: "ID, feature, problem it solves, reach, impact, confidence, effort, RICE score and rank (calculated), decision, notes; 200 rows" },
    ],
    related: [
      { label: "How to Build a SaaS MVP (guide)", href: "/resources/guides/how-to-build-a-saas-mvp" },
      { label: "SaaS Pricing Calculator (free tool)", href: "/resources/free-tools/saas-pricing-calculator" },
    ],
  },
  {
    slug: "user-persona-template",
    title: "User Persona Template",
    category: "saas", format: "docx", file: "user-persona-template.docx",
    seoTitle: "User Persona Template (Word)",
    description: "A research-based user persona template covering goals, tasks, frustrations, needs, evidence and accessibility context.",
    who: "Product, UX and marketing teams.",
    includes: "8 sections, including an evidence table.",
    about: "A one-page profile of a type of user, based on research rather than assumptions, to keep product and design decisions focused on real needs. Create one persona per significantly different user group.",
    steps: [
      "Base each persona on interviews or data; note the evidence in section 6.",
      "Focus on goals, tasks and frustrations relevant to your product, not demographics.",
      "Keep personas visible to the team and revisit them as you learn.",
    ],
    contents: [
      { name: "1. Summary" }, { name: "2. Goals" }, { name: "3. Key tasks" }, { name: "4. Frustrations and pain points" },
      { name: "5. Needs from the product" }, { name: "6. Evidence" }, { name: "7. Accessibility and context considerations" },
      { name: "8. Quote" },
    ],
    // Final 22-page SEO task (Dec 2026). "has a section for each" became "has a place for
    // each": tools and devices are columns in the Key tasks table, not a separate section.
    fill: {
      title: "What to Put in a User Persona",
      intro: "A useful persona is short and based on evidence. The persona template in Word format has a place for each of the following.",
      items: [
        { term: "Role and context:", text: "who the person is at work and the setting they use the product in." },
        { term: "Goals:", text: "what they are trying to get done, in their own words." },
        { term: "Tasks:", text: "the specific jobs they would use the product for." },
        { term: "Frustrations:", text: "what slows them down or makes them give up today." },
        { term: "Tools:", text: "the software and devices they already rely on." },
        { term: "Evidence:", text: "the interviews, support tickets or analytics each statement comes from." },
      ],
      outro: "Because it is a .docx file, the template can be edited in Word, Google Docs or Pages.",
    },
    related: [
      { label: "How to Build a SaaS MVP (guide)", href: "/resources/guides/how-to-build-a-saas-mvp" },
    ],
  },
  {
    slug: "product-launch-checklist",
    title: "Product Launch Checklist",
    category: "saas", format: "xlsx", file: "product-launch-checklist.xlsx",
    seoTitle: "Product Launch Checklist (Excel)",
    description: "A 27-item launch checklist across product, technical, security, legal, mobile, support and communication, with automatic progress.",
    who: "Product and delivery teams.",
    includes: "A 27-item checklist with owners and status, and a Progress sheet.",
    about: "A practical launch checklist for web, SaaS and mobile products, covering product readiness, technical, security, legal, support and communication. Progress updates automatically.",
    steps: [
      "Assign an owner to each item and remove items that do not apply.",
      "Set Status to Done, In progress, Not started or N/A.",
      "Review the Progress figure at each launch meeting.",
      "Keep the checklist for the next release; most items repeat.",
    ],
    contents: [
      { name: "About", text: "Purpose and how to use the workbook" },
      { name: "Checklist", text: "27 items across product, technical, security, legal and data protection, mobile apps (if applicable), support and communication with owner, due date, status (dropdown) and notes" },
      { name: "Progress", text: "Applicable items (excluding N/A), done and progress %, calculated automatically" },
    ],
    related: [
      { label: "How to Publish an App (guide)", href: "/resources/guides/how-to-publish-an-app" },
      { label: "How to Build a SaaS MVP (guide)", href: "/resources/guides/how-to-build-a-saas-mvp" },
    ],
  },

  // ───────────── AI & automation ─────────────
  {
    slug: "ai-project-requirements-template",
    title: "AI Project Requirements Template",
    category: "ai", format: "docx", file: "ai-project-requirements-template.docx",
    seoTitle: "AI Project Requirements Template (Word)",
    description: "Define an AI project properly: problem and baseline, data, evaluation metrics, human oversight, risks, UK GDPR checklist and pilot plan.",
    who: "Business owners and AI project leads.",
    includes: "11 sections, including evaluation and risk tables.",
    about: "Captures what an AI project must achieve and the conditions it must meet, including data, evaluation, human oversight and data protection. Suitable for generative AI, retrieval (RAG), classification, extraction and prediction projects.",
    steps: [
      "Start with the business problem and baseline; avoid naming a solution too early.",
      "Define how quality will be evaluated before building anything.",
      "Involve your data protection lead early if personal data is involved.",
      "Revisit the document after the pilot with measured results.",
    ],
    contents: [
      { name: "1. Business problem and goals" }, { name: "2. Proposed AI capability" }, { name: "3. Why AI?" },
      { name: "4. Data requirements" }, { name: "5. Evaluation and acceptance" }, { name: "6. Human oversight" },
      { name: "7. Risks and safeguards" }, { name: "8. Data protection and governance" }, { name: "9. Integration requirements" },
      { name: "10. Pilot plan" }, { name: "11. Running costs and support" },
    ],
    related: [
      { label: "How to Prepare Your Business for AI Adoption (guide)", href: "/resources/guides/how-to-prepare-for-ai-adoption" },
      { label: "AI Readiness Assessment (free tool)", href: "/resources/free-tools/ai-readiness-assessment" },
      { label: "AI ROI Calculator (free tool)", href: "/resources/free-tools/ai-roi-calculator" },
    ],
  },
  {
    slug: "ai-agent-specification-template",
    title: "AI Agent Specification Template",
    category: "ai", format: "docx", file: "ai-agent-specification-template.docx",
    seoTitle: "AI Agent Specification Template",
    description: "Specify an AI agent's tools, permissions, autonomy level, escalation, audit logging and test scenarios, including prompt injection.",
    who: "Technical leads and product owners.",
    includes: "9 sections, a tool permissions table and evaluation scenarios.",
    about: "Specifies an AI agent that plans and carries out multi-step tasks using tools, with the permissions, limits, approvals and evaluation needed to run it safely.",
    steps: [
      "Describe the task and its boundaries before listing tools.",
      "Give each tool the least access it needs; make write actions require approval at first.",
      "Define test scenarios, including failures and adversarial inputs.",
      "Start in a supervised mode and widen autonomy only on evidence.",
    ],
    contents: [
      { name: "1. Purpose" }, { name: "2. Boundaries" }, { name: "3. Tools" }, { name: "4. Autonomy level" },
      { name: "5. Context and memory" }, { name: "6. Escalation and hand-over" }, { name: "7. Logging and audit" },
      { name: "8. Evaluation scenarios" }, { name: "9. Monitoring after launch" },
    ],
    related: [
      { label: "How to Build a RAG Application (guide)", href: "/resources/guides/how-to-build-a-rag-application" },
      { label: "How to Prepare Your Business for AI Adoption (guide)", href: "/resources/guides/how-to-prepare-for-ai-adoption" },
    ],
  },
  {
    slug: "rag-application-architecture-planning-template",
    title: "RAG Application Architecture Planning Template",
    category: "ai", format: "docx", file: "rag-application-architecture-planning-template.docx",
    seoTitle: "RAG Architecture Planning Template",
    description: "Plan a RAG application: content sources, permissions, ingestion and query pipelines, evaluation, security and operations.",
    who: "Developers and architects.",
    includes: "9 sections covering both the ingestion and the query pipeline.",
    about: "Plans a retrieval-augmented generation (RAG) application: which content it uses, how documents are processed and permissioned, how answers are generated and how quality is evaluated.",
    steps: [
      "Complete the content and permissions sections first; they drive most design choices.",
      "Choose chunking and retrieval settings by testing against your evaluation questions.",
      "Record decisions so they can be revisited when models or content change.",
    ],
    contents: [
      { name: "1. Use case" }, { name: "2. Content sources" }, { name: "3. Permissions model" }, { name: "4. Ingestion pipeline" },
      { name: "5. Query pipeline" }, { name: "6. Evaluation plan" }, { name: "7. Security" }, { name: "8. Operations" },
      { name: "9. Decisions and open questions" },
    ],
    related: [
      { label: "How to Build a RAG Application (guide)", href: "/resources/guides/how-to-build-a-rag-application" },
    ],
  },
  {
    slug: "ai-project-evaluation-checklist",
    title: "AI Project Evaluation Checklist and Test Set",
    category: "ai", format: "xlsx", file: "ai-project-evaluation-checklist.xlsx",
    seoTitle: "AI Evaluation Checklist and Test Set (Excel)",
    description: "Check AI readiness for pilot or launch and record a test set with expected outcomes and automatic pass rates per run.",
    who: "AI project leads and testers.",
    includes: "A 20-check Checklist sheet, a Test set sheet and a Results sheet.",
    about: "Helps you check whether an AI system is good enough to pilot or launch: a readiness checklist, plus a test set for recording expected and actual results so quality can be measured and re-measured after every change.",
    steps: [
      "Complete the Checklist sheet before a pilot and again before launch.",
      "Build a test set of real examples with expected outcomes, including cases that should be refused or escalated.",
      "Record results for each run (model, prompt or data change) and compare pass rates.",
      "Keep the test set growing with real failures found in use.",
    ],
    contents: [
      { name: "About", text: "Purpose and how to use the workbook" },
      { name: "Checklist", text: "20 checks across problem and success, data, quality, safety and security, human oversight and operations with status (dropdown) and evidence" },
      { name: "Test set", text: "Case ID, input, expected outcome, whether it should be refused or escalated, and actual result and pass/fail for two runs" },
      { name: "Results", text: "Number of cases and pass rate for each run, calculated automatically" },
    ],
    related: [
      { label: "How to Build a RAG Application (guide)", href: "/resources/guides/how-to-build-a-rag-application" },
      { label: "AI Readiness Assessment (free tool)", href: "/resources/free-tools/ai-readiness-assessment" },
    ],
  },
];

/** Pack section 3: chosen for breadth of usefulness. */
export const FEATURED_TEMPLATES = [
  "software-requirements-specification-template",
  "test-case-and-defect-log-template",
  "feature-prioritisation-rice-template",
  "ai-project-requirements-template",
];

export const templatePath = (t: { slug: string }) => `${TEMPLATES_BASE}/${t.slug}`;
export const fileHref = (t: { file: string }) => `${FILES_BASE}/${t.file}`;
export const findTemplate = (slug: string) => TEMPLATES.find((t) => t.slug === slug);
