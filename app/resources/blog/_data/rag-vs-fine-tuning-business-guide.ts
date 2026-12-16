/*
 * Blog post: RAG vs Fine-Tuning: Which AI Approach Is Right for Your Business?
 * Added 16 Dec 2026 from the owner's brief. Registered in ./articles.ts.
 *
 * Intent: commercial investigation ("RAG vs fine-tuning"). Primary keyword: "RAG vs
 * fine-tuning". Supporting: retrieval augmented generation, RAG architecture, LLM
 * fine-tuning, custom AI solutions, enterprise AI architecture, AI model customisation.
 *
 * Kept distinct from choose-the-right-ai-model-for-your-business (LLM vs RAG vs machine
 * learning, a broad selection article): this post goes deeper on the two ways of adapting a
 * language model, and links to that post rather than repeating it. Build detail stays with
 * the guide /resources/guides/how-to-build-a-rag-application. Consistent with the RAG and
 * fine-tuning service pages: prompting first, RAG for knowledge, fine-tuning for behaviour,
 * on evidence.
 *
 * Sources checked 16 Dec 2026: legislation.gov.uk (UK GDPR Arts 5, 17, 25, 28, 35), NCSC
 * secure AI guidelines (2023, v1.0), OWASP Top 10 for LLM Applications 2025 (LLM02, LLM08).
 * Scenarios are illustrative, not client projects. No statistics, prices or timelines.
 */
import type { BlogArticleRecord } from "./articles";

const SLUG = "rag-vs-fine-tuning-business-guide";
const IMG = "/assets/blog";
const RAG = "/services/ai-services/rag-development";
const FT = "/services/ai-services/llm-development-fine-tuning";

const UK_GDPR_ART5 = "https://www.legislation.gov.uk/eur/2016/679/article/5";
const UK_GDPR_ART17 = "https://www.legislation.gov.uk/eur/2016/679/article/17";
const UK_GDPR_ART25 = "https://www.legislation.gov.uk/eur/2016/679/article/25";
const UK_GDPR_ART28 = "https://www.legislation.gov.uk/eur/2016/679/article/28";
const UK_GDPR_ART35 = "https://www.legislation.gov.uk/eur/2016/679/article/35";
const NCSC_AI = "https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development";
const OWASP_LLM02 = "https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/";
const OWASP_LLM08 = "https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/";

const INTRO = `Once a business decides that a large language model (LLM) could help, the next question is usually how to make a general-purpose model useful for its own work. A model trained on public data does not know your products, policies, contracts or customers, and it does not naturally write in your format or follow your house rules.

There are two well-known ways to close that gap. **Retrieval-augmented generation (RAG)** gives the model relevant information from your own documents at the moment it answers. **Fine-tuning** trains the model further on your examples, so that its behaviour changes. The debate about **RAG vs fine-tuning** is often framed as a contest, but the two solve different problems, and choosing the wrong one is an expensive way to learn that.

This article explains both approaches in plain language, compares them on the factors that matter to a business, walks through seven example scenarios and ends with a decision checklist. If you already know your project involves answering questions from your own documents, our [RAG development services](${RAG}) page explains how we build those systems.`;

const S_WHY = `Most AI projects that disappoint do so for architectural reasons rather than because the model was weak. A team fine-tunes a model on its policy documents and finds it still gives outdated answers. Another builds a retrieval system when the real problem was that the model ignored the required output format. Both spent time and budget on an approach that could not fix the actual problem.

The choice matters because it shapes:

- **Where knowledge lives**, and how quickly it can be updated or removed.
- **What you can show users**, such as the source document behind an answer.
- **What you need to maintain**: a document index and pipeline, a trained model, or both.
- **How you manage personal and confidential data**, including access permissions and requests to delete information.

Good enterprise AI architecture starts with the problem, not the technique. For a broader view of where LLMs, RAG and traditional machine learning each fit, see our article on [choosing the right AI model for your business](/resources/blog/choose-the-right-ai-model-for-your-business).`;

const S_WHAT_RAG = `Retrieval-augmented generation is a pattern in which a system first searches an approved collection of your content for passages relevant to a question, then gives those passages to the language model along with the question, and asks it to answer using that material.

The model itself is unchanged. What changes is the information in front of it each time it answers. That has three practical consequences:

- **Knowledge can be updated by updating documents.** Add, change or remove a document, re-index it, and answers can reflect the change without retraining.
- **Answers can show their sources.** Because the system knows which passages it retrieved, it can cite them, so users can check.
- **Access can follow existing permissions.** Retrieval can be limited to content the user is allowed to see.

RAG does not eliminate hallucinations. A model can still misread a passage, combine sources incorrectly or answer beyond what the retrieved text supports, and if retrieval finds the wrong passage, the answer will be wrong. RAG reduces the problem of the model not knowing your information; it does not remove the need for testing and validation.`;

const S_HOW_RAG = `A RAG architecture has two pipelines: one that prepares your content, and one that answers questions.

### Preparing content

1. **Document ingestion.** Content is collected from approved sources such as document libraries, intranets, knowledge bases, ticket systems or databases, with its metadata and access permissions.
2. **Cleaning and parsing.** Text is extracted from PDFs, web pages and office files. Tables, headings and scanned pages need particular care, because poor extraction leads to poor answers.
3. **Chunking.** Documents are split into smaller passages, often following headings or sections, so that the system can retrieve the specific part that answers a question rather than a whole manual.
4. **Embeddings.** Each chunk is converted into an embedding: a list of numbers that represents its meaning, so that passages about similar topics sit close together even when they use different words.
5. **Indexing.** Embeddings, text and metadata are stored in a vector database or a search index that supports vector search.

### Answering a question

1. **Query processing.** The user's question is converted into an embedding in the same way.
2. **Vector search and retrieval.** The system finds the chunks whose meaning is closest to the question. Many systems combine this with keyword search, which is better at exact terms such as product codes, and then re-rank the results.
3. **Permission filtering.** Results the user is not entitled to see are removed.
4. **Generation.** The selected passages and the question are sent to the model with instructions to answer from that material, cite sources and say when the material does not contain the answer.
5. **Checks and logging.** Answers can be validated, and the question, sources and response are logged for review.

Our guide on how to build a RAG application, linked at the end of this article, goes through each stage in more technical detail.`;

const S_WHAT_FT = `LLM fine-tuning means taking a pre-trained model and training it further on a curated set of examples, so that its internal parameters change and it behaves differently afterwards. The examples are usually pairs of inputs and the outputs you want, such as a support ticket and the correct category, or a set of notes and a correctly formatted summary.

After fine-tuning, the new behaviour is built into the model. It does not need to be explained in every prompt, and it does not depend on retrieving anything.

Fine-tuning is a form of AI model customisation that is good at changing **how** a model responds. It is a poor way to give a model **facts** that change, because those facts become fixed at training time, cannot be cited back to a source and are difficult to update or remove. Fine-tuning does not make a model factually accurate; a fine-tuned model can still produce confident, incorrect output.`;

const S_HOW_FT = `A sensible fine-tuning project usually follows these steps.

1. **Establish a baseline.** Test a capable model with well-written prompts and a few examples on a representative evaluation set. Many requirements are met here, without any training.
2. **Define the target behaviour.** Be specific: a label set, an output schema, a writing style, a reasoning pattern for a narrow task.
3. **Prepare training data.** Collect and review high-quality examples that show exactly the behaviour you want. Quality and consistency matter more than volume. Remove personal data that the task does not need.
4. **Train.** Depending on the model, this may be a hosted fine-tuning service from a model provider or training an open-weight model in your own environment, often using parameter-efficient methods that adjust a small part of the model.
5. **Evaluate.** Compare the tuned model with the baseline on held-out examples the model has not seen, and check that it has not become worse at things it previously did well.
6. **Deploy and monitor.** Serve the model, track quality, and plan for retraining when requirements or the underlying base model change.

### What fine-tuning can change

- **Output format and structure**, such as consistently valid JSON or a fixed report layout.
- **Tone and style**, such as house writing conventions.
- **Classification and extraction behaviour** on a narrow, well-defined task.
- **Use of domain terminology**, so the model handles specialist language more naturally.
- **Efficiency**, where a smaller tuned model can handle a narrow task that would otherwise need a larger, more expensive model.

Our [LLM development and fine-tuning](${FT}) page describes how we benchmark a tuned model against a prompted baseline before recommending it.`;

const S_TABLE = `| Factor | RAG | Fine-tuning |
| --- | --- | --- |
| Main purpose | Give the model the right information when it answers | Change how the model behaves |
| Where knowledge lives | In your documents and index | In the model's parameters |
| Updating knowledge | Update and re-index documents | Retrain the model |
| Source citations | Possible, from retrieved passages | Not inherently available |
| Access permissions | Can be enforced at retrieval time | Not enforceable inside the model |
| Removing information | Delete from the index and source | Difficult; usually needs retraining |
| Best for | Questions about changing or large bodies of content | Consistent format, style, classification, narrow tasks |
| Data needed | Your documents, well organised | Curated input and output examples |
| Main ongoing work | Ingestion pipeline, index quality, retrieval tuning | Training data, evaluation, retraining |
| Typical risk | Wrong or missing passages retrieved | Outdated or unwanted content learned into the model |

Neither column is "better". They answer different questions, and many production systems use both.`;

const S_DIFFERENCES = `### Data freshness

RAG reflects changes as soon as updated content is re-indexed. A fine-tuned model reflects its training data, which begins to age as soon as training finishes. For prices, policies, product details, procedures or anything else that changes, RAG is generally the safer choice.

### Accuracy

Neither approach guarantees accuracy. RAG improves grounding when retrieval finds the right passages, and citations let people verify answers. Fine-tuning can improve accuracy on a narrow, well-defined task such as classification, measured against a test set. In both cases accuracy has to be measured on your own data, not assumed.

### Cost factors

RAG costs come from building and running the ingestion pipeline, storing and searching the index, and sending retrieved text to the model with every question, which increases the amount of text processed per request. Fine-tuning costs come from preparing and reviewing training data, training runs, evaluation, hosting a custom model where required, and retraining. Which is cheaper depends on volumes, content size, model choice and how often things change, so compare estimates for your own use case rather than relying on general rules.

### Maintenance

A RAG system needs its content kept current, its pipeline monitored and its retrieval quality tested as documents change. A fine-tuned model needs retraining when requirements change, when the training data becomes outdated or when you move to a newer base model.

### Privacy

RAG keeps information in a store you control, where it can be permissioned, audited and deleted. Fine-tuning puts information from the training data into the model itself, where it cannot be permissioned per user and is difficult to remove. If personal or confidential information is not needed to teach the behaviour, it should not be in the training data.

### Implementation complexity

A basic RAG prototype is relatively quick to build, but a reliable one needs careful work on parsing, chunking, search, permissions and evaluation. Fine-tuning needs less infrastructure around the model but more discipline in data preparation and evaluation. Both are proper engineering projects once they reach production.`;

const S_SCENARIOS = `The following scenarios are **examples**. They are not ClickMasters client projects, and the right answer for a real organisation depends on its data, risk and requirements.

### 1. Internal policy and knowledge assistant: RAG

A professional services firm wants staff to ask questions about HR policies, procedures and internal guidance. The content changes regularly, staff need to see the source, and some documents are restricted to particular teams. This is a retrieval problem: RAG with permission-aware search and citations. Our [RAG internal knowledge assistant case study](/resources/case-studies/rag-internal-knowledge-assistant) explores this pattern in more depth.

### 2. Customer support answers from product documentation: RAG

An equipment supplier wants support agents to get suggested answers from manuals, service bulletins and known-issue articles. Products and fixes change, so the knowledge must be current and traceable. RAG fits, with suggested answers reviewed by agents before they reach customers.

### 3. High-volume ticket classification: fine-tuning, after testing prompts

An online retailer wants every incoming message tagged with one of a fixed set of categories in a strict format. The categories are stable and there are many historical examples. If a prompted model is not consistent enough, fine-tuning a model on reviewed examples can improve consistency, and a smaller tuned model may reduce running costs at volume.

### 4. Drafting in a house style: prompting first, then fine-tuning if needed

A marketing team wants drafts in its established tone of voice. Clear instructions and examples in the prompt often achieve this. If outputs remain inconsistent across many writers and uses, fine-tuning on approved past content can help. The facts in each draft should still come from the brief or from retrieved, approved material.

### 5. Specialist terminology with current documents: a combination

An engineering consultancy wants answers from current technical standards and project documents, in a precise format using specialist vocabulary. RAG provides the current content and citations; light fine-tuning may help the model handle the terminology and output structure consistently. Start with RAG and prompting, and add fine-tuning only if evaluation shows a gap.

### 6. Regulated information that changes: RAG with human review

A financial services firm wants internal staff to check procedures against its current compliance manuals. Rules and internal guidance change, and answers must be traceable. RAG with citations is the right foundation, and responses that inform customer-facing decisions should be reviewed by qualified staff. Fine-tuning regulatory content into a model would make it harder to update and audit.

### 7. Structured extraction from a fixed document type: fine-tuning or prompting

A logistics company wants fields extracted from delivery notes into a fixed schema. The task is narrow and the schema stable. A prompted model with structured output may be enough; if not, fine-tuning on labelled examples can improve consistency. Retrieval adds little, because the information is in the document being processed.`;

const S_MISTAKES = `- **Fine-tuning to add knowledge.** Training a model on documents so it will "know" them usually produces answers that are hard to verify and quickly outdated. Use retrieval for knowledge.
- **Skipping the prompting baseline.** Many format and style requirements can be met with good instructions and examples. Measure that first.
- **Treating RAG as a guarantee against hallucination.** Poor parsing, chunking or search will feed the model the wrong passages. Test retrieval quality separately from answer quality.
- **Ignoring permissions.** Indexing everything into one store and letting every user search it can expose restricted information.
- **Putting personal data into training sets unnecessarily.** It becomes difficult to remove and may resurface in outputs.
- **No evaluation set.** Without a representative set of questions and expected answers, nobody can say whether a change made things better or worse.
- **Underestimating content quality.** Duplicated, contradictory or outdated documents produce poor answers, whatever the architecture.
- **Choosing by fashion.** The newest technique is not automatically the right one for your problem.`;

const S_EVALUATE = `Before committing to an architecture, evaluate the problem and a small prototype against criteria you agree in advance.

1. **Define the task precisely.** What inputs, what outputs, who uses it and what happens with the result?
2. **Build an evaluation set.** Collect realistic questions or inputs, including difficult and out-of-scope cases, with expected answers agreed by subject matter experts.
3. **Test a prompted baseline.** Measure a capable model with good prompts against the set.
4. **Diagnose the gap.** If answers lack your information or are out of date, the gap is knowledge: consider RAG. If answers have the right information but the wrong format, style or consistency, the gap is behaviour: consider fine-tuning.
5. **Prototype the likely fix** and measure it against the same set.
6. **Check non-functional requirements**: response time, running costs at expected volume, hosting location, security, audit and integration with existing systems.
7. **Plan ownership.** Decide who maintains content, monitors quality and approves changes.

If you need help structuring this assessment, our [AI development services](/services/ai-services/ai-development) include technical assessment before any build decision. Both approaches are among the custom AI solutions covered across our [AI services](/services/ai-services).`;

const S_SECURITY = `Both approaches usually involve business documents or records that contain personal or confidential information. The following is general information, not legal advice.

- **Data protection principles.** [Article 5 of the UK GDPR](${UK_GDPR_ART5}) requires personal data to be processed lawfully, fairly and transparently, for specified purposes, limited to what is necessary, accurate, kept no longer than needed and secure. Only index or train on personal data the purpose genuinely requires.
- **Data protection by design.** [Article 25](${UK_GDPR_ART25}) requires appropriate technical and organisational measures, such as pseudonymisation and data minimisation, to be built into processing. Removing or masking personal data before indexing or training is a practical example.
- **DPIAs.** Under [Article 35](${UK_GDPR_ART35}), a data protection impact assessment is required before processing, particularly using new technologies, that is likely to result in a high risk to individuals.
- **Erasure and rectification.** People have a [right to erasure](${UK_GDPR_ART17}) in specified circumstances. Information in a RAG index can be deleted or corrected at source and re-indexed. Information learned into a fine-tuned model is much harder to remove, which is a strong reason to keep personal data out of training sets.
- **Suppliers.** Where a model or hosting provider processes personal data on your behalf, [Article 28](${UK_GDPR_ART28}) requires a written contract with processor terms. Check where data is processed and stored, whether prompts or files are retained, and whether they are used to train the provider's models.
- **Access control.** The [OWASP Top 10 for LLM Applications 2025](${OWASP_LLM08}) identifies vector and embedding weaknesses, including inadequate access controls in RAG systems, and recommends permission-aware vector stores. The same list warns that sensitive data included in training can be [disclosed in model outputs](${OWASP_LLM02}).
- **Secure development.** The NCSC's [guidelines for secure AI system development](${NCSC_AI}) cover secure design, development, deployment, and operation and maintenance, and are a useful checklist for either approach.

The UK's data protection regulator is now the Information Commission, which took over the functions of the Information Commissioner's Office on 30 September 2026. Check its current guidance for AI and personal data.`;

const S_CHECKLIST = `- Is the main gap **knowledge** (the model lacks your information) or **behaviour** (it has the information but responds in the wrong way)?
- Does the information change regularly? If yes, favour RAG.
- Do users need to see sources? If yes, favour RAG.
- Do different users have different access rights to the content? If yes, use RAG with permission-aware retrieval.
- Is the task narrow, stable and high-volume, with plenty of good examples? Fine-tuning may help.
- Have you tested a well-prompted baseline against an evaluation set?
- Is your content clean, current and free of duplicates and contradictions?
- Have personal data, retention and erasure been considered, and is a DPIA needed?
- Are supplier terms, data locations and model-training settings checked?
- Who will maintain the content, the index or the model after launch?
- How will quality be monitored, and what happens when the system is wrong?
- Would a combination of RAG and fine-tuning address both gaps, and is the added complexity justified by evidence?`;

const S_FINAL = `RAG and fine-tuning are complementary tools, not rival products. RAG is generally the right starting point when an AI system must answer from your own current, permissioned information with traceable sources. Fine-tuning is useful when the model has the information it needs but must behave more consistently in format, style or a narrow task, and when prompting alone has been shown not to be enough. Some systems need both.

The most reliable way to choose is to define the task, measure a baseline, identify whether the gap is knowledge or behaviour, and test the smallest change that closes it.`;

export const RAG_VS_FINE_TUNING_ARTICLE: BlogArticleRecord = {
  slug: SLUG,
  title: "RAG vs Fine-Tuning: Which AI Approach Is Right for Your Business?",
  seoTitle: "RAG vs Fine-Tuning: Which AI Approach Suits Your Business?",
  absoluteTitle: true,
  excerpt:
    "RAG gives a model your current knowledge; fine-tuning changes how it behaves. Learn the differences, seven business scenarios and how to choose the right approach.",
  metaDescription:
    "RAG vs fine-tuning explained for UK businesses: how each works, a practical comparison, seven scenarios, UK GDPR points and a checklist to help you choose.",
  about: [
    { name: "Retrieval-augmented generation", sameAs: "https://en.wikipedia.org/wiki/Retrieval-augmented_generation" },
    { name: "Fine-tuning (deep learning)", sameAs: "https://en.wikipedia.org/wiki/Fine-tuning_(deep_learning)" },
    { name: "Large language model", sameAs: "https://en.wikipedia.org/wiki/Large_language_model" },
  ],
  categoryId: "ai-trends",
  typeLabel: "Analysis",
  published: "2026-12-16",
  image: {
    src: `${IMG}/${SLUG}.webp`,
    alt: "RAG vs fine-tuning: RAG retrieves relevant passages from your documents and gives them to the model when it answers; fine-tuning trains the model on examples to change its behaviour; many systems combine both",
    caption: "RAG changes what the model sees when it answers. Fine-tuning changes how the model behaves.",
    credit: "Original diagram by ClickMasters",
  },
  intro: INTRO,
  summary: [
    "RAG retrieves relevant passages from your own content at answer time; fine-tuning trains a model on examples to change its behaviour.",
    "Use RAG for knowledge that changes, needs citations or is restricted by permissions.",
    "Use fine-tuning for consistent format, style or narrow tasks, once prompting has been shown not to be enough.",
    "Neither approach guarantees accuracy or removes hallucinations; both need evaluation on your own data.",
    "Keep personal data out of training sets where possible: it is far easier to delete from a RAG index than from a model.",
  ],
  mobileToc: true,
  sections: [
    { id: "why-architecture-matters", toc: "Why the choice matters", title: "Why Choosing the Right AI Architecture Matters", md: S_WHY },
    { id: "what-is-rag", toc: "What is RAG?", title: "What Is RAG (Retrieval-Augmented Generation)?", md: S_WHAT_RAG },
    { id: "how-rag-works", toc: "How RAG works", title: "How RAG Works", md: S_HOW_RAG },
    { id: "what-is-fine-tuning", toc: "What is fine-tuning?", title: "What Is LLM Fine-Tuning?", md: S_WHAT_FT },
    { id: "how-fine-tuning-works", toc: "How fine-tuning works", title: "How Fine-Tuning Works and What It Can Change", md: S_HOW_FT },
    { id: "comparison-table", toc: "Comparison table", title: "RAG vs Fine-Tuning: A Practical Comparison", md: S_TABLE },
    { id: "key-differences", toc: "Key differences", title: "Key Differences: Freshness, Accuracy, Cost, Maintenance, Privacy and Complexity", md: S_DIFFERENCES },
    { id: "business-scenarios", toc: "Seven scenarios", title: "Seven Business Scenarios: RAG, Fine-Tuning or Both?", md: S_SCENARIOS },
    { id: "common-mistakes", toc: "Common mistakes", title: "Common Implementation Mistakes", md: S_MISTAKES },
    { id: "evaluating-solutions", toc: "Evaluating a solution", title: "How to Evaluate an AI Solution Before Choosing an Architecture", md: S_EVALUATE },
    { id: "security-and-uk-gdpr", toc: "Security and UK GDPR", title: "Security, Data Protection and UK GDPR Considerations", md: S_SECURITY },
    { id: "decision-checklist", toc: "Decision checklist", title: "RAG vs Fine-Tuning Decision Checklist", md: S_CHECKLIST },
    { id: "final-thoughts", toc: "Final thoughts", title: "Final Thoughts", md: S_FINAL },
  ],
  faqs: [
    { q: "What is the main difference between RAG and fine-tuning?", a: ["RAG gives a model relevant information from your own content each time it answers, without changing the model. Fine-tuning trains the model further on examples, changing its behaviour permanently. RAG is mainly about knowledge; fine-tuning is mainly about behaviour."] },
    { q: "Is RAG or fine-tuning better for answering questions about company documents?", a: ["RAG is usually the better fit. Documents change, users often need to see sources, and access permissions matter, all of which RAG can support. Fine-tuning a model on documents makes the knowledge harder to update, cite or restrict."] },
    { q: "Does fine-tuning make an AI model more accurate?", a: ["It can improve performance on a narrow, well-defined task, measured against a test set. It does not make a model factually reliable in general, and a fine-tuned model can still produce confident but incorrect answers."] },
    { q: "Does RAG stop AI hallucinations?", a: ["No. RAG reduces the risk of a model answering without relevant information, and citations help people check answers. The model can still misinterpret retrieved text, and poor retrieval leads to poor answers, so testing and validation are still required."] },
    { q: "Can RAG and fine-tuning be used together?", a: ["Yes. A common combination uses RAG for current, permissioned knowledge and a fine-tuned model for consistent format, terminology or style. Add fine-tuning only where evaluation shows that retrieval and prompting alone leave a gap."] },
    { q: "Which is cheaper, RAG or fine-tuning?", a: ["It depends on content volume, request volume, the models used, how often information changes and hosting requirements. RAG adds retrieval infrastructure and longer prompts; fine-tuning adds data preparation, training, evaluation and retraining. Compare estimates for your own use case."] },
    { q: "How much data do we need to fine-tune a model?", a: ["There is no single figure. It depends on the task, the model and the method. A small set of consistent, high-quality examples can be more useful than a large, inconsistent one. Evaluation against a baseline shows whether the data is sufficient."] },
    { q: "Is it safe to put personal data into a RAG system?", a: ["It can be, with appropriate controls: a lawful basis, data minimisation, permission-aware retrieval, secure storage, logging and a process for deletion and correction. A DPIA may be required. Only include personal data the purpose genuinely needs."] },
    { q: "Should we put personal data into fine-tuning data?", a: ["Only if the behaviour being taught genuinely requires it, which is uncommon. Information learned into a model is difficult to remove and may resurface in outputs, so removing or masking personal data before training is the safer default."] },
    { q: "Where should a business start?", a: ["Define the task, build a small evaluation set and test a well-prompted model. If the gap is missing or outdated knowledge, prototype RAG; if it is inconsistent behaviour, consider fine-tuning. Choose the simplest approach that measurably closes the gap."] },
  ],
  cta: {
    text: "Planning an AI solution and unsure whether it needs retrieval, fine-tuning or neither? Tell us what you want it to do, and we will help you test the options against your own data before you commit to an architecture.",
    link: { anchor: "how our RAG development services work", href: RAG },
  },
  relatedServices: [
    { label: "RAG development", href: RAG, text: "Permission-aware retrieval with cited answers from your own content." },
    { label: "LLM development and fine-tuning", href: FT, text: "Fine-tuned models benchmarked against a prompted baseline." },
    { label: "AI development services", href: "/services/ai-services/ai-development", text: "Technical assessment and AI built into your existing systems." },
  ],
  relatedGuides: [
    { label: "How to build a RAG application", href: "/resources/guides/how-to-build-a-rag-application" },
  ],
};
