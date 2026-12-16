/*
 * Copy for /resources/templates/ai-project-evaluation-checklist (Dec 2026 SEO task). British English.
 *
 * Accuracy rules:
 *   • Statements about the template must match the real file, version 2.0 (UK edition, 12 Dec 2026):
 *     public/resources/templates/files/ai-project-evaluation-checklist.xlsx. Seven sheets: About, Assessment (41 questions
 *     in 8 areas; 23 flagged critical), Risk register (rating = likelihood × impact), Summary (counts, critical gaps,
 *     open high risks, indicator, decision record), Launch readiness (20 checks), Test set, Results (pass rates).
 *   • The Summary indicator only counts recorded gaps; there is no overall score or numeric pass threshold. The decision is
 *     recorded by people. Do not describe automated scoring or recommendations.
 *   • Search intent: deciding whether an AI initiative should proceed. Not requirements, agent design or RAG architecture.
 *   • Examples are hypothetical. No client projects, statistics, guaranteed ROI, accuracy or compliance.
 *   • Links: published pages only (checked 12 Dec 2026).
 */

export const EVAL_SEO = {
  /** The layout appends " | ClickMasters" (67 characters in total). The suggested title ran to 70. */
  title: "AI Project Evaluation Checklist | Assess Feasibility",
  description:
    "Free AI project evaluation checklist (Excel): assess value, data readiness, feasibility and risk, then record whether to proceed, add conditions or pause.",
  ogTitle: "AI Project Evaluation Checklist (Excel)",
  h1: "AI Project Evaluation Checklist",
};

export const TOC = [
  { id: "what-is", label: "What is it?" },
  { id: "evaluate", label: "What to evaluate" },
  { id: "use", label: "How to use it" },
  { id: "interpret", label: "Interpreting results" },
  { id: "example", label: "Example" },
  { id: "mistakes", label: "Mistakes" },
  { id: "download", label: "Download" },
  { id: "support", label: "Support" },
  { id: "faq-heading", label: "FAQ" },
];

export const INTRO_QUESTIONS = [
  "Is AI the right solution to this problem?",
  "Does the expected value justify the investment?",
  "Is suitable data available, and may we use it?",
  "Do we have the technical and operational capability?",
  "Can the risks be managed?",
  "Can success be measured and evaluated?",
];

/** Where this checklist sits among related activities. */
export const DISTINCTIONS = [
  { title: "AI project evaluation", text: "Should this specific initiative proceed, proceed with conditions, or be reassessed? This checklist.", current: true },
  { title: "AI readiness assessment", text: "Is the organisation as a whole ready for AI: data, skills, governance and culture? Broader than one project." },
  { title: "Requirements gathering", text: "Once a project is approved, what exactly must it deliver? Objectives, data, functional and non-functional requirements." },
  { title: "Technical architecture planning", text: "How will the approved solution be built: components, data flows, infrastructure and integrations?" },
];

/** The eight assessment areas. Every area is a group of questions on the Assessment sheet (count verified). */
export const AREAS = [
  { n: "1", title: "Business problem and objectives", count: 5, items: ["Is the problem clearly defined, with a baseline?", "Is AI genuinely appropriate?", "Are measurable objectives agreed?", "Is there a named business owner?"] },
  { n: "2", title: "Business value and feasibility", count: 5, items: ["Expected benefits", "Build and running costs", "How return will be measured", "Non-AI alternatives compared"] },
  { n: "3", title: "Data readiness", count: 5, items: ["Availability and location", "Quality, completeness and representativeness", "Ownership, rights and access", "Privacy, retention and preparation effort"] },
  { n: "4", title: "Technical feasibility", count: 5, items: ["Existing infrastructure", "Required integrations", "Model or platform tried on real examples", "Scale, performance and maintenance"] },
  { n: "5", title: "Security, privacy and compliance", count: 5, items: ["DPIA considered where required", "Supplier and model provider data terms", "Access control", "Security risks and sector obligations"] },
  { n: "6", title: "AI risks and reliability", count: 6, items: ["Accuracy and evaluation approach", "Bias and fairness", "Impact of incorrect or invented outputs", "Human oversight, escalation and monitoring"] },
  { n: "7", title: "Team and operational readiness", count: 5, items: ["Technical skills", "Stakeholder time", "Training needs", "Support ownership and change management"] },
  { n: "8", title: "Implementation planning", count: 5, items: ["Scope and priorities", "Dependencies and milestones", "Pilot with stop / continue criteria", "Acceptance criteria and go-live readiness"] },
];

export const STEPS = [
  { title: "Define the business problem", text: "Write down the problem, who has it and today’s baseline before discussing technology." },
  { title: "Gather business and technical information", text: "Involve the business owner, a technical lead and someone who knows the data." },
  { title: "Review data availability and quality", text: "Look at real samples, not descriptions of the data." },
  { title: "Assess value, feasibility and risk", text: "Answer each question Yes, Partly, No or N/A, and add risks to the Risk register." },
  { title: "Identify gaps and dependencies", text: "For every Partly or No, note the gap, the action, an owner and a date." },
  { title: "Record findings and evidence", text: "Link to documents, samples and estimates so the answers can be checked." },
  { title: "Agree the next decision", text: "Review the Summary sheet together and record the decision, conditions and next review date." },
];

export const OUTCOMES = [
  { title: "Proceed", tone: "green", text: "The business case is credible, major dependencies are understood and the risks can be managed. Move on to requirements and planning." },
  { title: "Proceed with conditions", tone: "amber", text: "Important gaps must be closed before full implementation, for example through a data audit or a time-boxed proof of concept with clear stop criteria." },
  { title: "Reassess or pause", tone: "red", text: "The problem, data, value or feasibility is not yet established. Revisit the problem, consider a simpler solution, or wait until the gaps can be closed." },
];

/** Hypothetical illustration only. */
export const EXAMPLE = {
  intro: "A UK lettings agency is considering an AI assistant to answer routine tenant questions about repairs and rent.",
  findings: [
    { area: "Business problem", status: "Yes", note: "Around a third of calls are routine; baseline measured over four weeks." },
    { area: "Business value", status: "Partly", note: "Benefit estimated; running costs at full volume not yet known." },
    { area: "Data readiness", status: "No (critical)", note: "Tenancy information is spread across two systems and partly out of date." },
    { area: "Security and privacy", status: "Partly", note: "DPIA screening done; supplier data terms still under review." },
    { area: "AI risks", status: "Yes", note: "Answers limited to approved content; repairs that sound urgent go straight to a person." },
  ],
  decision: "Proceed with conditions: complete a data clean-up and supplier review, then run a limited pilot before committing to full build.",
};

export const MISTAKES = [
  { title: "Starting with a model, not a problem", fix: "Define the business problem and baseline first." },
  { title: "Assuming AI beats conventional software", fix: "Compare rules, standard software and process changes." },
  { title: "Ignoring data quality and permissions", fix: "Review real samples and confirm the right to use them." },
  { title: "Underestimating integration and running costs", fix: "Estimate the build and the first year of running." },
  { title: "Overlooking human oversight", fix: "Decide where people review or approve outputs." },
  { title: "Vague success criteria", fix: "Agree measurable targets and minimum acceptable levels." },
  { title: "Ignoring security and operational risks", fix: "Record risks with owners and mitigations." },
];

export const FILE_SHEETS = [
  { name: "About", text: "Purpose, sheet guide and how to use the workbook." },
  { name: "Assessment", text: "41 questions in eight areas, each with what good evidence looks like, a critical flag (23 critical), status dropdown (Yes, Partly, No, N/A, Not assessed), evidence, gap or action, owner and due date." },
  { name: "Risk register", text: "Risks with category, likelihood and impact (Low, Medium, High); the rating is calculated; mitigation, owner and status." },
  { name: "Summary", text: "Counts by area, critical gaps and open high risks calculated automatically; an indicator that flags critical gaps; a decision record with conditions, decision-maker and review date." },
  { name: "Launch readiness", text: "20 checks to complete before a pilot and again before launch." },
  { name: "Test set and Results", text: "Real examples with expected outcomes, including cases that should be refused or escalated, and pass rates for two runs." },
];

export const SUPPORT = [
  { title: "AI feasibility and strategy", text: "When the problem, value or choice between AI and simpler options is unclear.", href: "/services/ai-services/ai-consulting-strategy", anchor: "AI consulting and strategy" },
  { title: "Data readiness and integration", text: "When data is spread across systems, inconsistent or hard to access.", href: "/services/ai-services/ai-development", anchor: "AI development" },
  { title: "Custom AI development", text: "When off-the-shelf tools do not fit your processes or data.", href: "/services/ai-services/custom-ai-development", anchor: "custom AI development" },
  { title: "Implementation, testing and monitoring", text: "When you need a pilot built, evaluated against a test set and run reliably.", href: "/services/ai-services", anchor: "AI services" },
];

export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is an AI project evaluation checklist?", a: ["A structured set of questions for deciding whether a specific AI initiative should proceed. It covers the business problem, value, data, technical feasibility, security and privacy, AI risks, team readiness and implementation planning, with evidence recorded for each answer."] },
  { q: "Why should a business evaluate an AI project before implementation?", a: ["Because the most expensive problems, such as unsuitable data, unclear value or unmanageable risk, are cheapest to find before money is committed. Evaluation also creates a shared, written basis for the decision."] },
  { q: "How do you assess whether an AI project is feasible?", a: ["Check that suitable data exists and may be used, that the integrations are possible, that a model or platform works on a small set of real examples, and that you have the skills and budget to build and run it."] },
  { q: "What factors determine AI project readiness?", a: ["A clearly defined problem with a business owner, usable data, the necessary skills and stakeholder time, agreed success measures, human oversight where decisions matter, and someone responsible for support after launch."] },
  { q: "How do you evaluate the business value of an AI project?", a: ["Measure today’s baseline, estimate the improvement and its value, set it against build and running costs, compare simpler alternatives, and agree how the result will be measured after launch. Treat estimates as assumptions to test in a pilot."] },
  { q: "Why is data readiness important for AI projects?", a: ["AI systems depend on the data they use or learn from. Missing, outdated or unrepresentative data, or data you lack the right to use, can make a project fail however good the model is."] },
  { q: "What are the common risks to assess before starting an AI project?", a: ["Incorrect or invented outputs, bias, personal data and supplier terms, security threats such as prompt injection, over-reliance without human review, running costs, and lack of ownership after launch."] },
  { q: "What is the difference between AI project evaluation and AI project requirements?", a: ["Evaluation decides whether a project should go ahead and under what conditions. Requirements come afterwards and define what the approved project must deliver: objectives, data, functionality, quality and acceptance criteria."] },
];

export const RELATED = [
  { label: "AI project requirements template", href: "/resources/templates/ai-project-requirements-template", kind: "Template" },
  { label: "Software project scope document template", href: "/resources/templates/software-project-scope-document-template", kind: "Template" },
  { label: "Software architecture document template", href: "/resources/templates/software-architecture-document-template", kind: "Template" },
  { label: "AI readiness assessment", href: "/resources/free-tools/ai-readiness-assessment", kind: "Free tool" },
  { label: "AI ROI calculator", href: "/resources/free-tools/ai-roi-calculator", kind: "Free tool" },
];
