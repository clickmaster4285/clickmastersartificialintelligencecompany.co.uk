/*
 * Blog post: How to Choose the Right AI Model for Your Business: LLM, RAG or Machine Learning?
 * Added 10 Dec 2026 from the owner's brief (report: seo-reports/blog-choosing-the-right-ai-model.md).
 * Registered in ./articles.ts. scripts/build-blog-pdf.mjs builds the downloadable PDF from
 * this file, so run `npm run blog:pdf` after editing the text.
 *
 * Intent: informational / commercial investigation ("choosing AI models for business",
 * "LLM vs RAG vs machine learning"). Commercial intent stays with
 * /services/ai-services/ai-development, linked as "custom AI development" (hybrid
 * architecture section) and "AI development services" (technical assessment, custom
 * development section). How-to build detail stays with the guide
 * /resources/guides/how-to-build-a-rag-application (linked, not duplicated).
 * No invented statistics, prices, timelines, clients or testimonials.
 */
import type { BlogArticleRecord } from "./articles";

const SLUG = "choose-the-right-ai-model-for-your-business";
const IMG = "/assets/blog";
const AI_DEV = "/services/ai-services/ai-development";

export const CHOOSE_AI_MODEL_PDF = {
  /** Served from public/; built by `npm run blog:pdf`. */
  href: `/resources/blog/files/${SLUG}.pdf`,
  fileName: "ClickMasters-How-to-Choose-the-Right-AI-Model.pdf",
  label: "Download as PDF",
  text: "The full article, including the LLM vs RAG vs machine learning comparison table, the evaluation checklist and the ten-step framework, as a printable PDF.",
};

const INTRO = `New AI models are announced almost every week, each claiming to be faster, larger or more capable than the last. It is tempting to assume that the right choice for a business is simply the newest or most talked-about model. In practice, that is rarely how successful projects start.

**Choosing AI models for business** begins with the problem, not the model. What decision or task are you trying to improve? What data do you have? Who will use the result, inside which workflow, and what does a good outcome look like? A customer service team that needs answers from its own policies has a different problem from a finance team that needs a cash-flow forecast, and the two call for different technology.

This article explains the three approaches UK businesses most often weigh up: large language models (LLMs), retrieval-augmented generation (RAG) and machine learning. It sets out what each does well, where each falls short, how they can be combined and how to choose between them in a structured way. It is written for business owners, CTOs and technology managers who want a clear basis for an AI technology decision.`;

const S_WHY = `### Different AI technologies solve different problems
Language models work with text: reading, writing, summarising and classifying. Machine learning models find patterns in historical data to predict numbers or categories. RAG is an architecture that connects a language model to your own documents. Using one where another is needed tends to produce disappointing results, however capable the model.

### Technology selection affects cost and complexity
A general-purpose LLM called through an API can be quick to prototype but costs money on every request. A trained machine learning model may be cheap to run but needs data preparation and retraining. A RAG system needs a document pipeline, search infrastructure and permission controls. Each choice brings its own build and running costs.

### Data readiness and quality matter
Every approach depends on data. RAG needs current, well-organised documents. Machine learning needs enough relevant, accurate history. LLM applications need good examples to test against. If the data is not ready, the choice of model matters far less than fixing the data.

### Integration requirements influence architecture
If outputs must be written back to a CRM, ERP or case-management system, the architecture has to support authentication, error handling and an audit trail. Those requirements can rule some options in or out.

### Security and governance must be considered
Where data is processed, how long it is retained, who can see outputs and how decisions are recorded all depend on the technology and hosting choices. These questions are easier to answer at the selection stage than after deployment.

### Poor choices create avoidable problems
An unsuitable choice can lead to unreliable outputs, rising running costs, complex workarounds and systems that are hard to maintain. Choosing deliberately at the start is far cheaper than rebuilding later.`;

const S_LLM = `A large language model is a type of AI model trained on very large amounts of text to predict and generate language. Given an instruction and some input text, it produces a response: an answer, a summary, a classification, a draft or structured data extracted from the input.

### How language models process and generate text
LLMs break text into small units called tokens and generate a response one token at a time, choosing what is most likely to come next given the instruction, the input and patterns learned during training. They do not look facts up in a database. Their "knowledge" is a statistical representation of their training data, which is why they can be fluent and wrong at the same time.

### Common business applications
- **Customer support assistants** that draft replies, suggest next steps or answer common questions, usually with a person reviewing sensitive cases.
- **Content and document assistance** such as summarising reports, drafting letters, rewriting text for different audiences or comparing versions of a document.
- **Information extraction** that pulls names, dates, amounts and other fields from emails, forms and contracts into a structured format.
- **Conversational interfaces** that let users ask questions or carry out tasks in natural language instead of navigating menus.

### Limitations and safeguards
- **Hallucinations.** LLMs can produce plausible but incorrect statements, including invented facts or references. Outputs that matter need checking.
- **Context limits.** A model can only consider a limited amount of text at once, so very large document sets cannot simply be pasted in.
- **Knowledge cut-off.** A model's built-in knowledge stops at its training date and does not include your internal information.
- **Variable outputs.** The same input can produce slightly different outputs, which matters for processes that need consistency.
- **Data handling.** Sending information to an externally hosted model raises questions about retention, location and use of that data.

Appropriate safeguards include clear instructions, structured output formats, validation of outputs, human review for important decisions and testing against a set of real examples.

### When an LLM-based application may be appropriate
An LLM on its own suits tasks where the information needed is in the input itself, such as summarising a given document, drafting a reply to a given email or extracting fields from a given form. Where adapting a model to your terminology or style is genuinely needed, [LLM fine-tuning](/services/ai-services/llm-development-fine-tuning) is an option, but it should follow evidence that prompting alone is not enough.`;

const S_RAG = `Retrieval-augmented generation (RAG) is an architecture that combines a search step with a language model. Instead of relying on what the model learned in training, the system first retrieves relevant passages from your own approved content, then asks the model to answer using those passages.

### How retrieval works with an LLM
1. **Preparation.** Documents such as policies, manuals, contracts or help articles are split into sections and indexed.
2. **Retrieval.** When a user asks a question, the system searches the index for the passages most relevant to it.
3. **Context assembly.** The best passages are combined with the question and instructions into a prompt.
4. **Answer generation.** The language model writes an answer based on the supplied passages, ideally citing which ones it used.

### Embeddings and vector search, at a high level
Many RAG systems use embeddings: numerical representations of text that place passages with similar meaning close together. A vector search finds passages whose meaning is close to the question, even if they use different words. Many systems combine this with traditional keyword search, which handles exact terms such as product codes and names better.

### Source references and grounded responses
Because the answer is based on retrieved passages, the system can show users where it came from. This makes answers easier to check and builds appropriate trust.

### Access permissions and document freshness
A business RAG system must respect existing permissions, so users only receive answers from documents they are entitled to see. It also needs a process for keeping the index current as documents are added, changed or withdrawn; otherwise it will confidently answer from out-of-date material.

### Business use cases
- **Internal knowledge assistants** that answer staff questions from procedures and guidance.
- **Company policy search** for HR, finance or compliance questions.
- **Technical documentation assistants** for engineers, field teams or support staff.
- **Enterprise document search** across large collections of reports, contracts and records.
- **Customer support knowledge systems** that help agents, or customers directly, find accurate answers.

### What RAG does not do
RAG improves grounding, but it does not guarantee perfectly accurate answers. Retrieval can miss the right passage, documents can be wrong or contradictory, and the model can still misread what it was given. Good RAG systems are evaluated against real questions with known answers and monitored after launch. Our page on [RAG development](/services/ai-services/rag-development) explains how retrieval quality, permissions and evaluation are handled, and our guide on [how to build a RAG application](/resources/guides/how-to-build-a-rag-application) goes into the technical steps.`;

const S_ML = `Machine learning is a broad field in which models learn patterns from historical data and apply them to new data. In business, the term usually refers to models trained on structured data, such as transactions, sensor readings or customer records, to predict an outcome. LLMs are themselves a product of machine learning, but in practice "machine learning" in a business context typically means these predictive models.

### How models learn patterns from data
A model is trained on examples where the outcome is known, such as past orders and whether they were returned. It learns which features are associated with which outcomes and is then tested on examples it has not seen, to check how well it generalises.

### Common types of machine learning task
- **Classification:** assigning a category, such as whether a transaction is likely to be fraudulent or which team should handle a request.
- **Regression:** predicting a number, such as the likely value of an order or the time a job will take.
- **Forecasting:** predicting future values over time, such as weekly demand or monthly cash flow.
- **Anomaly detection:** spotting unusual patterns, such as abnormal sensor readings or unexpected payments.
- **Recommendation systems:** suggesting products, content or actions based on behaviour and similarity.
- **Predictive analytics:** combining these techniques to inform planning and decisions.

### Practical business examples
- **Demand forecasting** to plan stock, staffing or production.
- **Customer churn prediction** to identify accounts at risk so teams can act early.
- **Fraud or anomaly detection** to flag transactions or activity for review.
- **Predictive maintenance** to anticipate equipment failures from sensor and maintenance data.
- **Sales forecasting** to support pipeline management and financial planning.

### Data, evaluation and monitoring
Machine learning depends on suitable training data: enough examples, accurately recorded and representative of the situations the model will face. Models must be evaluated with appropriate measures on data they were not trained on, and monitored after deployment, because patterns change. A demand model trained before a major change in the market may quietly become less accurate. See [machine learning development](/services/ai-services/machine-learning) for how predictive models are built, deployed and retrained.`;

const S_DIFF = `RAG is generally an architecture that combines retrieval with a language model, rather than a separate family of model. The comparison below is therefore between three approaches to solving a problem, not three competing products.

| Factor | LLM application | RAG system | Machine learning |
|---|---|---|---|
| **Primary purpose** | Understand and generate language | Answer from your own approved content | Predict outcomes from historical data |
| **Input data** | Text supplied with each request | A question plus your indexed documents | Structured records: numbers, categories, time series |
| **Typical output** | Drafts, summaries, classifications, extracted fields | Answers with source references | Scores, categories, forecasts, alerts |
| **Suitable problems** | Drafting, summarising, extraction, conversation | Knowledge search, policy and documentation questions | Forecasting, risk scoring, anomaly detection, recommendations |
| **Data requirements** | Good test examples; little or no training data | Current, well-organised documents with clear permissions | Sufficient, accurate, representative historical data |
| **Integration considerations** | API access, prompt management, output validation | Document pipelines, search index, permission sync | Data pipelines, feature preparation, retraining schedule |
| **Evaluation approach** | Test sets of real inputs, human review of outputs | Retrieval quality and answer accuracy on known questions | Statistical accuracy on held-out data, monitoring for drift |
| **Main limitations** | Hallucinations, context limits, variable outputs | Depends on retrieval and document quality; can still err | Needs good data; less suited to unstructured text tasks |

These approaches are not mutually exclusive. Many effective systems combine them, as the following sections show.`;

const S_SCENARIOS = `The right approach depends on the requirement, not on which technology is attracting the most attention. These scenarios show typical reasoning; real projects need their own assessment.

### Scenario 1: A business needs a conversational assistant
If the assistant mainly helps users phrase, draft or summarise information they provide, an LLM application may be enough. If it must answer questions about the business's own products, policies or procedures, it needs access to that information, which usually means RAG. If it must also take actions, such as booking or updating records, it needs integrations and clear limits on what it may do.

### Scenario 2: A business needs answers from internal documents
This is the classic RAG use case. The value comes from grounding answers in approved, current content, showing sources and respecting permissions. A plain LLM without retrieval would not know the content and might invent plausible answers.

### Scenario 3: A business needs sales or demand forecasting
This is a predictive problem on structured data, so machine learning is the natural fit. An LLM is not the right tool to produce the forecast itself, although it may help explain the results in plain language.

### Scenario 4: A business needs document processing
Processing invoices, forms or contracts usually combines several components:

- **OCR** (optical character recognition) to turn scanned pages into text.
- **An LLM or specialist extraction model** to identify and extract the required fields.
- **Rules-based validation** to check totals, dates, formats and references against business systems.
- **Human review** for low-confidence results and exceptions.

### Scenario 5: A business needs intelligent workflow automation
When a process spans several steps and systems, AI models are combined with integrations and approval steps. Rules handle the certain steps, models handle interpretation, and people approve actions with significant consequences. [AI automation](/services/ai-services/ai-automation) covers this pattern; where the path genuinely varies case by case, [AI agent development](/services/ai-services/ai-agent-development) may be appropriate, with defined tools and permissions.`;

const S_COMBINE = `Many valuable business AI solutions are hybrids. Common, realistic combinations include:

- **RAG with an LLM for internal knowledge.** Retrieval supplies the facts; the language model turns them into a clear answer with sources.
- **Machine learning for predictions, an LLM for explanations.** A churn or demand model produces the numbers; a language model summarises what changed and why in plain English for managers.
- **LLM extraction with rules-based validation.** A model extracts fields from documents; deterministic rules check them against business data before anything is posted.
- **AI models connected to CRM and ERP systems.** Outputs are written back to systems of record, with authentication, error handling and an audit trail.
- **Human review for important decisions.** Wherever an output affects customers, employees or finances in a significant way, a person approves it.

Hybrid architecture should only be used where each component adds genuine value. Every additional component adds cost, testing effort and potential points of failure. When requirements do call for a business-specific combination of models, data and integrations, [custom AI development](${AI_DEV}) is how that architecture is designed, built and maintained as one coherent system rather than a collection of separate tools.`;

const S_EVALUATE = `Before committing to a model or architecture, assess the following:

- **Business objectives:** the outcome you need and how it will be measured.
- **Data quality and availability:** what data exists, where it is, how accurate and current it is, and who owns it.
- **Privacy and security:** the sensitivity of the data, hosting and retention requirements, and access controls.
- **Accuracy requirements:** how good the output must be, and what happens when it is wrong.
- **Integration with existing systems:** which systems must be connected, and whether their APIs allow it.
- **Expected usage and scalability:** numbers of users and requests, peaks and growth.
- **Infrastructure and API costs:** model usage, hosting, search, storage and monitoring at expected volumes.
- **Latency and performance:** how quickly responses are needed for the workflow to work.
- **Monitoring and maintenance:** who will watch quality, cost and errors, and how updates will be handled.
- **Human oversight:** which outputs need review or approval, and by whom.
- **Vendor and model dependency:** how easily a model or provider could be replaced if terms, prices or quality change.

### Evaluation checklist
- [ ] The business problem and success measure are written down.
- [ ] The required output type is clear: text, answer with sources, prediction or action.
- [ ] Data sources are identified, accessible and of known quality.
- [ ] Data protection and security requirements are documented.
- [ ] Acceptable accuracy and the consequences of errors are agreed.
- [ ] Integration points and their APIs are confirmed.
- [ ] Running costs are estimated at realistic volumes.
- [ ] Response-time requirements are known.
- [ ] Owners for monitoring, maintenance and human review are named.
- [ ] There is a plan for replacing a model or provider if needed.`;

const S_MISTAKES = `### Selecting a model before defining the problem
Starting with "we should use the latest model" leads to solutions in search of a problem. Define the task and outcome first.

### Using an LLM for every problem
Language models are versatile, but they are not the best tool for numerical prediction on structured data, and they are often more expensive than simpler methods for straightforward classification.

### Assuming RAG automatically eliminates hallucinations
RAG reduces the risk by grounding answers in your content, but retrieval can fail and models can still misinterpret sources. Evaluation and monitoring remain essential.

### Ignoring data quality
Out-of-date documents, inconsistent records and missing history undermine every approach. Data work is often the largest part of a successful project.

### Overengineering a simple use case
Not every problem needs a multi-model architecture. Sometimes a well-designed prompt, a simple rule or an existing product is the right answer.

### Ignoring integration requirements
A model that produces good outputs in isolation still fails if people must copy results between systems. Plan integrations early.

### Not evaluating outputs
Without a set of real test cases and clear measures, nobody knows whether the system is good enough, or whether a change made it better or worse.

### Forgetting ongoing monitoring and costs
Usage costs, model updates, data changes and user behaviour all evolve after launch. Budget for monitoring and maintenance from the start.`;

const S_CUSTOM = `Off-the-shelf AI tools cover many general needs. A business may need custom development when it requires:

- **Custom AI applications** built around its own workflow, terminology and rules.
- **Business-specific AI architecture** that combines the right models, data and controls for its use case.
- **RAG-powered knowledge systems** over its own documents, with its permissions and sources.
- **Custom integrations** with CRM, ERP, document management or line-of-business systems.
- **Model orchestration** that routes each task to the most suitable model, balancing quality, speed and cost.
- **AI-enabled enterprise platforms** that bring several capabilities together behind one secure interface.
- **Tailored evaluation and monitoring** based on its own test cases, quality measures and cost reporting.

### Why a technical assessment comes first
Choosing a model or committing to an architecture before understanding the data, systems and constraints is one of the most expensive mistakes in AI projects. A technical assessment reviews the problem, the data sources and their quality, the integration options, security and hosting requirements, and the expected volumes, then recommends an approach with evidence behind it. It should also say plainly when a simpler or existing solution would do.

Experienced [AI development services](${AI_DEV}) can carry out this assessment, design a suitable architecture, build and integrate the solution, and support it after launch, so that the technology choice follows the requirement rather than the other way round.`;

const S_FRAMEWORK = `Use these steps to move from a business problem to a justified technology choice.

1. **Define the business problem.** Describe the task, the people involved and the outcome you want to improve.
2. **Identify the expected output.** Is it text, an answer with sources, a prediction, a category or an action in another system?
3. **Assess available data.** List the documents, records or history available, and check their quality, freshness and ownership.
4. **Determine the problem type.** Decide whether the problem is primarily language-based (LLM), retrieval-based (RAG) or predictive (machine learning), or a combination.
5. **Shortlist suitable technologies.** Include simpler options and existing products, not only custom builds.
6. **Build a small proof of concept.** Test the riskiest assumption on real data, within a fixed time and budget.
7. **Evaluate accuracy and reliability.** Measure results against agreed criteria using real test cases.
8. **Test integration and security.** Confirm that the approach works with your systems, permissions and data protection requirements.
9. **Estimate operating costs.** Calculate model, infrastructure, monitoring and support costs at expected volumes.
10. **Select the production architecture.** Choose the approach that meets the requirements at acceptable cost and risk, and plan its deployment, monitoring and ownership.

For a wider view of preparation before any AI project, our free [AI readiness assessment](/resources/free-tools/ai-readiness-assessment) highlights gaps in data, process and governance.`;

const S_FINAL = `LLMs, RAG and machine learning serve different purposes. Language models are strong at understanding and producing text. RAG grounds language models in your own approved knowledge. Machine learning predicts outcomes from structured historical data. Many of the most useful business systems combine them, with integrations and human oversight around the models.

The right choice is the one that fits the problem, the data, the users and the workflow, at a cost and level of risk the business can accept. Starting with the requirement, testing on real data and planning for monitoring and maintenance will do more for the outcome than choosing the newest model.

If your requirements go beyond what general-purpose tools provide, and you want help selecting and implementing the right approach, it is worth starting with a short assessment of your problem, data and systems. For an overview of the AI capabilities available, see our [AI services](/services/ai-services).`;

export const CHOOSE_AI_MODEL_ARTICLE: BlogArticleRecord = {
  slug: SLUG,
  title: "How to Choose the Right AI Model for Your Business: LLM, RAG or Machine Learning?",
  seoTitle: "How to Choose the Right AI Model for Your Business",
  excerpt:
    "Learn how UK businesses can choose between LLMs, RAG and Machine Learning. Compare use cases, data needs and practical AI model selection.",
  categoryId: "ai-trends",
  typeLabel: "Comparison",
  published: "2026-12-10",
  image: {
    src: `${IMG}/${SLUG}.webp`,
    alt: "Close-up of a computer circuit board with processor chips and electronic components, representing the technology behind business AI systems",
    caption: "LLMs, RAG and machine learning solve different problems; the requirement should decide which one you use.",
    credit: "Unsplash License (images.unsplash.com/photo-1518770660439-4636190af475)",
  },
  intro: INTRO,
  summary: [
    "Start with the business problem, the data and the expected output, not with the newest model.",
    "LLMs work with language; RAG grounds an LLM in your own documents; machine learning predicts from structured data.",
    "RAG improves grounding but does not guarantee accurate answers; every approach needs evaluation and monitoring.",
    "The three approaches can be combined, but only where each component adds genuine value.",
    "A technical assessment and a small proof of concept should come before choosing a production architecture.",
  ],
  mobileToc: true,
  sections: [
    { id: "why-it-matters", toc: "Why the choice matters", title: "Why Choosing the Right AI Technology Matters", md: S_WHY },
    { id: "what-are-llms", toc: "What are LLMs?", title: "What Are Large Language Models (LLMs)?", md: S_LLM },
    { id: "what-is-rag", toc: "What is RAG?", title: "What Is Retrieval-Augmented Generation (RAG)?", md: S_RAG },
    { id: "what-is-machine-learning", toc: "What is machine learning?", title: "What Is Machine Learning?", md: S_ML },
    { id: "llm-vs-rag-vs-machine-learning", toc: "LLM vs RAG vs ML", title: "LLM vs RAG vs Machine Learning: Key Differences", md: S_DIFF },
    { id: "business-scenarios", toc: "Which approach for which problem?", title: "Which AI Approach Is Right for Different Business Problems?", md: S_SCENARIOS },
    { id: "combining-approaches", toc: "Combining approaches", title: "Can Businesses Combine LLMs, RAG and Machine Learning?", md: S_COMBINE },
    { id: "what-to-evaluate", toc: "What to evaluate", title: "What Should Businesses Evaluate Before Selecting an AI Model?", md: S_EVALUATE },
    { id: "common-mistakes", toc: "Common mistakes", title: "Common AI Model Selection Mistakes", md: S_MISTAKES },
    { id: "custom-ai-development", toc: "When to go custom", title: "When Do You Need Custom AI Development?", md: S_CUSTOM },
    { id: "selection-framework", toc: "A practical framework", title: "A Practical Framework for Choosing an AI Model", md: S_FRAMEWORK },
    { id: "final-thoughts", toc: "Final thoughts", title: "Final Thoughts", md: S_FINAL },
  ],
  faqs: [
    { q: "How do I choose the right AI model for my business?", a: ["Start by defining the business problem and the output you need, then assess the data you have. Language tasks usually point to an LLM, questions over your own documents to RAG, and predictions from historical data to machine learning. Shortlist options, test them in a small proof of concept on real data, and compare accuracy, integration, security and running costs before choosing."] },
    { q: "What is the difference between an LLM and RAG?", a: ["An LLM is a language model that generates text from its training and the input it is given. RAG is an architecture that first retrieves relevant passages from your own documents and then asks an LLM to answer using them. RAG lets answers draw on current, internal information and show sources; a plain LLM cannot see your internal content."] },
    { q: "Is RAG better than a standard LLM?", a: ["It depends on the task. RAG is usually better when answers must come from your own documents, need to be current or must show sources. A standard LLM is often enough when all the information is in the input, such as summarising a supplied document. RAG improves grounding but does not guarantee accuracy, so both need evaluation."] },
    { q: "When should a business use Machine Learning?", a: ["When the problem is to predict a number or category from structured historical data: demand and sales forecasting, churn prediction, risk scoring, anomaly or fraud detection, predictive maintenance and recommendations. It needs sufficient, accurate and representative data, plus monitoring and retraining over time."] },
    { q: "Can LLMs and Machine Learning work together?", a: ["Yes. A common pattern uses a machine learning model to produce predictions and an LLM to explain them in plain language, or an LLM to extract information from documents that then feeds a predictive model. Combinations should be used where each part adds clear value, with evaluation of the whole system."] },
    { q: "Does my business need custom AI development?", a: ["Not always. Off-the-shelf tools suit many general tasks. Custom development becomes worthwhile when the AI must use your own data, integrate with core systems, follow business-specific workflows, meet particular security or hosting requirements, or combine several models in one architecture."] },
    { q: "What data is required to implement AI in a business?", a: ["It depends on the approach. LLM applications need realistic examples to test against. RAG needs current, well-organised documents with clear permissions. Machine learning needs enough accurate, representative historical records with known outcomes. In every case, you need to know where the data is, who owns it and whether it can be used lawfully for the purpose."] },
    { q: "How much does it cost to implement an AI solution?", a: ["There is no single figure. Cost depends on the problem's scope, the approach chosen, data preparation, the number and complexity of integrations, security and hosting requirements, expected usage and ongoing monitoring and support. Running costs such as model usage and infrastructure should be estimated alongside build costs, and a credible estimate follows an assessment of requirements and data."] },
  ],
  download: CHOOSE_AI_MODEL_PDF,
  cta: {
    text: "If you are weighing up LLMs, RAG or machine learning for a specific business problem, tell us about the task, the data and the systems involved. We will give you an honest view of the options, including when a simpler approach is enough.",
    link: { anchor: "how our AI development work is scoped and delivered", href: AI_DEV },
  },
  relatedServices: [
    { label: "AI development services", href: AI_DEV, text: "Technical assessment, architecture, development, integration and support for business AI systems." },
    { label: "RAG development", href: "/services/ai-services/rag-development", text: "Knowledge assistants that answer from your approved documents, with sources and permissions." },
    { label: "Machine learning development", href: "/services/ai-services/machine-learning", text: "Forecasting, scoring and anomaly detection models trained on your own data." },
  ],
  relatedGuides: [
    { label: "How to build a RAG application", href: "/resources/guides/how-to-build-a-rag-application" },
    { label: "How to prepare your business for AI adoption", href: "/resources/guides/how-to-prepare-for-ai-adoption" },
  ],
};
