/*
 * Guide H85: Enterprise RAG Implementation Guide: How to Build an AI Knowledge Assistant
 * (written 16 Dec 2026 from the owner's brief). Registered in ./articles.ts under the slug
 * "enterprise-rag-implementation-guide" and in ./entries.ts as H85 (ai cluster).
 *
 * Differentiation (checked 16 Dec 2026):
 * - Guide A05 /resources/guides/how-to-build-a-rag-application: a developer how-to for the
 *   build stages (keyword "how to build a RAG application"). Linked for build detail.
 * - Blog /resources/blog/rag-vs-fine-tuning-business-guide: the architecture choice. Only a
 *   short comparison here, linked for depth.
 * - Case study rag-internal-knowledge-assistant: one worked scenario. Linked.
 * - This guide is the enterprise implementation programme (keyword "RAG implementation
 *   guide" / "enterprise RAG implementation") for decision-makers and technical teams:
 *   enterprise sources and ownership, the decisions at each architecture stage, permissions
 *   and governance, an evaluation programme, a 12-step delivery sequence, use cases,
 *   challenges and a staged checklist. Consistent with the RAG service page (hybrid search,
 *   re-ranking, permission-aware retrieval, evaluation first).
 * - Planned whitepaper W3 (RAG architecture for enterprise knowledge systems) is a different
 *   format and is left in place.
 *
 * Sources checked 16 Dec 2026: OWASP Top 10 for LLM Applications (LLM01, LLM02:2025,
 * LLM08:2025), NCSC secure AI guidelines, UK GDPR Arts 5, 17, 25, 28, 32, 35 on
 * legislation.gov.uk, GOV.UK DUAA commencement (Information Commission from 30 Sep 2026).
 * ICO pages could not be fetched, so none are cited. No product is presented as universally
 * best; no client work, statistics, prices or guarantees. Examples are illustrative.
 */
import type { GuideArticle } from "./articles";

const RAG = "/services/ai-services/rag-development";
const RAG_HOWTO = "/resources/guides/how-to-build-a-rag-application";
const RAG_VS_FT = "/resources/blog/rag-vs-fine-tuning-business-guide";
const CASE_STUDY = "/resources/case-studies/rag-internal-knowledge-assistant";
const AUTOMATION = "/services/ai-services/ai-automation";
const CUSTOM_AI = "/services/ai-services/custom-ai-development";
const AI_HUB = "/services/ai-services";
const AI_DEV = "/services/ai-services/ai-development";

const OWASP_LLM01 = "https://genai.owasp.org/llmrisk/llm01-prompt-injection/";
const OWASP_LLM02 = "https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/";
const OWASP_LLM08 = "https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/";
const NCSC_AI = "https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development";
const ART_5 = "https://www.legislation.gov.uk/eur/2016/679/article/5";
const ART_17 = "https://www.legislation.gov.uk/eur/2016/679/article/17";
const ART_25 = "https://www.legislation.gov.uk/eur/2016/679/article/25";
const ART_28 = "https://www.legislation.gov.uk/eur/2016/679/article/28";
const ART_32 = "https://www.legislation.gov.uk/eur/2016/679/article/32";
const ART_35 = "https://www.legislation.gov.uk/eur/2016/679/article/35";
const DUAA_COMMENCEMENT = "https://www.gov.uk/guidance/data-use-and-access-act-2025-plans-for-commencement";

const INTRO = `Every organisation holds knowledge its people struggle to find: policies in one system, procedures in another, product documentation in a third, and the answer to a customer's question buried in a PDF nobody remembers saving. Traditional document search matches keywords, so it misses passages that use different words, returns whole documents rather than answers, and leaves staff to read, compare and interpret.

Retrieval-augmented generation (RAG) offers a better model. An AI knowledge assistant searches approved content for the passages relevant to a question, then uses a language model to answer from those passages, with citations so people can check. Built well, it gives staff and customers faster, traceable answers. Built carelessly, it gives confident wrong answers, leaks restricted documents or quotes last year's policy.

This **RAG implementation guide** is for business owners, CTOs, IT managers and the technical teams who will build or commission a system. It explains how enterprise RAG architecture works, the decisions at each stage, how to handle permissions and governance, how to evaluate quality, and a twelve-step sequence for building an AI knowledge assistant. If you would like specialist help, our [RAG development services](${RAG}) follow the approach described here.

**In this guide:** 1. What RAG is · 2. Architecture · 3. Data sources · 4. Processing and chunking · 5. Embeddings and vector databases · 6. Retrieval and reranking · 7. RAG vs fine-tuning · 8. Building a knowledge assistant · 9. Security and governance · 10. Evaluation · 11. Use cases · 12. Challenges · 13. Checklist`;

const S_WHAT = `Retrieval-augmented generation combines two steps. **Retrieval** searches a prepared collection of your content and selects the passages most relevant to a question. **Generation** passes those passages to a large language model (LLM), with instructions to answer the question using them and to cite where each point came from.

### How RAG differs from an ordinary LLM response

| | Ordinary LLM response | RAG response |
|---|---|---|
| Knowledge source | What the model learned in training | Your approved content, retrieved at question time |
| Current information | Limited to its training data | As current as your indexed content |
| Organisation-specific answers | Generally not available | Available, from your documents |
| Sources | Not inherently available | Cited from retrieved passages |
| Access control | Not applicable | Can follow the user's permissions |

RAG reduces the problem of a model answering without the right information, but it does not eliminate incorrect answers. A model can still misread a passage or combine sources wrongly, and if retrieval returns the wrong passages, the answer will be wrong. That is why evaluation is central to every stage of this guide.

### When RAG is appropriate

RAG suits questions whose answers exist in a body of content that changes over time, where users need sources, or where different people may see different documents: policies, procedures, product and technical documentation, contracts, support knowledge and research. It is usually not the right tool when the task is about output style or format rather than knowledge, when the answer needs calculation over structured data (querying the database directly is more reliable), or when the content is small enough to include in every prompt.`;

const S_ARCH = `An enterprise RAG system has two pipelines that share an index: an **ingestion pipeline** that prepares content, and a **query pipeline** that answers questions.

| Stage | What happens | Key decisions |
|---|---|---|
| Data sources | Approved repositories and systems are connected | Which sources are in scope, who owns them, how often they change |
| Document ingestion | Content and its metadata and permissions are collected | Scheduled or event-driven updates; handling deletions |
| Parsing and extraction | Text, headings and tables are extracted from each format | Tools for PDFs, scans, office files and web pages |
| Text chunking | Documents are split into retrievable passages | Size, overlap and structure; measured by evaluation |
| Embeddings | Each chunk is converted into a vector representing its meaning | Embedding model, language support, hosting |
| Vector database | Vectors, text and metadata are stored and indexed | Filtering, hybrid search, scale, isolation, operations |
| Retrieval and ranking | Relevant chunks are found, filtered by permission and reranked | Top-K, hybrid weighting, reranker, thresholds |
| Context construction | Selected passages are assembled with instructions | How many passages, ordering, source labels |
| LLM generation | The model answers using the supplied context | Model choice, instructions to cite and to refuse when unsupported |
| Citations and delivery | The answer, its sources and links are returned to the user | Interface, feedback capture, logging |

Most quality problems originate in ingestion and retrieval rather than in the language model, so budget time accordingly. For the build steps in more technical detail, see our step-by-step guide on [how to build a RAG application](${RAG_HOWTO}).`;

const S_SOURCES = `Enterprise knowledge rarely lives in one place. Typical sources include:

- **PDFs and Word documents** in document management systems and shared drives.
- **Internal knowledge bases and wikis**, such as policy libraries and procedure manuals.
- **CRM and ERP records**, for questions that combine policy with account or order details.
- **Support documentation**, including help articles, resolved tickets and known-issue records.
- **Databases** holding product, pricing or reference data.
- **Internal websites and approved repositories**, such as intranets and engineering documentation.

### Questions to settle for every source

| Consideration | Why it matters |
|---|---|
| Ownership | Someone must be accountable for the content being correct and current |
| Permissions | The assistant must not reveal content a user cannot already open |
| Freshness | Outdated or superseded documents produce outdated answers |
| Access restrictions | Some content may be legally privileged, confidential or contain personal data |
| Format and quality | Scanned images, complex tables and duplicates need extra handling |
| Integration route | APIs, connectors or exports determine how updates and deletions are captured |

Structured records such as order status are often better retrieved through an API call at question time than copied into the index, so answers reflect live data and existing access rules.`;

const S_CHUNKING = `Document processing turns varied source files into clean, well-labelled passages. Each step affects retrieval quality.

- **Document parsing.** Extract text while keeping structure: headings, lists, tables and page numbers. Scanned documents need optical character recognition, and its quality should be checked.
- **Text cleaning.** Remove repeated headers and footers, navigation text, boilerplate and broken characters that add noise to search.
- **Chunk size and overlap.** Passages that are too large dilute relevance and waste context; passages that are too small lose meaning. A small overlap between consecutive chunks can keep sentences and ideas intact across boundaries.
- **Structure-aware chunking.** Splitting along headings and sections usually works better than splitting by a fixed number of characters. Adding the document title and section heading to each chunk helps it remain meaningful on its own.
- **Metadata extraction.** Record source, title, section, date, version, owner, document type, department and access rules. Metadata powers filtering, citations and permission enforcement.
- **Document versioning.** Index the current version, remove superseded versions, or label them clearly so the assistant does not quote old policy.
- **Tables and structured data.** Tables are often mangled by simple extraction. Preserve them as structured text, describe them, or retrieve the data from its source system instead.

There is no universally correct chunk size or method. The right choice depends on your content and the questions people ask, and it should be decided by measuring retrieval quality on a representative question set, then adjusted as you learn.`;

const S_EMBED = `### What embeddings do

An embedding model converts a piece of text into a list of numbers, a vector, that represents its meaning. Texts about similar subjects produce vectors that are close together, even when they use different words. "How much annual leave do I get?" and "holiday entitlement" can therefore match, which keyword search alone might miss.

### Vector search and semantic similarity

At question time, the question is embedded with the same model, and the system finds the stored vectors most similar to it. This is semantic search, the basis of most enterprise AI search: it finds passages by meaning rather than exact wording.

### Metadata filtering

Filters on metadata, such as department, document type, date, region or product, narrow the search before or during ranking. They are also the standard way to enforce document permissions at query time.

### Hybrid search

Semantic search can miss exact terms such as product codes, clause numbers, names and acronyms, which keyword search handles well. Hybrid search runs both and merges the results. For most enterprise content, it is a sensible default to evaluate.

### Choosing a vector database

Options range from vector extensions for existing databases to dedicated vector databases and managed search services. No single product is best for every organisation. Compare them against your requirements:

| Consideration | Questions to ask |
|---|---|
| Filtering | Can it filter efficiently on the metadata your permissions require? |
| Hybrid search | Does it support keyword and vector search together, or will you combine them yourself? |
| Scale and performance | How many chunks, how many queries, what response time? |
| Isolation | Can it separate tenants, departments or clients reliably? |
| Hosting and data residency | Can it run where your data must stay? |
| Operations | Backups, monitoring, updates, and the skills your team already has |
| Cost | Storage, compute and licensing at your expected volume |

Using a database your team already operates can be a reasonable starting point, provided it meets the filtering and search requirements.`;

const S_RETRIEVAL = `In any AI document retrieval system, retrieval quality decides answer quality. The main techniques are:

- **Query understanding.** Conversational follow-ups ("what about contractors?") are rewritten into standalone questions. Complex questions can be split into several searches whose results are combined.
- **Top-K retrieval.** The search returns the K most similar chunks. Too few and the answer may be missing; too many and irrelevant passages crowd the context. The right K is found by evaluation.
- **Metadata filters.** Applied for permissions and, where useful, for scope, such as the user's region or product line.
- **Hybrid retrieval.** Combining keyword and semantic results, as described above.
- **Reranking.** A reranking model scores each candidate passage against the exact question and reorders them, so the most relevant passages reach the model. It usually improves relevance at the cost of some extra latency.
- **Relevance thresholds.** Passages below a minimum relevance score are dropped. If nothing relevant remains, the assistant should say it cannot find the answer rather than guess.
- **Reducing irrelevant context.** Remove duplicates, prefer current versions and keep the context focused. More context is not always better.

**Relevance evaluation** means measuring whether the right passages are retrieved for a set of test questions with known source passages, before judging the answers at all. If the right passage is not retrieved, no model can produce a reliable answer from it.`;

const S_VS_FT = `RAG and fine-tuning solve different problems. RAG gives the model the right information at question time; fine-tuning trains the model further to change how it behaves.

| Factor | RAG | Fine-tuning |
|---|---|---|
| Purpose | Answer from your current, specific content | Change format, style or behaviour on a narrow task |
| Knowledge updates | Update and re-index documents | Retrain the model |
| Training requirements | None for the model; content must be prepared and indexed | Curated input and output examples, training runs and evaluation |
| Costs and maintenance | Ingestion pipeline, index, retrieval tuning, longer prompts | Data preparation, training, retraining, possibly hosting a custom model |
| Citations and permissions | Supported through retrieval | Not inherently supported |
| Suitable use cases | Knowledge assistants, document search, support answers | Consistent output structure, classification, house style |

For an enterprise knowledge assistant, RAG is usually the foundation. Fine-tuning may be added if evaluation shows the model has the right information but does not respond consistently enough in the required format or terminology. A combination makes sense only when there is evidence for both needs. We compare the two approaches in more depth in our article on [RAG vs fine-tuning](${RAG_VS_FT}).`;

const S_BUILD = `A practical twelve-step sequence for an enterprise AI knowledge assistant:

1. **Define business objectives.** Who will use the assistant, for which questions, and how will success be measured? Collect real questions from the intended users early; they become the evaluation set.
2. **Identify knowledge sources.** List the systems and repositories that hold the answers, with owners, formats and update frequency.
3. **Assess data quality and permissions.** Find duplicates, outdated versions and gaps. Record access rules for each source. Identify personal and sensitive data.
4. **Design the RAG architecture.** Choose ingestion approach, parsing tools, chunking strategy, embedding model, index, retrieval methods, model and hosting, guided by security and data residency needs.
5. **Prepare and index documents.** Build connectors, parse, clean, chunk, enrich with metadata and permissions, embed and index. Schedule updates and handle deletions.
6. **Implement retrieval.** Configure hybrid search, filters, top-K, reranking and relevance thresholds. Measure retrieval quality against the question set and tune.
7. **Connect the LLM.** Construct the context, instruct the model to answer only from supplied passages and to say when they are insufficient, and choose a model that meets accuracy, cost, latency and data requirements.
8. **Add source citations.** Show which document and section supports each answer, with links users can follow.
9. **Implement access controls.** Authenticate users, apply permission filters at retrieval time, and test that restricted content cannot be retrieved by people without access.
10. **Test with representative questions.** Evaluate retrieval, answers, citations, refusals, security controls and latency. Involve subject matter experts.
11. **Deploy securely.** Release to a limited group first, inside an existing interface where possible, with logging, rate limits and a clear route to a human expert.
12. **Monitor and improve.** Track feedback, unanswered questions, quality samples, latency and cost. Fix content gaps and weak retrieval, and re-run the evaluation set after every change.

Where answers need to trigger actions, such as creating a ticket or updating a record, the assistant becomes part of a wider workflow and the controls described in our [AI automation](${AUTOMATION}) work apply. Where requirements go beyond a standard knowledge assistant, [custom AI development](${CUSTOM_AI}) may be appropriate. Our [RAG development team](${RAG}) can deliver the full sequence or support specific steps such as retrieval tuning and evaluation.`;

const S_SECURITY = `An AI knowledge assistant concentrates access to large amounts of organisational information, so security and governance must be designed in from the start. The following is general guidance, not legal advice, and no single control guarantees security.

| Control | What it involves |
|---|---|
| Role-based access control | Users are authenticated and their roles determine what they can query |
| Document-level permissions | Permissions from each source are captured at ingestion and enforced as filters at query time |
| Tenant isolation | Where clients or business units share a platform, their indexes and queries are separated |
| Data encryption | Data is encrypted in transit and at rest, including indexes and logs |
| Audit logging | Questions, retrieved sources, answers and user identity are logged, with access to logs restricted |
| Sensitive information handling | Personal, special category and confidential data is identified, minimised, masked or excluded where not needed |
| Prompt injection defences | Retrieved content and user input are treated as untrusted; instructions are separated from content; outputs are checked |
| Data retention and deletion | Retention periods for content, logs and question histories are defined; deleted source documents are removed from the index |
| Human oversight | Owners review quality, handle escalations and decide where answers need expert review |

### Relevant guidance

- The [OWASP Top 10 for LLM Applications](${OWASP_LLM01}) describes **prompt injection**, including indirect injection through content the model retrieves.
- OWASP's 2025 entry on [vector and embedding weaknesses](${OWASP_LLM08}) covers RAG-specific risks, including inadequate access controls on embeddings, and recommends permission-aware vector stores.
- OWASP's 2025 entry on [sensitive information disclosure](${OWASP_LLM02}) explains how confidential data can be exposed through model outputs.
- The NCSC's [guidelines for secure AI system development](${NCSC_AI}) cover secure design, development, deployment, and operation and maintenance.

### UK data protection

Where the assistant processes personal data, UK GDPR applies. [Article 5](${ART_5}) sets out the principles, including data minimisation and storage limitation. [Article 25](${ART_25}) requires data protection by design. [Article 32](${ART_32}) requires security appropriate to the risk. [Article 35](${ART_35}) requires a DPIA where processing, particularly using new technologies, is likely to result in a high risk to individuals. [Article 28](${ART_28}) requires a written contract with any processor, such as a model or hosting provider. People also have a [right to erasure](${ART_17}) in specified circumstances, so deletion at source must flow through to the index. The UK's data protection regulator became the Information Commission, replacing the ICO, on 30 September 2026, as set out in [GOV.UK's commencement plans](${DUAA_COMMENCEMENT}); check its current guidance on AI and data protection.`;

const S_EVAL = `Evaluation turns "it seems to work" into evidence. Build a set of representative questions with expected answers and source passages, agreed with subject matter experts, and re-run it after every change.

| What to evaluate | How |
|---|---|
| Retrieval relevance | Are the correct source passages in the retrieved set, and how highly ranked? |
| Answer accuracy | Do answers match the expected answers, as judged by experts or agreed criteria? |
| Faithfulness | Is every claim in the answer supported by the retrieved passages? |
| Citation correctness | Do the cited sources actually contain the cited information? |
| Latency | Are response times acceptable for the use case at expected load? |
| Access-control enforcement | Do users only ever see content they are permitted to open? |
| Unsupported answers and hallucinations | When the content does not contain the answer, does the assistant say so instead of guessing? |

Automated scoring, including using a model to grade answers, can help at scale, but it should be checked against expert judgement on a sample.

### Practical testing checklist

- [ ] Evaluation set built from real user questions, including difficult and out-of-scope ones
- [ ] Expected sources recorded for each question
- [ ] Retrieval measured separately from answer quality
- [ ] Answers checked for faithfulness and citation accuracy
- [ ] Refusal behaviour tested on questions the content cannot answer
- [ ] Permission tests run with users of different roles
- [ ] Prompt injection tests using malicious instructions inside documents and questions
- [ ] Latency measured under realistic load
- [ ] Results recorded so changes can be compared
- [ ] Production feedback and unanswered questions fed back into the set`;

const S_USE_CASES = `The following examples are **hypothetical**. They do not describe ClickMasters clients or measured results.

| Use case | Typical content | Points to plan for |
|---|---|---|
| Internal company knowledge assistant | Policies, procedures, intranet pages | Many owners; outdated duplicates; broad user base |
| HR policy assistant | Handbooks, leave and benefits policies | Regional differences; sensitive cases routed to HR staff |
| Technical documentation search | Manuals, specifications, engineering wikis | Tables, diagrams and versioned documents |
| Customer support knowledge assistant | Help articles, product guides, resolved tickets | Agent review before customer-facing use; escalation route |
| Compliance document retrieval | Regulations, internal controls, audit evidence | Exact citations; expert review of conclusions |
| Enterprise document search | Contracts, reports, proposals across repositories | Strict permissions; legal or confidential material |

**Example scenario.** A professional services firm with policies spread across an intranet and two document libraries builds an internal assistant. Discovery reveals three versions of the expenses policy, so owners agree a single current source before indexing. Permissions from each library are applied at retrieval, so partners' guidance is not visible to all staff. Every answer links to the exact policy section, and questions the content cannot answer are routed to the relevant team.

Our [RAG internal knowledge assistant case study](${CASE_STUDY}) explores this kind of system in more depth.`;

const S_CHALLENGES = `| Challenge | Practical solution |
|---|---|
| Poor document quality | Audit content before indexing; fix or exclude duplicates, scans and outdated material; assign owners |
| Incorrect chunking | Chunk along document structure, add titles and headings to chunks, and test alternatives against the evaluation set |
| Outdated information | Schedule or event-driven re-indexing; remove superseded versions; show document dates with answers |
| Weak retrieval | Use hybrid search, metadata filters and reranking; measure retrieval separately from answers |
| Permission leakage | Capture permissions at ingestion, filter at query time, and test with users of different roles |
| Hallucinations | Instruct the model to answer only from context and refuse otherwise; apply relevance thresholds; check faithfulness |
| Evaluation gaps | Build the question set first; re-run it on every change; review production feedback |
| Scaling and maintenance | Monitor cost and latency; plan for model, embedding and source system changes; assign an operating owner |

One further challenge is organisational. A knowledge assistant exposes the state of an organisation's documentation. Treat the gaps and contradictions it reveals as a content governance task, not a technology failure.`;

const S_CHECKLIST = `### Planning
- [ ] Users, questions and success measures are defined
- [ ] A representative evaluation question set exists
- [ ] Sources, owners and update frequency are listed

### Data
- [ ] Content quality is audited; duplicates and outdated versions are resolved
- [ ] Personal and sensitive data is identified and minimised
- [ ] Permissions are recorded for every source

### Architecture
- [ ] Parsing, chunking, embedding, index and model choices are documented with reasons
- [ ] Hybrid search, filters and reranking are evaluated
- [ ] Structured data is retrieved from source systems where appropriate

### Security
- [ ] Authentication and role-based access are in place
- [ ] Document-level permission filtering is tested
- [ ] Prompt injection defences and output checks are implemented
- [ ] Encryption, audit logging and retention periods are defined
- [ ] DPIA need is assessed; processor contracts are reviewed

### Testing
- [ ] Retrieval, faithfulness, citations, refusals and latency are measured
- [ ] Results meet agreed thresholds before launch

### Deployment
- [ ] Limited rollout with feedback capture
- [ ] Clear route to a human expert
- [ ] Rollback plan exists

### Monitoring
- [ ] Quality samples, unanswered questions, latency and cost are tracked
- [ ] Index updates and deletions run reliably
- [ ] Evaluation set is re-run after every change`;

const S_CONCLUSION = `Enterprise RAG implementation is as much about content, permissions and evaluation as it is about models. Start with a clear purpose and real questions; prepare and govern the content; build retrieval you can measure; make answers cite their sources; enforce access at every step; and keep testing after launch. The result is an AI knowledge assistant people can trust because they can check it.

If you are planning an assistant or improving one that is not performing, our [RAG development services](${RAG}) cover discovery, ingestion, retrieval tuning, evaluation and secure deployment. For the wider range of capabilities, see our [AI services](${AI_HUB}).`;

export const ENTERPRISE_RAG_IMPLEMENTATION_ARTICLE: GuideArticle = {
  crumb: "Enterprise RAG Implementation",
  typeLabel: "Implementation guide",
  audience: "UK business owners, CTOs, IT managers, enterprise decision-makers and technical teams",
  notes: [],
  title: "Enterprise RAG Implementation Guide: How to Build an AI Knowledge Assistant",
  intro: INTRO,
  heroImage: true,
  mobileToc: true,
  sections: [
    { id: "what-is-rag", toc: "1. What RAG is", title: "1. What is retrieval-augmented generation (RAG)?", md: S_WHAT },
    {
      id: "enterprise-rag-architecture",
      toc: "2. Architecture",
      title: "2. How enterprise RAG architecture works",
      md: S_ARCH,
      image: {
        src: "/assets/guides/enterprise-rag-architecture.webp",
        alt: "Enterprise RAG architecture: an ingestion pipeline takes data sources through parsing, chunking, embeddings and a vector index with metadata and permissions; a query pipeline takes a user question through permission-filtered hybrid retrieval, reranking, context construction and LLM generation to a cited answer",
        caption: "Two pipelines share one index. Permissions travel with the content from ingestion to retrieval.",
        credit: "Original diagram by ClickMasters",
      },
    },
    { id: "enterprise-data-sources", toc: "3. Data sources", title: "3. Enterprise data sources", md: S_SOURCES },
    { id: "processing-and-chunking", toc: "4. Processing and chunking", title: "4. Document processing and chunking", md: S_CHUNKING },
    { id: "embeddings-and-vector-databases", toc: "5. Embeddings and vector databases", title: "5. Embeddings and vector databases", md: S_EMBED },
    { id: "retrieval-and-reranking", toc: "6. Retrieval and reranking", title: "6. Retrieval and reranking", md: S_RETRIEVAL },
    { id: "rag-vs-fine-tuning", toc: "7. RAG vs fine-tuning", title: "7. RAG vs fine-tuning", md: S_VS_FT },
    { id: "building-a-knowledge-assistant", toc: "8. Building an assistant", title: "8. Building an enterprise AI knowledge assistant", md: S_BUILD },
    { id: "security-and-governance", toc: "9. Security and governance", title: "9. Enterprise security and governance", md: S_SECURITY },
    { id: "evaluation-and-qa", toc: "10. Evaluation and QA", title: "10. RAG evaluation and quality assurance", md: S_EVAL },
    { id: "use-cases", toc: "11. Use cases", title: "11. Enterprise RAG use cases", md: S_USE_CASES },
    { id: "common-challenges", toc: "12. Common challenges", title: "12. Common RAG implementation challenges", md: S_CHALLENGES },
    { id: "implementation-checklist", toc: "13. Checklist", title: "13. Enterprise RAG implementation checklist", md: S_CHECKLIST },
    { id: "conclusion", toc: "Conclusion", title: "Conclusion", md: S_CONCLUSION },
  ],
  faqs: [
    { q: "What is enterprise RAG?", a: ["Enterprise RAG applies retrieval-augmented generation across an organisation's own content, with the controls a business needs: multiple data sources, document-level permissions, audit logging, evaluation and ongoing content governance."] },
    { q: "How is a RAG knowledge assistant different from enterprise search?", a: ["Enterprise search returns a list of documents. A RAG assistant retrieves the relevant passages and uses a language model to write an answer from them, with citations. Many systems offer both: an answer with the underlying search results beneath it."] },
    { q: "Does RAG stop an AI assistant from making things up?", a: ["It reduces the risk but does not eliminate it. Good retrieval, instructions to answer only from sources and refuse otherwise, relevance thresholds and faithfulness testing all help. Answers that matter should still be checkable through citations."] },
    { q: "How do we stop the assistant revealing documents people should not see?", a: ["Capture each document's permissions during ingestion and apply them as filters when retrieving passages, so the assistant only uses content the user could open directly. Test this with users of different roles before launch and whenever permissions change."] },
    { q: "Which vector database should we use?", a: ["There is no universally best option. Compare candidates on metadata filtering, hybrid search, scale, tenant isolation, hosting and data residency, operational fit and cost. A database your team already runs can be a reasonable start if it meets those requirements."] },
    { q: "What chunk size should we use?", a: ["It depends on your content and questions. Structure-aware chunking with document titles and headings attached is a common starting point. Test alternatives against a representative question set and choose what retrieves the right passages most reliably."] },
    { q: "Can RAG use data from our CRM or ERP?", a: ["Yes. Documents can be indexed, and structured records such as order or account details can be retrieved through API calls at question time, so answers use live data and existing access rules."] },
    { q: "Should we fine-tune a model instead of using RAG?", a: ["For answering questions from changing organisational content, RAG is usually the better foundation because content can be updated, cited and permissioned. Fine-tuning may help with consistent format or terminology, and can be combined with RAG where evaluation shows a need."] },
    { q: "How do we measure whether a RAG system is working?", a: ["Use a representative question set with expected answers and sources. Measure retrieval relevance, answer accuracy, faithfulness, citation correctness, refusal behaviour, access-control enforcement and latency, and re-run the set after every change."] },
    { q: "What does a RAG system need after launch?", a: ["Content owners keeping sources current, reliable re-indexing and deletion, monitoring of quality, feedback, latency and cost, periodic security testing, and a plan for model, embedding and source system changes."] },
  ],
  relatedServices: [
    { label: "RAG development", href: RAG, text: "Permission-aware knowledge assistants and document search with cited answers." },
    { label: "AI development services", href: AI_DEV, text: "AI built into the systems and applications you already use." },
    { label: "Custom AI development", href: CUSTOM_AI, text: "Bespoke AI where standard knowledge assistants are not enough." },
    { label: "AI automation services", href: AUTOMATION, text: "Workflows that act on answers with approvals and audit trails." },
  ],
  related: [
    {
      label: "Read next",
      links: [
        { label: "How to build a RAG application: a step-by-step guide", href: RAG_HOWTO },
        { label: "RAG vs fine-tuning: which AI approach is right for your business? (article)", href: RAG_VS_FT },
        { label: "AI governance framework: a practical implementation guide", href: "/resources/guides/ai-governance-framework-for-businesses" },
      ],
    },
    { label: "Case study", links: [{ label: "RAG internal knowledge assistant", href: CASE_STUDY }] },
    { label: "Templates", links: [{ label: "RAG application architecture planning template", href: "/resources/templates/rag-application-architecture-planning-template" }] },
  ],
  references: `**References:** [OWASP: Prompt injection](${OWASP_LLM01}) · [OWASP: Vector and embedding weaknesses (2025)](${OWASP_LLM08}) · [OWASP: Sensitive information disclosure (2025)](${OWASP_LLM02}) · [NCSC: Guidelines for secure AI system development](${NCSC_AI}) · [UK GDPR Article 5](${ART_5}) · [UK GDPR Article 17](${ART_17}) · [UK GDPR Article 25](${ART_25}) · [UK GDPR Article 28](${ART_28}) · [UK GDPR Article 32](${ART_32}) · [UK GDPR Article 35](${ART_35}) · [GOV.UK: Data (Use and Access) Act 2025 commencement](${DUAA_COMMENCEMENT})`,
  footnotes: ["Examples are hypothetical and do not describe ClickMasters clients or measured results."],
  cta: {
    text: "Planning an AI knowledge assistant? Tell us which content your people need answers from, and we will help you plan a secure, measurable RAG implementation",
    href: "/contact",
    link: { anchor: "how our RAG development services work", href: RAG },
  },
};
