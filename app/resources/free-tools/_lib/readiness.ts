/*
 * AI Readiness Assessment: questions, scoring and recommendations.
 * Used by ../_components/hub/AiReadinessTool.tsx on /resources/free-tools/ai-readiness-assessment.
 * Pure functions with no browser APIs, network access or storage. Tests: ./readiness.test.mjs.
 *
 * SCORING MODEL (published on the page, keep it in step with READINESS_SCORING_TEXT):
 *   • 20 questions in five steps. 17 are scored; business size, industry and main objective
 *     tailor the advice and are not scored.
 *   • Each scored answer is worth 0, 1, 2 or 3 (options are listed from least to most ready).
 *   • Five areas, with weights adding up to 100:
 *       Digital foundations 10 · Data 25 · Technology 20 · People & processes 20 · Strategy & governance 25
 *   • Area points = weight × (sum of the area's answers ÷ the most it could score).
 *     The overall score is the sum of area points, rounded to a whole number (0–100).
 *   • Area status: 67% or more = strong; 34–66% = developing; 33% or less = priority gap.
 *   • Levels: 0–39 Getting Started, 40–69 Developing, 70–100 Ready to Scale.
 *   • A recommendation is shown for every scored answer worth 0 or 1.
 */

export type FieldErrors = Record<string, string>;
export type Validated<T> = { ok: true; result: T } | { ok: false; errors: FieldErrors };

export type AreaId = "foundations" | "data" | "technology" | "people" | "governance";
export type StepId = "profile" | "data" | "technology" | "people" | "governance";

/** A scored question: four options from least (0) to most (3) ready. */
export type ScoredQuestion = {
  id: string;
  kind: "scored";
  area: AreaId;
  /** Short label used in errors, the report and recommendations. */
  label: string;
  question: string;
  help?: string;
  options: [string, string, string, string];
  /** Shown when the answer is worth 0 or 1. */
  recommendation: string;
};
/** A context question: tailors advice, not scored. */
export type ContextQuestion = {
  id: string;
  kind: "context";
  label: string;
  question: string;
  help?: string;
  input: "radio" | "select";
  options: [string, string][];
};
export type Question = ScoredQuestion | ContextQuestion;

export type Step = { id: StepId; title: string; intro: string; questions: Question[] };

export const AREAS: Record<AreaId, { title: string; weight: number; strong: string; gap: string; firstStep: string }> = {
  foundations: {
    title: "Digital foundations",
    weight: 10,
    strong: "Most of your day-to-day work already runs through digital systems, which gives AI something to connect to.",
    gap: "Much of your work still runs on paper, email or disconnected spreadsheets, which limits what AI can reach.",
    firstStep: "Move one high-volume, paper- or email-based process into a shared digital system, so its data is captured in one place before you add AI to it.",
  },
  data: {
    title: "Data",
    weight: 25,
    strong: "The data you need is largely recorded, reliable, organised and accessible: the foundation most AI work depends on.",
    gap: "Gaps in what is recorded, its accuracy, organisation or access would limit the results of most AI tools.",
    firstStep: "Pick the data behind one process you want to improve, give it an owner, and fix how it is recorded, checked and stored before choosing an AI tool.",
  },
  technology: {
    title: "Technology",
    weight: 20,
    strong: "Your systems are established and can share data, so AI can be connected to them rather than bolted on.",
    gap: "Systems that cannot share data, or legacy hosting, would make AI harder to connect, secure and maintain.",
    firstStep: "List your core systems and check which can share data through an API or built-in integration; that list shows where AI can realistically plug in.",
  },
  people: {
    title: "People & processes",
    weight: 20,
    strong: "You know where time goes, and your team has the skills and willingness to adopt new ways of working.",
    gap: "Unclear processes, limited skills or staff concerns could slow adoption, even if the technology works.",
    firstStep: "Map one repetitive process step by step with the people who do it, recording how often it runs and how long it takes; involve them from the start.",
  },
  governance: {
    title: "Strategy & governance",
    weight: 25,
    strong: "You have clear goals for AI and rules for data protection, human review and security.",
    gap: "Without clear goals and agreed rules for data, oversight and security, AI use is hard to measure and to keep safe.",
    firstStep: "Agree a short AI use policy: which tools may be used, what data may go into them, and who reviews outputs before they are relied on.",
  },
};

const AREA_ORDER: AreaId[] = ["foundations", "data", "technology", "people", "governance"];

export const BUSINESS_SIZES: [string, string][] = [
  ["micro", "1–9 people"],
  ["small", "10–49 people"],
  ["medium", "50–249 people"],
  ["large", "250 or more people"],
];

export const INDUSTRIES: [string, string][] = [
  ["professional", "Professional services (legal, accounting, consulting)"],
  ["retail", "Retail and e-commerce"],
  ["manufacturing", "Manufacturing and engineering"],
  ["health", "Healthcare and social care"],
  ["finance", "Financial services and insurance"],
  ["education", "Education and training"],
  ["logistics", "Logistics, transport and wholesale"],
  ["hospitality", "Hospitality, travel and leisure"],
  ["property", "Construction and property"],
  ["technology", "Technology and software"],
  ["nonprofit", "Charity and public sector"],
  ["other", "Other"],
];

/** Typical starting points, given as ideas to explore, not as claims of results. */
export const INDUSTRY_IDEAS: Record<string, string[]> = {
  professional: ["Drafting first versions of letters, reports and proposals for a professional to review", "Summarising meetings, calls and long documents", "Sorting and routing incoming enquiries"],
  retail: ["Answering common customer questions about orders, returns and delivery", "Drafting product descriptions from your product data", "Forecasting demand from your sales history"],
  manufacturing: ["Spotting early signs of equipment faults from machine data", "Checking product quality from images", "Extracting data from purchase orders, delivery notes and certificates"],
  health: ["Reducing administration such as referral letters and appointment scheduling", "Summarising notes for a clinician or care professional to check", "Triaging routine enquiries to the right team"],
  finance: ["Extracting information from onboarding and claims documents", "Flagging unusual transactions or cases for human review", "Drafting client communications for compliance review"],
  education: ["Drafting learning materials and assessments for staff to review", "Answering routine questions from learners and parents", "Automating enrolment and timetabling administration"],
  logistics: ["Planning routes and loads", "Processing delivery notes, invoices and customs documents", "Predicting delivery times and keeping customers updated"],
  hospitality: ["Handling booking and availability enquiries", "Forecasting demand to plan staffing and stock", "Summarising guest reviews to find recurring issues"],
  property: ["Summarising tenders, contracts and specifications", "Drafting site, inspection and progress reports", "Triaging maintenance and repair requests"],
  technology: ["Triaging support tickets and suggesting answers", "Drafting and updating documentation", "Assisting developers, with code review and testing in place"],
  nonprofit: ["Handling routine enquiries from the public or service users", "Drafting funding bids and reports for review", "Summarising case notes and consultation responses"],
  other: ["Automating a high-volume administrative task", "Answering routine customer or supplier questions", "Summarising long documents or meetings"],
};

export const OBJECTIVES: { id: string; label: string; focus: string; pilot: [string, string, string] }[] = [
  {
    id: "time",
    label: "Save time on routine admin",
    focus: "routine administration",
    pilot: [
      "Choose one routine admin task, such as data entry or invoice handling, and record how often it happens and how long it takes. That gives you a baseline to judge any AI or automation against later.",
      "Run a time-boxed pilot that automates part of one routine admin task, with a target such as hours saved per week, and keep a person checking the results.",
      "Look across departments for admin tasks with the same pattern as your strongest use case, and reuse what you have built rather than starting each one from scratch.",
    ],
  },
  {
    id: "customers",
    label: "Improve customer service",
    focus: "customer service",
    pilot: [
      "Collect the questions customers ask most often, and how they are answered today. Clear, approved answers are the starting point for any AI assistant.",
      "Pilot AI on one customer channel, for example drafting replies to common emails for staff to approve, and measure response times and accuracy.",
      "Extend AI support to more channels or questions, with clear hand-offs to people and regular checks of answer quality.",
    ],
  },
  {
    id: "decisions",
    label: "Make better decisions from data",
    focus: "decision-making",
    pilot: [
      "Decide which two or three decisions you most want to improve, and which data would inform them. Then check whether that data is recorded reliably.",
      "Pilot a forecast or analysis for one decision, comparing it with how the decision is made today before relying on it.",
      "Build the analyses that proved useful into regular reporting, with an owner who monitors their accuracy over time.",
    ],
  },
  {
    id: "growth",
    label: "Grow sales and marketing",
    focus: "sales and marketing",
    pilot: [
      "Write down your sales and marketing steps, from first enquiry to sale, and note where time goes or leads are lost.",
      "Pilot AI on one step, such as qualifying enquiries or drafting campaign content for review, and compare results with your current approach.",
      "Connect AI to your CRM and marketing systems so that tested uses run consistently, and measure the effect on conversion.",
    ],
  },
  {
    id: "risk",
    label: "Reduce errors and risk",
    focus: "error and risk reduction",
    pilot: [
      "Record where errors occur today and what they cost in rework or complaints. That shows where checks would help most.",
      "Pilot AI to flag likely errors or unusual cases in one process for a person to review, and track how many it catches and misses.",
      "Make tested checks part of the process, with clear thresholds for when a person must review, and monitor them over time.",
    ],
  },
  {
    id: "products",
    label: "Develop new products or services",
    focus: "new products and services",
    pilot: [
      "Describe the customer problem a new AI-enabled product or service would solve, and test the idea with a few customers before building.",
      "Build a small prototype around the core feature and test it with real users, with clear criteria for continuing.",
      "Plan the product for production: data pipelines, monitoring, security and support, and how it will be maintained as models change.",
    ],
  },
];

const q = (area: AreaId, id: string, label: string, question: string, options: ScoredQuestion["options"], recommendation: string, help?: string): ScoredQuestion =>
  ({ id, kind: "scored", area, label, question, options, recommendation, help });

export const STEPS: Step[] = [
  {
    id: "profile",
    title: "Business Profile",
    intro: "Tell us about your business. Size, industry and objective tailor your advice; only digital maturity is scored.",
    questions: [
      { id: "size", kind: "context", label: "Business size", question: "How many people work in your business?", input: "radio", options: BUSINESS_SIZES },
      { id: "industry", kind: "context", label: "Industry", question: "Which industry is your business in?", input: "select", options: INDUSTRIES, help: "Choose the closest match, or Other." },
      { id: "objective", kind: "context", label: "Main objective", question: "What is your main business objective for AI right now?", input: "radio", options: OBJECTIVES.map((o) => [o.id, o.label]) },
      q("foundations", "digital", "Digital maturity", "Which best describes how your business runs day to day?", [
        "Mostly on paper, email and individual spreadsheets",
        "Some cloud tools, but many manual hand-overs between them",
        "Most core work happens in shared digital systems",
        "Digital from end to end, with performance routinely measured",
      ], "Bring your most important process into a shared digital system first. AI works on digital information, so paper and personal spreadsheets limit what it can do."),
    ],
  },
  {
    id: "data",
    title: "Data Readiness",
    intro: "AI learns from, and works on, your business information. These questions cover what you record and how usable it is.",
    questions: [
      q("data", "dataAvailability", "Data availability", "How much of the data you would need for AI is already recorded digitally?", [
        "Very little: most knowledge is in people's heads or on paper",
        "Some, but there are large gaps",
        "Most of it, though some records are incomplete",
        "Almost all of it, recorded consistently",
      ], "Start recording the information behind one process you want to improve, consistently and in a digital system, for a few months before relying on AI."),
      q("data", "dataQuality", "Data quality", "How accurate and up to date is your key business data?", [
        "Often wrong or out of date, with no checks",
        "Mixed: we fix errors when we notice them",
        "Mostly reliable, with occasional checks",
        "Reliable, with named owners and regular checks",
      ], "Give your key data sets a named owner and a simple routine for checking and correcting them. AI tools repeat the errors in the data they are given."),
      q("data", "dataOrganisation", "Data organisation", "How is your business data organised?", [
        "Scattered across personal files, inboxes and paper",
        "Spread over several systems and spreadsheets in different formats",
        "Mostly in central systems with consistent formats",
        "Central, consistently structured and documented",
      ], "Agree where each type of data lives and a consistent format for it, such as one customer list rather than several. This makes data far easier to use with AI."),
      q("data", "dataAccess", "Access to information", "How easily can the right people get the business information they need?", [
        "With difficulty: it means asking around or re-keying data",
        "It is possible, but slow or needs manual exports",
        "Usually easily, through shared systems or reports",
        "Easily, with controlled access and self-service reporting",
      ], "Set up controlled access to key information, for example shared reports or permissions in your main systems, so data can be used without manual exports."),
    ],
  },
  {
    id: "technology",
    title: "Technology Readiness",
    intro: "AI usually connects to the software you already use. These questions cover your systems, integrations, hosting and automation.",
    questions: [
      q("technology", "software", "Business software", "Which best describes your core business software?", [
        "Mainly spreadsheets, email and paper",
        "Some off-the-shelf tools, used separately",
        "Established systems, such as a CRM, accounting or ERP system, for most core work",
        "Established, well-maintained systems for nearly all core work",
      ], "Before adding AI, make sure your core work runs in established systems, such as a CRM or accounting package, that AI tools can connect to."),
      q("technology", "integration", "API and integration availability", "Can your systems share data with other software, for example through APIs?", [
        "No, or we do not know",
        "Only through manual exports and imports",
        "Some connect through APIs or built-in integrations",
        "Most key systems have documented APIs or integrations in use",
      ], "Check which of your systems offer an API or built-in integrations. Your software supplier can usually tell you, and it decides how easily AI can connect."),
      q("technology", "cloud", "Cloud infrastructure", "Where are your main systems hosted?", [
        "On individual computers or an ageing local server",
        "A mix, with significant on-premises or legacy systems",
        "Mostly cloud or managed hosting",
        "Cloud or managed hosting, with clear security and backup arrangements",
      ], "Review where key systems and data are hosted, and plan how to bring them onto supported, secure hosting with backups. Most AI services run in the cloud."),
      q("technology", "automation", "Current automation", "How much of your work is already automated?", [
        "None: tasks are done by hand",
        "A few simple automations, such as email rules or templates",
        "Several workflows automated between systems",
        "Automation is used widely and monitored",
      ], "Try simple, rule-based automation of a routine task first. It builds confidence and shows where AI would add more than fixed rules can."),
    ],
  },
  {
    id: "people",
    title: "People and Processes",
    intro: "Technology only helps if people use it. These questions cover your processes, skills and attitudes to change.",
    questions: [
      q("people", "repetitive", "Repetitive manual tasks", "How well do you understand where repetitive manual work happens?", [
        "We have not looked at where the time goes",
        "We know some tasks are repetitive, but have not documented them",
        "Key repetitive tasks are identified and roughly measured",
        "They are documented, with volumes and time spent recorded",
      ], "Ask each team to list their most repetitive tasks and estimate how often they happen and how long they take. That list is where good AI use cases come from."),
      q("people", "familiarity", "Team familiarity with AI", "How familiar is your team with AI tools?", [
        "Little or no awareness",
        "A few people experiment informally",
        "Many use AI tools for some tasks, with guidance",
        "Widely used, with training and shared good practice",
      ], "Run a short, practical introduction to AI tools for your team, covering what they do well, where they make mistakes and the rules for using them at work."),
      q("people", "skills", "Internal technical capability", "What technical capability do you have in-house?", [
        "None: we rely on suppliers for most IT",
        "Someone looks after IT alongside another role",
        "A dedicated IT or digital person or team",
        "IT or development skills, including data or AI experience",
      ], "Name an internal owner for AI work, even part-time, and decide which skills you will build in-house and which you will get from a partner."),
      q("people", "willingness", "Staff willingness", "How willing are staff to change how they work with AI?", [
        "Concerned or resistant",
        "Unsure, and in need of reassurance",
        "Generally open, if it helps their work",
        "Keen, and involved in finding opportunities",
      ], "Talk openly with staff about why you are considering AI and what it means for their roles, and involve the people who do the work in choosing and testing it."),
    ],
  },
  {
    id: "governance",
    title: "AI Strategy and Governance",
    intro: "Clear goals and sensible rules make AI measurable and safe to use. These questions cover strategy, data protection, oversight and security.",
    questions: [
      q("governance", "objectives", "Defined AI objectives", "Have you defined what you want AI to achieve?", [
        "Not yet",
        "A general interest, but no specific goals",
        "Specific goals for one or two use cases",
        "Specific, measurable goals with an owner and budget",
      ], "Write down one or two specific goals for AI, such as hours saved on a named task or faster responses to customers, and how you will measure them."),
      q("governance", "dataProtection", "Data protection awareness", "How well does your business consider data protection (UK GDPR) when using AI?", [
        "It has not been considered",
        "We are aware of it, but have not applied it to AI",
        "Considered, with guidance on what data may be used in AI tools",
        "Built into how we choose and assess AI tools, including impact assessments where needed",
      ], "Decide what personal and confidential data may and may not be entered into AI tools, and check your obligations under UK GDPR before using AI on personal data."),
      q("governance", "oversight", "Human oversight", "How would people check AI outputs before they are used?", [
        "This has not been considered",
        "Informally: it depends on the person",
        "Review steps are agreed for important outputs",
        "Defined human review, accountability and escalation",
      ], "Agree which AI outputs must be checked by a person before use, who is accountable for them, and what to do when something looks wrong."),
      q("governance", "policies", "Security and governance policies", "Do your security and governance policies cover AI?", [
        "We have no relevant policies",
        "General IT or security policies, but nothing on AI",
        "An acceptable-use policy or guidance for AI tools",
        "An AI policy, risk assessment and regular review",
      ], "Add AI to your existing IT and security policies, covering approved tools, data handling and how AI-related risks are reviewed."),
    ],
  },
];

export const ALL_QUESTIONS: Question[] = STEPS.flatMap((s) => s.questions);
export const SCORED_QUESTIONS = ALL_QUESTIONS.filter((x): x is ScoredQuestion => x.kind === "scored");
export const QUESTION_LABELS: Record<string, string> = Object.fromEntries(ALL_QUESTIONS.map((x) => [x.id, x.label]));

export const READINESS_LEVELS = [
  { min: 70, name: "Ready to Scale", text: "Most of the foundations for AI are in place. Focus on use cases with measurable value, monitoring and governance as you scale what works." },
  { min: 40, name: "Developing", text: "You have useful foundations, with some gaps. A focused, measured pilot on one process is a sensible next step while you close the gaps below." },
  { min: 0, name: "Getting Started", text: "The groundwork comes first: organising data and processes and agreeing simple rules for AI will make any later project far more likely to succeed." },
] as const;
export type LevelName = (typeof READINESS_LEVELS)[number]["name"];

export const STRONG_PCT = 67;
export const GAP_PCT = 33;

export type Answers = Record<string, string | undefined>;
export type AreaScore = {
  id: AreaId; title: string; weight: number;
  /** Area points, one decimal place. */
  points: number;
  /** Share of the area's maximum, 0–100. */
  pct: number;
  status: "strong" | "developing" | "gap";
};
export type Recommendation = { area: string; question: string; text: string };
export type ReadinessResult = {
  score: number;
  level: LevelName;
  levelText: string;
  areas: AreaScore[];
  strengths: { area: string; text: string }[];
  improvements: { area: string; text: string; status: "developing" | "gap" }[];
  recommendations: Recommendation[];
  nextSteps: [string, string, string];
  ideas: string[];
  profile: { size: string; industry: string; objective: string };
};

const scoredValue = (raw: string | undefined): number | null => (raw !== undefined && /^[0-3]$/.test(raw) ? Number(raw) : null);
const optionLabel = (x: ContextQuestion, v: string | undefined) => x.options.find(([k]) => k === v)?.[1];

/** Errors for one step: every question is required. */
export function validateStep(stepIndex: number, answers: Answers): FieldErrors {
  const errors: FieldErrors = {};
  for (const x of STEPS[stepIndex]?.questions ?? []) {
    const v = answers[x.id];
    if (x.kind === "scored" ? scoredValue(v) === null : !optionLabel(x, v)) {
      errors[x.id] = x.kind === "context" && x.input === "select" ? "Choose an option from the list." : "Choose an answer.";
    }
  }
  return errors;
}

export function assessReadiness(answers: Answers): Validated<ReadinessResult> {
  const errors: FieldErrors = Object.assign({}, ...STEPS.map((_, i) => validateStep(i, answers)));
  if (Object.keys(errors).length) return { ok: false, errors };

  const areas: AreaScore[] = AREA_ORDER.map((id) => {
    const qs = SCORED_QUESTIONS.filter((x) => x.area === id);
    const raw = qs.reduce((s, x) => s + (scoredValue(answers[x.id]) as number), 0);
    const share = raw / (qs.length * 3);
    const pct = Math.round(share * 100);
    return {
      id, title: AREAS[id].title, weight: AREAS[id].weight,
      points: Math.round(AREAS[id].weight * share * 10) / 10,
      pct,
      status: pct >= STRONG_PCT ? "strong" : pct <= GAP_PCT ? "gap" : "developing",
    };
  });
  const exact = AREA_ORDER.reduce((s, id) => {
    const qs = SCORED_QUESTIONS.filter((x) => x.area === id);
    return s + AREAS[id].weight * qs.reduce((t, x) => t + (scoredValue(answers[x.id]) as number), 0) / (qs.length * 3);
  }, 0);
  const score = Math.round(exact);
  const level = READINESS_LEVELS.find((l) => score >= l.min) ?? READINESS_LEVELS[READINESS_LEVELS.length - 1];

  // Weakest first: by points missing (weight × shortfall), so heavier areas lead on ties.
  const gapSize = (a: AreaScore) => a.weight * (100 - a.pct);
  const weak = areas.filter((a) => a.status !== "strong").sort((a, b) => gapSize(b) - gapSize(a));
  const rank = (id: AreaId) => { const i = weak.findIndex((a) => a.id === id); return i < 0 ? weak.length : i; };

  const recommendations: Recommendation[] = SCORED_QUESTIONS
    .map((x) => ({ x, v: scoredValue(answers[x.id]) as number }))
    .filter(({ v }) => v <= 1)
    .sort((a, b) => rank(a.x.area) - rank(b.x.area) || a.v - b.v)
    .map(({ x }) => ({ area: AREAS[x.area].title, question: x.label, text: x.recommendation }));

  const objective = OBJECTIVES.find((o) => o.id === answers.objective)!;
  const levelIdx = level.name === "Getting Started" ? 0 : level.name === "Developing" ? 1 : 2;
  const byId = Object.fromEntries(areas.map((a) => [a.id, a])) as Record<AreaId, AreaScore>;

  // Three next steps: fix the biggest gap, a pilot matched to the objective and level, then
  // governance or people if they still need work, otherwise measurement.
  const steps: string[] = [];
  steps.push(weak.length ? AREAS[weak[0].id].firstStep : "Shortlist two or three use cases and rank them by likely value, feasibility with your current data and systems, and risk.");
  steps.push(objective.pilot[levelIdx]);
  const third = (["governance", "people"] as AreaId[]).find((id) => byId[id].status !== "strong" && (!weak.length || weak[0].id !== id));
  steps.push(third ? AREAS[third].firstStep : "Decide how you will measure success, such as time saved, error rates or response times, before you start, and take this assessment again in three to six months.");

  const sizeQ = ALL_QUESTIONS.find((x) => x.id === "size") as ContextQuestion;
  const industryQ = ALL_QUESTIONS.find((x) => x.id === "industry") as ContextQuestion;

  return {
    ok: true,
    result: {
      score,
      level: level.name,
      levelText: level.text,
      areas,
      strengths: areas.filter((a) => a.status === "strong").map((a) => ({ area: a.title, text: AREAS[a.id].strong })),
      improvements: weak.map((a) => ({ area: a.title, text: AREAS[a.id].gap, status: a.status as "developing" | "gap" })),
      recommendations,
      nextSteps: steps as [string, string, string],
      ideas: INDUSTRY_IDEAS[answers.industry as string] ?? INDUSTRY_IDEAS.other,
      profile: { size: optionLabel(sizeQ, answers.size)!, industry: optionLabel(industryQ, answers.industry)!, objective: objective.label },
    },
  };
}

/** Plain-text report for printing, copying and downloading. */
export function readinessReport(r: ReadinessResult): string {
  const lines = [
    "AI READINESS ASSESSMENT: RESULTS",
    "ClickMasters free tool: /resources/free-tools/ai-readiness-assessment",
    "",
    `Business size: ${r.profile.size}`,
    `Industry: ${r.profile.industry}`,
    `Main objective: ${r.profile.objective}`,
    "",
    `Overall score: ${r.score} / 100`,
    `Readiness level: ${r.level}`,
    r.levelText,
    "",
    "SCORE BY AREA",
    ...r.areas.map((a) => `- ${a.title}: ${a.points} / ${a.weight} points (${a.pct}%, ${a.status === "strong" ? "strong" : a.status === "gap" ? "priority gap" : "developing"})`),
    "",
    "STRONG AREAS",
    ...(r.strengths.length ? r.strengths.map((s) => `- ${s.area}: ${s.text}`) : ["- None yet."]),
    "",
    "IMPROVEMENT OPPORTUNITIES (biggest gap first)",
    ...(r.improvements.length ? r.improvements.map((s) => `- ${s.area}: ${s.text}`) : ["- None: every area scored 67% or more."]),
    "",
    "RECOMMENDATIONS BASED ON YOUR ANSWERS",
    ...(r.recommendations.length ? r.recommendations.map((x) => `- ${x.question} (${x.area}): ${x.text}`) : ["- No answers scored 0 or 1."]),
    "",
    "THREE PRACTICAL NEXT STEPS",
    ...r.nextSteps.map((s, i) => `${i + 1}. ${s}`),
    "",
    `IDEAS TO EXPLORE IN ${r.profile.industry.toUpperCase()}`,
    ...r.ideas.map((s) => `- ${s}`),
    "",
    "This is an indicative self-assessment based on your answers. It is not a certified technical, security or compliance audit and does not guarantee any business outcome.",
  ];
  return lines.join("\n");
}
