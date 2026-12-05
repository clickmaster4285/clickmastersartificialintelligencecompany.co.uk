// Copy for the /resources/templates hub (Templates & UI Kits pack, section 3). Template data:
// ./_data/templates.ts. Counts and lists on the hub are calculated from that data.
//
// Title and H1 say "Templates" only: switch to "Free Software Development Templates & UI Kits"
// when at least one real UI kit is published (pack section 3). Until then no UI kit keywords.

export const PATH = "/resources/templates";

export const SEO = {
  title: "Free Software Development Templates",
  description:
    "Free, editable software development templates: SRS, project scope, architecture, API documentation, test cases, roadmaps, MVP planning and AI project templates.",
};

export const HERO = {
  eyebrow: "Free Templates & UI Kits",
  title: "Free Software Development",
  titleAccent: "Templates",
  lead:
    "Practical, editable templates for planning, documenting, testing and launching software and AI projects. Each one is a complete document or workbook, not a blank outline. It includes guidance notes that explain what to write, worked examples where they help, and, in the spreadsheets, formulas that do the counting for you.",
  audience:
    "All templates are free to download and use, including for commercial projects, with no sign-up.",
};

export const DESIGNED_FOR = [
  "Founders and business owners preparing a project brief",
  "Product managers organising requirements and roadmaps",
  "Developers and testers documenting architecture, APIs and test cases",
  "Teams planning their first AI project",
];

export const FORMAT_NOTES = [
  { format: "docx", text: "Microsoft Word (.docx), which also opens in Google Docs, LibreOffice and Pages" },
  { format: "xlsx", text: "Microsoft Excel (.xlsx), which also opens in Google Sheets and LibreOffice Calc" },
  { format: "md", text: "Markdown (.md) for developer documentation kept with your code" },
] as const;

export const SOFTWARE_DOCS = {
  title: "Software Development Documentation Templates",
  intro:
    "Good documentation is not paperwork for its own sake. It is how a team agrees what it is building, records why it built it that way, and proves that it works.",
  points: [
    { lead: "Requirements", text: "turn goals into testable statements everyone can estimate and check:", slug: "software-requirements-specification-template", anchor: "SRS Template" },
    { lead: "Scope", text: "documents prevent the most expensive misunderstandings, about what is not included:", slug: "software-project-scope-document-template", anchor: "Project Scope Document" },
    { lead: "Architecture", text: "documentation records structure and decisions so future developers understand the system:", slug: "software-architecture-document-template", anchor: "Architecture Document Template" },
    { lead: "API documentation", text: "covers what an OpenAPI specification cannot: getting started, authentication, errors, limits and change policy:", slug: "api-documentation-template", anchor: "API Documentation Template" },
    { lead: "Testing", text: "records show what was tested, what passed and what is still open before a release:", slug: "test-case-and-defect-log-template", anchor: "Test Case and Defect Log Workbook" },
  ],
  more:
    "For a step-by-step explanation of writing requirements, read our [guide to writing a software requirements specification](/resources/guides/software-requirements-specification-guide). To create a first draft from a few answers, try the [Software Requirements Generator](/resources/free-tools/software-requirements-generator).",
};

export const UI_KITS = {
  title: "Free UI Kits and Dashboard Resources",
  status: "Status: planned. No UI kits are available to download yet.",
  text:
    "We plan to publish UI resources for SaaS dashboards, admin panels, CRM and ERP interfaces, mobile apps, wireframes and a design system starter. Each will be released as a real, editable file in a clearly stated format, such as a Figma file or a React component library, and will be listed here only when it can be downloaded.",
  tipsIntro: "In the meantime, two points help when choosing any UI kit:",
  tips: [
    { lead: "A UI kit is a set of ready-made interface components.", text: "It speeds up design and prototyping." },
    { lead: "A design system adds the rules, tokens and documentation", text: "that keep a product consistent as it grows. For a SaaS product, look for kits with accessible components, data tables, forms and empty states, not just attractive dashboards." },
  ],
};

export const SAAS = {
  title: "SaaS and Startup Planning Templates",
  intro: "These templates help product teams decide what to build, in what order, and how to know whether it worked:",
  points: [
    { slug: "mvp-development-planning-template", anchor: "MVP Development Planning Template", text: "narrow your idea to one core journey and agree what to leave out." },
    { slug: "user-persona-template", anchor: "User Persona Template", text: "keep decisions anchored in real user research." },
    { slug: "feature-prioritisation-rice-template", anchor: "Feature Prioritisation Template (RICE)", text: "compare very different ideas with a consistent, automatic score." },
    { slug: "product-roadmap-template", anchor: "Product Roadmap Template (Now / Next / Later)", text: "communicate priorities without committing to dates you cannot support." },
    { slug: "product-launch-checklist", anchor: "Product Launch Checklist", text: "a 27-item checklist across product, technical, security, legal, mobile, support and communication, with automatic progress." },
  ],
  more:
    "Related reading: [How to Build a SaaS MVP](/resources/guides/how-to-build-a-saas-mvp). Related tools: [SaaS MRR & ARR Calculator](/resources/free-tools/mrr-arr-calculator) and [SaaS Pricing Calculator](/resources/free-tools/saas-pricing-calculator).",
};

export const AI = {
  title: "AI and Automation Templates",
  intro:
    "AI projects fail more often from unclear goals, unready data and missing safeguards than from model choice. These templates make those decisions explicit:",
  points: [
    { slug: "ai-project-requirements-template", anchor: "AI Project Requirements Template", text: "the business problem, baseline, data, evaluation metrics, human oversight and data protection checklist." },
    { slug: "ai-agent-specification-template", anchor: "AI Agent Specification Template", text: "tools and their permissions, autonomy level, escalation, audit logging, and test scenarios including prompt injection." },
    { slug: "rag-application-architecture-planning-template", anchor: "RAG Application Architecture Planning Template", text: "content sources, a permissions model, ingestion and query pipeline decisions, and an evaluation plan." },
    { slug: "ai-project-evaluation-checklist", anchor: "AI Project Evaluation Checklist and Test Set", text: "a readiness checklist plus a test set that calculates pass rates for each run." },
  ],
  more:
    "Related: [How to Build a RAG Application](/resources/guides/how-to-build-a-rag-application) · [How to Prepare Your Business for AI Adoption](/resources/guides/how-to-prepare-for-ai-adoption) · [AI Readiness Assessment](/resources/free-tools/ai-readiness-assessment).",
};

export const HOW_TO_USE = {
  title: "How to Use These Templates",
  steps: [
    { title: "Choose the right resource", text: "for the decision or stage you are at (see the FAQ on choosing)." },
    { title: "Read the “About this template” section", text: "at the start of each file. It explains the purpose and the order to complete it in." },
    { title: "Adapt it.", text: "Delete sections that do not apply and add any your organisation needs. Replace the purple guidance notes and the example rows." },
    { title: "Validate the details", text: "with the people who know them: users for requirements, developers for architecture, data protection leads for AI and personal data." },
    { title: "Share it", text: "with stakeholders and your development partner, and agree who approves it." },
    { title: "Keep it current.", text: "Update the version and change log as the project evolves; out-of-date documentation misleads." },
  ],
};

export const COMPARE = {
  title: "Templates, Guides, Tools and Case Studies: What Is the Difference?",
  rows: [
    { resource: "Templates (this page)", href: null, gives: "Reusable documents and workbooks to fill in", example: { label: "SRS Template", href: "/resources/templates/software-requirements-specification-template" } },
    { resource: "Guides", href: "/resources/guides", gives: "Explanations of how to approach a task", example: { label: "How to write an SRS", href: "/resources/guides/software-requirements-specification-guide" } },
    { resource: "Free tools", href: "/resources/free-tools", gives: "Interactive calculators and assessments", example: { label: "AI ROI Calculator", href: "/resources/free-tools/ai-roi-calculator" } },
    { resource: "Case studies", href: "/resources/case-studies", gives: "Projects we have designed and built: the problem, architecture and delivery approach", example: { label: "Replacing spreadsheets with a web application", href: "/resources/case-studies/replace-spreadsheets-with-software" } },
  ],
};

/** Plain text: used verbatim in the FAQPage JSON-LD. */
export const FAQS = [
  { q: "Where can I find free software development templates?", a: ["On this page. Every template listed as available can be downloaded free, with no sign-up, and used for commercial projects. Each detail page shows the file format and size before you download."] },
  { q: "What is included in a software requirements specification template?", a: ["Ours covers goals and success measures; scope and out-of-scope items; users and roles; business rules with worked examples; functional requirements with priorities and acceptance criteria; data, integrations and non-functional requirements (security, data protection, accessibility, performance); reporting, constraints and open questions; and a glossary and change log."] },
  { q: "Are UI kits useful for SaaS development?", a: ["Yes. A good kit speeds up prototyping and keeps interfaces consistent, especially for dashboards, tables and forms. Check that components are accessible and that the kit's licence allows commercial use. We have not published UI kits yet; they will appear here when available."] },
  { q: "What is the difference between a UI kit and a design system?", a: ["A UI kit is a collection of interface components. A design system also includes the rules, design tokens (colours, spacing, typography), usage guidance and often coded components, so teams build consistently over time."] },
  { q: "Can startups use free product planning templates?", a: ["Yes. The MVP planning, persona, RICE prioritisation, roadmap and launch templates are designed for small teams. Keep them light: fill in what helps a decision and skip the rest."] },
  { q: "Which documents are required before starting software development?", a: ["At minimum, you need an agreed scope, including what is out of scope; prioritised requirements with acceptance criteria; key business rules; integrations and data needs; and non-functional requirements such as security and data protection.", "The level of detail depends on the project: a fixed-price build needs more than an agile product team."] },
  { q: "Are these templates suitable for professional development teams?", a: ["Yes. They follow widely used practices, including requirement IDs and acceptance criteria, C4-style architecture levels, architecture decision records, Problem Details (RFC 9457) for API errors, and RICE prioritisation. Adapt them to your team's conventions."] },
  { q: "Can I customise the templates?", a: ["Yes. They are standard Word, Excel and Markdown files. Edit, remove or add anything. The spreadsheet formulas keep working when you add rows within the provided ranges."] },
  { q: "What templates are useful for AI development projects?", a: ["Start with the AI Project Requirements Template. Then use the RAG Architecture Planning Template if the system answers from documents, the AI Agent Specification Template if it takes actions through tools, and the AI Project Evaluation Checklist before any pilot or launch."] },
  { q: "How should I choose the right template?", a: ["Match it to your stage. Defining an idea: MVP plan and personas. Agreeing what to build: scope and SRS. Designing the system: architecture and API documentation. Building and testing: test case workbook. Prioritising and communicating: RICE and roadmap. Releasing: launch checklist. AI work: the AI templates."] },
];
