/*
 * Copy for /resources/templates/product-roadmap-template (Dec 2026 SEO task). British English.
 *
 * Accuracy rules:
 *   • Every "where" and every field named as part of the template must match the real workbook,
 *     version 2.0 (UK edition, 12 Dec 2026): public/resources/templates/files/product-roadmap-template.xlsx
 *     Sheets: About, Roadmap (20 columns), Timeline (formula view by quarter), Strategy, Releases,
 *     Milestones, Change log, Summary, Definitions. Dropdown values are copied from the workbook.
 *   • The workbook supports Now/Next/Later, theme and goal views, a quarterly timeline and a release list.
 *     It is not a Gantt chart or a backlog tool; say so.
 *   • Search intent: direction and priorities over time. Do not duplicate the MVP page (what to build first).
 *   • Examples use FieldDesk and the scenarios. No dates are commitments.
 *   • Links: published pages only (checked 12 Dec 2026).
 */

export const ROADMAP_SEO = {
  /** The layout appends " | ClickMasters". */
  title: "Product Roadmap Template (Excel)",
  description:
    "Free Excel product roadmap template: Now / Next / Later, strategic themes and objectives, a quarterly timeline, releases, milestones and an auto summary.",
  ogTitle: "Product Roadmap Template (Excel): Now / Next / Later, Timeline and Releases",
  h1: "Product Roadmap Template",
};

export const TOC = [
  { id: "what-is", label: "What is a product roadmap?" },
  { id: "include", label: "What to include" },
  { id: "how-to", label: "How to use it" },
  { id: "examples", label: "Examples" },
  { id: "types", label: "Types" },
  { id: "vs-backlog", label: "Roadmap vs backlog" },
  { id: "vs-plan", label: "Roadmap vs development plan" },
  { id: "best-practices", label: "Best practices" },
  { id: "download", label: "Download" },
  { id: "faq-heading", label: "FAQ" },
];

/** Recommended elements, and whether/where the workbook covers each. */
export const ELEMENTS: string[][] = [
  ["Product vision and strategic objectives", "Where the product is heading and the measurable goals it serves", "Strategy sheet: vision, target customers, objectives with measure, baseline and target"],
  ["Initiatives and themes", "Groups of work by problem area, so stakeholders see the why", "Strategy sheet (themes); Roadmap sheet (theme and initiative per item)"],
  ["Outcomes", "The change for customers or the business, not just the feature", "Roadmap sheet: outcome / problem solved, success measure, target"],
  ["Feature priorities", "What comes first within each horizon", "Roadmap sheet: priority, effort (S–XL) and confidence"],
  ["Planned releases", "Which items ship together, and how they are communicated", "Releases sheet: release, target date, items included, goal, communication"],
  ["Development milestones", "Key dates the roadmap depends on or works towards", "Milestones sheet: date, type, owner, status, linked items"],
  ["Time horizons or timelines", "When work is expected, with honest uncertainty", "Roadmap sheet: Now / Next / Later and target quarter; Timeline sheet (quarterly view)"],
  ["Ownership", "Who is accountable for each item", "Roadmap sheet: owner; Milestones sheet: owner"],
  ["Progress and status", "Where each item stands", "Roadmap sheet: status; Summary sheet: counts and health checks"],
  ["Change history", "What changed, why and who was told", "Change log sheet"],
];

export const NOT_INCLUDED = [
  "Gantt-style task scheduling or resource levelling",
  "User stories, tasks and bug tracking (keep these in your backlog)",
  "Automatic syncing with Jira, Azure DevOps or other tools",
];

export const SHEETS = [
  { name: "Roadmap", text: "One row per initiative: ID, horizon, theme, objective, outcome, initiative, scope notes, customer segment, success measure, target, priority, effort, confidence, owner, target quarter, target release, dependencies, status, last updated and notes." },
  { name: "Timeline", text: "A quarter-by-quarter view built automatically from each item’s target quarter. You change only the quarter labels." },
  { name: "Strategy", text: "Vision, target customers, planning period, strategic objectives with measures, and themes linked to objectives." },
  { name: "Releases", text: "Release name, target date, status, themes, roadmap items included, release goal and communication plan." },
  { name: "Milestones", text: "Key dates with type, owner, status (on track, at risk and so on) and linked items." },
  { name: "Change log", text: "Date, item, change, reason, who decided and who was told." },
  { name: "Summary", text: "Items by horizon and confidence, by status and by theme, plus health checks such as Now items with no owner." },
  { name: "Definitions", text: "Meanings of every horizon, status, confidence, priority and effort value." },
];

export const STEPS = [
  { title: "Define the product vision", text: "Write one sentence on where the product is heading over the planning period. It is the test every roadmap item must pass. The template’s Strategy sheet has a place for it, with target customers and the planning period." },
  { title: "Identify business and customer objectives", text: "Add three to five measurable objectives, each with a baseline and target, such as “accounts activated within 7 days: 45% to 70%”. Items that serve no objective are candidates to drop." },
  { title: "Group work into themes", text: "Themes such as onboarding, reporting or integrations tell stakeholders why work matters without listing every feature. Link each theme to an objective." },
  { title: "Prioritise planned improvements", text: "Describe each item’s outcome first, then the initiative. Set priority, effort and confidence. For detailed scoring, a separate RICE prioritisation exercise can feed this list." },
  { title: "Organise releases and milestones", text: "Place items in Now, Next or Later. Give a target quarter and release only where confidence allows, and add external milestones such as events or contract dates." },
  { title: "Assign ownership", text: "Every Now item needs an owner; the Summary sheet flags those without one." },
  { title: "Review progress and update", text: "Review regularly, move items as you learn, mark released work Done, and record significant changes in the Change log before sharing the new version." },
];

export const EXAMPLES = [
  {
    title: "SaaS product roadmap",
    context: "A B2B scheduling product aiming to reduce churn among small customers.",
    now: "Guided onboarding checklist; usage alerts for inactive accounts",
    next: "Shareable reports; team roles and permissions",
    later: "Accounting integration; public API",
  },
  {
    title: "Software development roadmap",
    context: "An internal platform team modernising a legacy order system.",
    now: "Move authentication to a managed identity provider; automated deployment",
    next: "Split order processing into a separate service; improve monitoring",
    later: "Retire the legacy database; self-service reporting",
  },
  {
    title: "Mobile application roadmap",
    context: "A consumer fitness app improving retention after the first month.",
    now: "Offline workout tracking; fix crash on older Android devices",
    next: "Personalised weekly plans; Apple Health and Google Health Connect sync",
    later: "Social challenges; wearable app",
  },
  {
    title: "Enterprise software roadmap",
    context: "A document management system for regulated organisations.",
    now: "Single sign-on; audit log export",
    next: "Data retention policies; accessibility improvements to WCAG 2.2 AA",
    later: "Regional data residency options; workflow automation",
  },
];

export const TYPES = [
  { name: "Now–Next–Later", when: "Best when timing is uncertain, as in most early and growing products. Shows order and confidence without committing to dates.", support: "Built in: horizon column, Timeline and Summary" },
  { name: "Timeline-based", when: "Useful when there are fixed external dates: contracts, regulation, events or seasonal peaks. Risky if dates are treated as promises.", support: "Supported by quarter: target quarter and the Timeline sheet" },
  { name: "Theme-based", when: "Good for communicating strategy to leadership and customers, as it focuses on problem areas rather than features.", support: "Supported: themes on the Strategy sheet; theme counts on Summary" },
  { name: "Release-based", when: "Suits products with planned release trains or customer-facing version numbers.", support: "Supported: target release and the Releases sheet" },
  { name: "Goal-oriented", when: "Links every item to a measurable objective; helpful for prioritisation debates and investor updates.", support: "Supported: objective ID, success measure and target" },
];

export const BACKLOG_ROWS: string[][] = [
  ["Purpose", "Communicate direction, priorities and expected sequence", "List the work needed to deliver"],
  ["Level of detail", "Outcomes, themes and initiatives", "User stories, tasks, bugs and technical work"],
  ["Time span", "Months to a couple of years", "The next few sprints or iterations"],
  ["Audience", "Leadership, stakeholders, customers, the whole team", "The delivery team and product owner"],
  ["Changes", "Reviewed regularly, for example monthly or quarterly", "Refined continuously"],
  ["Typical tool", "A roadmap document or workbook like this template", "An issue tracker such as Jira or Azure DevOps"],
];

export const PLAN_ROWS: string[][] = [
  ["Main question", "Where are we going, and why in this order?", "How exactly will we deliver this piece of work?"],
  ["Content", "Objectives, themes, initiatives, horizons, releases", "Tasks, estimates, resources, dependencies, schedule, risks"],
  ["Commitment", "Intent and priorities; dates are estimates", "A committed delivery plan for agreed scope"],
  ["Scope", "The whole product over time", "One project, release or initiative"],
  ["Owner", "Product manager or product owner", "Delivery or project manager with the team"],
];

export const PRACTICES = [
  { title: "Keep priorities connected to strategy", text: "Link every item to an objective; drop or park items that serve none." },
  { title: "Focus on outcomes, not feature lists", text: "State the problem solved and how you will measure it before the solution." },
  { title: "Do not treat tentative dates as commitments", text: "Label target dates as estimates and leave Later items undated." },
  { title: "Communicate changes transparently", text: "Record what changed and why, and tell affected stakeholders before they discover it." },
  { title: "Review priorities regularly", text: "A short monthly review and a fuller quarterly one keep the roadmap current." },
  { title: "Include stakeholder feedback", text: "Bring in sales, support and customer evidence, but decide against objectives." },
  { title: "Keep it understandable", text: "If a stakeholder cannot read it in a few minutes, there is too much detail." },
  { title: "Separate strategy from sprint management", text: "Keep stories and tasks in the backlog; the roadmap shows direction." },
];

export const AUDIENCES = [
  { who: "Product managers and product owners", text: "Plan and communicate priorities, and explain trade-offs with evidence." },
  { who: "Startup founders", text: "Show investors and early hires where the product is going after launch." },
  { who: "SaaS businesses", text: "Align product, sales and customer success on what is coming and when, honestly." },
  { who: "Software development teams", text: "Understand why upcoming work matters and plan architecture ahead." },
  { who: "Project and programme managers", text: "Coordinate dependencies and milestones across teams." },
  { who: "Business stakeholders", text: "See how product investment supports business objectives." },
];

export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is a product roadmap template?", a: ["A ready-made structure for recording a product’s direction: objectives, themes, initiatives, priorities and expected timing. This one is an Excel workbook with a Now / Next / Later roadmap, a strategy sheet, a quarterly timeline, releases, milestones, a change log and an automatic summary."] },
  { q: "How do I create a product roadmap?", a: ["Start with the vision and a few measurable objectives, group work into themes, describe each initiative by the outcome it should achieve, prioritise, then place items in time horizons. Add dates only where you are confident, assign owners and agree how often you will review it."] },
  { q: "What should a product roadmap include?", a: ["Vision and objectives, themes, initiatives with their intended outcomes and success measures, priorities, time horizons or target periods, owners and status. Release plans, milestones and a record of changes make it easier to share and keep current."] },
  { q: "What is the difference between a product roadmap and a product backlog?", a: ["The roadmap shows strategic direction and the order of major initiatives over months. The backlog holds the detailed items, such as user stories, tasks and bugs, that the team works through sprint by sprint to deliver them."] },
  { q: "How often should a product roadmap be updated?", a: ["Review it regularly: many teams do a light review monthly and a fuller one each quarter, plus whenever evidence or business priorities change significantly. Record each significant change and tell the people it affects."] },
  { q: "What is the difference between a product roadmap and a release plan?", a: ["A roadmap covers direction and priorities over a longer period. A release plan details what will go into a specific release, when, and how it will be tested and communicated. The template’s Releases sheet links the two at a summary level."] },
  { q: "Can a product roadmap be used for software development?", a: ["Yes. It helps software teams understand why work matters, anticipate architecture and integration needs, and plan releases. Detailed development work still belongs in the backlog and delivery plan."] },
  { q: "Who is responsible for maintaining a product roadmap?", a: ["Usually the product manager or product owner, with input from engineering, design, sales, support and leadership. One named owner keeps it consistent; the template records that person on the Strategy sheet."] },
];

export const RELATED = [
  { label: "Feature prioritisation template (RICE)", href: "/resources/templates/feature-prioritisation-rice-template", kind: "Template" },
  { label: "MVP development planning template", href: "/resources/templates/mvp-development-planning-template", kind: "Template" },
  { label: "Software project scope document template", href: "/resources/templates/software-project-scope-document-template", kind: "Template" },
  { label: "Software architecture document template", href: "/resources/templates/software-architecture-document-template", kind: "Template" },
  { label: "User persona template", href: "/resources/templates/user-persona-template", kind: "Template" },
  { label: "Product launch checklist", href: "/resources/templates/product-launch-checklist", kind: "Template" },
  { label: "SaaS MRR and ARR calculator", href: "/resources/free-tools/mrr-arr-calculator", kind: "Free tool" },
];

export const SERVICES = [
  { title: "Software development services", href: "/services/software-development" },
  { title: "Custom software development", href: "/services/software-development/custom-software-development" },
  { title: "MVP and SaaS development", href: "/services/software-development/mvp-saas-development" },
  { title: "Web application development", href: "/services/software-development/web-application-development" },
];
