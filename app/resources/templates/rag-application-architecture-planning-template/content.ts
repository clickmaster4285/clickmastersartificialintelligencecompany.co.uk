/*
 * Copy for /resources/templates/rag-application-architecture-planning-template (Dec 2026 SEO task). British English.
 *
 * Accuracy rules:
 *   • Statements about the template must match the real file, version 2.0 (UK edition, 12 Dec 2026):
 *     public/resources/templates/files/rag-application-architecture-planning-template.docx (+ .pdf, 8 pages).
 *     Part A (1–2), Part B (3–7), Part C (8–10), Part D (11–16), Appendix A (worked example), Appendix B (checklist).
 *     The file has a component table and a placeholder for the reader's own diagram; it contains no drawn diagram.
 *   • Search intent: planning the technical architecture of a RAG pipeline. Not overall AI project requirements,
 *     single-agent behaviour, general software architecture or API reference documentation.
 *   • Examples are hypothetical. No client deployments, statistics, accuracy or latency claims, and no claim that RAG
 *     eliminates hallucinations. No technology is presented as universally best.
 *   • Links: published pages only (checked 12 Dec 2026).
 */

export const RAG_SEO = {
  /** The layout appends " | ClickMasters" (52 characters in total). The full H1 does not fit with the suffix. */
  title: "RAG Application Architecture Template",
  description:
    "Free RAG architecture template (Word and PDF): plan ingestion, chunking, embeddings, vector storage, retrieval, LLM integration, security and evaluation.",
  ogTitle: "RAG Application Architecture Planning Template (Word and PDF)",
  h1: "RAG Application Architecture Planning Template",
};

export const PDF_FILE = "rag-application-architecture-planning-template.pdf";

export const TOC = [
  { id: "what-is", label: "What is RAG architecture?" },
  { id: "why", label: "Why plan it" },
  { id: "include", label: "What to include" },
  { id: "plan", label: "How to plan" },
  { id: "example", label: "Example" },
  { id: "components", label: "Choosing components" },
  { id: "mistakes", label: "Mistakes" },
  { id: "vs-agent", label: "RAG vs agents" },
  { id: "download", label: "Download" },
  { id: "faq-heading", label: "FAQ" },
];

/** Typical RAG flow. Split into the ingestion (offline) and query (per request) pipelines. */
export const PIPELINE = {
  ingestion: [
    { title: "Collect sources", text: "Documents and data from approved systems, with their access permissions." },
    { title: "Extract and process", text: "Parse text, tables and scans; clean, normalise and de-duplicate." },
    { title: "Chunk", text: "Split content into passages, keeping the source, section and metadata." },
    { title: "Embed", text: "Turn each chunk into a vector with an embedding model." },
    { title: "Store", text: "Save vectors, text and metadata in a vector store or search index." },
  ],
  query: [
    { title: "Retrieve", text: "Embed the question and find relevant chunks the user may see." },
    { title: "Rerank (optional)", text: "Reorder results with a more precise model and keep the best few." },
    { title: "Assemble context", text: "Put the selected passages and instructions into the prompt." },
    { title: "Generate", text: "The language model writes an answer based on that context." },
    { title: "Respond", text: "Return the answer with source references, or say the sources do not answer it." },
  ],
};

export const WHY = [
  "Identify data sources and who may access them",
  "Design ingestion, including updates and deletions",
  "Choose chunking and retrieval strategies to test",
  "Evaluate embedding and storage options",
  "Define how the language model is integrated",
  "Plan for scale and performance constraints",
  "Set security boundaries and permission filtering",
  "Define evaluation and monitoring",
  "Record technical decisions and dependencies",
];

/** Recommended section → where it sits in the actual file (verified against the .docx). */
export const SECTIONS = [
  { n: "1", title: "Project overview and use case", items: ["Business problem and intended users", "Objectives and supported use cases", "Example questions and refusal rules", "Constraints"], inFile: "Section 1; section 2 adds a component table" },
  { n: "2", title: "Data sources and document ingestion", items: ["Source systems, document types and formats", "Access permissions", "Ingestion and update frequency", "Updates and deletion"], inFile: "Sections 3 and 4 (sources, permissions model)" },
  { n: "3", title: "Document processing and chunking", items: ["Text extraction, parsing and normalisation", "Chunk size and overlap", "Metadata extraction and tables", "Document identifiers and source tracking"], inFile: "Section 5" },
  { n: "4", title: "Embedding strategy", items: ["Model selection considerations", "Vector dimensions", "Generation workflow and compatibility", "Re-embedding when models change"], inFile: "Section 6" },
  { n: "5", title: "Vector database and storage", items: ["Storage requirements and scale", "Metadata filtering and indexing", "Data isolation", "Backup and recovery"], inFile: "Section 7" },
  { n: "6", title: "Retrieval and ranking", items: ["Similarity, keyword or hybrid search", "Metadata and permission filters, top-k", "Reranking and relevance thresholds", "Retrieval failure handling"], inFile: "Section 8" },
  { n: "7", title: "LLM integration and response generation", items: ["Model selection and context construction", "Prompt and grounding instructions", "Token and context limits, response format", "Insufficient evidence"], inFile: "Section 9" },
  { n: "8", title: "Application and API layer", items: ["Frontend and backend services", "API interfaces and authentication", "Request and error handling", "External integrations"], inFile: "Section 10" },
  { n: "9", title: "Security and governance", items: ["User and document-level access", "Tenant isolation where applicable", "Sensitive data, retention and audit logging", "Untrusted instructions in documents"], inFile: "Section 11 (checklist)" },
  { n: "10", title: "Deployment and infrastructure", items: ["Hosting and environments", "Background ingestion jobs", "Scaling and monitoring", "Backup, recovery and configuration"], inFile: "Sections 12 and 14 (deployment, operations)" },
  { n: "11", title: "Evaluation and quality assurance", items: ["Retrieval relevance and context quality", "Correctness, groundedness and citations", "Latency and cost", "Regression and human evaluation"], inFile: "Section 13, with an evaluation set table" },
];

export const STEPS = [
  { title: "Define the business use case", text: "The problem, the baseline and what a good answer looks like." },
  { title: "Identify users and expected queries", text: "Collect real example questions; they seed the evaluation set." },
  { title: "Audit data sources", text: "Owners, formats, volume, quality, update frequency and approval for use." },
  { title: "Define ingestion and processing", text: "Parsing, cleaning, metadata, updates and deletions." },
  { title: "Select a chunking strategy", text: "Candidates suited to the content’s structure, to be compared in testing." },
  { title: "Evaluate embedding approaches", text: "Language, domain vocabulary, cost and re-embedding implications." },
  { title: "Choose vector storage", text: "Filtering, scale, isolation, updates and operational fit." },
  { title: "Design retrieval and ranking", text: "Search method, permission filters, top-k, reranking and thresholds." },
  { title: "Define LLM integration", text: "Context assembly, instructions, citations and insufficient-evidence behaviour." },
  { title: "Establish access controls and security", text: "Permission filtering in the query, injection risks and logging." },
  { title: "Plan deployment and monitoring", text: "Environments, ingestion jobs, scaling, alerts and ownership." },
  { title: "Define evaluation and validate", text: "Measure the architecture against representative data and queries." },
];

/** Hypothetical architecture for an internal knowledge assistant. */
export const EXAMPLE_FLOW = [
  { title: "Document sources", text: "Policy library and wiki, with each document’s access groups." },
  { title: "Ingestion pipeline", text: "Nightly job picks up new, changed and deleted documents." },
  { title: "Parsing and chunking", text: "Extracts text and tables; splits by heading; keeps source, section and groups as metadata." },
  { title: "Embedding generation", text: "One embedding model for both chunks and questions." },
  { title: "Vector storage", text: "Stores vectors, text and metadata for filtered search." },
  { title: "Retrieval and reranking", text: "Hybrid search filtered by the user’s groups, then reranks to a few passages." },
  { title: "LLM context assembly", text: "Adds passages with source labels and grounding instructions." },
  { title: "Answer generation", text: "Answers only from the passages, with citations." },
  { title: "User response", text: "Shows the answer and links to sources, or says it could not find an answer." },
];

export const EXAMPLE_CONCERNS = [
  { title: "Source permissions", text: "Access groups are copied with every chunk at ingestion." },
  { title: "Document updates", text: "Changed documents are re-processed; deleted ones are removed in the same run." },
  { title: "User access filtering", text: "The user’s groups, from single sign-on, are applied inside the search query." },
  { title: "Source attribution", text: "Every answer cites document and section so users can check it." },
  { title: "Retrieval failures", text: "If no passage is relevant enough, the assistant says so instead of guessing." },
  { title: "Human escalation", text: "Users can flag an answer or reach the owning team; flagged answers are reviewed." },
];

export const FACTORS = [
  "Document formats and complexity",
  "Data volume and growth",
  "Update frequency",
  "Search requirements (meaning, exact terms or both)",
  "Metadata filtering needs",
  "Latency expectations",
  "Security and access controls",
  "Infrastructure and data location constraints",
  "Budget and operational complexity",
];

export const CATEGORIES = [
  { title: "Document processing", text: "Parsers and OCR for PDFs, Office files, HTML and scans. Tables and layouts are where they differ most." },
  { title: "Embedding models", text: "Hosted or self-hosted; compare on your own content and languages, including cost and dimensions." },
  { title: "Vector databases", text: "Dedicated vector databases, or vector support in a database or search engine you already run, such as PostgreSQL with pgvector." },
  { title: "Search and retrieval", text: "Vector, keyword or hybrid search; hybrid helps when exact terms such as product codes matter." },
  { title: "Reranking", text: "A second, more precise scoring step on the top results; adds latency and cost." },
  { title: "Language models", text: "Chosen for answer quality on your questions, context length, data terms, latency and cost." },
  { title: "Monitoring and evaluation", text: "Evaluation sets, tracing and dashboards for retrieval and answer quality over time." },
];

export const MISTAKES = [
  { title: "Treating RAG as ‘vector DB + LLM’", fix: "Plan ingestion, permissions, evaluation and operations too." },
  { title: "Ignoring source quality", fix: "Retire outdated and duplicate documents and name an owner per source." },
  { title: "Untested chunk sizes", fix: "Compare options against real questions." },
  { title: "Losing metadata", fix: "Keep source, section, date and access groups with every chunk." },
  { title: "Ignoring updates and deletion", fix: "Design both into ingestion from the start." },
  { title: "Overlooking user permissions", fix: "Filter in the search query, not after retrieval." },
  { title: "Not measuring retrieval", fix: "Track whether the right source appears in the top results." },
  { title: "Excessive context", fix: "Pass fewer, better passages; it affects quality, latency and cost." },
  { title: "No insufficient-evidence behaviour", fix: "Instruct and test the system to say when sources do not answer." },
  { title: "Ignoring latency and cost", fix: "Set budgets per question and monitor them." },
  { title: "Unrealistic test questions", fix: "Build the evaluation set from real queries." },
  { title: "No monitoring or maintenance", fix: "Assign owners, re-ingestion schedules and regular evaluation runs." },
];

export const AUDIENCES = [
  { who: "AI and machine learning engineers", text: "Record pipeline decisions and the evidence behind them." },
  { who: "Software architects and technical leads", text: "Fit the RAG pipeline into the wider system and agree trade-offs." },
  { who: "Backend developers and data engineers", text: "Build ingestion, permissions and APIs from clear decisions." },
  { who: "Enterprise technology teams", text: "Review security, data location and operations before approval." },
  { who: "AI consultants", text: "Structure discovery and design workshops with clients." },
  { who: "Product managers for RAG solutions", text: "Agree use cases, refusal rules and quality measures." },
];

export const FILE_PARTS = [
  { name: "Part A. Use case and overview", text: "1. Use case and objectives (incl. example questions and refusal rules); 2. Architecture overview: component table and a placeholder for your own diagram." },
  { name: "Part B. Ingestion pipeline", text: "3. Content sources; 4. Permissions model; 5. Processing and chunking; 6. Embedding strategy; 7. Vector store and indexing." },
  { name: "Part C. Query pipeline and application", text: "8. Retrieval and ranking; 9. Language model integration; 10. Application and API layer." },
  { name: "Part D. Security, deployment and evaluation", text: "11. Security checklist; 12. Deployment; 13. Evaluation plan; 14. Operations; 15. Decisions; 16. Approval and change log." },
  { name: "Appendices", text: "A. Worked example for a knowledge assistant; B. Planning checklist." },
];

export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is a RAG application architecture planning template?", a: ["A structured document for designing a retrieval-augmented generation application before it is built: its sources, ingestion, chunking, embeddings, storage, retrieval, model integration, security, deployment and evaluation, with a record of each decision and the reason for it."] },
  { q: "What components are included in a RAG architecture?", a: ["Typically source connectors, an ingestion pipeline for parsing and chunking, an embedding model, a vector store or search index, a retrieval service with optional reranking, a language model, an application and API layer, and evaluation and monitoring."] },
  { q: "How does document chunking affect RAG applications?", a: ["Chunks are the units that retrieval returns. Too small and they lose context; too large and they dilute relevance and use more of the model’s context. Splitting along the document’s structure and comparing options against real questions usually works better than a fixed default."] },
  { q: "What is the role of embeddings in RAG?", a: ["Embeddings represent text as vectors so that passages with similar meaning sit close together. The question is embedded with the same model and compared with stored chunks; changing the embedding model normally means re-embedding all content."] },
  { q: "Why does a RAG application need a vector database?", a: ["It needs somewhere to store vectors with their text and metadata and to search them quickly, with filters such as permissions. That can be a dedicated vector database or vector support in an existing database or search engine, depending on scale and operations."] },
  { q: "What is the difference between RAG and an AI agent?", a: ["RAG retrieves relevant information and gives it to a model to answer from. An agent works towards a goal over several steps and can use tools to take actions. An agent may use RAG as one of its tools, but a RAG application does not need to be an agent."] },
  { q: "How do you evaluate a RAG application’s retrieval quality?", a: ["Build a set of real questions with the sources that should answer them, then measure whether those sources appear in the top results (recall at k) and how many retrieved passages are relevant. Evaluate answer correctness and groundedness separately, and re-run after every change."] },
  { q: "What security considerations should be included in RAG architecture planning?", a: ["Permission filtering so users only see passages they may access, tenant isolation where relevant, prompt injection from document content, model provider data terms, minimising personal data in the index, and retention and access for question logs."] },
];

export const RELATED = [
  { label: "How to build a RAG application", href: "/resources/guides/how-to-build-a-rag-application", kind: "Guide" },
  { label: "AI project requirements template", href: "/resources/templates/ai-project-requirements-template", kind: "Template" },
  { label: "AI agent specification template", href: "/resources/templates/ai-agent-specification-template", kind: "Template" },
  { label: "Software architecture document template", href: "/resources/templates/software-architecture-document-template", kind: "Template" },
  { label: "AI project evaluation checklist and test set", href: "/resources/templates/ai-project-evaluation-checklist", kind: "Template" },
];

export const SERVICES = [
  { title: "RAG development", href: "/services/ai-services/rag-development" },
  { title: "Custom AI development", href: "/services/ai-services/custom-ai-development" },
  { title: "AI consultancy and strategy", href: "/services/ai-services/ai-consulting-strategy" },
  { title: "Cloud and DevOps", href: "/services/enterprise-cloud/cloud-devops" },
];
