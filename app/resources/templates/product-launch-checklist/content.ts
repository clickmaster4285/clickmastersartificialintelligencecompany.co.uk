/*
 * Copy for /resources/templates/product-launch-checklist (Dec 2026 SEO task). British English.
 *
 * Accuracy rules:
 *   • Statements about the template must match the real workbook, version 2.0 (UK edition, 12 Dec 2026):
 *     public/resources/templates/files/product-launch-checklist.xlsx
 *     Sheets: About, Checklist (64 tasks: 46 pre-launch, 9 launch day, 9 post-launch; 31 flagged critical;
 *     13 columns; formulas to row 160), Readiness (formulas), Settings, Go-No-go, Launch log, Post-launch review.
 *     Figures checked in Excel on 12 Dec 2026.
 *   • Search intent: preparing and executing a launch. Not first-release scope (MVP), direction (roadmap)
 *     or feature scoring (RICE).
 *   • Examples are generic. No statistics, outcomes or client launches.
 *   • Links: published pages only (checked 12 Dec 2026).
 */

export const LAUNCH_SEO = {
  /** The layout appends " | ClickMasters". The suggested title (74 characters with the suffix) was shortened. */
  title: "Product Launch Checklist | Pre-Launch to Post-Launch",
  description:
    "Free Excel product launch checklist: 64 pre-launch, launch-day and post-launch tasks with owners, due dates, launch blockers and automatic readiness tracking.",
  ogTitle: "Product Launch Checklist (Excel): Plan, Launch and Review",
  h1: "Product Launch Checklist",
};

export const TOC = [
  { id: "what-is", label: "What is it?" },
  { id: "include", label: "What to include" },
  { id: "how-to", label: "How to use it" },
  { id: "pre-launch", label: "Pre-launch" },
  { id: "launch-day", label: "Launch day" },
  { id: "post-launch", label: "Post-launch" },
  { id: "software", label: "Software launches" },
  { id: "mistakes", label: "Mistakes" },
  { id: "download", label: "Download" },
  { id: "faq-heading", label: "FAQ" },
];

export const COVERS = [
  "Planning and responsibilities",
  "Product and technical readiness",
  "Quality assurance",
  "Customer experience and support",
  "Marketing and communications",
  "Launch execution",
  "Post-launch monitoring",
];

/** Recommended categories. `inFile` summarises the matching tasks in the workbook (verified). */
export const CATEGORIES = [
  {
    title: "Product and business readiness",
    items: ["Confirm product objectives", "Confirm the launch scope", "Review final requirements", "Check stakeholder approval", "Confirm launch responsibilities"],
    inFile: "8 tasks in Product and business, plus go / no-go approvals",
  },
  {
    title: "Development and technical readiness",
    items: ["Review release scope", "Verify critical functionality", "Check integrations and dependencies", "Review security and access controls", "Confirm production configuration", "Prepare rollback or recovery arrangements"],
    inFile: "8 Development and technical tasks and 5 Security and privacy tasks",
  },
  {
    title: "Quality assurance",
    items: ["Functional testing", "Regression testing", "Cross-browser and device checks where relevant", "Performance testing where appropriate", "Accessibility checks", "Defect review and release approval"],
    inFile: "7 Quality assurance tasks, including a launch-day smoke test",
  },
  {
    title: "Customer and support readiness",
    items: ["Prepare onboarding information", "Review help documentation", "Prepare customer support processes", "Confirm escalation procedures", "Brief relevant internal teams"],
    inFile: "7 Customer and support tasks",
  },
  {
    title: "Marketing and communication",
    items: ["Prepare product messaging", "Review website and landing page content", "Prepare launch announcements", "Coordinate email and social communications", "Check campaign tracking and analytics"],
    inFile: "6 Marketing and communication tasks",
  },
  {
    title: "Launch and post-launch",
    items: ["Confirm release approval", "Monitor deployment", "Check key user journeys", "Review errors and feedback", "Monitor agreed product metrics", "Prioritise post-launch improvements"],
    inFile: "8 Launch execution and 6 Monitoring and review tasks, a Launch log and a Post-launch review sheet",
  },
];

export const STEPS = [
  { title: "Define the launch scope and objectives", text: "Enter the product, release, release type and launch date on the Settings sheet, and agree what success looks like." },
  { title: "Identify the launch activities", text: "Review the 64 tasks, set those that do not apply to N/A and add tasks specific to your product." },
  { title: "Assign task owners", text: "Put one named owner on every task, so nothing depends on everyone." },
  { title: "Set realistic deadlines", text: "Due dates are calculated from the launch date; change ‘Days from launch’ for any task that needs a different deadline." },
  { title: "Track progress", text: "Update Status as work moves (Not started, In progress, Blocked, Done, N/A) and add evidence when a task is done." },
  { title: "Review dependencies and risks", text: "Check the Readiness sheet for blocked, overdue and open critical items at each launch meeting." },
  { title: "Hold a final readiness review", text: "Go through every open critical item: fix it, or record who accepted the risk." },
  { title: "Obtain release approvals", text: "Record each approver’s decision and any conditions on the Go-No-go sheet." },
  { title: "Monitor the launch", text: "Work through the launch-day tasks and record issues and decisions in the Launch log." },
  { title: "Review feedback and performance", text: "Complete the post-launch tasks, record results against targets and lessons learned, and update the checklist for next time." },
];

export const PRE_LAUNCH = [
  { title: "Product functionality", text: "Core user journeys work end to end, on a production-like environment." },
  { title: "Critical defects", text: "Each open critical defect is fixed or formally accepted by someone with the authority to do so." },
  { title: "Security and privacy", text: "Access is limited, secrets are out of the code, and personal data is handled as your privacy notice says." },
  { title: "Production infrastructure", text: "The environment, backups, monitoring and a tested rollback are in place." },
  { title: "Documentation", text: "Release notes, runbook, help content and internal briefing notes are ready." },
  { title: "Support readiness", text: "Support knows what is launching, the known issues and how to escalate." },
  { title: "Analytics and tracking", text: "Events for the core journeys and campaign tracking show up in your reports." },
  { title: "Marketing materials", text: "Messaging, pages and announcements are approved and describe what the product actually does." },
  { title: "Stakeholder sign-off", text: "The people who need to approve the launch have done so, with any conditions recorded." },
];

export const LAUNCH_DAY = [
  "Confirm release authorisation and that nothing critical has changed since the go / no-go review",
  "Follow the agreed deployment process in your runbook",
  "Verify the product is accessible to the intended users, from outside your own network",
  "Check critical workflows such as sign-up, the main task and payment",
  "Monitor system health: errors, performance and availability",
  "Confirm customer communications have gone out and their links work",
  "Record unexpected issues, with an owner and the action taken",
  "Escalate significant problems using the agreed path, including a rollback decision if needed",
];

export const POST_LAUNCH = [
  { title: "Monitor availability and errors", text: "Daily for the first week, then as part of normal operations." },
  { title: "Review customer feedback", text: "Group feedback from support, reviews and surveys into themes." },
  { title: "Track agreed product metrics", text: "Compare results with the targets set before launch, at day 1, week 1 and month 1." },
  { title: "Investigate usability issues", text: "Look at where users drop off and at repeated support questions." },
  { title: "Monitor support requests", text: "Update help content for the most common questions." },
  { title: "Prioritise fixes and improvements", text: "Rank post-launch work alongside the existing backlog." },
  { title: "Document lessons learned", text: "Hold a short retrospective and record what to change next time." },
  { title: "Review launch objectives", text: "Share an honest summary of results against the original objectives." },
];

export const SOFTWARE: string[][] = [
  ["Production environment", "Configured from code or documented steps; matches what was tested"],
  ["Database and migrations", "Migrations tested on a recent copy of production data, with a way back"],
  ["APIs and integrations", "Each third-party service tested with production credentials and limits"],
  ["Authentication and access", "Roles and permissions tested; production access limited; MFA on admin accounts"],
  ["Backup and recovery", "Backups running and a restore actually tested and timed"],
  ["Monitoring and logging", "Errors, performance and availability visible; alerts reach someone"],
  ["User onboarding", "A new user can reach first value without help"],
  ["Release communication", "Release notes, status updates and in-app messages ready"],
  ["Support documentation", "Help articles and internal notes on known issues and workarounds"],
];

export const MISTAKES = [
  { title: "No clear ownership", fix: "One accountable launch lead and a named owner on every task." },
  { title: "Ignoring critical defects", fix: "Fix them or record who accepted the risk, before go-live." },
  { title: "Marketing ready, product not", fix: "Treat a scheduled announcement as a dependency on technical readiness, not proof of it." },
  { title: "Forgetting support", fix: "Brief support on what is launching, known issues and escalation." },
  { title: "Untested user journeys", fix: "Test sign-up, the main task and payment end to end, and again on launch day." },
  { title: "No plan for deployment issues", fix: "Write a runbook with rollback criteria and test the rollback." },
  { title: "No analytics or monitoring", fix: "Verify events and alerts before launch, not after." },
  { title: "Unsupported promises", fix: "Check every launch claim against what the product actually does." },
  { title: "Ignoring post-launch feedback", fix: "Schedule the post-launch review before launch day." },
];

export const AUDIENCES = [
  { who: "Product managers and product owners", text: "Coordinate readiness across every team involved." },
  { who: "Startup founders and SaaS businesses", text: "Avoid missing the unglamorous tasks when the team is small." },
  { who: "Software development teams", text: "Make technical readiness and rollback plans visible." },
  { who: "Release and project managers", text: "Track deadlines, blockers and approvals in one place." },
  { who: "Marketing managers", text: "Align announcements with real readiness." },
  { who: "Customer support teams", text: "Prepare help content and escalation before customers arrive." },
];

export const WORKBOOK = [
  { name: "Checklist", text: "64 tasks across three phases and ten areas, each with a ‘done when’ description, critical flag, owner, days from launch, calculated due date, status (Not started, In progress, Blocked, Done, N/A), automatic Blocker or Overdue flag, evidence and notes. Formulas cover added rows." },
  { name: "Readiness", text: "Progress, open critical items, blocked and overdue tasks by phase and area, plus a ready / not ready indicator for critical pre-launch items." },
  { name: "Settings", text: "Product, release, release type, launch date and launch lead." },
  { name: "Go-No-go", text: "Approver decisions, conditions and accepted risks." },
  { name: "Launch log", text: "Issues on and after launch day, with severity, owner, action and status." },
  { name: "Post-launch review", text: "Success measures against targets at day 1, week 1 and month 1, and lessons learned." },
];

export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is a product launch checklist?", a: ["A structured list of the tasks needed to prepare, release and review a product, with an owner and status for each, so a team can see what is done, what is outstanding and what blocks the launch."] },
  { q: "What should be included in a product launch checklist?", a: ["Product and business readiness, technical readiness, quality assurance, security and privacy, legal checks, support readiness, marketing and communication, launch-day execution and post-launch monitoring, adapted to your product and release."] },
  { q: "What are the main stages of a product launch?", a: ["Pre-launch preparation and a go / no-go decision, the launch itself, and post-launch monitoring and review. Many teams also run a beta or phased rollout before the full launch."] },
  { q: "How do you prepare for a software product launch?", a: ["Freeze the release scope, test core journeys and regression, verify production configuration, migrations and integrations, set up monitoring, test backups and rollback, brief support and agree a runbook and go / no-go review."] },
  { q: "What should be checked before launching a new product?", a: ["That core journeys work, critical defects are resolved or accepted, security and privacy basics are in place, analytics and monitoring work, support is ready, communications are accurate and approvals are recorded."] },
  { q: "What should a team monitor after a product launch?", a: ["Availability, errors and performance; the success measures agreed before launch; support volume and themes; and user feedback and drop-off points in key journeys."] },
  { q: "Who is responsible for managing a product launch?", a: ["Usually a single launch lead, often a product manager, product owner or release manager, who coordinates owners across engineering, QA, support and marketing. Each task still needs its own named owner."] },
  { q: "What is the difference between a product launch plan and a product launch checklist?", a: ["A launch plan sets the strategy: goals, audience, positioning, channels and timeline. A checklist turns that plan into specific tasks with owners, deadlines and status, so readiness can be tracked and verified."] },
];

export const RELATED = [
  { label: "Product roadmap template", href: "/resources/templates/product-roadmap-template", kind: "Template" },
  { label: "MVP development planning template", href: "/resources/templates/mvp-development-planning-template", kind: "Template" },
  { label: "Software architecture document template", href: "/resources/templates/software-architecture-document-template", kind: "Template" },
  { label: "Test case and defect log template", href: "/resources/templates/test-case-and-defect-log-template", kind: "Template" },
  { label: "How to publish an app", href: "/resources/guides/how-to-publish-an-app", kind: "Guide" },
];

export const SERVICES = [
  { title: "Custom software development", href: "/services/software-development/custom-software-development" },
  { title: "MVP and SaaS development", href: "/services/software-development/mvp-saas-development" },
  { title: "Web application development", href: "/services/software-development/web-application-development" },
  { title: "Mobile app development", href: "/services/software-development/mobile-app-development" },
];
