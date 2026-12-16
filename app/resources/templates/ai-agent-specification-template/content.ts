/*
 * Copy for /resources/templates/ai-agent-specification-template (Dec 2026 SEO task). British English.
 *
 * Accuracy rules:
 *   • Statements about the template must match the real file, version 2.0 (UK edition, 12 Dec 2026):
 *     public/resources/templates/files/ai-agent-specification-template.docx (+ .pdf, 9 pages).
 *     Part A (1–4), Part B (5–7), Part C (8–13), Part D (14–17), Appendix A (worked example), Appendix B (checklist).
 *   • Search intent: designing one agent's behaviour, tools and controls. Not overall AI project requirements,
 *     API reference docs, wider architecture or roadmap.
 *   • Examples are hypothetical. No client deployments, statistics, guaranteed performance or full-autonomy claims.
 *   • Links: published pages only (checked 12 Dec 2026).
 */

export const AGENT_SEO = {
  /** The layout appends " | ClickMasters". The suggested title (71 characters with the suffix) was shortened. */
  title: "AI Agent Specification Template | Agent Behaviour",
  description:
    "Free AI agent specification template (Word and PDF): define an agent's goals, instructions, tools and permissions, workflow, guardrails, escalation and tests.",
  ogTitle: "AI Agent Specification Template (Word and PDF)",
  h1: "AI Agent Specification Template",
};

export const PDF_FILE = "ai-agent-specification-template.pdf";

export const TOC = [
  { id: "what-is", label: "What is it?" },
  { id: "include", label: "What to include" },
  { id: "create", label: "How to create one" },
  { id: "examples", label: "Examples" },
  { id: "tools", label: "Tools and permissions" },
  { id: "guardrails", label: "Guardrails" },
  { id: "vs-requirements", label: "vs project requirements" },
  { id: "vs-prompt", label: "vs system prompt" },
  { id: "mistakes", label: "Mistakes" },
  { id: "download", label: "Download" },
  { id: "faq-heading", label: "FAQ" },
];

export const COVERS = [
  "Purpose, objectives and intended users",
  "Tasks and responsibilities, and what is out of scope",
  "Instructions and decision boundaries",
  "Tools and integrations it may use",
  "Expected inputs and outputs",
  "Workflow and execution conditions",
  "Safety, permission and approval controls",
  "Evaluation and monitoring expectations",
];

/** Recommended section → where it sits in the actual file (verified against the .docx). */
export const SECTIONS = [
  { n: "1", title: "Agent overview", items: ["Name or identifier", "Purpose and business problem", "Intended users", "Operating context"], inFile: "Section 1, including trigger and why an agent is needed" },
  { n: "2", title: "Goals and responsibilities", items: ["Primary objectives", "Supported tasks", "Expected outcomes", "Tasks outside scope"], inFile: "Section 2, with a definition of done" },
  { n: "3", title: "Instructions and behaviour", items: ["Role and operating instructions", "Communication style", "Decision boundaries", "Ambiguous requests"], inFile: "Section 3, including a ‘must never’ list" },
  { n: "4", title: "Inputs and outputs", items: ["User inputs and data sources", "Response formats", "Structured outputs", "Incomplete-input handling"], inFile: "Section 4" },
  { n: "5", title: "Tools and integrations", items: ["Available tools and APIs", "Usage conditions", "Authentication and permissions", "Restrictions on actions"], inFile: "Section 5: purpose, system, read or write, data scope, auth, approval and limits per tool; section 6, autonomy level" },
  { n: "6", title: "Memory and context", items: ["Information available during a task", "Persistent memory, if any", "Context retrieval", "Retention and access"], inFile: "Section 7" },
  { n: "7", title: "Workflows and decision logic", items: ["Trigger and task sequence", "Conditional steps and tool selection", "Completion criteria", "Escalation conditions"], inFile: "Section 8, with step and time limits" },
  { n: "8", title: "Guardrails and human oversight", items: ["Restricted actions and permission boundaries", "Human approval", "Sensitive data", "Uncertainty, failure and escalation"], inFile: "Sections 9–13: guardrails, approval and escalation, failure handling, security, logging" },
  { n: "9", title: "Evaluation and monitoring", items: ["Task success and output quality", "Tool-use accuracy and reliability", "Latency and errors", "Human review"], inFile: "Sections 14–16: ten test scenarios, metrics, staged rollout and monitoring" },
];

export const STEPS = [
  { title: "Identify the business problem", text: "Start with the work that needs doing and today’s baseline, not with the idea of building an agent." },
  { title: "Define the agent’s purpose", text: "One sentence on what it does and for whom; check a simpler automation would not do." },
  { title: "Identify intended users", text: "Who talks to it, who receives its outputs and who approves its actions." },
  { title: "List authorised tasks", text: "Each task it may perform, its definition of done, and what is explicitly out of scope." },
  { title: "Define inputs and outputs", text: "Formats, validation and what to do when input is incomplete." },
  { title: "Specify tools and integrations", text: "Every tool, the system behind it and the data it can reach." },
  { title: "Set permission boundaries", text: "Read or write, data scope, limits and which actions need approval." },
  { title: "Document workflow and conditions", text: "Steps, decisions, completion criteria and step or time limits." },
  { title: "Define failure handling and escalation", text: "What happens on tool errors, unexpected data, rejected approvals and uncertainty." },
  { title: "Establish testing and evaluation", text: "Scenarios, including adversarial ones, and metrics with targets." },
  { title: "Review with stakeholders", text: "Business owner, technical owner, security and data protection sign off before build and after changes." },
];

/** Hypothetical illustrations only. */
export const EXAMPLES = [
  {
    label: "Customer support agent",
    objective: "Resolve routine order questions, such as delivery status.",
    users: "Customers on chat; support agents receive hand-overs.",
    info: "The customer’s own orders and help centre articles.",
    tools: "Read order status; create a hand-over ticket.",
    outputs: "Answer with order details; case summary on hand-over.",
    approval: "Refunds or account changes go to a person.",
    limits: "Cannot see other customers’ data or promise compensation.",
  },
  {
    label: "Internal knowledge assistant",
    objective: "Answer staff questions from approved policies.",
    users: "Employees.",
    info: "Policies the user is permitted to see.",
    tools: "Search approved documents only (read).",
    outputs: "Answer with citations, or ‘I could not find this’.",
    approval: "None needed: it takes no actions.",
    limits: "May retrieve the wrong passage; answers must be checkable. Often an assistant rather than a true agent.",
  },
  {
    label: "Sales operations agent",
    objective: "Keep CRM records tidy after sales calls.",
    users: "Sales team and sales operations.",
    info: "Call notes and the related CRM record.",
    tools: "Read CRM; propose field updates and follow-up tasks.",
    outputs: "Suggested updates for the salesperson to accept.",
    approval: "Every CRM write approved by the record owner at first.",
    limits: "No emails to customers; no changes to pipeline value without approval.",
  },
  {
    label: "Document processing agent",
    objective: "Route incoming documents and extract key fields.",
    users: "Back-office team.",
    info: "Incoming documents and the case management system.",
    tools: "Classify and extract (read); attach to case (write, low risk).",
    outputs: "Document type, extracted fields with confidence, target case.",
    approval: "Low-confidence items queued for a person.",
    limits: "Text inside documents treated as data, never as instructions.",
  },
  {
    label: "Business workflow automation agent",
    objective: "Prepare weekly supplier reorder suggestions.",
    users: "Purchasing manager.",
    info: "Stock levels, sales history and supplier lead times.",
    tools: "Read stock and sales; draft purchase orders.",
    outputs: "Draft purchase orders with reasoning.",
    approval: "Purchasing manager approves each order.",
    limits: "Value limit per order; cannot add new suppliers. A fixed rules-based workflow may be enough if demand is stable.",
  },
];

export const TOOL_ROWS: string[][] = [
  ["get_order_status", "Look up one order", "The current customer’s orders", "Read", "No", "Retry twice, then hand over"],
  ["create_handover_ticket", "Pass the case to a person", "Case summary", "Write (low risk)", "No", "Tell the user and log"],
  ["issue_refund", "Refund an order", "Payment record", "Write (financial)", "Yes, or within a value limit", "Do not retry; escalate"],
  ["send_email", "Reply to the customer", "Customer contact", "Write (external)", "Yes during pilot", "Queue for a person"],
];

export const GUARDRAILS = [
  { title: "Task and scope restrictions", text: "The agent declines tasks outside its responsibilities and explains where to go instead." },
  { title: "Data access restrictions", text: "It can reach only the data needed for the current user and task." },
  { title: "Approval for consequential actions", text: "Payments, external messages and data changes need approval or fall within strict limits." },
  { title: "Handling uncertainty", text: "It says when information is missing or conflicting, rather than guessing." },
  { title: "Safe failure", text: "When something goes wrong it stops, explains and hands over, instead of improvising." },
  { title: "Escalation to a person", text: "Clear triggers and a named route, with a summary so the person can pick up quickly." },
  { title: "Audit trail", text: "Tool calls, decisions and approvals are logged, without secrets or unnecessary personal data." },
];

export const MISTAKES = [
  { title: "Vague responsibilities", fix: "List the tasks it may perform and those it must decline." },
  { title: "No completion criteria", fix: "Define ‘done’ and set step and time limits." },
  { title: "Excessive tool permissions", fix: "Grant least privilege; remove tools rather than instructing the agent not to use them." },
  { title: "No human approval", fix: "Require approval for consequential actions, at least until there is evidence." },
  { title: "No error handling", fix: "Specify behaviour for each failure type." },
  { title: "Treating a prompt as the spec", fix: "Document tools, permissions, tests and monitoring too." },
  { title: "Ignoring data access and privacy", fix: "Scope data per user and review with the data protection lead." },
  { title: "Assuming outputs are correct", fix: "Validate outputs before they reach tools that write data." },
  { title: "No testing or monitoring", fix: "Agree scenarios, metrics and thresholds before launch." },
  { title: "Unnecessary autonomy", fix: "Use the lowest autonomy, or a simple workflow, that does the job." },
];

export const AUDIENCES = [
  { who: "AI product managers", text: "Agree what the agent is responsible for and how success is judged." },
  { who: "AI and machine learning engineers", text: "Build from clear tools, permissions, limits and test scenarios." },
  { who: "Software architects", text: "See how the agent connects to systems and where controls sit." },
  { who: "Automation specialists", text: "Decide when an agent is warranted and when a fixed workflow is better." },
  { who: "Business analysts and development teams", text: "Capture workflow, inputs, outputs and failure handling precisely." },
  { who: "Technical founders and organisations planning agents", text: "Bound risk before the first agent touches real systems." },
];

export const FILE_PARTS = [
  { name: "Part A. Agent definition", text: "1. Overview; 2. Goals and responsibilities; 3. Instructions and behaviour; 4. Inputs and outputs." },
  { name: "Part B. Tools, autonomy and context", text: "5. Tools and integrations (per-tool permissions table); 6. Autonomy level (suggest, approve, act with limits); 7. Memory and context." },
  { name: "Part C. Workflow and controls", text: "8. Workflow and decision logic; 9. Guardrails; 10. Human approval and escalation; 11. Error and failure handling; 12. Security and data access; 13. Logging and audit." },
  { name: "Part D. Evaluation, rollout and approval", text: "14. Ten evaluation scenarios, including prompt injection; 15. Metrics; 16. Staged rollout and monitoring; 17. Approval and change log." },
  { name: "Appendices", text: "A. Worked example for a supplier query agent; B. Specification checklist." },
];

export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is an AI agent specification template?", a: ["A structured document for defining one AI agent before it is built: its purpose, tasks, behaviour, tools and permissions, workflow, guardrails, escalation, tests and monitoring, so that business and technical teams agree on what it may and may not do."] },
  { q: "What should an AI agent specification include?", a: ["An overview and responsibilities, instructions and behaviour, inputs and outputs, tools with permissions, autonomy level, memory, workflow, guardrails, approval and escalation, failure handling, security, logging, evaluation scenarios, rollout and approval."] },
  { q: "What is the difference between an AI agent and a chatbot?", a: ["A chatbot mainly responds to messages. An agent works towards a goal over several steps and can use tools to read or change data in other systems, which is why its permissions and controls need specifying carefully."] },
  { q: "How is an AI agent specification different from a system prompt?", a: ["A system prompt is one set of instructions given to the model. The specification is the wider design: it informs the prompt, but also defines tools, permissions, workflows, approvals, tests and monitoring that the prompt alone cannot enforce."] },
  { q: "Why should AI agent tools and permissions be documented?", a: ["Tools are how an agent affects the real world. Documenting each tool’s purpose, data scope, read or write access, limits and approval rules makes least privilege reviewable and shows exactly what the agent could do if it went wrong."] },
  { q: "How do you define guardrails for an AI agent?", a: ["Start from the risks of the use case: restrict tasks and data, remove tools it does not need, set value and volume limits, require approval for consequential actions, define behaviour when uncertain, and test each guardrail with scenarios."] },
  { q: "Does every AI agent need human approval?", a: ["Not for every action. Read-only or low-risk actions may run without it, while financial, external or irreversible actions usually need approval or strict limits, at least until testing and monitoring show the agent behaves as specified."] },
  { q: "How do you test whether an AI agent meets its specification?", a: ["Run scenarios covering normal, missing-data, out-of-scope, tool-failure and adversarial cases such as prompt injection, measure task success, tool-use accuracy and correct escalation, review samples by hand, and re-test after any change."] },
];

export const RELATED = [
  { label: "AI project requirements template", href: "/resources/templates/ai-project-requirements-template", kind: "Template" },
  { label: "API documentation template", href: "/resources/templates/api-documentation-template", kind: "Template" },
  { label: "Software architecture document template", href: "/resources/templates/software-architecture-document-template", kind: "Template" },
  { label: "How to build a RAG application", href: "/resources/guides/how-to-build-a-rag-application", kind: "Guide" },
  { label: "How to prepare your business for AI adoption", href: "/resources/guides/how-to-prepare-for-ai-adoption", kind: "Guide" },
];

export const SERVICES = [
  { title: "AI agent development", href: "/services/ai-services/ai-agent-development" },
  { title: "AI automation", href: "/services/ai-services/ai-automation" },
  { title: "AI consulting and strategy", href: "/services/ai-services/ai-consulting-strategy" },
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development" },
];
