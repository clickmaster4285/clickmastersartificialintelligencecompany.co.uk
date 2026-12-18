/*
 * Blog post: From AI Pilot to Production: How UK Businesses Can Build AI Systems That Actually Work.
 * Added 10 Dec 2026 from the owner's brief (report: seo-reports/blog-ai-implementation-pilot-to-production.md).
 * Registered in ./articles.ts. scripts/build-blog-pdf.mjs builds the downloadable PDF from
 * this file, so run `npm run blog:pdf` after editing the text.
 *
 * Intent: informational ("how do we get AI from pilot to production?"). Primary keyword:
 * "AI implementation for business". Commercial intent stays with
 * /services/ai-services/ai-development, linked as "AI development services" in the
 * pilot-to-production section and as "AI software development services" in the custom
 * development section. No invented statistics, prices, timelines, clients or testimonials.
 */
import type { BlogArticleRecord } from "./articles";

const SLUG = "from-ai-pilot-to-production-ai-implementation-for-uk-businesses";
const IMG = "/assets/blog";
const AI_DEV = "/services/ai-services/ai-development";

export const AI_PILOT_TO_PRODUCTION_PDF = {
  /** Served from public/; built by `npm run blog:pdf`. */
  href: `/resources/blog/files/${SLUG}.pdf`,
  fileName: "ClickMasters-From-AI-Pilot-to-Production.pdf",
  label: "Download as PDF",
  text: "The full article, including the implementation stages, the six-phase roadmap and the FAQs, as a printable PDF to share with colleagues.",
};

const INTRO = `Most UK organisations have now tried AI in some form. A team has tested a chatbot on the help desk, someone has built a document summariser over a weekend, or a supplier has run an impressive trial on a sample of the company's data. The early results are often encouraging. Then progress stalls. The pilot works in a meeting room but never becomes part of how the business actually runs.

That gap between an experiment and a dependable system is where most of the real work of **AI implementation for business** sits. A pilot answers one question: can this be done? A production system has to answer several more. Will it work on messy real data? Will it fit into the systems people already use? Is it secure, monitored and owned by someone? Does it save enough time or money to justify its running costs?

This article explains why pilots stall, how to build an AI implementation strategy that survives contact with real operations, which technologies suit which problems, and what changes when a proof of concept becomes a production service. It is written for business and technology leaders who want AI that works reliably, not just AI that demonstrates well.`;

const S_WHY_FAIL = `A pilot is designed to prove possibility under friendly conditions. Production is defined by unfriendly ones. The reasons pilots stall are usually organisational and technical rather than a failure of the model itself.

### Experiments without clear business objectives
Many pilots begin with a technology ("let's try a large language model") rather than a problem ("our team spends too long answering repeat supplier queries"). Without a defined objective, nobody can say whether the pilot succeeded, so nobody can justify the investment needed to finish it.

### Lack of real-world data
Pilots often run on a clean sample, a handful of well-formatted documents or synthetic examples. Real data is incomplete, inconsistent, duplicated and spread across systems. A model that performed well on twenty curated examples may behave quite differently on twenty thousand real ones.

### Poor integration with existing systems
A standalone pilot asks people to copy information into a new screen and copy the result back out. That extra effort is tolerable for a trial and unacceptable for daily work. If the AI cannot read from and write to the CRM, ERP, case-management or document systems people already use, adoption fades.

### Unclear ownership and accountability
Pilots are frequently run by an enthusiastic individual or an innovation team. Production systems need an owner in the business who is accountable for outcomes, and a technical owner responsible for availability, changes and incidents. When neither exists, the pilot has nowhere to go.

### Security and governance concerns
Information security, data protection and legal teams often see a pilot for the first time when someone asks to roll it out. Questions about where data is processed, who can see outputs and how decisions are recorded arrive late, and a project without answers is paused.

### Difficulty measuring business value
If nobody measured how long the process took before the pilot, it is very hard to show what the pilot improved. Anecdotes such as "it seems quicker" rarely survive a budget conversation.`;

const S_PROBLEM = `The most reliable AI programmes start with an operational problem that the business already wants to solve, then ask whether AI is the right tool for it. Sometimes the honest answer is a simpler rule, a better form or an integration between two systems.

### Identify operational bottlenecks
Look for work that is high in volume, repetitive in structure and costly when it goes wrong or runs late. Useful signals include queues that build up every week, tasks that need someone to read and interpret unstructured text, and steps where skilled people spend time on routine checks.

### Define measurable objectives
Turn the bottleneck into a target you can measure: reduce the time to produce a first draft of a tender response, cut the number of invoices that need manual matching, or shorten the time customers wait for an accurate answer. Record the current baseline before any development begins.

### Select suitable business processes
Good first candidates tend to share some characteristics:

- The inputs are available digitally and can be accessed securely.
- There is a clear definition of a good output that people can check.
- Mistakes can be caught before they cause harm, for example because a person reviews the result.
- The process matters enough that an improvement will be noticed.

### Establish success criteria before development
Agree in advance what "good enough" looks like: an accuracy level on a set of real cases, a response time, a reduction in manual handling, and the conditions under which the project would stop. Writing these down before development protects the project from moving goalposts later.

### Realistic examples

- **A professional services firm** whose staff search shared drives for precedent documents might test whether a retrieval-based assistant can find and summarise relevant material, with links to the source files.
- **A distributor** that re-keys purchase orders from emailed PDFs might test whether document extraction can populate its order system, with exceptions passed to a person.
- **A housing or facilities provider** receiving repair requests in free text might test whether AI can categorise, prioritise and route them consistently.
- **A retailer** planning stock might test whether a machine learning forecast is more useful than its current spreadsheet method, measured against actual sales.`;

const S_STRATEGY = `An AI implementation strategy is a sequence of decisions, each of which reduces risk before the next, larger investment. The stages below reflect a typical AI implementation process; the depth of each stage should match the size and risk of the project.

1. **Business requirements and discovery.** Define the problem, the people affected, the decision or task the AI will support, the baseline and the success criteria.
2. **Data and system assessment.** Identify the data sources, their quality, who owns them and how they can be accessed. Review the systems the solution must connect to and any security or hosting constraints.
3. **Selecting the right AI approach.** Decide whether the task needs a language model, retrieval over your own content, a trained machine learning model, workflow automation or a combination, and whether a simpler non-AI approach would do.
4. **Proof of concept.** Test the core technical assumption on real data, quickly and cheaply. The question is narrow: can this approach reach a useful level of quality on our cases?
5. **Prototype development.** Build a working version that real users can try, with a basic interface and the most important integration, to test whether the solution fits how people work.
6. **Testing and validation.** Evaluate against a fixed set of real examples with known answers, test edge cases and failure modes, and run user acceptance testing with the people who will rely on it.
7. **Production deployment.** Release into a properly engineered environment with security controls, integrations, logging and a rollback plan, often to a small group first.
8. **Monitoring and continuous improvement.** Track quality, usage, cost and errors after launch, and improve the system as data, users and models change.

Each stage should end with a decision: continue, change direction or stop. Stopping after a proof of concept that did not meet its criteria is a good outcome. It is far cheaper than discovering the same thing after a full build.`;

const S_TECH = `"AI" covers several quite different technologies. Choosing the right one for the task matters more than choosing the newest. Many production systems combine more than one.

| Approach | What it does well | Typical business uses | Main considerations |
|---|---|---|---|
| **Large language models (LLMs)** | Understanding and generating text, following instructions | Drafting, summarising, classifying emails, extracting fields | Outputs can be wrong; needs checks, prompt design and cost control |
| **Retrieval-augmented generation (RAG)** | Answering from your own approved documents, with sources | Internal knowledge assistants, policy and product queries | Quality depends on content, search design and permissions |
| **Machine learning** | Learning patterns from structured historical data | Forecasting, risk scoring, anomaly and fraud detection | Needs enough relevant history and ongoing retraining |
| **Generative AI** | Creating new content such as text, images or code | Marketing drafts, product descriptions, design variants | Brand, accuracy and intellectual property review |
| **AI agents and workflow automation** | Carrying out multi-step tasks across systems | Order exceptions, case handling, routine back-office work | Permissions, approval steps and audit trails are essential |

### Large language models
LLMs are general-purpose text engines. Used well, they can draft, summarise, classify and extract with little task-specific training. They do not "know" your business, and they can produce confident but incorrect answers, so production use needs validation steps. Where a general model cannot reach the required consistency or tone, [fine-tuning a language model](/services/ai-services/llm-development-fine-tuning) on your own examples can help, although it is not always necessary and should be justified by evaluation results.

### Retrieval-augmented generation
RAG connects a language model to a search over your own content, so answers are grounded in approved, current documents and can cite their sources. It is usually the right starting point when staff or customers need answers from policies, contracts, manuals or knowledge bases. Our page on [RAG development](/services/ai-services/rag-development) explains how retrieval, permissions and evaluation fit together.

### Machine learning
Classic machine learning remains the better tool for many numerical problems: predicting demand, scoring risk or spotting unusual transactions from structured data. It needs sufficient, relevant history and a plan for retraining as conditions change. See [machine learning development](/services/ai-services/machine-learning) for how predictive models are built and maintained.

### Generative AI
Generative AI produces new content. It is useful for first drafts and variations, provided there is human review for accuracy, brand consistency and rights to the material produced.

### AI agents and workflow automation
Workflow automation follows a path you design, using AI only at the steps that need interpretation. Agents go further, choosing the next step and calling tools. For most operational processes, a well-designed workflow is easier to test and govern. [AI automation](/services/ai-services/ai-automation) covers that pattern; [AI agent development](/services/ai-services/ai-agent-development) is better suited to work where the path genuinely varies from case to case. For an overview of the full range, see our [AI services](/services/ai-services).`;

const S_POC_TO_PROD = `This is the stage where most AI implementation effort is underestimated. A proof of concept might be a notebook, a script and a simple interface. A production system is software that many people depend on, every day, under conditions nobody fully controls. Scaling AI from pilot to production usually means rebuilding much of what surrounded the model, even if the core approach stays the same.

### Production-ready architecture
A production AI system separates its concerns: data ingestion, retrieval or feature preparation, the model layer, business rules, the user interface and operational tooling. This makes it possible to change one part, such as swapping to a newer model, without rewriting everything else. Prompts, datasets and model versions should be version-controlled alongside the code.

### Scalable infrastructure
Pilots rarely face real concurrency. Production systems need to handle peaks, queue long-running jobs, cache repeat requests where appropriate and scale on cloud infrastructure without unpredictable cost. Hosting choices should reflect data residency and security requirements as well as performance.

### API integrations
The solution should connect to existing systems through supported APIs rather than screen-scraping or manual exports. That includes handling rate limits, authentication tokens, retries and changes to third-party APIs over time.

### CRM and ERP integration
Most business value comes from AI acting inside core systems: updating a CRM record, creating a draft in the ERP, attaching a summary to a case. These integrations need careful mapping of data fields, clear rules about what the AI may write, and a record of what it changed.

### Data pipelines
Production AI depends on data that arrives reliably, in the right format, at the right time. Pipelines should clean, de-duplicate and validate data, keep indexes or features up to date, and alert someone when a source fails or changes shape.

### Authentication and access control
Users should only see outputs based on information they are entitled to see. In a knowledge assistant, for example, search results must respect the same permissions as the underlying document store. Single sign-on, role-based access and secure handling of API keys are baseline requirements.

### Error handling and fallback mechanisms
Models time out, providers have outages and inputs arrive malformed. A production system needs defined behaviour for each case: retry, fall back to a simpler method, pass the task to a person or tell the user clearly that an answer is not available. Silent failure is the worst outcome.

### Performance and reliability testing
Before launch, test the system with realistic volumes and representative data. Measure response times, error rates and cost per request, and run the evaluation set of real cases so that quality is known rather than assumed.

### Human oversight where appropriate
Decide which outputs can be used directly, which need review and which actions must always be approved by a person. Oversight should be designed into the workflow, with clear screens for checking and correcting results, rather than added as an afterthought.

> A proof of concept shows that something can work. A production system shows that it keeps working, safely, at scale, inside the business's own systems, and that someone is responsible when it does not.

### Where professional development support helps
Internal teams can often run a good proof of concept. The move to production is where specialist engineering experience pays off: architecture that can be maintained, integrations that do not break, security that satisfies review, and monitoring that catches problems early. Experienced [AI development services](${AI_DEV}) bring those disciplines together, helping a business turn a promising pilot into a maintainable, scalable solution rather than starting again from scratch. The aim is not to replace the knowledge your team gained during the pilot, but to put it on a foundation that will last.`;

const S_SECURITY = `Responsible AI implementation is mostly good engineering and good governance applied consistently. The points below are general best practice; they are not legal advice, and organisations should take specialist advice on their own obligations.

### Data protection considerations
Where personal data is involved, UK data protection law applies to AI systems as it does to any other processing. Map what personal data the system uses, why, where it is processed and how long it is kept. A data protection impact assessment is often appropriate for new AI uses involving personal data. The [Information Commissioner's Office](https://ico.org.uk/) publishes guidance on AI and data protection that is worth reading early.

### Access permissions
Apply the principle of least privilege to people and to the AI itself. An assistant should not be able to read documents its user cannot, and an automated process should only have the system permissions its task requires.

### Sensitive business information
Check the terms of any external model provider: whether inputs are retained, whether they may be used for training and where processing takes place. For highly sensitive material, private hosting or redaction before processing may be appropriate.

### Model output validation
Treat model outputs as untrusted until checked. Validate structured outputs against expected formats, check extracted values against source systems where possible, and constrain what actions an output can trigger.

### Human review
Keep a person in the loop for decisions with significant effects on customers, employees or finances, and make it easy for reviewers to see the evidence behind an output.

### Monitoring and auditability
Log inputs, outputs, sources used, model versions and actions taken, with retention suited to your obligations. Good records make it possible to investigate a complaint, explain a decision and improve the system.`;

const S_MEASURE = `Success should be measured against the baseline and criteria agreed at the start. No single metric tells the whole story, so most teams track a small set across efficiency, quality, adoption and cost.

- **Time saved.** Compare the time taken per task or case before and after, including the time people spend checking AI outputs.
- **Process efficiency.** Track throughput, queue lengths, turnaround times and the share of cases handled without manual rework.
- **Response quality.** Score outputs against a fixed evaluation set of real cases, and sample live outputs for review on a regular schedule.
- **Error reduction.** Count errors caught downstream, corrections made by reviewers and complaints linked to the process.
- **Adoption by employees.** Measure active users, how often outputs are accepted or edited, and qualitative feedback. Low adoption is often the earliest warning that something is wrong.
- **Operational costs.** Include model usage, hosting, monitoring, support and the staff time needed to maintain the system, not just development cost.
- **Return on investment.** Combine the measures above into a business case reviewed periodically. Results vary widely between organisations and processes, so treat any projection as an estimate to be tested, not a promise.

If you want a structured starting point, our free [AI readiness assessment](/resources/free-tools/ai-readiness-assessment) helps identify gaps in data, process and governance before you commit to a build.`;

const S_MISTAKES = `### Choosing technology before defining the problem
Starting with a tool and looking for a use leads to solutions nobody asked for. Start with the operational problem and its measurable outcome.

### Ignoring data quality
Poor, inconsistent or out-of-date data produces poor results, however capable the model. Budget time for understanding and preparing data; it is rarely wasted.

### Skipping user testing
The people who will use the system know the edge cases. Involve them early, watch them use the prototype and act on what they find.

### Neglecting integrations
An AI tool that sits outside existing systems creates extra work. Plan integrations from the start, not as a later phase that may never be funded.

### Underestimating ongoing costs
Model usage, hosting, monitoring, retraining, support and provider changes all continue after launch. Include them in the business case from the beginning.

### Deploying without monitoring
AI quality can drift as data, user behaviour and models change. Without monitoring, problems are discovered by customers or auditors rather than by the team.

### Removing necessary human oversight
Removing review to save time can be a false economy if errors become expensive or damage trust. Reduce oversight gradually, based on evidence of consistent quality, and keep it where the stakes are high.`;

const S_CUSTOM = `Off-the-shelf AI tools are often the right first step. Writing assistants, meeting summarisers and AI features inside existing software can deliver value quickly at low cost. They become insufficient when the requirement is specific to how your business works.

A business may need custom AI development when it requires:

- **Custom AI applications** that model its own workflow, terminology and decision rules.
- **AI-powered internal platforms** that bring several capabilities together behind one secure interface for staff.
- **Business-specific integrations** where AI must read from and write to its CRM, ERP, case-management or line-of-business systems.
- **RAG-based knowledge systems** that answer questions from internal documents while respecting existing permissions.
- **AI-enabled workflows** that combine rules, models and human approval steps across a process.
- **Scalable enterprise AI solutions** with requirements for hosting location, audit trails, availability and cost control that general tools cannot meet.

Other signals include volumes high enough that per-user licensing becomes uneconomic, accuracy requirements that general tools cannot reach on your real cases, and data that should not leave your environment.

Custom development is a larger commitment, so it should follow a clear business case and a successful proof of concept. Specialist [AI software development services](${AI_DEV}) can help assess whether a custom build is justified, design an architecture that fits existing systems and support the solution after launch. A good partner will also tell you when an existing product is the better choice.`;

const S_ROADMAP = `A phased roadmap keeps investment proportionate to evidence. Each phase has a clear output and a decision point.

### Phase 1: Identify and prioritise the business problem
List candidate processes, estimate the value of improving each, and choose one or two with clear owners, measurable outcomes and manageable risk. Output: a problem statement, baseline and success criteria.

### Phase 2: Assess data and technical readiness
Review data availability and quality, system integration options, security requirements and hosting constraints. Output: a readiness assessment and a recommended technical approach.

### Phase 3: Build and test a proof of concept
Test the core approach on real data against the agreed criteria, within a fixed time and budget. Output: evaluation results and a go, change or stop decision.

### Phase 4: Validate with real users
Develop a prototype with the key integration and put it in front of the people who will use it. Output: user feedback, refined requirements and an updated business case.

### Phase 5: Prepare production architecture
Design and build the production system: architecture, integrations, security, data pipelines, monitoring, error handling and support arrangements. Output: a tested system ready for staged release.

### Phase 6: Deploy, monitor and improve
Release to a limited group, then widen access as quality is confirmed. Monitor performance, cost and adoption, and plan regular improvement cycles. Output: a live service with an owner, measures and a roadmap.`;

const S_FINAL = `Successful AI implementation is less about the model than about everything around it. Businesses that get value from AI tend to start with a real operational problem, measure the baseline, choose technology that suits the task, test honestly on real data, and invest in the engineering that makes a system dependable: integration, security, monitoring and support.

A pilot that stalls is not wasted. It usually contains the most valuable lessons about data, users and requirements. The next step is to turn those lessons into a plan for a system the business can rely on, owned by people who are accountable for its results and improved over time as needs change.

If you have a promising pilot, or a process you believe AI could improve, it is worth reviewing what a production-ready version would involve before committing further budget.`;

export const AI_PILOT_TO_PRODUCTION_ARTICLE: BlogArticleRecord = {
  slug: SLUG,
  title: "From AI Pilot to Production: How UK Businesses Build AI That Works",
  seoTitle: "AI Implementation for Business: From Pilot to Production",
  // Brandless absolute title: with the " | ClickMasters" suffix it would exceed 60 characters.
  absoluteTitle: true,
  excerpt:
    "Discover how UK businesses can move from AI pilots to production with a practical AI implementation strategy covering development, integration, security and scalability.",
  metaDescription:
    "How UK businesses can move from AI pilot to production with a practical AI implementation strategy covering development, integration, security and scale.",
  categoryId: "ai-trends",
  typeLabel: "Analysis",
  published: "2026-12-10",
  image: {
    src: `${IMG}/from-ai-pilot-to-production-data-centre.webp`,
    alt: "Rows of server racks with network cables and status lights in a dark data centre",
    caption: "A production AI system runs on dependable infrastructure, with integration, security and monitoring around the model.",
    credit: "Unsplash License (images.unsplash.com/photo-1558494949-ef010cbdcc31)",
  },
  intro: INTRO,
  summary: [
    "Most AI pilots stall for organisational and engineering reasons, not because the model fails.",
    "Start with a measurable operational problem and agree success criteria before any development.",
    "Choose the technology to fit the task: LLMs, RAG, machine learning, generative AI or workflow automation.",
    "Production needs proper architecture, integrations, access control, fallbacks, testing and monitoring.",
    "Measure results against a baseline and include ongoing running costs in the business case.",
  ],
  mobileToc: true,
  sections: [
    { id: "why-ai-pilots-fail", toc: "Why pilots stall", title: "Why AI Pilots Often Fail to Reach Production", md: S_WHY_FAIL },
    { id: "start-with-the-problem", toc: "Start with the problem", title: "Start with a Clear Business Problem, Not Just AI Technology", md: S_PROBLEM },
    { id: "ai-implementation-strategy", toc: "Implementation strategy", title: "Build a Practical AI Implementation Strategy", md: S_STRATEGY },
    { id: "choose-the-right-ai-technology", toc: "Choosing the technology", title: "Choose the Right AI Technology for Your Business", md: S_TECH },
    { id: "proof-of-concept-to-production", toc: "Proof of concept to production", title: "Moving from AI Proof of Concept to Production", md: S_POC_TO_PROD },
    { id: "security-privacy-responsible-ai", toc: "Security and responsible AI", title: "Data Security, Privacy and Responsible AI Implementation", md: S_SECURITY },
    { id: "measuring-success", toc: "Measuring success", title: "How to Measure the Success of AI Implementation", md: S_MEASURE },
    { id: "common-mistakes", toc: "Common mistakes", title: "Common AI Implementation Mistakes Businesses Should Avoid", md: S_MISTAKES },
    { id: "custom-ai-development", toc: "When to go custom", title: "When Should a Business Consider Custom AI Development?", md: S_CUSTOM },
    { id: "roadmap", toc: "A practical roadmap", title: "A Practical Roadmap for UK Businesses", md: S_ROADMAP },
    { id: "final-thoughts", toc: "Final thoughts", title: "Final Thoughts", md: S_FINAL },
  ],
  faqs: [
    { q: "What does AI implementation mean for a business?", a: ["AI implementation is the process of taking an AI capability from an idea to a system that people use in daily work. It covers defining the problem, preparing data, choosing the technology, building and testing the solution, integrating it with existing systems, deploying it securely and monitoring it after launch."] },
    { q: "How long does business AI implementation take?", a: ["It depends on scope, complexity, data readiness, the number of integrations and how quickly decisions can be made. A focused proof of concept can usually be completed much sooner than a production system. A realistic timeline should follow a discovery and assessment phase rather than precede it."] },
    { q: "How do businesses move from an AI pilot to production?", a: ["By confirming that the pilot met agreed success criteria on real data, validating it with real users, then building the production foundations around it: architecture, integrations, access control, data pipelines, error handling, testing, monitoring and clear ownership. Release is usually staged, starting with a small group."] },
    { q: "What is the difference between an AI proof of concept and a production system?", a: ["A proof of concept tests whether an approach can work, typically on limited data with minimal engineering. A production system must work reliably at real volumes, integrate with business systems, protect data, handle failures, be monitored and supported, and have an accountable owner."] },
    { q: "How much does AI implementation cost for a UK business?", a: ["There is no reliable single figure. Cost depends on requirements, complexity, data preparation, integrations, security needs, hosting and the level of support after launch. Running costs, such as model usage, hosting and maintenance, should be estimated alongside the build cost. A credible estimate follows discovery."] },
    { q: "Can AI integrate with existing CRM and ERP systems?", a: ["Usually, yes, where those systems provide APIs or other supported integration methods. The capabilities and licensing of your existing systems set the limits, so integration options should be confirmed early, during the data and system assessment."] },
    { q: "Does a business need custom AI development?", a: ["Not always. Off-the-shelf AI tools suit many general tasks. Custom development becomes worthwhile when the AI must use your own data, act inside your systems, meet specific accuracy, security or hosting requirements, or operate at volumes where general tools become uneconomic."] },
    { q: "How can businesses measure the success of AI implementation?", a: ["Agree a baseline and success criteria before development, then track time saved, process efficiency, output quality, error rates, employee adoption and operational costs. Review these together in a business case, rather than relying on a single headline metric."] },
  ],
  download: AI_PILOT_TO_PRODUCTION_PDF,
  cta: {
    text: "If you have a promising AI pilot, or a process you think AI could improve, tell us where you are today. We will give you an honest view of what a production-ready version would involve, including when a simpler approach is better.",
    link: { anchor: "how our AI development services work", href: AI_DEV },
  },
  relatedServices: [
    { label: "AI development services", href: AI_DEV, text: "Production-ready AI systems: architecture, integration, testing, deployment and support." },
    { label: "RAG development", href: "/services/ai-services/rag-development", text: "Knowledge assistants grounded in your own documents, with permissions and sources." },
    { label: "AI automation", href: "/services/ai-services/ai-automation", text: "Workflows that combine rules, AI and human approval across business processes." },
  ],
  relatedGuides: [
    { label: "How to prepare your business for AI adoption", href: "/resources/guides/how-to-prepare-for-ai-adoption" },
    { label: "How to build a RAG application", href: "/resources/guides/how-to-build-a-rag-application" },
  ],
};
