/*
 * Copy for /resources/templates/feature-prioritisation-rice-template (Dec 2026 SEO task). British English.
 *
 * Accuracy rules:
 *   • Fields named as part of the template must match the real workbook, version 2.0 (UK edition,
 *     12 Dec 2026): public/resources/templates/files/feature-prioritisation-rice-template.xlsx
 *     Sheets: About, Scoring (21 columns, formulas in N (score) and O (rank) for 200 rows), Settings,
 *     Summary (top 10 and checks, formulas), Scales, Decision log. Dropdowns as in the workbook.
 *   • Every calculation shown here was checked by hand and against the workbook in Excel (12 Dec 2026).
 *   • Search intent: scoring and ranking individual features. Not roadmap direction (roadmap template)
 *     or first-release scope (MVP template).
 *   • No statistics, outcomes or client claims in the examples.
 *   • Links: published pages only (checked 12 Dec 2026).
 */

export const RICE_SEO = {
  /** The layout appends " | ClickMasters". */
  title: "RICE Prioritisation Template (Excel)",
  description:
    "Free Excel RICE prioritisation template: score features by reach, impact, confidence and effort, with automatic RICE scores, ranking and a top 10 summary.",
  ogTitle: "Feature Prioritisation RICE Template (Excel) with Automatic Scoring",
  h1: "Feature Prioritisation RICE Template",
};

export const TOC = [
  { id: "what-is", label: "What is RICE?" },
  { id: "calculate", label: "How to calculate" },
  { id: "factors", label: "The four factors" },
  { id: "how-to", label: "How to use it" },
  { id: "example", label: "Example" },
  { id: "interpret", label: "Interpreting scores" },
  { id: "compare", label: "RICE vs other methods" },
  { id: "mistakes", label: "Mistakes" },
  { id: "download", label: "Download" },
  { id: "faq-heading", label: "FAQ" },
];

export const FACTORS = [
  { letter: "R", name: "Reach", q: "How many people or events will this affect in a set period?", unit: "A count, e.g. users per quarter" },
  { letter: "I", name: "Impact", q: "How much will it move the outcome for each person reached?", unit: "A scale: 3, 2, 1, 0.5 or 0.25" },
  { letter: "C", name: "Confidence", q: "How sure are we about the reach and impact estimates?", unit: "A percentage: 100%, 80% or 50%" },
  { letter: "E", name: "Effort", q: "How much work will it take, across every role?", unit: "Person-weeks or person-months" },
];

/** Simple worked calculation (checked: 500 × 1 × 0.8 = 400; 400 ÷ 2 = 200). */
export const SIMPLE_CALC = { reach: "500", impact: "1", confidence: "80%", effort: "2", product: "400", score: "200" };

export const FACTOR_DETAIL = [
  {
    name: "Reach",
    how: "Count the people or events that will actually encounter the feature in your chosen period, using analytics, sales or support data. A checkout change reaches everyone who checks out; an admin setting reaches only administrators.",
    mistake: "Using total registered users for every feature, which inflates reach for anything that only a subset will see.",
  },
  {
    name: "Impact",
    how: "Score the effect on the outcome you care about for each person reached, using a fixed scale: 3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal. Name the outcome first, for example activation or time saved.",
    mistake: "Rating most features 2 or 3. If everything is high impact, the scale stops distinguishing between ideas.",
  },
  {
    name: "Confidence",
    how: "Reflect the evidence behind your reach and impact estimates: 100% for strong data, 80% when one estimate is uncertain, 50% when it is mostly assumption. Below 50%, do discovery before ranking.",
    mistake: "Giving 100% because the team likes the idea. Confidence is about evidence, not enthusiasm.",
  },
  {
    name: "Effort",
    how: "Estimate total effort across design, development, testing and release in one unit, such as person-weeks. Ask the people who will build it, and round up where integrations or new technology are involved.",
    mistake: "Counting only development time, which makes large features look cheaper than they are.",
  },
];

export const STEPS = [
  { title: "Collect the feature ideas", text: "Gather candidates from customers, sales, support, analytics and the team, one per row on the Scoring sheet." },
  { title: "Describe each feature clearly", text: "Name it and write the problem or opportunity it addresses, so everyone scores the same thing." },
  { title: "Define the reach period", text: "Set the period and effort unit once on the Settings sheet; they appear in the column headings." },
  { title: "Estimate reach", text: "Enter a number and the assumption behind it, such as the source of the data." },
  { title: "Assign an impact score", text: "Choose from the dropdown (3 to 0.25) and note the rationale." },
  { title: "Estimate confidence", text: "Choose 100%, 80% or 50% from the dropdown, and record the evidence." },
  { title: "Estimate effort", text: "Enter total effort and what it includes. The template rejects effort of zero or less." },
  { title: "Let the template calculate", text: "The RICE score and rank fill in automatically; the Summary sheet lists the top 10." },
  { title: "Compare and rank", text: "Review the order together, and flag must-do items such as regulatory or security work." },
  { title: "Review assumptions and decide", text: "Challenge the estimates behind close or surprising scores, then record each decision and reason, and log the review." },
];

/** Worked example. Checked: 800×2×0.8/4 = 320; 1500×0.5×0.8/2 = 300; 300×1×0.5/6 = 25. */
export const EXAMPLE_ROWS: string[][] = [
  ["Improved onboarding experience", "800", "2", "80%", "4", "(800 × 2 × 0.8) ÷ 4", "320", "1"],
  ["Automated notifications", "1,500", "0.5", "80%", "2", "(1,500 × 0.5 × 0.8) ÷ 2", "300", "2"],
  ["Advanced reporting dashboard", "300", "1", "50%", "6", "(300 × 1 × 0.5) ÷ 6", "25", "3"],
];

export const INTERPRET = [
  { title: "Rank, then discuss", text: "Use the order to structure the conversation: why is this first, and does that feel right given what we know?" },
  { title: "Look at close scores as ties", text: "320 and 300 are effectively level when the inputs are estimates; other factors should decide between them." },
  { title: "Review the estimates", text: "Surprising results usually come from one input. Check the assumption columns before accepting the order." },
  { title: "Account for dependencies", text: "A lower-scoring feature may need to come first because others depend on it." },
  { title: "Respect constraints", text: "Strategic commitments, regulation, security and contracts can override a numerical ranking. The template’s must-do flag records these." },
];

export const COMPARE: string[][] = [
  ["RICE", "Scores reach, impact, confidence and effort into one number", "Comparing many feature ideas with some data available", "Depends on honest estimates; can hide strategic fit"],
  ["MoSCoW", "Sorts items into Must, Should, Could and Won’t have", "Agreeing the scope of a release or MVP with stakeholders", "No ranking within each group"],
  ["Value vs effort matrix", "Places items on a 2×2 grid of business value and effort", "Quick visual sorting in a workshop", "Value is often subjective; coarse"],
  ["Impact vs effort", "Similar 2×2, focused on the outcome for users", "Finding quick wins among improvement ideas", "Ignores reach and confidence"],
  ["Kano model", "Classifies features as basic, performance or delight, using customer research", "Understanding how customers perceive features", "Needs surveys; does not include effort"],
];

export const MISTAKES = [
  { title: "Inflating reach", fix: "Count only the people who will encounter the feature in the period, from real data." },
  { title: "Rating every feature high impact", fix: "Name the outcome and keep the scale honest; most features are 1 or below." },
  { title: "Confidence without evidence", fix: "Write the evidence in the template; if it is opinion, use 50% or do discovery." },
  { title: "Underestimating effort", fix: "Include design, testing and release, and ask the people who will build it." },
  { title: "Inconsistent periods or units", fix: "Set the period and unit once and re-score everything if they change." },
  { title: "Treating the top score as automatic", fix: "Use the ranking to inform the decision, and record why you differ from it." },
  { title: "Ignoring dependencies and constraints", fix: "Record dependencies and flag must-do work separately from the score." },
];

export const AUDIENCES = [
  { who: "Product managers and product owners", text: "Make prioritisation choices transparent and repeatable." },
  { who: "SaaS founders", text: "Decide between customer requests with limited engineering time." },
  { who: "Software development teams", text: "Contribute effort estimates and see why work is ordered as it is." },
  { who: "Startup teams", text: "Avoid building for the loudest request rather than the largest benefit." },
  { who: "Business analysts", text: "Structure evidence on reach and impact for each option." },
  { who: "Product strategy teams", text: "Compare opportunities across products on the same basis." },
];

export const WORKBOOK = [
  { name: "Scoring", text: "21 columns: feature, problem, source, theme, reach, impact and confidence (dropdowns), effort, an assumption or rationale column for each estimate, the calculated RICE score and rank, must-do flag, dependencies, decision and reason, owner and review date. Formulas cover 200 rows; an error shows if effort is zero or less." },
  { name: "Settings", text: "Reach period, what reach counts and the effort unit, which update the column headings." },
  { name: "Summary", text: "Top 10 features by score, counts by decision, must-do items and checks such as scores without assumptions." },
  { name: "Scales", text: "Impact and confidence scales with typical evidence, and guidance on reach and effort." },
  { name: "Decision log", text: "Each review’s decisions and reasons, including where they differ from the ranking." },
  { name: "About", text: "The formula, how to use the workbook and good practice." },
];

export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is a RICE prioritisation template?", a: ["A spreadsheet for scoring feature ideas with the RICE method. You enter reach, impact, confidence and effort for each idea; the template calculates the score and ranks the list. This one also records the assumptions behind each estimate, must-do items and the final decision."] },
  { q: "What does RICE stand for in product management?", a: ["Reach, Impact, Confidence and Effort: how many people a feature affects, how much it affects each of them, how sure you are of those estimates, and how much work it takes."] },
  { q: "How do you calculate a RICE score?", a: ["Multiply reach by impact and confidence, then divide by effort. For example, 500 users × impact 1 × 80% confidence ÷ 2 person-weeks gives a score of 200."] },
  { q: "What is a good RICE score?", a: ["There is no universal good score. Scores depend on your reach period, units and scales, so they are only meaningful relative to other features scored the same way in the same exercise."] },
  { q: "How is confidence measured in the RICE framework?", a: ["As a percentage that reflects the evidence behind the reach and impact estimates, commonly 100% (strong data), 80% (mostly supported) or 50% (largely assumption). Ideas below 50% usually need more discovery before they are ranked."] },
  { q: "Should RICE scores determine the final feature priority?", a: ["No. They inform the decision. Dependencies, strategy, regulation, security and commitments to customers can all justify a different order, and the reasons should be recorded."] },
  { q: "What is the difference between RICE and MoSCoW prioritisation?", a: ["RICE produces a numerical ranking from four estimates, useful for comparing many ideas. MoSCoW sorts items into Must, Should, Could and Won’t have, useful for agreeing the scope of a release. Many teams use RICE to inform MoSCoW decisions."] },
  { q: "Can the RICE framework be used for software development?", a: ["Yes. It is widely used to prioritise software features, improvements and technical work, as long as effort is estimated by the people who will build it and the same units are used throughout."] },
];

export const RELATED = [
  { label: "Product roadmap template", href: "/resources/templates/product-roadmap-template", kind: "Template" },
  { label: "MVP development planning template", href: "/resources/templates/mvp-development-planning-template", kind: "Template" },
  { label: "Software project scope document template", href: "/resources/templates/software-project-scope-document-template", kind: "Template" },
  { label: "User persona template", href: "/resources/templates/user-persona-template", kind: "Template" },
  { label: "How to build a SaaS MVP", href: "/resources/guides/how-to-build-a-saas-mvp", kind: "Guide" },
];

export const SERVICES = [
  { title: "Software development services", href: "/services/software-development" },
  { title: "Custom software development", href: "/services/software-development/custom-software-development" },
  { title: "MVP and SaaS development", href: "/services/software-development/mvp-saas-development" },
  { title: "Web application development", href: "/services/software-development/web-application-development" },
];
