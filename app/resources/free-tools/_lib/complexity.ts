/*
 * AI Project Complexity Estimator (/resources/free-tools/ai-project-complexity-estimator).
 * Self-contained (no imports) so it runs in the browser, on the server and directly under
 * Node's test runner (complexity.test.mjs).
 *
 * ─────────────────────────────── SCORING RULES ───────────────────────────────
 * Every scored answer belongs to exactly one of six categories and adds a fixed number of
 * points ("raw points") to that category. Nothing is random and nothing is double-counted.
 *
 *   Category                      Weight   Cap (raw points that earn the full weight)
 *   Features and users              20       20
 *   AI architecture                 25       26
 *   Data                            20       16
 *   Integrations                    15       16
 *   Security and compliance         10       14
 *   Deployment and infrastructure   10       14
 *                                  ───
 *                                  100
 *
 *   category score = min(raw points, cap) ÷ cap × weight, rounded to one decimal place
 *   overall score  = sum of the six category scores, rounded to the nearest whole number
 *
 * Caps sit below the maximum possible raw points, so a category reaches its full weight
 * once it is demanding, without needing every option ticked. Adding an answer can never
 * lower a score. The point value of every answer is listed with the options below.
 *
 * Levels (indicative planning categories, not industry-certified benchmarks):
 *   0–29 Low · 30–59 Moderate · 60–79 High · 80–100 Very High
 *
 * Project name, objective and target users are not scored: they personalise the report.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type CategoryId = "features" | "ai" | "data" | "integrations" | "security" | "deployment";
export const CATEGORIES: { id: CategoryId; title: string; weight: number; cap: number; text: string }[] = [
  { id: "features", title: "Features and users", weight: 20, cap: 20, text: "How many features are needed, how demanding each one is, and how many user roles need different permissions." },
  { id: "ai", title: "AI architecture", weight: 25, cap: 26, text: "The type of AI system and the AI capabilities it needs, from calling an existing model to building or fine-tuning your own." },
  { id: "data", title: "Data", weight: 20, cap: 16, text: "The kinds of data involved, how much of it there is, how current it must be and how sensitive it is." },
  { id: "integrations", title: "Integrations", weight: 15, cap: 16, text: "The systems the project must connect to, and how modern and well documented they are." },
  { id: "security", title: "Security and compliance", weight: 10, cap: 14, text: "Access control, audit, encryption and compliance requirements." },
  { id: "deployment", title: "Deployment and infrastructure", weight: 10, cap: 14, text: "Where and how the system runs: mobile apps, multi-tenant hosting, private or on-premise deployment and availability targets." },
];

export type Opt = {
  id: string; label: string; points: number; category: CategoryId;
  /** Likely component this answer implies. */ component?: string;
  /** Technical challenge this answer introduces. */ challenge?: string;
  /** Question to clarify before a formal estimate. */ question?: string;
  /** Selecting this clears the other options in its group. */ exclusive?: boolean;
};

// ── A. Project overview ─────────────────────────────────────────────────────
/** Project type: scored under AI architecture (it sets the baseline AI design). */
export const PROJECT_TYPES: Opt[] = [
  { id: "chatbot", label: "AI chatbot", points: 2, category: "ai", component: "Chat interface with conversation history and hand-off to a person", challenge: "Keeping answers accurate and on-topic, with a clear fallback when the chatbot is unsure." },
  { id: "rag", label: "AI knowledge assistant / RAG", points: 4, category: "ai", component: "Document ingestion, indexing and retrieval pipeline with cited answers", challenge: "Retrieval quality depends on how documents are structured, kept up to date and permissioned." },
  { id: "agent", label: "AI agent", points: 6, category: "ai", component: "Agent orchestration layer with tool permissions, limits and an audit trail", challenge: "Agents take actions, so permissions, limits and failure handling must be designed and tested carefully." },
  { id: "workflow", label: "Workflow automation", points: 3, category: "ai", component: "Workflow engine with AI decision or drafting steps", challenge: "Defining what happens when an AI step fails or is uncertain, so the workflow never stalls silently." },
  { id: "predictive", label: "Predictive analytics", points: 5, category: "ai", component: "Data pipeline, model training and a prediction service", challenge: "Predictions need enough clean historical data and must be measured against a simple baseline." },
  { id: "generative", label: "Generative AI application", points: 3, category: "ai", component: "Prompt management, output templates and a review step for generated content", challenge: "Generated content can be wrong or off-brand; decide where people review it before use." },
  { id: "custom", label: "Custom AI software", points: 6, category: "ai", component: "Custom application architecture with embedded AI services", challenge: "A bespoke product combines software and AI risks, so scope control matters from the start." },
  { id: "other", label: "Other", points: 4, category: "ai", component: "Core application to be defined during discovery", challenge: "The project type is still open; a discovery phase should come before any estimate." },
];

/** Expected user roles: scored under Features and users. */
export function rolePoints(roles: number): number {
  if (roles <= 1) return 0;
  if (roles <= 3) return 2;
  if (roles <= 6) return 4;
  return 6;
}

// ── B. Core features ────────────────────────────────────────────────────────
export const FEATURES: Opt[] = [
  { id: "auth", label: "User authentication", points: 2, category: "features", component: "User accounts, sign-in and password or single sign-on handling" },
  { id: "adminDash", label: "Admin dashboard", points: 3, category: "features", component: "Admin dashboard for managing users, content and settings" },
  { id: "userDash", label: "User dashboard", points: 2, category: "features", component: "User dashboard showing each user's own items and status" },
  { id: "documents", label: "Document processing", points: 4, category: "features", component: "Document upload, parsing and extraction pipeline with an exceptions queue", challenge: "Document quality and layout vary, so extraction needs validation and a way for people to handle exceptions.", question: "What document formats and volumes are expected, and how varied are their layouts?" },
  { id: "conversation", label: "AI conversation interface", points: 3, category: "features", component: "Conversational user interface with streaming responses and feedback controls" },
  { id: "workflows", label: "Automated workflows", points: 4, category: "features", component: "Workflow rules, triggers and status tracking", question: "Which steps in the workflow must a person approve, and what happens when a step fails?" },
  { id: "reporting", label: "Reporting and analytics", points: 3, category: "features", component: "Reporting and analytics views, including AI usage and quality metrics" },
  { id: "notifications", label: "Notifications", points: 1, category: "features", component: "Email or in-app notifications" },
  { id: "mobile", label: "Mobile application", points: 5, category: "deployment", component: "Mobile app (native or cross-platform) with secure API access", challenge: "A mobile app adds device testing, app store review and a second release process.", question: "Is a mobile app needed for the first release, and for iOS, Android or both?" },
  { id: "multiTenant", label: "Multi-tenant architecture", points: 6, category: "deployment", component: "Multi-tenant data model with tenant isolation and per-tenant configuration", challenge: "Each customer's data and AI context must be kept strictly separate, including in search indexes and logs." },
  { id: "customIntegrations", label: "Custom integrations", points: 3, category: "integrations", component: "Custom integration layer (APIs, webhooks or file exchange)", question: "Which systems need a custom integration, and is there documentation or a test environment for each?" },
];

// ── C. AI requirements ──────────────────────────────────────────────────────
export const AI_REQUIREMENTS: Opt[] = [
  { id: "none", label: "No AI functionality selected yet", points: 0, category: "ai", exclusive: true, challenge: "No AI capability has been chosen yet, so the most important technical decision is still open.", question: "Which task should AI perform first, and how will you judge whether it does it well enough?" },
  { id: "existingModel", label: "Existing AI model integration", points: 2, category: "ai", component: "Integration with an existing AI model through its API, with prompt and cost controls", question: "Are there restrictions on which AI providers may process your data?" },
  { id: "customModel", label: "Custom AI model development", points: 8, category: "ai", component: "Model development pipeline: data preparation, training, evaluation and deployment", challenge: "Building a model needs suitable training data, an evaluation method and ongoing monitoring for drift.", question: "Is there enough labelled historical data to train and evaluate a model?" },
  { id: "rag", label: "RAG / knowledge retrieval", points: 5, category: "ai", component: "Retrieval layer: document chunking, embeddings, vector search and citations", challenge: "Answers are only as good as retrieval: document quality, permissions and freshness all need managing.", question: "Which document sources are in scope, and do access permissions differ between users?" },
  { id: "agents", label: "AI agents", points: 7, category: "ai", component: "Agent tools with scoped permissions, action limits and an audit trail", challenge: "Agents that take multi-step actions need strict permissions and thorough testing of failure cases.", question: "Which actions may the AI take on its own, and which need human approval?" },
  { id: "fineTuning", label: "Fine-tuning", points: 6, category: "ai", component: "Fine-tuning dataset, training runs and an evaluation set", challenge: "Fine-tuning needs a quality dataset and an evaluation method, and is not always better than retrieval or prompting.", question: "Is there a curated dataset for fine-tuning, and who will maintain it?" },
  { id: "multimodal", label: "Multimodal AI", points: 5, category: "ai", component: "Image, audio or video processing alongside text", challenge: "Multimodal inputs vary in quality (lighting, noise, formats), which affects accuracy and testing effort." },
  { id: "humanApproval", label: "Human approval workflows", points: 3, category: "ai", component: "Review queue where people approve, edit or reject AI outputs before they are used" },
];

// ── D. Data requirements ────────────────────────────────────────────────────
export const DATA_REQUIREMENTS: Opt[] = [
  { id: "public", label: "Public or non-sensitive data", points: 1, category: "data" },
  { id: "internalDocs", label: "Internal business documents", points: 3, category: "data", component: "Connectors to internal document stores", question: "Where are the internal documents stored, and are they current and consistently organised?" },
  { id: "structured", label: "Structured database records", points: 2, category: "data", component: "Read access to structured data through queries or an API" },
  { id: "largeDocs", label: "Large document collections", points: 5, category: "data", component: "Batch ingestion and re-indexing jobs for large document collections", challenge: "Large collections take time to ingest, index and keep up to date, and increase storage and processing costs.", question: "Roughly how many documents or pages are involved, and how often do they change?" },
  { id: "realtime", label: "Real-time data", points: 5, category: "data", component: "Event streaming or frequent synchronisation for real-time data", challenge: "Real-time data needs reliable streaming or synchronisation, and the AI must cope with data arriving late or incomplete.", question: "How fresh must the data be: seconds, minutes or daily?" },
  { id: "sensitive", label: "Sensitive or regulated information", points: 7, category: "data", component: "Data classification, masking or redaction before AI processing", challenge: "Sensitive or regulated data needs a lawful basis, data minimisation, a data protection impact assessment where required, and controls on where it is processed.", question: "What personal or regulated data is involved, and has a data protection impact assessment (DPIA) been considered?" },
  { id: "migration", label: "Data migration requirements", points: 4, category: "data", component: "Data migration scripts, mapping and reconciliation checks", challenge: "Migration needs data mapping, cleansing and reconciliation, and often uncovers quality problems.", question: "How much data must be migrated, from which systems, and how clean is it?" },
];

// ── E. Integrations ─────────────────────────────────────────────────────────
export const INTEGRATIONS: Opt[] = [
  { id: "none", label: "No external integrations", points: 0, category: "integrations", exclusive: true },
  { id: "crm", label: "CRM", points: 3, category: "integrations", component: "CRM integration (read and write of contacts, cases or deals)" },
  { id: "erp", label: "ERP", points: 4, category: "integrations", component: "ERP integration for orders, stock or finance data", challenge: "ERP systems hold critical records, so integrations need careful testing and agreed rules for which system is the source of truth." },
  { id: "payments", label: "Payment gateway", points: 3, category: "integrations", component: "Payment gateway integration with webhooks and reconciliation" },
  { id: "apis", label: "Third-party APIs", points: 2, category: "integrations", component: "Third-party API clients with rate limiting and error handling" },
  { id: "comms", label: "Communication platforms", points: 2, category: "integrations", component: "Integration with communication platforms such as email, Teams, Slack or WhatsApp" },
  { id: "multipleInternal", label: "Multiple internal systems", points: 5, category: "integrations", component: "Integration layer coordinating several internal systems", challenge: "Each additional system multiplies testing effort; data ownership must be agreed for every record type." },
  { id: "legacy", label: "Legacy systems", points: 6, category: "integrations", component: "Adapter for legacy systems (database access, file exchange or screen automation)", challenge: "Legacy systems often lack documented APIs and test environments, a common source of delay.", question: "Is there documentation, a test environment and a technical contact for each legacy system?" },
];

// ── F. Security and infrastructure ──────────────────────────────────────────
export const SECURITY: Opt[] = [
  { id: "standardAuth", label: "Standard authentication", points: 1, category: "security", component: "Standard authentication with secure session handling" },
  { id: "rbac", label: "Role-based access", points: 3, category: "security", component: "Role-based access control applied to features, data and AI answers" },
  { id: "advancedAccess", label: "Advanced access controls", points: 5, category: "security", component: "Fine-grained access controls (record-level or attribute-based permissions)", challenge: "Fine-grained permissions must also apply to what the AI can retrieve and show, not only to screens." },
  { id: "audit", label: "Audit logs", points: 3, category: "security", component: "Audit logging of user actions and AI inputs and outputs, with retention rules" },
  { id: "encryption", label: "Encryption requirements", points: 3, category: "security", component: "Encryption in transit and at rest, with key management" },
  { id: "privateCloud", label: "Private cloud or on-premise deployment", points: 7, category: "deployment", component: "Private cloud or on-premise hosting, potentially including self-hosted AI models", challenge: "Private or on-premise deployment may rule out some hosted AI services and adds infrastructure and operations work.", question: "Must AI models run inside your own environment, or may approved hosted services be used?" },
  { id: "compliance", label: "Compliance review requirements", points: 5, category: "security", component: "Compliance documentation, risk assessment and sign-off process", challenge: "Compliance reviews add documentation and sign-off steps, and their timing can affect the plan.", question: "Which regulations or standards apply, and who signs off compliance?" },
  { id: "ha", label: "High availability requirements", points: 6, category: "deployment", component: "Redundant hosting, monitoring, alerting and failover", challenge: "High availability needs redundancy, monitoring and a fallback for when AI providers are slow or unavailable.", question: "What uptime and response times are required, and what should happen if the AI service is unavailable?" },
];

export const LEVELS = [
  { min: 80, name: "Very High Complexity", text: "Several demanding areas combine. Plan a phased programme, with discovery, data and compliance work and proofs of concept before committing to the full scope." },
  { min: 60, name: "High Complexity", text: "Significant AI, data, integration or compliance work. A structured discovery phase and an early proof of concept are strongly advisable." },
  { min: 30, name: "Moderate Complexity", text: "A substantial but manageable project. Clarify the scope and test the main AI assumption early, before committing to a full build." },
  { min: 0, name: "Low Complexity", text: "A relatively contained project. It still benefits from a short discovery to confirm the scope, data and success measures." },
] as const;

// ── Steps (for the form) ────────────────────────────────────────────────────
export type ComplexityInput = {
  projectName: string; projectType: string; objective: string; targetUsers: string; userRoles: string;
  features: string[]; ai: string[]; data: string[]; integrations: string[]; security: string[];
};
export const EMPTY_INPUT: ComplexityInput = { projectName: "", projectType: "", objective: "", targetUsers: "", userRoles: "", features: [], ai: [], data: [], integrations: [], security: [] };

export const STEPS: { id: string; letter: string; title: string; intro: string; fields: (keyof ComplexityInput)[] }[] = [
  { id: "overview", letter: "A", title: "Project overview", intro: "Tell us what you want to build and who it is for. The project type affects the score; the name, objective and users personalise your report.", fields: ["projectName", "projectType", "objective", "targetUsers", "userRoles"] },
  { id: "features", letter: "B", title: "Core features", intro: "Select every feature the first full version needs. More demanding features add more points.", fields: ["features"] },
  { id: "ai", letter: "C", title: "AI requirements", intro: "Select the AI capabilities the project needs. Choose “No AI functionality selected yet” if this is still open.", fields: ["ai"] },
  { id: "data", letter: "D", title: "Data requirements", intro: "Select the kinds of data the system will use or hold.", fields: ["data"] },
  { id: "integrations", letter: "E", title: "Integrations", intro: "Select the systems the project must connect to, or “No external integrations”.", fields: ["integrations"] },
  { id: "security", letter: "F", title: "Security and infrastructure", intro: "Select the security, compliance and hosting requirements. Choose at least the level of authentication you need.", fields: ["security"] },
];

export const FIELD_LABELS: Record<keyof ComplexityInput, string> = {
  projectName: "Project name", projectType: "Project type", objective: "Project objective", targetUsers: "Target users", userRoles: "Expected user roles",
  features: "Core features", ai: "AI requirements", data: "Data requirements", integrations: "Integrations", security: "Security and infrastructure",
};

type Errors = Record<string, string>;
const GROUPS: Record<"features" | "ai" | "data" | "integrations" | "security", Opt[]> = {
  features: FEATURES, ai: AI_REQUIREMENTS, data: DATA_REQUIREMENTS, integrations: INTEGRATIONS, security: SECURITY,
};
const GROUP_EMPTY: Record<keyof typeof GROUPS, string> = {
  features: "Select at least one core feature.",
  ai: "Select at least one AI requirement, or “No AI functionality selected yet”.",
  data: "Select at least one type of data.",
  integrations: "Select at least one integration, or “No external integrations”.",
  security: "Select at least one security or infrastructure requirement, such as standard authentication.",
};

/** Applies a checkbox change, keeping exclusive options ("none") exclusive. */
export function toggleOption(group: keyof typeof GROUPS, current: string[], next: string[]): string[] {
  const opts = GROUPS[group];
  const added = next.find((id) => !current.includes(id));
  const isExclusive = (id: string) => opts.find((o) => o.id === id)?.exclusive;
  if (added && isExclusive(added)) return [added];
  if (added) return next.filter((id) => !isExclusive(id));
  return next;
}

/** Whole number check for the roles field ("3", " 3 "); returns null when invalid. */
function parseRoles(raw: string): number | null {
  const s = raw.trim();
  if (!/^\d+$/.test(s)) return null;
  return Number(s);
}

function validateField(field: keyof ComplexityInput, v: ComplexityInput, errors: Errors) {
  switch (field) {
    case "projectName":
      if (v.projectName.trim().length > 120) errors.projectName = "Keep the project name under 120 characters.";
      break;
    case "projectType":
      if (!PROJECT_TYPES.some((t) => t.id === v.projectType)) errors.projectType = "Choose the project type.";
      break;
    case "objective": {
      const s = v.objective.trim();
      if (!s) errors.objective = "Describe the project objective in a sentence or two.";
      else if (s.length < 10) errors.objective = "Add a little more detail to the objective (at least 10 characters).";
      else if (s.length > 1000) errors.objective = "Keep the objective under 1,000 characters.";
      break;
    }
    case "targetUsers": {
      const s = v.targetUsers.trim();
      if (!s) errors.targetUsers = "Say who will use the system, for example customers or the finance team.";
      else if (s.length > 200) errors.targetUsers = "Keep the target users under 200 characters.";
      break;
    }
    case "userRoles": {
      const raw = v.userRoles.trim();
      const n = parseRoles(raw);
      if (!raw) errors.userRoles = "Enter the number of user roles, for example 2 for users and administrators.";
      else if (n === null) errors.userRoles = "Enter the number of user roles as a whole number, such as 3.";
      else if (n < 1) errors.userRoles = "There must be at least 1 user role.";
      else if (n > 50) errors.userRoles = "Enter 50 or fewer user roles; group similar roles together.";
      break;
    }
    default: {
      const g = field as keyof typeof GROUPS;
      const ids = v[g];
      const opts = GROUPS[g];
      if (!ids.length) errors[g] = GROUP_EMPTY[g];
      else if (ids.some((id) => !opts.some((o) => o.id === id))) errors[g] = "One of the selected options is not recognised. Please reselect.";
      else if (ids.length > 1 && ids.some((id) => opts.find((o) => o.id === id)?.exclusive)) errors[g] = `“${opts.find((o) => o.exclusive)!.label}” cannot be combined with other options.`;
    }
  }
}

export function validateStep(step: number, v: ComplexityInput): Errors {
  const errors: Errors = {};
  for (const f of STEPS[step].fields) validateField(f, v, errors);
  return errors;
}

// ── Assessment ──────────────────────────────────────────────────────────────
export type Contribution = { label: string; points: number };
export type CategoryScore = {
  id: CategoryId; title: string; weight: number; cap: number; raw: number; capped: boolean;
  /** Weighted score, one decimal place. */ score: number; pct: number; items: Contribution[];
};
export type ComplexityResult = {
  score: number;
  level: string;
  levelText: string;
  categories: CategoryScore[];
  explanation: string[];
  challenges: string[];
  components: string[];
  phases: { name: string; text: string }[];
  questions: string[];
  nextSteps: string[];
  profile: { name: string; type: string; objective: string; users: string; roles: number };
  flags: { noAi: boolean; sensitive: boolean };
};
export type ComplexityValidated = { ok: true; result: ComplexityResult } | { ok: false; errors: Errors };

const round1 = (n: number) => Math.round(n * 10) / 10;
/** Lower-cases a category title for use mid-sentence, keeping "AI" in capitals. */
const lc = (t: string) => (/^[A-Z]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));
const uniq = (l: (string | undefined | false)[]) => [...new Set(l.filter((x): x is string => Boolean(x)))];

export function levelFor(score: number) {
  return LEVELS.find((l) => score >= l.min)!;
}

export function assessComplexity(v: ComplexityInput): ComplexityValidated {
  const errors: Errors = {};
  STEPS.forEach((_, i) => Object.assign(errors, validateStep(i, v)));
  if (Object.keys(errors).length) return { ok: false, errors };

  const type = PROJECT_TYPES.find((t) => t.id === v.projectType)!;
  const roles = parseRoles(v.userRoles)!;
  const pick = (g: keyof typeof GROUPS) => GROUPS[g].filter((o) => v[g].includes(o.id));
  const features = pick("features");
  const ai = pick("ai");
  const data = pick("data");
  const integrations = pick("integrations");
  const security = pick("security");
  const has = (list: Opt[], id: string) => list.some((o) => o.id === id);

  // Every scored answer, tagged with its category.
  const scored: (Contribution & { category: CategoryId })[] = [
    { label: `Project type: ${type.label}`, points: type.points, category: type.category },
    { label: `${roles} user ${roles === 1 ? "role" : "roles"}`, points: rolePoints(roles), category: "features" },
    ...[...features, ...ai, ...data, ...integrations, ...security].map((o) => ({ label: o.label, points: o.points, category: o.category })),
  ];

  const categories: CategoryScore[] = CATEGORIES.map((c) => {
    const items = scored.filter((s) => s.category === c.id).map(({ label, points }) => ({ label, points }));
    const raw = items.reduce((t, i) => t + i.points, 0);
    const exact = (Math.min(raw, c.cap) / c.cap) * c.weight;
    return { id: c.id, title: c.title, weight: c.weight, cap: c.cap, raw, capped: raw >= c.cap, score: round1(exact), pct: Math.round((Math.min(raw, c.cap) / c.cap) * 100), items };
  });
  // The total adds the category scores exactly as displayed (one decimal place), so the
  // breakdown a user sees always adds up to the overall score.
  const exactTotal = round1(categories.reduce((t, c) => t + c.score, 0));
  const score = Math.round(exactTotal);
  const level = levelFor(score);

  // Why: the categories contributing most, and any at their cap.
  const ranked = [...categories].sort((a, b) => b.score - a.score || b.weight - a.weight);
  const top = ranked.filter((c) => c.score > 0).slice(0, 2);
  const low = categories.filter((c) => c.pct < 25).map((c) => lc(c.title));
  const explanation = uniq([
    `The score is the sum of six weighted categories. Your answers total ${round1(exactTotal)} out of 100, which rounds to ${score} and falls in the ${level.name} band (${level.min}–${level.min === 80 ? 100 : LEVELS[LEVELS.findIndex((l) => l.min === level.min) - 1].min - 1}).`,
    top.length ? `Most of the score comes from ${top.map((c) => `${lc(c.title)} (${c.score} of ${c.weight})`).join(" and ")}.` : undefined,
    ...categories.filter((c) => c.capped).map((c) => `${c.title} reached its cap of ${c.cap} points (${c.raw} selected), so it scores the full ${c.weight}.`),
    low.length ? `Lower-scoring areas: ${low.join(", ")}.` : undefined,
  ]);

  const noAi = has(ai, "none");
  const sensitive = has(data, "sensitive");
  const internalData = has(data, "internalDocs") || has(data, "structured") || has(data, "largeDocs");
  const byPoints = (l: Opt[]) => [...l].sort((a, b) => b.points - a.points);

  const challenges = uniq([
    ...byPoints([type, ...ai, ...data, ...integrations, ...features, ...security]).map((o) => o.challenge),
    sensitive && (has(ai, "existingModel") || has(ai, "rag") || has(ai, "agents")) && "Sensitive data may be sent to an AI model, so check the provider's data processing terms, where processing happens and whether data is retained.",
    has(ai, "agents") && !has(ai, "humanApproval") && "Agents are planned without human approval steps; consider requiring approval for actions with financial, legal or customer impact.",
    (has(ai, "customModel") || has(ai, "fineTuning")) && !internalData && "Custom models and fine-tuning need training data, but no internal data source has been selected.",
    has(features, "multiTenant") && sensitive && "Multi-tenant hosting of sensitive data raises the bar for isolation testing and access reviews.",
    integrations.filter((o) => o.id !== "none").length + (has(features, "customIntegrations") ? 1 : 0) >= 4 && "With four or more integrations, end-to-end testing and agreeing a source of truth for each record type take significant effort.",
    has(data, "realtime") && has(security, "ha") && "Real-time data with high availability needs resilient pipelines and monitoring around the clock.",
  ]);

  const components = uniq([
    type.component,
    "Application back end and API",
    ...features.map((o) => o.component),
    ...ai.map((o) => o.component),
    ...data.map((o) => o.component),
    ...integrations.map((o) => o.component),
    ...security.map((o) => o.component),
    !noAi && "AI evaluation set, quality monitoring and usage cost tracking",
    roles > 1 && !has(security, "rbac") && !has(security, "advancedAccess") && `Permissions model for ${roles} user roles`,
  ]);

  const riskiestAi = byPoints(ai.filter((o) => o.id !== "none"))[0];
  const phases: { name: string; text: string }[] = [
    { name: "Discovery", text: "Confirm goals, users, scope, data sources and success measures; agree what is out of scope for the first release." },
  ];
  if (data.some((o) => o.id !== "public")) phases.push({ name: "Data assessment", text: "Review the quality, ownership, access and sensitivity of the data the project depends on." });
  if (has(security, "compliance") || sensitive) phases.push({ name: "Compliance and risk review", text: "Complete a data protection impact assessment where required, and agree controls and sign-off with the people responsible for compliance." });
  phases.push(noAi
    ? { name: "AI use-case definition", text: "Decide which task AI should perform first and how its quality will be measured, before any AI build work." }
    : { name: "Proof of concept", text: `Test the riskiest AI requirement (${riskiestAi.label.toLowerCase()}) on real data, against agreed success criteria.` });
  phases.push({ name: "Architecture and design", text: "Design the architecture, data flows, user journeys and how people review or override AI output." });
  phases.push({ name: "Iterative build", text: `Build the core features in priority order${integrations.some((o) => o.id !== "none") || has(features, "customIntegrations") ? ", testing integrations against sandbox or test systems as you go" : ""}.` });
  if (has(data, "migration")) phases.push({ name: "Data migration", text: "Map, cleanse and migrate existing data, with reconciliation checks and a rollback plan." });
  phases.push({ name: "Testing and evaluation", text: `Test functionality, security and AI quality with an evaluation set${has(security, "ha") ? ", plus load and failover testing" : ""}.` });
  if (has(features, "mobile")) phases.push({ name: "App store release", text: "Prepare store listings and privacy details, and allow time for app store review." });
  phases.push({ name: "Pilot", text: "Release to a small group of real users, monitor accuracy, usage and costs, and collect feedback." });
  phases.push({ name: "Roll-out and support", text: "Release more widely with monitoring, support arrangements and a plan for ongoing improvement." });

  const questions = uniq([
    "What measurable outcome will show the project has succeeded?",
    has(features, "customIntegrations") && has(integrations, "none") && "Custom integrations were selected as a feature, but no external integrations: which systems will the custom integrations connect to?",
    "Which features are essential for the first release, and which can wait?",
    ...[type, ...features, ...ai, ...data, ...integrations, ...security].map((o) => o.question),
    !noAi && "What level of AI accuracy is acceptable, and what happens when the AI is wrong?",
    "Who will own, maintain and support the system after launch?",
    "Are there fixed dates, budgets or approvals that affect the plan?",
  ]);

  const nextSteps = uniq([
    "Answer the clarification questions below with the people who own the process, the data and the systems involved.",
    score >= 60
      ? "Plan a structured discovery phase before committing to a full build, and run a proof of concept on the riskiest requirement."
      : score >= 30
        ? "Run a short discovery and a focused proof of concept on the main AI assumption before committing to the full scope."
        : "Write a one-page project brief and confirm the scope with a short discovery; check whether an existing product already meets the need.",
    noAi ? "Decide which task AI should perform first. The free AI readiness assessment can help you check your data and processes." : undefined,
    sensitive || has(security, "compliance") ? "Involve your data protection and compliance leads early, so reviews do not delay the build." : undefined,
    "Share this report with a development partner to discuss options, risks and a properly scoped estimate.",
  ]).slice(0, 4);

  return {
    ok: true,
    result: {
      score, level: level.name, levelText: level.text, categories, explanation, challenges, components, phases, questions, nextSteps,
      profile: { name: v.projectName.trim(), type: type.label, objective: v.objective.trim().replace(/\s+/g, " "), users: v.targetUsers.trim().replace(/\s+/g, " "), roles },
      flags: { noAi, sensitive },
    },
  };
}

// ── Outputs ─────────────────────────────────────────────────────────────────
const DISCLAIMER = "Indicative planning estimate from a ClickMasters free tool. It is not a quotation, a fixed price or a delivery timeline, and the levels are planning categories, not industry-certified benchmarks.";

export function complexitySummary(r: ComplexityResult): string {
  return [
    `AI project complexity: ${r.score}/100 (${r.level})${r.profile.name ? ` for ${r.profile.name}` : ""}`,
    `Project type: ${r.profile.type}`,
    ...r.categories.map((c) => `- ${c.title}: ${c.score} of ${c.weight}`),
    "",
    "Main challenges:",
    ...r.challenges.slice(0, 3).map((c) => `- ${c}`),
    "",
    "Next steps:",
    ...r.nextSteps.map((s, i) => `${i + 1}. ${s}`),
    "",
    DISCLAIMER,
  ].join("\n");
}

export function complexityReport(r: ComplexityResult, date?: string): string {
  return [
    "AI PROJECT COMPLEXITY ESTIMATE",
    DISCLAIMER,
    ...(date ? [`Created: ${date}`] : []),
    "",
    "PROJECT",
    ...(r.profile.name ? [`Name: ${r.profile.name}`] : []),
    `Type: ${r.profile.type}`,
    `Objective: ${r.profile.objective}`,
    `Target users: ${r.profile.users}`,
    `User roles: ${r.profile.roles}`,
    "",
    `OVERALL: ${r.score} out of 100 (${r.level})`,
    r.levelText,
    "",
    "WHY THIS SCORE",
    ...r.explanation.map((e) => `- ${e}`),
    "",
    "SCORE BY CATEGORY (score = min(points, cap) / cap x weight)",
    ...r.categories.flatMap((c) => [
      `${c.title}: ${c.score} of ${c.weight} (${c.raw} points, cap ${c.cap})`,
      ...(c.items.length ? c.items.map((i) => `    ${i.label}: ${i.points}`) : ["    Nothing selected"]),
    ]),
    "",
    "MAIN TECHNICAL CHALLENGES",
    ...(r.challenges.length ? r.challenges.map((c) => `- ${c}`) : ["- No specific challenges flagged by your answers."]),
    "",
    "LIKELY COMPONENTS",
    ...r.components.map((c) => `- ${c}`),
    "",
    "SUGGESTED DEVELOPMENT PHASES",
    ...r.phases.map((p, i) => `${i + 1}. ${p.name}: ${p.text}`),
    "",
    "QUESTIONS TO CLARIFY",
    ...r.questions.map((q) => `- ${q}`),
    "",
    "RECOMMENDED NEXT STEPS",
    ...r.nextSteps.map((s, i) => `${i + 1}. ${s}`),
    "",
  ].join("\n");
}
