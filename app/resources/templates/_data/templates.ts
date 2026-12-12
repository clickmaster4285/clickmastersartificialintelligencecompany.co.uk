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
    // Version 2.0 (US edition, 12 Dec 2026): rewritten in full; 19 sections + appendices A and B.
    includes: "19 sections, a traceability matrix, 12 starter non-functional requirements and a fully worked example.",
    about: "A structured template for describing what a software system must do and the qualities it must have, clearly enough to estimate, design, build, test and accept it. Suitable for web applications, mobile apps, internal systems, portals and SaaS products.",
    steps: [
      "Complete the cover page and sections 1 to 4 first: goals, scope, stakeholders and users shape everything else.",
      "Write requirements as clear, testable statements with IDs, priorities and acceptance criteria.",
      "Review the draft with users, developers and testers before approval.",
      "Keep the revision history and change log up to date after approval.",
    ],
    contents: [
      { name: "1. Introduction", text: "Purpose; background; goals and success measures; references" },
      { name: "2. Scope", text: "In scope; out of scope; release phases" },
      { name: "3. Stakeholders" }, { name: "4. Users and roles" }, { name: "5. Product overview" },
      { name: "6. Business rules" }, { name: "7. Functional requirements" }, { name: "8. Non-functional requirements" },
      { name: "9. External interface requirements" }, { name: "10. Data requirements" }, { name: "11. Reporting and analytics" },
      { name: "12. Constraints" }, { name: "13. Assumptions and dependencies" }, { name: "14. Risks" },
      { name: "15. Acceptance criteria and testing approach" }, { name: "16. Traceability matrix" },
      { name: "17. Open questions" }, { name: "18. Glossary" }, { name: "19. Approval and change control" },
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
    // Version 2.0 (UK edition, 12 Dec 2026): rewritten in full; 13 sections + appendices A and B.
    includes: "13 sections, including requirement summaries, a RACI matrix, exclusions, change control, a worked example and a review checklist.",
    about: "Agrees what a software project will and will not deliver, who is responsible for what and how the work will be accepted, so budget, timeline and expectations rest on the same understanding. Use it before estimates are finalised, or as the scope schedule for a proposal or statement of work.",
    steps: [
      "Complete sections 1 to 4 with the project sponsor: summary, background, objectives and responsibilities.",
      "Agree scope of work, deliverables and exclusions with the delivery lead; keep requirement detail in the SRS.",
      "Get it approved in section 13 before development begins.",
      "Record any scope change through the change control process in section 12.",
    ],
    contents: [
      { name: "1. Project summary" }, { name: "2. Background and business problem" }, { name: "3. Objectives and success criteria" },
      { name: "4. Stakeholders, roles and responsibilities" }, { name: "5. Scope of work" }, { name: "6. Deliverables" },
      { name: "7. Out of scope and exclusions" }, { name: "8. Milestones and timeline" }, { name: "9. Assumptions and constraints" },
      { name: "10. Risks" }, { name: "11. Acceptance criteria" }, { name: "12. Change control" }, { name: "13. Approval and sign-off" },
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
    // Version 2.0 (UK edition, 12 Dec 2026): rewritten in full; 19 sections + appendices A to C.
    includes: "19 sections with C4 views, data, integration, deployment and security architecture, resilience targets, an ADR log, a worked example and a review checklist.",
    about: "Records the structure of a software system and the reasons behind its key technical decisions, so developers, reviewers, operations staff and future maintainers share the same understanding. Diagrams follow the C4 model (context, containers, components) and the structure draws on arc42.",
    steps: [
      "Start with purpose, quality goals, stakeholders and constraints, not technology.",
      "Draw the context and container views; add component views only for complex containers.",
      "Record significant decisions as architecture decision records (section 16) as you make them.",
      "Review the document whenever the architecture changes.",
    ],
    contents: [
      { name: "1. Introduction and goals" }, { name: "2. Stakeholders and concerns" }, { name: "3. Significant requirements" },
      { name: "4. Constraints and assumptions" }, { name: "5. System context (C4 level 1)" }, { name: "6. Containers (C4 level 2)" },
      { name: "7. Components (C4 level 3)" }, { name: "8. Runtime view" }, { name: "9. Data architecture" },
      { name: "10. Integration and API architecture" }, { name: "11. Deployment and infrastructure" }, { name: "12. Security architecture" },
      { name: "13. Performance, scalability and resilience" }, { name: "14. Cross-cutting concepts" }, { name: "15. Technology stack" },
      { name: "16. Architecture decision records" }, { name: "17. Risks and technical debt" }, { name: "18. Glossary" },
      { name: "19. Review and approval" },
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
    description: "A Markdown template for REST API documentation: environments, authentication, conventions, RFC 9457 errors, rate limits, endpoints, webhooks, workflows and versioning.",
    who: "Developers and API product owners.",
    includes: "15 sections, five worked endpoints with valid JSON, a status code table, webhooks, workflows and a review checklist.",
    about: "A Markdown template for the parts of API documentation that a specification cannot hold: getting started, authentication, errors, limits and change policy. Copy it into your repository (for example docs/api.md) and replace the examples.",
    steps: [
      "Copy it into your repository, for example as docs/api.md.",
      "Replace the example base URL, scopes and endpoints with your own.",
      "If you maintain an OpenAPI description, generate the endpoint reference from it and keep this document for the explanations.",
      "Update the changelog with every release.",
    ],
    // Version 2.0 (12 Dec 2026): file rewritten in full; keep in step with the .md.
    contents: [
      { name: "1. Overview" }, { name: "2. Environments and base URLs" }, { name: "3. Getting started" },
      { name: "4. Authentication and authorisation", text: "Method, token example, lifetime, scopes, credential handling" },
      { name: "5. Request conventions", text: "Headers, methods, parameters, pagination, filtering, idempotency" },
      { name: "6. Response conventions" }, { name: "7. Errors and status codes", text: "Problem Details format (RFC 9457)" },
      { name: "8. Rate limits" }, { name: "9. Endpoints", text: "Five worked endpoints plus a blank block" },
      { name: "10. Webhooks" }, { name: "11. Example workflows" }, { name: "12. Security considerations" },
      { name: "13. Versioning, deprecation and changelog" }, { name: "14. Glossary" }, { name: "15. Support" },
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
    description: "Excel workbook for test cases, an execution log and defects, with status, severity and priority dropdowns, colour coding and an automatic summary.",
    who: "Testers, QA engineers, developers and product owners.",
    includes: "Six sheets: About, Test cases, Execution log, Defects, Summary (formulas) and Definitions, with worked examples.",
    about: "Plan and record manual and automated test results, keep a run-by-run execution history, track defects to a verified fix and see progress at a glance. The Summary sheet updates automatically.",
    steps: [
      "Agree the status, severity and priority definitions, then delete the example rows.",
      "Add test cases on the Test cases sheet, one scenario per row, with steps and expected results.",
      "Record each run on the Execution log and update the latest status; log failures on the Defects sheet with the test ID.",
      "Retest fixes before closing defects, and use the Summary sheet in stand-ups and release decisions.",
    ],
    // Version 2.0 (12 Dec 2026): workbook rewritten in full; keep in step with the .xlsx.
    contents: [
      { name: "About", text: "Purpose, what each sheet does, workflow and tips" },
      { name: "Test cases", text: "Test ID, module, requirement ID, scenario, type, approach, priority, preconditions, test data, steps, expected and actual result, status, build, environment, tester, date, defect IDs, evidence, notes" },
      { name: "Execution log", text: "One row per run: test ID, cycle, build, environment, result, observations, defect IDs, evidence" },
      { name: "Defects", text: "Defect ID, summary, steps to reproduce, expected and actual, severity, priority, status, environment, evidence, assignee, fixed in build, retested by, resolution" },
      { name: "Summary", text: "Tests by status, executed %, pass rate, open defects by severity and priority, release checks, calculated automatically" },
      { name: "Definitions", text: "Meanings of every status, severity and priority value" },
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
    description: "Plan a minimum viable product: problem, hypotheses, core journey, MoSCoW feature prioritisation, scope, requirements, milestones, success measures and launch.",
    who: "Founders, product managers and development teams.",
    includes: "19 sections, a foundations checklist, success measures with decision rules and a worked example.",
    about: "Helps founders and product teams define the smallest product that tests their riskiest assumptions with real users, decide what to leave out, brief developers for an estimate and agree how success will be measured.",
    steps: [
      "Work through the sections in order; each one narrows the scope.",
      "Be strict in section 7: if a first customer could get the main value without a feature, it waits.",
      "Share the completed plan with your development team as the brief for estimates.",
      "After launch, review measures against targets and record the decision.",
    ],
    // Version 2.0 (12 Dec 2026): file rewritten in full; keep in step with the .docx.
    contents: [
      { name: "1. Product overview" }, { name: "2. Problem statement" }, { name: "3. Business objectives and MVP hypotheses" },
      { name: "4. Target users and personas" }, { name: "5. User needs and core user journey" },
      { name: "6. MVP goals and success measures" }, { name: "7. Feature list and prioritisation", text: "MoSCoW, value and effort" },
      { name: "8. Not in the MVP", text: "With change control" }, { name: "9. Functional requirements and acceptance criteria" },
      { name: "10. Non-functional requirements" }, { name: "11. Foundations not to skip" }, { name: "12. Technical considerations" },
      { name: "13. Roadmap, milestones and timeline" }, { name: "14. Budget and estimate inputs" },
      { name: "15. Risks, assumptions and dependencies" }, { name: "16. Testing, launch and validation plan" },
      { name: "17. After the MVP: next iteration" }, { name: "18. Decision log" }, { name: "19. Review and approval" },
      { name: "Appendices", text: "A. Worked example (TrimTime); B. MVP planning checklist" },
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
    description: "An outcome-based Now / Next / Later roadmap workbook with strategy, themes, a quarterly timeline, releases, milestones, a change log and an automatic summary.",
    who: "Product managers, product owners and founders.",
    includes: "Nine sheets: About, Roadmap, Timeline, Strategy, Releases, Milestones, Change log, Summary and Definitions.",
    about: "An outcome-focused roadmap that communicates direction and priorities without committing to dates you cannot yet support. Each item links to an objective, a theme and a success measure; the timeline, release view and summary build from the same data.",
    steps: [
      "Complete the Strategy sheet: vision, objectives with measures, and themes.",
      "List initiatives on the Roadmap sheet and place each in Now, Next or Later; only Now items need detailed scope.",
      "Add target quarters and releases where you are confident; the Timeline sheet updates automatically.",
      "Review regularly, record changes in the Change log and share the Summary and Timeline with stakeholders.",
    ],
    // Version 2.0 (12 Dec 2026): workbook rewritten in full; keep in step with the .xlsx.
    contents: [
      { name: "About", text: "Purpose, sheets, how to use it and good practice" },
      { name: "Roadmap", text: "ID, horizon, theme, objective, outcome, initiative, scope notes, segment, success measure, target, priority, effort, confidence, owner, target quarter and release, dependencies, status" },
      { name: "Timeline", text: "Quarter-by-quarter view built from the Roadmap sheet" },
      { name: "Strategy", text: "Vision, target customers, objectives with measures, themes" },
      { name: "Releases", text: "Release, target date, status, items included, goal, communication" },
      { name: "Milestones", text: "Key dates with owner, status and linked items" },
      { name: "Change log", text: "What changed, why, who decided and who was told" },
      { name: "Summary", text: "Items by horizon, confidence, status and theme, plus health checks, calculated automatically" },
      { name: "Definitions", text: "Meanings of horizons, statuses, confidence, priority and effort" },
    ],
    related: [
      { label: "How to Build a SaaS MVP (guide)", href: "/resources/guides/how-to-build-a-saas-mvp" },
      { label: "SaaS MRR & ARR Calculator (free tool)", href: "/resources/free-tools/mrr-arr-calculator" },
    ],
  },
  {
    slug: "feature-prioritisation-rice-template",
    // Version 2.0 (12 Dec 2026): six-sheet workbook; dedicated page at ../feature-prioritisation-rice-template.
    title: "Feature Prioritisation Template (RICE)",
    category: "saas", format: "xlsx", file: "feature-prioritisation-rice-template.xlsx",
    seoTitle: "RICE Prioritisation Template | Score Product Features",
    description: "Score features by reach, impact, confidence and effort. RICE scores and ranks calculate automatically, with a top 10 summary and a decision log.",
    who: "Product managers, product owners, founders and development teams.",
    includes: "Six sheets: About, Scoring (RICE formulas, ranking, assumptions, dropdowns, 8 example features), Settings, Summary, Scales and Decision log.",
    about: "Scores feature ideas with the RICE method: Reach × Impact × Confidence ÷ Effort. Each estimate has a column for the assumption behind it; the score, rank and top 10 summary update automatically. Use it to inform decisions, not replace judgement.",
    steps: [
      "Set the reach period and effort unit on the Settings sheet.",
      "List feature ideas and the problem each solves on the Scoring sheet.",
      "Estimate reach, impact (3 to 0.25), confidence (100%, 80% or 50%) and effort, with the assumption behind each.",
      "Review the calculated scores and ranks, and flag must-do items.",
      "Record each decision and its reason, and log the review.",
    ],
    contents: [
      { name: "About", text: "The RICE formula, how to use the workbook and good practice" },
      { name: "Scoring", text: "Feature, problem, source, theme, reach, impact, confidence and effort with assumptions, RICE score and rank (calculated), must-do flag, dependencies, decision and reason; 200 rows" },
      { name: "Settings", text: "Reach period, reach unit and effort unit, used in the column headings" },
      { name: "Summary", text: "Top 10 by score, decision counts and data checks (calculated)" },
      { name: "Scales", text: "Impact and confidence scales, reach and effort guidance" },
      { name: "Decision log", text: "Decisions and reasons from each prioritisation review" },
    ],
    related: [
      { label: "How to Build a SaaS MVP (guide)", href: "/resources/guides/how-to-build-a-saas-mvp" },
      { label: "SaaS Pricing Calculator (free tool)", href: "/resources/free-tools/saas-pricing-calculator" },
    ],
  },
  {
    slug: "user-persona-template",
    // Version 2.0 (12 Dec 2026): 16 sections in three parts + two appendices, Word + PDF;
    // dedicated page at ../user-persona-template.
    title: "User Persona Template",
    category: "saas", format: "docx", file: "user-persona-template.docx",
    seoTitle: "User Persona Template | Understand Your Target Users",
    description: "A research-based user persona template: goals, tasks, behaviours, frustrations, needs and evidence, with assumptions to validate and a worked example.",
    who: "Product, UX, research, development and marketing teams.",
    includes: "16 sections in three parts (research foundation, persona profile, using and maintaining), a worked example and a quality checklist.",
    about: "A profile of a key user group, based on research rather than assumptions, to keep product and design decisions focused on real needs. Record the evidence behind each point, list assumptions to validate, and copy the profile for each significantly different user group.",
    steps: [
      "Set the purpose and record your research sources with IDs (sections 1–2).",
      "Group users by goals and behaviour, not demographics (section 3).",
      "Complete a profile for each persona, citing evidence and listing assumptions (sections 4–13).",
      "Note product implications and the buyer, if different (sections 14–15).",
      "Review and update the persona as you learn (section 16).",
    ],
    contents: [
      { name: "Part A. Research foundation", text: "1. Purpose and scope; 2. Research sources; 3. User groups" },
      { name: "Part B. Persona profile", text: "4. Summary; 5. Background and context; 6. Goals; 7. Key tasks; 8. Behaviours and technology; 9. Frustrations; 10. Needs; 11. Accessibility and context; 12. Quotes; 13. Assumptions to validate" },
      { name: "Part C. Using and maintaining", text: "14. Product implications; 15. Buyer and stakeholders; 16. Validation and review log" },
      { name: "Appendices", text: "A. Example persona; B. Quality checklist" },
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
    // Version 2.0 (12 Dec 2026): seven sheets, 64 tasks; dedicated page at ../product-launch-checklist.
    title: "Product Launch Checklist",
    category: "saas", format: "xlsx", file: "product-launch-checklist.xlsx",
    seoTitle: "Product Launch Checklist | Pre-Launch to Post-Launch",
    description: "A 64-task launch checklist across pre-launch, launch day and post-launch, with owners, calculated due dates, launch blockers and automatic readiness.",
    who: "Product, delivery, marketing and support teams.",
    includes: "Seven sheets: About, Checklist (64 tasks), Readiness, Settings, Go-No-go, Launch log and Post-launch review.",
    about: "A practical launch checklist for web, SaaS and mobile products. It covers pre-launch readiness, launch day and post-launch review, with owners, due dates calculated from the launch date, critical items and readiness figures that update automatically.",
    steps: [
      "Enter the launch date and details on the Settings sheet.",
      "Set tasks that do not apply to N/A and add your own; assign an owner to each.",
      "Update Status as work moves, and record evidence when a task is done.",
      "Review the Readiness sheet at each launch meeting; resolve or accept open critical items.",
      "Record the go / no-go decision, log launch-day issues and complete the post-launch review.",
    ],
    contents: [
      { name: "About", text: "Purpose, sheets and how to use the workbook" },
      { name: "Checklist", text: "64 tasks in three phases and ten areas, with done-when description, critical flag, owner, days from launch, calculated due date, status (dropdown), Blocker / Overdue flag, evidence and notes" },
      { name: "Readiness", text: "Progress, open critical, blocked and overdue items by phase and area, and a readiness indicator (calculated)" },
      { name: "Settings", text: "Product, release, release type, launch date and launch lead" },
      { name: "Go-No-go", text: "Approver decisions, conditions and accepted risks" },
      { name: "Launch log", text: "Issues, severity, owner, action and status" },
      { name: "Post-launch review", text: "Success measures at day 1, week 1 and month 1, and lessons learned" },
    ],
    related: [
      { label: "How to Publish an App (guide)", href: "/resources/guides/how-to-publish-an-app" },
      { label: "How to Build a SaaS MVP (guide)", href: "/resources/guides/how-to-build-a-saas-mvp" },
    ],
  },

  // ───────────── AI & automation ─────────────
  {
    slug: "ai-project-requirements-template",
    // Version 2.0 (12 Dec 2026): 19 sections in four parts + two appendices, Word + PDF;
    // dedicated page at ../ai-project-requirements-template.
    title: "AI Project Requirements Template",
    category: "ai", format: "docx", file: "ai-project-requirements-template.docx",
    seoTitle: "AI Project Requirements Template | Plan AI Projects",
    description: "Define an AI project properly: problem and baseline, functional and non-functional requirements, data, model, integrations, evaluation, oversight and sign-off.",
    who: "Business owners, product owners, analysts and AI project teams.",
    includes: "19 sections in four parts, requirement ID tables, evaluation and risk tables, a worked example and a quality checklist.",
    about: "Captures what an AI project must achieve and the conditions it must meet: business objectives, functional and non-functional requirements, data, model, integrations, human oversight, governance, evaluation and approval. Suitable for generative AI, retrieval (RAG), classification, extraction, prediction and agent projects.",
    steps: [
      "Start with the business problem and baseline; avoid naming a solution too early.",
      "Check data availability and quality before committing to the approach.",
      "Give every requirement an ID, a priority and a way to test it.",
      "Agree evaluation metrics, thresholds and a test set before building.",
      "Involve your data protection lead early if personal data is involved, and revisit the document after the pilot.",
    ],
    contents: [
      { name: "Part A. Business context", text: "1. Problem and objectives; 2. Stakeholders and users; 3. Current workflow and why AI; 4. Scope, assumptions and constraints" },
      { name: "Part B. Requirements", text: "5. Functional; 6. AI capability and model; 7. Data; 8. Integrations; 9. Non-functional; 10. Human oversight" },
      { name: "Part C. Risk, governance and acceptance", text: "11. Security, privacy and governance; 12. Risks and safeguards; 13. Evaluation and acceptance; 14. Testing plan; 15. Pilot plan; 16. Operations and running costs" },
      { name: "Part D. Questions and approval", text: "17. Open questions; 18. Approval and sign-off; 19. Change log" },
      { name: "Appendices", text: "A. Worked example; B. Requirements quality checklist" },
    ],
    related: [
      { label: "How to Prepare Your Business for AI Adoption (guide)", href: "/resources/guides/how-to-prepare-for-ai-adoption" },
      { label: "AI Readiness Assessment (free tool)", href: "/resources/free-tools/ai-readiness-assessment" },
      { label: "AI ROI Calculator (free tool)", href: "/resources/free-tools/ai-roi-calculator" },
    ],
  },
  {
    slug: "ai-agent-specification-template",
    // Version 2.0 (12 Dec 2026): 17 sections in four parts + two appendices, Word + PDF;
    // dedicated page at ../ai-agent-specification-template.
    title: "AI Agent Specification Template",
    category: "ai", format: "docx", file: "ai-agent-specification-template.docx",
    seoTitle: "AI Agent Specification Template | Agent Behaviour",
    description: "Specify an AI agent's responsibilities, behaviour, tools and permissions, autonomy level, workflow, guardrails, escalation, logging and test scenarios.",
    who: "Product owners, AI engineers and technical leads.",
    includes: "17 sections in four parts, a per-tool permissions table, ten evaluation scenarios, a worked example and a checklist.",
    about: "Specifies one AI agent that carries out multi-step tasks using tools: its purpose, behaviour, inputs and outputs, tools and permissions, autonomy, memory, workflow, guardrails, approvals, failure handling, security, logging, evaluation and rollout.",
    steps: [
      "Describe the task, definition of done and out-of-scope work before listing tools.",
      "Give each tool the least access it needs; make write actions require approval at first.",
      "Define workflow, failure handling and escalation for each situation.",
      "Define test scenarios, including failures and adversarial inputs such as prompt injection.",
      "Start in a supervised mode and widen autonomy only on evidence.",
    ],
    contents: [
      { name: "Part A. Agent definition", text: "1. Overview; 2. Goals and responsibilities; 3. Instructions and behaviour; 4. Inputs and outputs" },
      { name: "Part B. Tools, autonomy and context", text: "5. Tools and integrations; 6. Autonomy level; 7. Memory and context" },
      { name: "Part C. Workflow and controls", text: "8. Workflow and decision logic; 9. Guardrails; 10. Human approval and escalation; 11. Error and failure handling; 12. Security and data access; 13. Logging and audit" },
      { name: "Part D. Evaluation, rollout and approval", text: "14. Evaluation scenarios; 15. Metrics; 16. Rollout and monitoring; 17. Approval and change log" },
      { name: "Appendices", text: "A. Worked example; B. Specification checklist" },
    ],
    related: [
      { label: "How to Build a RAG Application (guide)", href: "/resources/guides/how-to-build-a-rag-application" },
      { label: "How to Prepare Your Business for AI Adoption (guide)", href: "/resources/guides/how-to-prepare-for-ai-adoption" },
    ],
  },
  {
    slug: "rag-application-architecture-planning-template",
    // Version 2.0 (12 Dec 2026): 16 sections in four parts + two appendices, Word + PDF;
    // dedicated page at ../rag-application-architecture-planning-template.
    title: "RAG Application Architecture Planning Template",
    category: "ai", format: "docx", file: "rag-application-architecture-planning-template.docx",
    seoTitle: "RAG Application Architecture Planning Template",
    description: "Plan a RAG application: sources and permissions, ingestion, chunking, embeddings, vector storage, retrieval, model integration, security, deployment and evaluation.",
    who: "Developers, architects and AI engineers.",
    includes: "16 sections in four parts with decision tables, an evaluation plan, a worked example and a checklist.",
    about: "Plans the architecture of a retrieval-augmented generation (RAG) application: content sources and permissions, the ingestion and query pipelines, the application layer, security, deployment, evaluation and operations, with a record of each decision.",
    steps: [
      "Complete the use case, content and permissions sections first; they drive most design choices.",
      "Choose chunking and retrieval settings by testing against your evaluation questions.",
      "Filter by permissions inside the search query, not after retrieval.",
      "Record decisions so they can be revisited when models or content change.",
    ],
    contents: [
      { name: "Part A. Use case and overview", text: "1. Use case and objectives; 2. Architecture overview" },
      { name: "Part B. Ingestion pipeline", text: "3. Content sources; 4. Permissions model; 5. Processing and chunking; 6. Embedding strategy; 7. Vector store and indexing" },
      { name: "Part C. Query pipeline and application", text: "8. Retrieval and ranking; 9. Language model integration; 10. Application and API layer" },
      { name: "Part D. Security, deployment and evaluation", text: "11. Security and governance; 12. Deployment; 13. Evaluation plan; 14. Operations; 15. Decisions; 16. Approval and change log" },
      { name: "Appendices", text: "A. Worked example; B. Planning checklist" },
    ],
    related: [
      { label: "How to Build a RAG Application (guide)", href: "/resources/guides/how-to-build-a-rag-application" },
    ],
  },
  {
    slug: "ai-project-evaluation-checklist",
    // Version 2.0 (12 Dec 2026): pre-project assessment, risk register, summary and decision record added
    // to the v1 launch checklist, test set and results; dedicated page at ../ai-project-evaluation-checklist.
    title: "AI Project Evaluation Checklist",
    category: "ai", format: "xlsx", file: "ai-project-evaluation-checklist.xlsx",
    seoTitle: "AI Project Evaluation Checklist | Assess Feasibility",
    description: "Assess an AI project's value, data readiness, feasibility and risk, record the decision, then check launch readiness with a test set.",
    who: "Business owners, AI project leads and technical leads.",
    includes: "41 assessment questions in eight areas, a risk register, a summary with decision record, 20 launch checks, a test set and pass rates.",
    about: "Helps you decide whether an AI project should proceed, proceed with conditions or be reassessed, and later check that the system is ready to pilot or launch with a test set measured after every change.",
    steps: [
      "Answer the Assessment with the business owner and technical lead, recording evidence for each answer.",
      "Note a gap, action and owner for every Partly or No, and add the main risks to the Risk register.",
      "Review the Summary together and record the decision and any conditions.",
      "If you proceed, complete Launch readiness and build the Test set before a pilot; re-run it after every change.",
    ],
    contents: [
      { name: "About", text: "Purpose, sheet guide and how to use the workbook" },
      { name: "Assessment", text: "41 questions in eight areas with critical flag, status (dropdown), evidence, gap or action, owner and due date" },
      { name: "Risk register", text: "Likelihood and impact with a calculated rating, mitigation, owner and status" },
      { name: "Summary", text: "Counts by area, critical gaps and open high risks calculated automatically; decision record" },
      { name: "Launch readiness", text: "20 checks before a pilot and again before launch" },
      { name: "Test set", text: "Inputs, expected outcomes, refuse or escalate flag and results for two runs" },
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
