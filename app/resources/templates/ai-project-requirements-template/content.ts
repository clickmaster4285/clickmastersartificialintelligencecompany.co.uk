/*
 * Copy for /resources/templates/ai-project-requirements-template (Dec 2026 SEO task). British English.
 *
 * Accuracy rules:
 *   • Statements about the template must match the real file, version 2.0 (UK edition, 12 Dec 2026):
 *     public/resources/templates/files/ai-project-requirements-template.docx (+ .pdf, 11 pages).
 *     Part A (1–4), Part B (5–10), Part C (11–16), Part D (17–19), Appendix A (worked example), Appendix B.
 *   • Search intent: capturing requirements for AI projects. Not scope/deliverables (scope template),
 *     technical design (architecture template), first-release scope (MVP) or direction (roadmap).
 *   • Examples are hypothetical. No client projects, statistics, guaranteed performance or compliance claims.
 *   • Links: published pages only (checked 12 Dec 2026).
 */

export const AIREQ_SEO = {
  /** The layout appends " | ClickMasters". */
  title: "AI Project Requirements Template | Plan AI Projects",
  description:
    "Free AI project requirements template (Word and PDF): objectives, functional and non-functional requirements, data, model, integrations and acceptance criteria.",
  ogTitle: "AI Project Requirements Template (Word and PDF)",
  h1: "AI Project Requirements Template",
};

export const PDF_FILE = "ai-project-requirements-template.pdf";

export const TOC = [
  { id: "what-are", label: "What are AI requirements?" },
  { id: "why", label: "Why they matter" },
  { id: "include", label: "What to include" },
  { id: "gather", label: "Gathering requirements" },
  { id: "examples", label: "Examples" },
  { id: "functional", label: "Functional vs non-functional" },
  { id: "evaluation", label: "Evaluation" },
  { id: "mistakes", label: "Mistakes" },
  { id: "download", label: "Download" },
  { id: "faq-heading", label: "FAQ" },
];

export const COVERS = [
  "Business objectives and the problem being solved",
  "User needs and how outputs will be used",
  "Functional expectations: inputs, outputs and workflows",
  "Data availability, quality and permissions",
  "Model behaviour and known limitations",
  "System integrations",
  "Security, privacy and governance",
  "Performance and evaluation",
  "Operational requirements: monitoring, support and costs",
];

export const WHY = [
  { title: "Align with business objectives", text: "Every requirement traces back to a stated problem and measurable target." },
  { title: "Set realistic expectations", text: "Stakeholders agree what the system will and will not do before money is spent." },
  { title: "Find data dependencies early", text: "Missing, poor-quality or inaccessible data surfaces before development, not during it." },
  { title: "Clarify limitations", text: "Known weaknesses, such as plausible but wrong answers, are written down and designed for." },
  { title: "Reduce ambiguity", text: "Business and technical teams work from the same, testable statements." },
  { title: "Measurable evaluation", text: "Acceptance criteria and a test set are agreed before the model is built." },
  { title: "Governance from the start", text: "Security, privacy and oversight questions reach the right people early." },
  { title: "Plan integration and deployment", text: "Systems, permissions and running costs are known before go-live." },
];

/** Recommended category → where it sits in the actual file (verified against the .docx). */
export const CATEGORIES = [
  { n: "1", title: "Project overview and business objectives", items: ["Project purpose and business problem", "Desired outcomes and baseline", "Stakeholders and intended users", "Constraints"], inFile: "Sections 1–4: problem, baseline and target, stakeholders and user groups, current workflow and why AI, scope, assumptions and constraints" },
  { n: "2", title: "Functional requirements", items: ["Expected system behaviour", "User interactions, inputs and outputs", "Required workflows and AI-assisted tasks", "Human review or approval"], inFile: "Section 5 (ID, requirement, inputs, outputs, priority, acceptance criterion) and section 10, Human oversight" },
  { n: "3", title: "Data requirements", items: ["Sources, formats and availability", "Quality and preparation", "Access permissions", "Retention and handling"], inFile: "Section 7: source table with owner, format, volume, quality, personal data and retention, plus a data readiness checklist" },
  { n: "4", title: "AI model requirements", items: ["Intended purpose and expected outputs", "Model selection considerations", "Quality expectations and evaluation", "Known limitations and oversight"], inFile: "Section 6: capability type, purpose, outputs, options considered, selection constraints, limitations and explainability" },
  { n: "5", title: "Integration requirements", items: ["APIs and external systems", "Existing software dependencies", "Authentication and access", "Data exchange and constraints"], inFile: "Section 8: system, direction, method, authentication, data exchanged and constraints" },
  { n: "6", title: "Non-functional requirements", items: ["Performance and scalability", "Reliability and availability", "Maintainability", "Accessibility where relevant"], inFile: "Section 9: nine NFR rows with measurable targets and priority, including cost and observability" },
  { n: "7", title: "Security, privacy and governance", items: ["Access controls", "Data protection and sensitive data", "Auditability", "Regulatory and organisational requirements"], inFile: "Section 11 checklist (UK GDPR prompts, not legal advice) and section 12, risks and safeguards" },
  { n: "8", title: "Testing and acceptance criteria", items: ["Functional testing and model evaluation", "Output quality and error handling", "User acceptance", "Defined acceptance thresholds"], inFile: "Section 13 (metrics, thresholds, test set), section 14 (testing plan) and section 15 (pilot)" },
];

export const ALSO_IN_FILE = [
  "Operations, monitoring and running costs (section 16)",
  "Open questions with owners (section 17)",
  "Approval and sign-off by role (section 18) and a change log (section 19)",
  "A completed example (Appendix A) and a quality checklist (Appendix B)",
];

export const STEPS = [
  { title: "Identify the business problem", text: "State the problem and today’s baseline without naming a solution." },
  { title: "Define the intended users", text: "Who will use the outputs, how, and how familiar they are with AI." },
  { title: "Consult stakeholders", text: "Include data owners, IT and security, and your data protection lead early." },
  { title: "Map the current workflow", text: "Record each step, who does it and where time or errors occur." },
  { title: "Decide where AI is appropriate", text: "AI suits some steps and not others. Compare it with simpler options such as rules, better search or a process change." },
  { title: "Identify data sources", text: "Confirm owners, access, volume and quality on a real sample." },
  { title: "Define expected behaviour", text: "Write testable functional requirements, including what the system should do when it is unsure." },
  { title: "Establish evaluation criteria", text: "Agree metrics, thresholds and a representative test set before building." },
  { title: "Identify constraints", text: "Budget, timelines, approved providers, data location, integrations and running costs." },
  { title: "Review, validate and approve", text: "Resolve open questions and record sign-off; revisit after the pilot." },
];

/** Hypothetical illustrations. */
export const EXAMPLES = [
  {
    label: "AI customer support assistant",
    objective: "Reduce time to first response for common customer questions.",
    users: "Customers on the website; support agents who handle escalations.",
    io: "Input: customer message. Output: suggested reply or answer, with source links.",
    data: "Help centre articles, product documentation, anonymised past tickets.",
    behaviour: "Answers only from approved content; hands over to a person when unsure or when the customer asks.",
    evaluation: "Correctness and faithfulness on real questions; correct hand-over rate; customer satisfaction in the pilot.",
    oversight: "Escalation to an agent for complaints, refunds and anything account-specific.",
  },
  {
    label: "Document processing and extraction",
    objective: "Reduce manual keying of invoice data.",
    users: "Accounts payable team.",
    io: "Input: supplier invoices (PDF, scans). Output: structured fields such as supplier, date, total and VAT.",
    data: "A labelled sample of past invoices from many suppliers; supplier master data.",
    behaviour: "Extracts specified fields with a confidence score; flags low-confidence fields.",
    evaluation: "Field-level precision and recall on a held-out set, broken down by supplier and layout.",
    oversight: "Low-confidence fields and invoices above an agreed value checked by a person.",
  },
  {
    label: "RAG knowledge assistant",
    objective: "Help staff find answers in internal policies faster.",
    users: "Employees; policy owners who maintain sources.",
    io: "Input: question. Output: answer with citations to the documents used.",
    data: "Current, approved policy documents with owners; permissions by team.",
    behaviour: "Retrieves relevant passages and answers only from them; says when it cannot find an answer.",
    evaluation: "Faithfulness and unsupported-answer rate; retrieval quality; correct refusal of out-of-scope questions.",
    oversight: "Users can flag wrong answers; policy owners review flagged items.",
  },
  {
    label: "Predictive analytics application",
    objective: "Identify customers at risk of cancelling so the team can act earlier.",
    users: "Account managers.",
    io: "Input: account and usage history. Output: risk score and main contributing factors.",
    data: "Historical usage, support and billing data with known outcomes; enough history to train and test.",
    behaviour: "Scores accounts weekly and explains the main drivers of each score.",
    evaluation: "Precision and recall at the chosen threshold on recent data; checks for uneven performance across segments.",
    oversight: "Scores inform outreach; account managers decide what action to take.",
  },
];

export const FR_EXAMPLES = [
  "Answer questions using approved knowledge sources only",
  "Extract specified fields from uploaded documents",
  "Classify incoming customer enquiries into agreed categories",
  "Generate structured outputs in a defined format, such as JSON",
];
export const NFR_EXAMPLES = [
  "Response time, e.g. 95% of answers within an agreed number of seconds",
  "Reliability: a defined fallback when the model provider is unavailable",
  "Security: users see only data they are permitted to access",
  "Scalability: supports the expected peak number of users",
  "Availability during agreed business hours",
  "Maintainability: content owners can update sources without developers",
];

export const METRICS: string[][] = [
  ["Output quality", "Experts rate a sample of outputs against agreed criteria", "All, especially generative AI"],
  ["Accuracy", "Share of correct outputs on a labelled test set", "Where a correct answer can be defined"],
  ["Precision and recall", "How many flagged items are right, and how many right items are found", "Classification and extraction"],
  ["Faithfulness / unsupported answers", "Whether answers are supported by the sources provided", "Generative AI and RAG"],
  ["Correct refusal or escalation", "Whether the system declines or hands over when it should", "Assistants and agents"],
  ["Response time", "Latency at typical and peak load", "Interactive systems"],
  ["Robustness", "Quality on typos, unusual inputs and adversarial attempts such as prompt injection", "All"],
  ["Bias and fairness", "Whether quality differs across relevant groups", "Systems affecting people"],
];

export const MISTAKES = [
  { title: "No clear business problem", fix: "Start with the problem and baseline, not with the technology." },
  { title: "Assuming data is suitable", fix: "Check quality, access and permissions on a real sample first." },
  { title: "Treating outputs as facts", fix: "Design for errors: citations, confidence and human review." },
  { title: "Ignoring model limitations", fix: "Write limitations down and test the cases they affect." },
  { title: "No acceptance criteria", fix: "Agree metrics, thresholds and a test set before building." },
  { title: "Overlooking privacy and permissions", fix: "Involve the data protection lead and data owners early." },
  { title: "Ignoring integrations", fix: "List each system, its authentication and constraints." },
  { title: "No human oversight", fix: "Define who reviews which outputs, and how to escalate." },
  { title: "Vague requirements", fix: "Give each requirement an ID, a priority and a test." },
  { title: "Treating AI like ordinary software", fix: "Add data, evaluation, oversight and monitoring requirements." },
];

export const AUDIENCES = [
  { who: "AI project managers and product managers", text: "Keep scope, expectations and acceptance clear." },
  { who: "Business analysts", text: "Capture requirements in a form technical teams can test." },
  { who: "AI consultants", text: "Structure discovery and use-case assessment." },
  { who: "Software teams and technical architects", text: "Understand data, integrations and non-functional needs before design." },
  { who: "Data scientists and ML engineers", text: "Agree evaluation methods and data requirements up front." },
  { who: "Business stakeholders and organisations adopting AI", text: "Decide whether a use case is worth pursuing, and on what terms." },
];

export const FILE_PARTS = [
  { name: "Part A. Business context", text: "1. Problem and objectives; 2. Stakeholders and users; 3. Current workflow and why AI; 4. Scope, assumptions and constraints." },
  { name: "Part B. Requirements", text: "5. Functional; 6. AI capability and model; 7. Data; 8. Integrations; 9. Non-functional; 10. Human oversight." },
  { name: "Part C. Risk, governance and acceptance", text: "11. Security, privacy and governance; 12. Risks and safeguards; 13. Evaluation and acceptance criteria; 14. Testing plan; 15. Pilot plan; 16. Operations and running costs." },
  { name: "Part D. Questions and approval", text: "17. Open questions; 18. Approval and sign-off; 19. Change log." },
  { name: "Appendices", text: "A. Worked example for a RAG assistant; B. Requirements quality checklist." },
];

export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is an AI project requirements template?", a: ["A structured document for recording what an AI system must achieve and the conditions it must meet: the business problem, users, functional and non-functional requirements, data, model, integrations, risks, evaluation and approval."] },
  { q: "What should an AI project requirements document include?", a: ["Business objectives and baseline, stakeholders and users, functional requirements, model and data requirements, integrations, non-functional requirements, human oversight, security and governance, risks, acceptance criteria, a testing and pilot plan, and sign-off."] },
  { q: "How are AI requirements different from traditional software requirements?", a: ["AI outputs are probabilistic, so requirements also need to cover data quality, how output quality will be measured, acceptable error rates, known limitations, human oversight and ongoing monitoring, not just features and screens."] },
  { q: "Why are data requirements important in AI development?", a: ["The system can only be as good as the data it uses or learns from. Checking availability, quality, permissions and personal data early avoids discovering mid-project that the data cannot support the use case."] },
  { q: "How do you define acceptance criteria for an AI system?", a: ["Choose metrics that fit the use case, set minimum and target values with the business owner, and build a representative test set, including hard and out-of-scope cases, before development starts."] },
  { q: "Who should be involved in gathering AI project requirements?", a: ["The business owner, the people who will use the outputs, data owners, technical leads, IT and security, and the data protection lead, plus legal or compliance where the use case requires it."] },
  { q: "How do you evaluate the requirements of a generative AI project?", a: ["Check that each requirement is testable: for example, define how faithfulness to sources, unsupported answers, refusals and tone will be judged, by whom, and on which set of real example prompts."] },
  { q: "When should AI project requirements be reviewed or updated?", a: ["After discovery, before build, after the pilot with measured results, and whenever the data, model, provider, users or regulatory context change significantly."] },
];

export const RELATED = [
  { label: "Software project scope document template", href: "/resources/templates/software-project-scope-document-template", kind: "Template" },
  { label: "Software architecture document template", href: "/resources/templates/software-architecture-document-template", kind: "Template" },
  { label: "AI agent specification template", href: "/resources/templates/ai-agent-specification-template", kind: "Template" },
  { label: "How to prepare your business for AI adoption", href: "/resources/guides/how-to-prepare-for-ai-adoption", kind: "Guide" },
  { label: "How to build a RAG application", href: "/resources/guides/how-to-build-a-rag-application", kind: "Guide" },
  { label: "AI readiness assessment", href: "/resources/free-tools/ai-readiness-assessment", kind: "Free tool" },
];

export const SERVICES = [
  { title: "AI consulting and strategy", href: "/services/ai-services/ai-consulting-strategy" },
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development" },
  { title: "AI automation", href: "/services/ai-services/ai-automation" },
  { title: "RAG development", href: "/services/ai-services/rag-development" },
];
