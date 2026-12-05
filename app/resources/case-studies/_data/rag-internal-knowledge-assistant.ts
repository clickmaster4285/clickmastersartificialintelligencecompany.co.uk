/*
 * /resources/case-studies/rag-internal-knowledge-assistant (inventory A02).
 * Rewritten 5 Dec 2026 as a long-form illustrative case study.
 *
 * Content integrity: this is an ILLUSTRATIVE scenario (classification "illustrative" in
 * ./entries.ts): a conceptual enterprise RAG implementation. No client, company name,
 * employee count, deployment, quote, accuracy figure, time saving or ROI is claimed.
 * Benefits are written as expected benefits with how to measure them.
 *
 * The downloadable Word document is generated from this file: npm run case-study:docx
 * Re-run it after editing, or the download will drift from the page.
 */
import type { Article } from "./articles";

export const RAG_KNOWLEDGE_ASSISTANT: Article = {
  crumb: "RAG Internal Knowledge Assistant",
  industryLabel: "Any document-heavy organisation",
  banner:
    "Conceptual enterprise RAG implementation. This page shows how ClickMasters would design and deliver a RAG internal knowledge assistant. It does not describe a specific client engagement, and it reports no measured results.",
  title: "Building an AI-Powered Internal Knowledge Assistant with RAG: Turning Company Documents into Actionable Insights",
  intro:
    "Every organisation already holds the answers to most of the questions its staff ask each day. They sit in HR policies, standard operating procedures, technical manuals, product sheets and the knowledge base nobody quite trusts. The problem is not a lack of knowledge. It is that people cannot find the right paragraph, in the current version, quickly enough to use it.\n\nThis illustrative case study shows how a **RAG internal knowledge assistant** could change that. It follows a conceptual enterprise implementation from the first document audit to a monitored pilot, explaining how retrieval-augmented generation finds relevant passages in company documents, how answers are grounded in those passages and cited, and, critically, how the assistant respects the same document permissions as the rest of the business.",
  mobileToc: true,
  glance: [
    { label: "Type", value: "Illustrative case study (conceptual enterprise RAG implementation)" },
    { label: "Knowledge sources", value: "Policies, SOPs, manuals, knowledge base articles, approved intranet pages" },
    { label: "Core capability", value: "Permission-aware answers with source citations" },
    { label: "Delivery", value: "Discovery, document audit, phased build, evaluated pilot" },
  ],
  sections: [
    {
      title: "Executive Summary",
      toc: "Executive summary",
      variant: "highlight",
      md: "In this scenario, a multi-department organisation wants staff to get reliable answers from its own documents without searching several file shares, intranet sites and inboxes. The proposed solution is a private, enterprise AI knowledge assistant built on **retrieval-augmented generation (RAG)**.\n\nInstead of relying on what a large language model (LLM) learned during training, the assistant first retrieves relevant passages from approved company documents, filtered by what the person asking is allowed to see. It then asks the model to answer using only those passages and to cite them. When the evidence is not there, the assistant says so and points to the right team.\n\nThe design priorities are, in order: **permissions** (restricted content must never reach an unauthorised user), **grounding** (answers come from current, approved sources), **verifiability** (every answer links to its source), and **measurability** (quality is evaluated before and after launch). Because this is a conceptual implementation, no accuracy figures, time savings or return on investment are claimed. The case study instead explains what a business can reasonably expect and how to measure it.",
    },
    {
      title: "The Business Challenge",
      toc: "The business challenge",
      md: "The organisation in this scenario has grown through new teams, new offices and new systems. Its knowledge has grown with it, but not in one place. Discovery interviews and a review of support inboxes reveal a consistent set of problems.",
      tone: "problem",
      cards: [
        { icon: "scattered", title: "Knowledge scattered across systems", text: "Policies sit on SharePoint, procedures in a wiki, manuals as PDFs on file shares and product information in sales folders. Staff do not know where to look first." },
        { icon: "versions", title: "Outdated and duplicate documents", text: "Several versions of the same policy exist. Search often returns last year's document above the current one, and nothing marks which is authoritative." },
        { icon: "search", title: "Keyword search that misses the point", text: "Searching \"working from abroad\" finds nothing because the policy says \"overseas remote working\". People give up and ask a colleague instead." },
        { icon: "inbox", title: "Experts answering the same questions", text: "HR, IT and operations teams answer the same queries by email every week, pulling skilled people away from higher-value work." },
        { icon: "onboarding", title: "Slow onboarding", text: "New starters depend on colleagues to explain where things are and which rules apply, so it takes longer to become confident and independent." },
        { icon: "permissions", title: "Sensitive documents need protection", text: "Some documents, such as disciplinary procedures, pay frameworks or board papers, must only be visible to specific groups. Any AI tool must respect that." },
      ],
    },
    {
      title: "Why Traditional Knowledge Management Falls Short",
      toc: "Why knowledge management falls short",
      md: "Most organisations have tried to fix this before. Each traditional approach solves part of the problem but leaves a gap that an AI knowledge management assistant is designed to close.\n\n| Approach | What it does well | Where it falls short |\n|---|---|---|\n| Shared drives and folders | Simple to set up; familiar to everyone | No reliable search, versions multiply, structure depends on whoever created it |\n| Intranet or wiki | Central, browsable, can be curated | Goes out of date quickly; search is keyword-based; staff must know which page to open |\n| Enterprise keyword search | Indexes many sources at once | Returns documents, not answers; struggles with synonyms and natural questions |\n| FAQ pages | Fast answers to common questions | Covers only what someone predicted; becomes stale; does not handle follow-up questions |\n| A general-purpose AI chatbot | Fluent, natural conversation | Does not know your documents; may invent plausible answers; may not respect permissions or data-handling rules |\n\nThe gap is the combination: staff need answers to natural-language questions, drawn from current internal documents, with a source they can check, and only from documents they are entitled to see. That combination is exactly what a well-built RAG system provides.",
    },
    {
      title: "Information Silos Across Business Departments",
      toc: "Information silos",
      md: "Knowledge silos are rarely deliberate. Each department chooses the tools that suit its work, and over time the organisation's knowledge fragments along departmental lines. The table below shows where knowledge typically lives in this scenario and the kind of question that crosses the boundary.\n\n| Department | Where its knowledge lives | A question from another team |\n|---|---|---|\n| HR | Policy documents, employee handbook, HR system help pages | \"Can I carry over unused annual leave into next year?\" |\n| IT | Service desk knowledge base, setup guides, security policies | \"How do I set up multi-factor authentication on a new phone?\" |\n| Operations | SOPs, checklists, process maps | \"What is the procedure if a delivery arrives damaged?\" |\n| Finance | Expenses policy, approval limits, supplier onboarding guides | \"What do I need to send to set up a new supplier?\" |\n| Sales and product | Product sheets, pricing guidance, case studies, competitor notes | \"Which product tiers include single sign-on?\" |\n| Compliance | Regulatory procedures, data protection policies, training records | \"How long should we keep customer correspondence?\" |\n\nAn internal knowledge base AI assistant does not remove these systems. It sits across them, so a question asked in one place can be answered from the right department's approved documents.",
    },
    {
      title: "The Need for an AI-Powered Internal Knowledge Assistant",
      toc: "Why an AI assistant",
      md: "The organisation's requirement is not \"add AI\". It is a precise set of needs, each of which shapes the design:\n\n- **Answer questions in plain English**, including questions phrased differently from the document wording.\n- **Use only approved, current sources**, never superseded drafts or personal files.\n- **Show the source** for every answer, with a link to the exact document and section.\n- **Respect existing permissions**, so staff only ever receive answers from documents they could already open.\n- **Admit uncertainty**, saying clearly when the documents do not contain an answer.\n- **Fit existing tools**, using single sign-on and appearing where staff already work, such as the intranet or Microsoft Teams.\n- **Give document owners insight** into what people ask, which answers are rated poorly and which questions go unanswered.\n\nThese needs rule out both a general chatbot (no grounding or permissions) and a simple search upgrade (no answers). They point to a custom RAG solution.",
    },
    {
      title: "Proposed RAG-Based Solution",
      toc: "Proposed solution",
      md: "The proposed solution is a private enterprise AI assistant with two connected pipelines and a shared, permission-aware index:\n\n1. **The knowledge pipeline** continuously collects approved documents, extracts their text and structure, splits them into meaningful sections, labels each section with metadata (owner, version, date, access groups) and stores it in a searchable index.\n2. **The question pipeline** identifies the user, searches only the sections they are permitted to see, selects the most relevant passages, and asks an LLM to answer from those passages with citations.\n\nAround these sit the controls an organisation needs to trust the system: authentication, audit logs, evaluation against a set of real questions, feedback from users and monitoring of quality and cost.\n\nThis is [custom RAG development](/services/aiservices/rag-development) rather than an off-the-shelf chatbot, because the value depends on details specific to each organisation: its document sources, its permission model, its terminology and the systems staff already use.",
    },
    {
      title: "How Retrieval-Augmented Generation Works",
      toc: "How RAG works",
      md: "Retrieval-augmented generation combines two capabilities. **Retrieval** finds the passages most relevant to a question from a collection of documents. **Generation** uses a language model to write an answer based on those passages. The model is not retrained on your documents. Instead, the right evidence is supplied to it at the moment a question is asked, which is why answers can reflect a policy that was updated yesterday.\n\nThe diagram below shows the full document-to-answer workflow. The upper half runs whenever documents change; the lower half runs each time an employee asks a question.",
      diagram: "rag-workflow",
      after:
        "RAG improves factual grounding considerably compared with asking a model to answer from memory, but it does not guarantee accuracy or eliminate hallucinations. Retrieval can miss the right passage, and a model can still misread the passage it is given. That is why the design below includes citations, refusal behaviour, evaluation and human feedback. For a technical walk-through, see our guide on [how to build a RAG application](/resources/guides/how-to-build-a-rag-application) and the original research paper on [retrieval-augmented generation (Lewis et al., 2020)](https://arxiv.org/abs/2005.11401).",
    },
    {
      title: "Document Ingestion and Processing",
      toc: "Document ingestion",
      md: "The assistant can only be as good as the documents it is given, so ingestion is designed with as much care as the AI itself.\n\n### Supported sources in this scenario\n\n- Company PDFs, including policies, contract templates and technical manuals.\n- Word documents and SOPs.\n- Excel files where the content is genuinely reference material, such as rate cards or approval matrices.\n- Knowledge base articles from the IT service desk.\n- Approved intranet and SharePoint pages.\n- Other supported business documents, agreed source by source.\n\n### Processing steps\n\n- **Connectors** read from approved locations only, using service accounts with read-only access. Personal drives and mailboxes are excluded by default.\n- **Duplicate detection** compares content fingerprints, so the same document saved in two places is indexed once.\n- **Version tracking** records each document's version and effective date. Superseded versions are excluded from answers at ingestion, rather than relying on the model to notice.\n- **Scheduled and event-driven sync** picks up new, changed and deleted documents, so the index follows the source systems.",
    },
    {
      title: "Document Parsing and Data Extraction",
      toc: "Parsing and extraction",
      md: "Real business documents are not clean text. They contain headings, numbered clauses, tables, headers and footers, scanned pages and embedded images. Parsing turns each one into structured text that keeps the meaning intact.\n\n- **Structure is preserved.** Headings and clause numbers are kept, because \"section 4.2 of the expenses policy\" is exactly what a citation should point to.\n- **Tables are handled explicitly.** An approval-limits table flattened into a line of text loses its meaning, so tables are converted into a form that keeps rows and columns related.\n- **Scanned documents** pass through optical character recognition, with low-confidence pages flagged for review rather than silently indexed.\n- **Noise is removed.** Repeated headers, footers, page numbers and boilerplate disclaimers are stripped so they do not crowd out useful content.\n- **Metadata is extracted** where available: title, owner, department, version, effective date, review date and classification.\n\nParsing quality is checked on a sample of every document type before the full collection is processed. Poor parsing is one of the most common, and least visible, causes of poor answers.",
    },
    {
      title: "Semantic Chunking and Embeddings",
      toc: "Chunking and embeddings",
      md: "Documents are too long to give to a model in full, so they are divided into **chunks**: sections small enough to retrieve precisely, but large enough to make sense on their own.\n\n- **Semantic chunking** splits documents along their natural structure, such as headings, clauses and paragraphs, rather than at an arbitrary number of characters. A rule is never cut in half.\n- **Context is attached.** Each chunk carries its document title and heading path (for example, \"Expenses Policy › Travel › Overseas travel\"), so it remains meaningful when retrieved on its own.\n- **Overlap is used sparingly**, so important sentences at a boundary are not lost.\n\nEach chunk is then converted into an **embedding**: a list of numbers that represents its meaning. Passages with similar meanings have similar embeddings, which is what allows the assistant to match \"working from abroad\" with \"overseas remote working\". The embedding model is selected per project, weighing retrieval quality on the organisation's own questions, cost, latency and where data is processed.",
    },
    {
      title: "Vector Database and Knowledge Indexing",
      toc: "Vector database",
      md: "Chunks, their embeddings and their metadata are stored in a **vector database**, an index built to find the closest matches to a question's embedding quickly.\n\nEach indexed chunk holds:\n\n- the chunk text and its embedding;\n- a reference to the source document, section and, where useful, page;\n- document metadata: owner, version, effective date and classification;\n- **access control metadata**: the groups permitted to read the source document.\n\nAt the scale of most internal knowledge collections, PostgreSQL with a vector extension is often a sensible choice, because it keeps content, metadata and permissions in one well-understood database. Dedicated vector databases suit very large or high-throughput collections. Either way, the index must support **updates and deletions**: when a document changes, its old chunks are replaced; when a document is deleted or its permissions change, the index reflects that promptly.",
    },
    {
      title: "Hybrid Search and Retrieval",
      toc: "Hybrid search",
      md: "Vector search is good at meaning; traditional keyword search is good at exact terms. Business questions need both.\n\n- **Semantic (vector) search** finds passages that mean the same thing as the question, even when the wording differs.\n- **Keyword search** finds exact matches for policy names, product codes, form numbers and acronyms, where semantic search can be surprisingly weak.\n- **Hybrid retrieval** runs both and merges the results, typically retrieving a few dozen candidate passages.\n\nCrucially, both searches are filtered by the user's permissions **inside the query itself**. Restricted passages are never retrieved for an unauthorised user, so they cannot appear in an answer, a citation or a log of retrieved context. Metadata filters can also narrow results, for example to documents from a particular department, region or effective date.",
    },
    {
      title: "Reranking and Context Selection",
      toc: "Reranking",
      md: "Initial retrieval is designed to be broad. **Reranking** then makes it precise. A reranking model reads the question alongside each candidate passage and scores how well that passage actually answers it, which is more accurate than the similarity scores used for the first search.\n\nContext selection then decides what the language model sees:\n\n- the highest-scoring passages, up to a set limit, so the model is not distracted by marginally relevant text;\n- a preference for the current, authoritative version where several documents cover the same topic;\n- neighbouring text where a passage needs its surrounding clause to make sense;\n- a confidence threshold below which the assistant should not attempt an answer at all.\n\nGood reranking and context selection reduce noise, which tends to improve answer quality and lower the cost of each question.",
    },
    {
      title: "LLM-Based Answer Generation",
      toc: "Answer generation",
      md: "The selected passages are sent to a large language model with clear instructions:\n\n- answer **only** from the passages provided;\n- cite the source of each statement;\n- say clearly when the passages do not contain the answer, and suggest who to contact;\n- keep answers concise, and quote the exact wording where precision matters, such as limits, deadlines or eligibility rules;\n- never present an answer as a final legal, HR, financial or compliance decision.\n\nModel choice depends on answer quality for the organisation's questions, cost per question, response time and data-processing terms. Hosted models from established providers are often used with agreements that exclude customer data from training; some organisations prefer models deployed in their own cloud environment. Fine-tuning is generally not needed for this use case: the challenge is access to current knowledge, which retrieval solves, whereas fine-tuning would fix policies into the model that will later change. Our page on [prompt engineering, RAG and fine-tuning](/services/aiservices/llm-development-fine-tuning#compare-heading) explains the difference.",
    },
    {
      title: "Source Citations and Answer Verification",
      toc: "Citations and verification",
      md: "Citations are what make an AI-powered document assistant trustworthy. Every answer shows the documents and sections it relied on, as clickable links that open the source at the right place. Staff can check an answer in seconds, and they learn where the authoritative information lives.\n\nVerification happens at several levels:\n\n- **Citation checks** confirm that each cited passage was actually among those retrieved, so the model cannot cite a document it was never shown.\n- **Faithfulness checks** compare the answer with its cited passages to detect statements the sources do not support.\n- **Refusal on weak evidence**: when retrieval confidence is low, the assistant explains that it could not find a reliable answer rather than guessing.\n- **User feedback**: a simple helpful or not helpful rating, with an optional comment, is reviewed regularly by the document owners.\n- **Clear guidance** on every answer that the cited policy, not the assistant, is the authority.\n\n> **Decision point:** for high-stakes areas such as disciplinary procedures, regulatory obligations or financial approvals, the assistant points staff to the relevant document and the responsible team. People make the decision; the assistant helps them find the right information.",
    },
    {
      title: "User Authentication and Document-Level Permissions",
      toc: "Authentication and permissions",
      md: "Permissions are the single most important design requirement in an internal knowledge assistant. If a document is restricted in SharePoint, it must be equally restricted in the assistant. Anything less would turn a helpful tool into a data leak.\n\n- **Authentication** uses the organisation's existing single sign-on, such as Microsoft Entra ID or Google Workspace, so there are no separate passwords and leavers lose access automatically.\n- **Group membership** is read from the directory and kept in step with it.\n- **Document-level permissions** are captured at ingestion: each chunk inherits the access groups of its source document.\n- **Permission-aware retrieval** applies those groups as a filter within the search query, before anything is ranked or sent to the model.\n\nWhy filter before retrieval rather than after the answer? Because once restricted text has been retrieved, it can influence the model's wording, appear in a citation, be stored in logs or be passed to an external model provider. Filtering afterwards is too late. The permission design is therefore proven with test accounts for each role before any pilot: a user without access must receive no trace of restricted content, not even a hint that it exists.",
    },
    {
      title: "Continuous Knowledge Base Updates",
      toc: "Keeping knowledge current",
      md: "An assistant built on last quarter's documents will confidently give last quarter's answers. Keeping the knowledge base current is a process, not a one-off task.\n\n- **Incremental sync** re-processes only new and changed documents, on a schedule or when the source system reports a change.\n- **Deletions and permission changes** are applied promptly, so removed or newly restricted content stops appearing in answers.\n- **Effective dates and review dates** allow the assistant to prefer current policy and flag documents overdue for review.\n- **Unanswered-question reports** show document owners where knowledge is missing or confusing, so they can improve the source rather than the AI.\n- **Named owners** are responsible for each document collection. Clear ownership does more for answer quality than any model upgrade.",
    },
    {
      title: "Security, Privacy and Governance",
      toc: "Security and governance",
      md: "An enterprise AI knowledge assistant handles some of an organisation's most sensitive information. Its security and governance are designed in from the start and documented, so they can be reviewed by IT, the data protection officer and, where relevant, auditors. The UK's [ICO guidance on AI and data protection](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/) and the NCSC's [guidelines for secure AI system development](https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development) are useful reference points.",
      cards: [
        { icon: "roles", title: "Role-based access control", text: "Administrative functions, such as adding sources or viewing logs, are limited to named roles, separate from everyday users." },
        { icon: "permissions", title: "Document-level permissions", text: "Every answer is built only from documents the user is entitled to open, enforced inside the retrieval query." },
        { icon: "validation", title: "Authentication", text: "Single sign-on with multi-factor authentication, using the organisation's existing identity provider." },
        { icon: "privacy", title: "Data privacy", text: "A data protection impact assessment, minimisation of personal data in indexed documents and review of model providers' processing terms." },
        { icon: "integrations", title: "Secure integrations", text: "Read-only connectors, encrypted connections, secrets held in a managed vault and least-privilege service accounts." },
        { icon: "audit", title: "Audit logs", text: "Records of questions, retrieved sources and administrative changes, with restricted access to the logs themselves." },
        { icon: "retention", title: "Retention and deletion", text: "Defined retention periods for questions, answers and logs, and deletion that propagates from the source to the index." },
        { icon: "shield", title: "Prompt-injection defences", text: "Instructions hidden in documents are treated as content, not commands, following guidance such as the OWASP Top 10 for LLM applications." },
      ],
    },
    {
      title: "System Architecture",
      toc: "System architecture",
      md: "The table below summarises the components of the proposed architecture, what each one does and why it matters. The specific technologies are agreed after assessing the organisation's environment, data-handling requirements and the team that will support the system.\n\n| Layer | Role in this scenario | Why it matters |\n|---|---|---|\n| Identity | Single sign-on and directory groups | Permissions must match each user's real access |\n| Connectors | Read-only sync from SharePoint, file shares, wiki and knowledge base | Keeps the index current without manual uploads |\n| Processing | Parsing, extraction, de-duplication, version tracking, chunking | Answer quality depends on clean, well-structured content |\n| Embeddings | A selected embedding model, run in a batch pipeline | Enables meaning-based search across differently worded content |\n| Index | Vector and keyword index with metadata and access groups | One place for content, provenance and permissions |\n| Retrieval | Permission-filtered hybrid search, then reranking | Finds the right passages and only the permitted ones |\n| Generation | An LLM with grounding, citation and refusal instructions | Produces concise, verifiable answers |\n| Interface | Chat on the intranet or Microsoft Teams, with clickable citations | Meets staff where they already work |\n| Observability | Logs, feedback, evaluation runs, cost and latency monitoring | Quality and cost stay visible after launch |\n\n### Technology options\n\nPython is a natural fit for ingestion, retrieval and evaluation services, with a React or Next.js interface where a web front end is needed, hosted on a managed cloud platform such as AWS. Frameworks such as LangChain or LlamaIndex can speed up early work, though a small amount of direct code is often easier to maintain. See our [Python and AI development](/technologies/python-ai) capabilities for more on the stack.",
    },
    {
      title: "Implementation Roadmap",
      toc: "Implementation roadmap",
      md: "A RAG internal knowledge assistant is delivered in stages, with a working, evaluated pilot before any wide rollout. Durations depend on the number and condition of document sources and the complexity of permissions, so they are agreed after the discovery and audit stages.",
      steps: [
        { title: "Requirements discovery", text: "Agree the goals, the first user groups and what the assistant should and should not do. Collect 50 to 100 real questions from support inboxes to form the evaluation set." },
        { title: "Knowledge source assessment", text: "List every candidate source, its owner, format, size, update frequency and access model. Decide which sources are in scope for the pilot." },
        { title: "Data and document audit", text: "Identify duplicates, superseded versions, missing owners and sensitive content. Content clean-up here often improves answers more than any model choice." },
        { title: "RAG architecture planning", text: "Design the pipelines, index, permission model, hosting and model providers. Complete the data protection impact assessment." },
        { title: "Document ingestion pipeline", text: "Build connectors, parsing, de-duplication and version tracking for the pilot sources, with checks on parsing quality per document type." },
        { title: "Chunking and embedding strategy", text: "Test chunk sizes, structure-aware splitting and embedding models against the evaluation questions, and choose based on results." },
        { title: "Vector and hybrid retrieval setup", text: "Configure the index, hybrid search and reranking. Measure whether the right passages are being retrieved before any answers are generated." },
        { title: "LLM integration", text: "Integrate the chosen model with grounding, citation and refusal instructions, and tune context selection for quality, cost and speed." },
        { title: "Permission and authentication layer", text: "Connect single sign-on and directory groups, enforce permission filters in retrieval and prove them with test accounts for every role." },
        { title: "User interface development", text: "Build the chat interface on the intranet or Teams, with clickable citations, feedback buttons and clear guidance on how to use answers." },
        { title: "Evaluation and testing", text: "Run the evaluation set to score retrieval, faithfulness, citation correctness and refusals. Fix weaknesses and re-run after every significant change." },
        { title: "Security review", text: "Test for permission leaks, prompt injection and data exposure. Review logging, retention and supplier terms with IT and the data protection officer." },
        { title: "Pilot deployment", text: "Release to a small group, gather feedback and review unanswered and poorly rated questions weekly with document owners." },
        { title: "Monitoring and ongoing optimisation", text: "Monitor quality, usage, cost and latency. Add departments one at a time, each with a named owner and its own evaluation questions." },
      ],
    },
    {
      title: "Business Use Cases",
      toc: "Business use cases",
      md: "An internal knowledge assistant is most valuable where staff repeatedly need accurate information from documents. The examples below show realistic questions and how the assistant would answer them. In every case, the answer cites its sources, and decisions with legal, HR, financial or compliance consequences remain with the responsible people.",
      cards: [
        { icon: "hr", title: "HR policies and employee queries", text: "Retrieves the relevant clause from the leave policy and handbook, quotes the carry-over limit and links to both. Individual cases are referred to HR.", example: "How many days of annual leave can I carry over?" },
        { icon: "sop", title: "Company SOPs and operations", text: "Returns the steps from the current goods-in procedure, with the section reference, so staff follow the approved process.", example: "What do I do if a delivery arrives damaged?" },
        { icon: "it", title: "IT support and troubleshooting", text: "Finds the service desk article and security policy, summarises the steps and links to both, reducing simple tickets.", example: "How do I set up MFA on my new phone?" },
        { icon: "manual", title: "Technical documentation search", text: "Locates the right section of a long technical manual, including tables of settings, and cites the page.", example: "What is the recommended service interval for the model B unit?" },
        { icon: "sales", title: "Sales enablement and product knowledge", text: "Draws on approved product sheets to answer feature and packaging questions, citing the current version.", example: "Which plans include single sign-on?" },
        { icon: "onboarding", title: "Internal onboarding", text: "Answers new starters' practical questions from onboarding guides and policies, so they need to ask colleagues less often.", example: "How do I submit my first expenses claim?" },
        { icon: "compliance", title: "Compliance documentation lookup", text: "Finds the relevant retention schedule entry and cites it, while making clear that the compliance team owns interpretation.", example: "How long should we keep customer correspondence?" },
        { icon: "support", title: "Customer support team knowledge", text: "Gives agents consistent answers from approved support articles, with sources they can paste into customer replies.", example: "What is our returns window for business customers?" },
        { icon: "reporting", title: "Management information retrieval", text: "Retrieves relevant passages from approved board papers or strategy documents, but only for users in the permitted groups.", example: "What were the agreed priorities in the latest operating plan?" },
        { icon: "discover", title: "Cross-department knowledge discovery", text: "Combines passages from several departments' documents into one cited answer, revealing knowledge staff did not know existed.", example: "What is the end-to-end process for onboarding a new supplier?" },
      ],
    },
    {
      title: "Expected Business Benefits",
      toc: "Expected benefits",
      md: "Because this is an illustrative scenario, the benefits below are **expected benefits, not measured results**. Their size in a real implementation depends on document quality, adoption and the questions people ask. A baseline is recorded before the pilot, so improvements can be measured rather than assumed.\n\n| Area | Expected benefit | How to measure it |\n|---|---|---|\n| Finding information | Staff reach a cited answer faster than by searching folders | Time to answer a sample of common questions, before and after |\n| Expert time | Fewer repetitive questions to HR, IT and operations | Volume of routine tickets and emails by category |\n| Consistency | Everyone receives the same answer from the same current source | Spot checks of answers against the source documents |\n| Onboarding | New starters become independent sooner | Questions raised by new starters in their first weeks |\n| Knowledge quality | Gaps and outdated documents become visible | Unanswered-question and low-rating reports per document set |\n| Governance | A clear record of what was asked and which sources were used | Completeness of audit logs and evaluation history |\n\nOnce reliable retrieval is in place, it also becomes a foundation for further capabilities, such as [AI agents](/services/aiservices/ai-agent-development) that take approved actions using company knowledge, or [generative AI tools](/services/aiservices/generative-ai-development) that draft documents from approved content.",
    },
    {
      title: "Challenges and Technical Considerations",
      toc: "Challenges and considerations",
      md: "A credible implementation plans for the difficulties rather than discovering them after launch.\n\n| Challenge | Why it matters | How it is addressed |\n|---|---|---|\n| Document quality | Outdated, duplicated or contradictory documents produce poor answers | Audit and clean-up before ingestion; named owners; review dates |\n| Permission complexity | Inherited, nested and exception-based permissions are easy to get wrong | Permissions captured per document, filtered in retrieval and tested per role |\n| Complex formats | Tables, scans and diagrams lose meaning when parsed badly | Format-specific parsing, OCR with confidence checks, manual review of samples |\n| Hallucination risk | A model may still state something its sources do not support | Grounding instructions, citation and faithfulness checks, refusal on weak evidence |\n| Over-reliance | Staff may treat answers as decisions | Clear guidance on every answer; high-stakes topics referred to responsible teams |\n| Evaluation | Quality cannot be managed if it is not measured | A real-question evaluation set, re-run after every significant change |\n| Cost and latency | Large contexts and premium models increase cost per question | Reranking, tight context selection and model choice based on measured quality |\n| Adoption | An assistant nobody trusts will not be used | Visible citations, honest refusals and a pilot shaped by user feedback |\n\nFor a deeper look at evaluation and security in RAG systems, see the [evaluation](/services/aiservices/rag-development#evaluation-heading) and [security](/services/aiservices/rag-development#security-heading) sections of our RAG development service page.",
    },
  ],
  faqs: [
    {
      q: "What is a RAG internal knowledge assistant?",
      a: [
        "It is an AI assistant that answers employees' questions using the organisation's own documents. It retrieves the most relevant passages from approved sources, then uses a large language model to write an answer from those passages, with citations so staff can check the source.",
      ],
    },
    {
      q: "How is RAG different from using ChatGPT or another general AI chatbot?",
      a: [
        "A general chatbot answers from what its model learned during training and does not know your internal documents or permissions. A RAG assistant retrieves evidence from your approved documents at the moment of each question, filtered by the user's access, and cites it. It can also say when it cannot find an answer.",
      ],
    },
    {
      q: "Which documents can be connected to an internal knowledge assistant?",
      a: [
        "Typical sources include PDFs, Word documents, reference spreadsheets, policies, SOPs, technical manuals, knowledge base articles and approved intranet or SharePoint pages. Each source is assessed for quality, ownership and permissions before it is connected.",
      ],
    },
    {
      q: "Will staff see documents they are not allowed to access?",
      a: [
        "They should not, and the system is designed and tested so that they cannot. Each indexed passage carries the permissions of its source document, and those permissions are applied inside the search itself, before anything is passed to the language model. Permission tests with accounts for each role are completed before any pilot.",
      ],
    },
    {
      q: "Does RAG stop AI hallucinations?",
      a: [
        "It reduces the risk considerably by grounding answers in retrieved documents, but it does not eliminate it. That is why a well-built assistant cites its sources, checks that answers are supported by them, declines to answer when the evidence is weak, and is evaluated regularly against real questions.",
      ],
    },
    {
      q: "Is our company data used to train the AI model?",
      a: [
        "It does not need to be. RAG supplies relevant passages to the model at question time rather than training it on your documents. Model providers and hosting options are chosen to meet your data-processing requirements, including contractual terms that exclude your data from training, or models deployed in your own cloud environment.",
      ],
    },
    {
      q: "How long does it take to build a RAG knowledge assistant?",
      a: [
        "It depends mainly on the number and condition of document sources and the complexity of permissions. A focused pilot covering one or two well-maintained document collections is much quicker than an organisation-wide rollout. A realistic timeline is agreed after discovery and the document audit.",
      ],
    },
    {
      q: "Can the assistant work inside Microsoft Teams or our intranet?",
      a: [
        "Yes. The assistant's interface can be delivered as a chat panel on the intranet, inside Microsoft Teams or as a standalone web application, using your existing single sign-on.",
      ],
    },
    {
      q: "Is this case study based on a real client?",
      a: [
        "No. This is an illustrative case study, a conceptual enterprise RAG implementation that shows how ClickMasters approaches this type of project. It does not describe a specific client, and the benefits described are expected benefits rather than measured results.",
      ],
    },
  ],
  download: {
    href: "/resources/case-studies/files/rag-internal-knowledge-assistant.docx",
    fileName: "ClickMasters-RAG-Internal-Knowledge-Assistant-Case-Study.docx",
    label: "Download Case Study",
    format: "docx",
    text: "Get the full case study as an editable Word document, including the RAG workflow, architecture, roadmap and use cases, to share with your team.",
  },
  related: [
    {
      label: "Related case studies",
      links: [
        { label: "AI Chatbots and Intelligent Agents for Support Workflows", href: "/resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows" },
        { label: "Document Management System with Search and Retention", href: "/resources/case-studies/document-management-system" },
        { label: "Generative AI for Drafting Bid and Proposal Documents", href: "/resources/case-studies/generative-ai-proposal-writing" },
      ],
    },
    {
      label: "Guides",
      links: [
        { label: "How to build a RAG application", href: "/resources/guides/how-to-build-a-rag-application" },
        { label: "How a RAG system works", href: "/services/aiservices/rag-development#how-heading" },
        { label: "RAG vs fine-tuning vs a standard LLM integration", href: "/services/aiservices/rag-development#compare-heading" },
      ],
    },
    {
      label: "Services",
      links: [
        { label: "RAG development", href: "/services/aiservices/rag-development" },
        { label: "AI development services", href: "/services/aiservices" },
        { label: "LLM development and fine-tuning", href: "/services/aiservices/llm-development-fine-tuning" },
        { label: "Hire AI developers", href: "/hire/ai-developers" },
      ],
    },
  ],
  cta: {
    text: "Planning an internal knowledge assistant? Tell us about your documents, systems and access rules, and we will give you an honest view of how a custom RAG assistant could work for your organisation",
    href: "/contact",
  },
};
