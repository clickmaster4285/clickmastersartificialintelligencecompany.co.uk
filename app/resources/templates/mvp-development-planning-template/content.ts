/*
 * Copy for /resources/templates/mvp-development-planning-template (Dec 2026 SEO task). British English.
 *
 * Accuracy rules:
 *   • "Where" must match the real file, version 2.0 (UK edition, 12 Dec 2026):
 *     public/resources/templates/files/mvp-development-planning-template.docx (A4, 23 pages,
 *     19 sections + Appendix A TrimTime example + Appendix B checklist). The PDF is the same document.
 *   • No prices, timelines, guaranteed savings or outcomes.
 *   • Keep distinct from the scope template (whole-project contract scope) and the MVP & SaaS
 *     service page (what ClickMasters offers): this page is about planning and validating a first release.
 *   • Links: published pages only (checked 12 Dec 2026).
 */

export const MVP_SEO = {
  /** The layout appends " | ClickMasters". */
  title: "MVP Development Planning Template",
  description:
    "Free MVP development planning template (Word and PDF): problem, hypotheses, MoSCoW prioritisation, scope, milestones, success measures and launch plan.",
  ogTitle: "MVP Development Planning Template (Word and PDF)",
};

export const PDF_FILE = "mvp-development-planning-template.pdf";

export const TOC = [
  { id: "what-is", label: "What is an MVP?" },
  { id: "planning-template", label: "Planning template" },
  { id: "included", label: "What’s included" },
  { id: "how-to", label: "Step by step" },
  { id: "prioritisation", label: "Prioritisation" },
  { id: "scope", label: "Scope" },
  { id: "roadmap", label: "Roadmap" },
  { id: "cost", label: "Cost" },
  { id: "metrics", label: "Success metrics" },
  { id: "mvp-vs-prototype", label: "MVP vs prototype vs PoC" },
  { id: "mistakes", label: "Mistakes" },
  { id: "faq-heading", label: "FAQ" },
];

export const MVP_POINTS = [
  { title: "A core problem", text: "One problem, for one clearly defined group of people, that matters enough for them to change behaviour." },
  { title: "Target users", text: "A primary user the first release is built for; everyone else gets only what that journey needs." },
  { title: "Essential functionality", text: "Just enough to complete the core journey and deliver the main value, done properly." },
  { title: "The smallest useful release", text: "Small in scope, not in quality: real users must be able to rely on it." },
  { title: "Feedback and validation", text: "Usage data and conversations that confirm or disprove the riskiest assumptions." },
  { title: "Iteration", text: "Each release is planned from what the last one taught you." },
];

export const PLAN_AREAS = [
  "Product vision", "Business objectives", "Target audience", "User problems", "Core features", "Prioritisation",
  "Development milestones", "Dependencies and risks", "Launch considerations", "Success measures",
];

export const COMPONENTS: { name: string; where: string }[] = [
  { name: "Product overview: one-line description, vision, what the MVP must prove, platform, business model, stage", where: "1. Product overview" },
  { name: "Problem statement: who has it, cost today, current workaround, why now, why better", where: "2. Problem statement" },
  { name: "Business objectives and testable hypotheses with success criteria", where: "3. Business objectives and MVP hypotheses" },
  { name: "Target users and personas, plus an evidence log", where: "4. Target users and personas" },
  { name: "User needs as use cases, and the core user journey step by step", where: "5. User needs and core user journey" },
  { name: "MVP goals: eight success measures with targets, plus decision rules", where: "6. MVP goals and success measures" },
  { name: "Core features with MoSCoW priority, value and effort scores", where: "7. Feature list and prioritisation" },
  { name: "Deferred features with a revisit trigger, and change control", where: "8. Not in the MVP" },
  { name: "Functional requirements with acceptance criteria", where: "9. Functional requirements and acceptance criteria" },
  { name: "Non-functional requirements: security, UK GDPR, performance, availability, accessibility, devices, backups", where: "10. Non-functional requirements" },
  { name: "Foundations-not-to-skip checklist (10 items)", where: "11. Foundations not to skip" },
  { name: "Technical considerations, third-party integrations, user roles and permissions", where: "12. Technical considerations" },
  { name: "Nine-stage roadmap with outputs, exit criteria and target dates, plus dependencies", where: "13. Roadmap, milestones and timeline" },
  { name: "Cost drivers and budget table for briefing an estimate", where: "14. Budget and estimate inputs" },
  { name: "Risks (likelihood, impact, mitigation) and assumptions", where: "15. Risks, assumptions and dependencies" },
  { name: "Testing checklist, launch checklist and validation plan", where: "16. Testing, launch and validation plan" },
  { name: "Next-iteration review, decision log and approval", where: "17–19" },
  { name: "Worked example (TrimTime booking app) and planning checklist", where: "Appendices A and B" },
];

export const STEPS = [
  { title: "Define the problem your product solves", text: "Be specific: “independent salons lose bookings because owners cannot answer the phone while working” is plannable; “salons need software” is not." },
  { title: "Identify the target audience", text: "Choose a primary user. For a booking app, the salon owner who pays may differ from the customer who books; decide whose journey the MVP serves first." },
  { title: "Establish measurable objectives", text: "Turn assumptions into hypotheses with a target: “30% of a pilot salon’s bookings come through the app within six weeks”." },
  { title: "Define the core user journey", text: "Write the shortest path to value: open link → choose service → choose time → confirm → receive email." },
  { title: "Identify essential features", text: "List every feature the journey needs, and nothing else yet." },
  { title: "Separate must-haves from enhancements", text: "Ask whether a first customer could get the main value without it. If yes, it waits." },
  { title: "Prioritise by value and effort", text: "Score each feature; high value and low effort first. SMS reminders may be valuable but can follow confirmation emails." },
  { title: "Set the initial development scope", text: "Write down what is in, what is out and how new requests will be handled." },
  { title: "Define milestones and dependencies", text: "Agree outcomes for each stage and note what you depend on, such as payment provider approval." },
  { title: "Plan testing and validation", text: "Write acceptance criteria and test cases, and decide which data and interviews will test each hypothesis." },
  { title: "Prepare the initial launch", text: "Analytics, monitoring, backups, privacy notice, support route and a small group of pilot users." },
  { title: "Collect feedback and plan the next iteration", text: "Review measures against targets and decide to persevere, pivot or stop." },
];

export const MOSCOW: { level: string; meaning: string; examples: string }[] = [
  { level: "Must have", meaning: "The MVP fails without it; it is needed for the core journey or a key hypothesis.", examples: "User registration (or guest booking), service listing, availability selection, booking confirmation" },
  { level: "Should have", meaning: "Important, but the MVP still works without it.", examples: "Payment integration, unless taking deposits is essential to the business model, in which case it is a Must" },
  { level: "Could have", meaning: "Nice to have if time allows.", examples: "SMS reminders, rescheduling by the customer" },
  { level: "Won’t have this time", meaning: "Deliberately deferred to the roadmap.", examples: "Advanced analytics dashboard, loyalty scheme, native apps" },
];

export const SCOPE_IN = [
  "The essential user journey, end to end",
  "Minimum functional requirements, each with acceptance criteria",
  "Only the third-party integrations the journey or business model needs",
  "Simple user roles with server-side permission checks",
  "Security and privacy basics: HTTPS, proven authentication, UK GDPR essentials",
  "Performance and reliability good enough to test the idea fairly",
];

export const SCOPE_LATER = [
  "Additional user types and complex permission models",
  "Integrations that add convenience rather than core value",
  "Reporting and analytics dashboards beyond basic measures",
  "Native apps when a responsive web app can test the idea",
  "Automation of tasks that can be done manually for the first customers",
];

export const ROADMAP = [
  { stage: "Discovery and requirements", text: "Interviews, problem statement and hypotheses." },
  { stage: "Product planning", text: "This plan: feature cut, scope and success measures." },
  { stage: "UX and UI design", text: "Journey flows and a clickable prototype tested with users." },
  { stage: "Architecture and technical setup", text: "Stack, environments, automated deployment and foundations." },
  { stage: "Core feature development", text: "Must-have features, built to working end to end." },
  { stage: "Integration", text: "Payments, email and other MVP integrations, tested in sandbox." },
  { stage: "Testing and quality assurance", text: "Test cases, defect fixing, accessibility and security checks." },
  { stage: "Initial release", text: "Launch to pilot users with analytics and support in place." },
  { stage: "Feedback and iteration", text: "Measures reviewed against targets; next release planned." },
];

export const COST_FACTORS = [
  { name: "Number and complexity of features", text: "Each Must-have adds design, build and test effort; complex rules cost more than simple forms." },
  { name: "Design requirements", text: "Using an existing design system is quicker than a fully custom brand design." },
  { name: "Platform selection", text: "Web, iOS and Android each add build and test effort." },
  { name: "Backend and database architecture", text: "Data model, multi-tenancy and background processing." },
  { name: "Third-party integrations", text: "Payments, email, calendars and APIs each need build, testing and monitoring." },
  { name: "Security requirements", text: "Authentication, permissions, data protection and any sector-specific rules." },
  { name: "Testing scope", text: "Devices, browsers, accessibility and automation." },
  { name: "Hosting and infrastructure", text: "Environments, monitoring and backups, as ongoing monthly costs." },
  { name: "Ongoing maintenance", text: "Updates, fixes and support after launch." },
];

export const METRICS = [
  { name: "User activation", text: "Share of new users who complete the core journey for the first time." },
  { name: "Task completion", text: "Share of started journeys that finish successfully." },
  { name: "User retention", text: "Users who come back after two and four weeks." },
  { name: "Conversion rate", text: "Trials or pilots that become paying customers." },
  { name: "Feature adoption", text: "How many users use each Must-have feature." },
  { name: "User feedback", text: "Themes from in-app feedback and surveys." },
  { name: "Customer interviews", text: "Why people did, or did not, use the product." },
  { name: "Support requests", text: "Volume and topics, which reveal confusing steps." },
  { name: "Technical reliability", text: "Availability and error rates on the core journey." },
];

export const COMPARE: string[][] = [
  ["Main purpose", "Test whether value and demand are real, with real users", "Explore and test the experience and design", "Test whether something is technically feasible"],
  ["Intended audience", "Early customers and pilot users", "Test participants, stakeholders, investors", "The development team and decision-makers"],
  ["Functional completeness", "Core journey works end to end; production quality", "Often simulated; clickable screens", "Only the part being tested; not user-facing"],
  ["Technical validation", "Yes, in production conditions", "Little or none", "Its main purpose"],
  ["User interaction", "Real use, over time", "Guided sessions", "Usually none"],
  ["Business validation", "Yes: usage, retention, willingness to pay", "Partial: reactions and usability", "No"],
  ["Typical outcome", "Persevere, pivot or stop; next release plan", "Refined design and journey", "Go or no-go on an approach or technology"],
];

export const AUDIENCES = [
  { who: "Startup founders and entrepreneurs", text: "Turn an idea into a brief that developers and investors can understand." },
  { who: "SaaS founders", text: "Plan a first release that still has sound foundations for multiple customers." },
  { who: "Product managers and product owners", text: "Agree scope, priorities and success measures with stakeholders." },
  { who: "Business analysts", text: "Capture requirements and acceptance criteria for the first release only." },
  { who: "Software development teams", text: "Get a clear, bounded brief to estimate and build from." },
  { who: "Internal innovation teams", text: "Test a new digital product with real users before wider investment." },
  { who: "Businesses validating new digital products", text: "Make an evidence-based decision before committing a larger budget." },
];

export const USE_STEPS = [
  "Download the Word file (or the PDF to read and share) and read the How to use note.",
  "Review the 19 sections and the TrimTime worked example in Appendix A.",
  "Complete the product overview, problem statement and objectives.",
  "Document target users, evidence and the core user journey.",
  "List core MVP features and prioritise them with MoSCoW, value and effort.",
  "Record deferred features, requirements, milestones, risks and assumptions.",
  "Review the plan with stakeholders and your development team, then use it to brief an estimate.",
  "Update the plan and decision log as you learn; keep the change-control rule.",
];

export const MISTAKES = [
  { title: "Building too many features", fix: "Apply the core-journey test to every feature and keep a written Not in the MVP list." },
  { title: "Skipping user research", fix: "Interview target users and record evidence before planning features." },
  { title: "Defining unclear objectives", fix: "Write hypotheses with a measurable target and the decision each one drives." },
  { title: "Ignoring technical dependencies", fix: "List accounts, approvals, data and third parties you rely on, with owners." },
  { title: "Underestimating integrations", fix: "Treat each integration as a feature: scope, test in sandbox and plan for failure." },
  { title: "Setting unrealistic milestones", fix: "Set dates after the development estimate, with exit criteria and contingency." },
  { title: "Ignoring security and quality", fix: "Include security, privacy, accessibility and testing basics; real users rely on the MVP." },
  { title: "Treating the MVP as the final product", fix: "Plan the review and next iteration, and record shortcuts to fix later." },
  { title: "Launching without a feedback process", fix: "Set up analytics, feedback routes and interviews before launch, not after." },
];

export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is an MVP development planning template?", a: ["It is a structured document for planning the first release of a product: the problem, users, hypotheses, prioritised features, what is left out, requirements, milestones, risks and how success will be measured. This one is a 19-section Word document with a worked example and a PDF copy."] },
  { q: "What should an MVP development plan include?", a: ["At minimum: the problem and target users, the hypotheses the MVP must test, the core user journey, prioritised features and an agreed list of what is deferred, essential requirements, milestones and dependencies, risks, a launch and feedback plan, and success measures with decision rules."] },
  { q: "How do I decide which features belong in an MVP?", a: ["Start from the core user journey and the riskiest hypotheses. A feature belongs if the journey cannot deliver its main value without it, or if a hypothesis cannot be tested without it. Everything else is prioritised with MoSCoW and value versus effort, and most of it waits."] },
  { q: "What is the difference between an MVP and a prototype?", a: ["A prototype simulates the product to test design and usability, often without working software behind it. An MVP is working software used by real people, built to test whether the product delivers enough value for them to use it and, often, pay for it."] },
  { q: "How long does it take to develop an MVP?", a: ["It depends on the scope, number and complexity of features, platforms, integrations, design and testing needs, and how quickly decisions are made. A tightly scoped plan lets a development team give a realistic estimate; this template is designed to produce that brief."] },
  { q: "How much does MVP software development cost?", a: ["Cost depends on the same factors: features, design, platforms, back-end complexity, integrations, security, testing, hosting and maintenance. There is no reliable fixed figure without a defined scope. Use the template’s budget section to brief developers and compare estimates on the same basis."] },
  { q: "Can an MVP be expanded into a full software product?", a: ["Yes, if it was built on sound foundations: a sensible data model, proven authentication, automated deployment, backups and testing. The template’s foundations checklist covers these, so the MVP can grow rather than be rebuilt."] },
  { q: "Why is feature prioritisation important during MVP planning?", a: ["Every added feature costs time and money and delays learning. Prioritisation keeps the first release focused on what tests the idea, gets it to users sooner and keeps the budget for what feedback shows is actually needed."] },
];

export const RELATED = [
  { label: "How to build a SaaS MVP", href: "/resources/guides/how-to-build-a-saas-mvp", kind: "Guide" },
  { label: "Software development cost calculator", href: "/resources/free-tools/software-development-cost-calculator", kind: "Free tool" },
  { label: "Product roadmap template (Now / Next / Later)", href: "/resources/templates/product-roadmap-template", kind: "Template" },
  { label: "Software project scope document template", href: "/resources/templates/software-project-scope-document-template", kind: "Template" },
  { label: "Test case and defect log template", href: "/resources/templates/test-case-and-defect-log-template", kind: "Template" },
  { label: "User persona template for your target users", href: "/resources/templates/user-persona-template", kind: "Template" },
  { label: "Product launch checklist (Excel)", href: "/resources/templates/product-launch-checklist", kind: "Template" },
];

export const SERVICES = [
  { title: "MVP and SaaS development", href: "/services/software-development/mvp-saas-development" },
  { title: "Custom software development", href: "/services/software-development/custom-software-development" },
  { title: "Web application development", href: "/services/software-development/web-application-development" },
  { title: "Mobile app development", href: "/services/software-development/mobile-app-development" },
];
