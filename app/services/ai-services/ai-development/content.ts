/*
 * /services/ai-services/ai-development content, from "ClickMasters Services SEO Pack"
 * (24 Nov 2026). This was the /services page until /services became the hub
 * for all services. Edit copy here; ./page.jsx only renders it.
 *
 * Items the pack marks "needs human verification before publishing" are
 * flagged with VERIFY comments. Inline links use [anchor](/path) syntax.
 */

import { AI_READINESS_ASSESSMENT, AI_ROI_CALCULATOR, INDUSTRY_PAGES } from "../../../lib/internal-links";

export const PATH = "/services/ai-services/ai-development";

/*
 * Keyword ownership (AI Development page SEO audit, 9 Dec 2026, ai-development-page-seo-2026/):
 *   this page   → "AI development services" (primary), AI development company,
 *                 AI software development, enterprise AI development, AI application
 *                 development, AI development lifecycle, deployment and support.
 *   /services/ai-services → broad "AI services" / "artificial intelligence services" (parent pillar).
 *   /services/ai-services/custom-ai-development → "custom AI development" / bespoke AI. This page
 *                 links to it for that phrase rather than competing for it in the title or H1.
 */
export const SEO = {
  // Rendered as "AI Development Services UK | AI & ML Development | ClickMasters" (62 chars).
  // Step 4 SEO task (Dec 2026): "AI & ML development" replaces "Enterprise AI".
  title: "AI Development Services UK | AI, LLM & ML",
  // 151 characters.
  description:
    "AI development services for UK businesses: AI applications, LLMs, RAG and machine learning, built on your data and integrated with the systems you run.",
  ogTitle: "AI Development Services UK | ClickMasters",
  ogDescription:
    "From discovery and data preparation to model development, integration, deployment and monitoring: AI software built for UK businesses and run in production.",
};

export const SCHEMA_SERVICE = {
  name: "AI Development Services",
  alternateName: "AI software development",
  serviceType: ["Artificial intelligence software development", "Enterprise AI development", "AI application development"],
  description:
    "Design, development, integration, deployment and monitoring of AI systems for businesses, including LLM fine-tuning, retrieval-augmented generation, AI agents, machine learning, computer vision and intelligent process automation.",
  catalogName: "AI development services",
  // The AI Services pillar (parent page): Service.isRelatedTo.
  relatedServicePath: "/services/ai-services",
};

/** Downloadable overview, built from this file by `npm run ai-development:pdf`. */
export const OVERVIEW_PDF = {
  href: "/assets/Services/ai-development/clickmasters-ai-development-services.pdf",
  fileName: "ClickMasters-AI-Development-Services.pdf",
  label: "Download the AI development overview (PDF)",
  title: "Take the AI Development Overview With You",
  text: "The services, lifecycle, architecture, security practices and engagement levels on this page in one PDF, ready to share with your team or board before a discovery call.",
};

export type ServiceSection = {
  id: string;
  /** Slug of this capability's own page in app/config/services-catalog.ts. */
  page: string;
  icon: string;
  title: string;
  intro: string;
  /**
   * Show only the intro and the "Learn more" link (no detail grid). Used where a child
   * page owns the topic in full, e.g. custom AI development (audit 16 Dec 2026).
   */
  summaryOnly?: boolean;
  problems?: string;
  /** "Practical applications" or, for consulting, "Deliverables". */
  listLabel?: string;
  list?: string[];
  howLabel?: string;
  how?: string;
  techLabel?: string;
  tech?: string[];
  /** May contain [anchor](/path) links. */
  note?: string;
  diagram?: "rag";
  extra?: { label: string; text: string }[];
};

export const HERO = {
  eyebrow: "AI Development Services UK",
  // Rendered as h1 + " " + h1Accent (65 chars).
  h1: "AI Development Services for UK Businesses",
  h1Accent: "Moving Beyond the Pilot",
  lead:
    "ClickMasters is an AI development company providing artificial intelligence (AI) development services to UK businesses that are ready to move an idea beyond the pilot stage. We design, build and integrate custom AI systems: fine-tuned language models, retrieval-augmented generation (RAG), machine learning, computer vision and intelligent automation. We connect them to the CRM, ERP and data platforms you already run, and deploy them on cloud infrastructure you control.",
  audience:
    "Built for founders, CTOs, operations leaders and enterprise teams who have a defined business problem and data to work with, and who need an AI system that runs reliably in production rather than a proof of concept.",
  // VERIFY: timelines come from the live site FAQs. "8 sectors" matches the
  // eight industry pages and the INDUSTRIES cards below.
  stats: [
    { value: "6–8 weeks", label: "Typical MVP pilot" },
    { value: "AWS · Azure · GCP", label: "Cloud deployment" },
    { value: "ERP & CRM", label: "Native integrations" },
    { value: "8 sectors", label: "Industries covered" },
  ],
};

export const COVER = {
  paragraphs: [
    "Most organisations do not struggle to find an AI idea. They struggle to turn it into a system that staff trust and use every day. The usual blockers are familiar: data spread across disconnected systems, generic chatbots that cannot see internal knowledge, models that test well but drift once real data arrives, and security questions nobody answered before the pilot began.",
    "Our AI development services cover the full lifecycle of AI software development. We assess whether AI is the right tool for the problem, prepare the data, select or train the model, build the software around it, integrate it with your existing platforms and monitor it after launch. Part of discovery is checking whether an existing product would solve the problem at lower cost, so the custom work goes where it adds value.",
  ],
  outcomes: [
    { icon: "timer", title: "Less manual handling", text: "Documents, data entry and reconciliation handled by models, with exceptions routed to people." },
    { icon: "answers", title: "Faster answers", text: "Staff and customers get grounded answers from your own knowledge, with sources." },
    { icon: "warning", title: "Earlier warning", text: "Forecasts flag risk, churn and demand changes before they reach the P&L." },
    { icon: "control", title: "Models you control", text: "Versioned, monitored and retrainable, running in infrastructure you own." },
  ],
  /** Rich text: links this child page back to the AI Services pillar. */
  parent:
    "AI development is the delivery side of our wider [AI services for UK businesses](/services/ai-services): this page explains how we build, integrate and run AI software, while the pillar compares every AI approach and helps you choose where to start.",
};

/** "When do you need custom AI development?" Rich strings use [anchor](/path). */
export const WHEN_TO_BUILD = {
  title: "When Does a Business Need Its Own AI System?",
  intro:
    "A ready-made AI tool is often the right first step, and we will say so when it is. Building your own AI software becomes worthwhile when one or more of the following is true.",
  signals: [
    { title: "The answer depends on your own data", text: "The task needs internal documents, records or transaction history that a generic tool cannot see or should not be sent." },
    { title: "The AI has to act inside your systems", text: "Results must be written back to a CRM, ERP, help desk or case-management system, with your permissions and audit trail." },
    { title: "Generic output is not good enough", text: "Off-the-shelf tools miss sector terminology, return inconsistent formats or cannot reach the accuracy the process needs on your real cases." },
    { title: "Data must stay in your environment", text: "Regulatory, contractual or client commitments mean models have to run in your own cloud account or a private network." },
    { title: "AI is part of your product", text: "The capability is something your customers use, so you need control over behaviour, cost per request and the roadmap." },
    { title: "Volumes make per-seat tools uneconomic", text: "At high volume, a purpose-built pipeline with the right-sized model can cost less to run than licensing a general tool for every user." },
  ],
  notYetTitle: "When it is probably too early",
  notYet: [
    "The task is general productivity, such as drafting emails or meeting notes, which existing assistants already handle well.",
    "There is no measurable outcome yet, so nobody could say whether the AI is working.",
    "The data the AI would need is not collected, not accessible or not yet trusted by the people who use it.",
  ],
  outro:
    "If you already know the product you want, see our [bespoke AI product development](/services/ai-services/custom-ai-development) service. If you are still deciding whether AI fits at all, [AI consultancy](/services/ai-services/ai-consulting-strategy) scores your use cases before any build. For the trade-offs in more detail, read our comparison of [custom AI software and off-the-shelf AI tools](/resources/blog/custom-ai-software-vs-off-the-shelf-ai-tools).",
};

export const SERVICES_INTRO =
  "Each service below can be delivered on its own or as part of a larger system. Most production projects combine two or three, for example RAG with an AI agent, or machine learning with process automation.";

const P = "Practical applications";
const H = "How we build it";
const T = "Technologies";

export const SERVICES: ServiceSection[] = [
  {
    id: "custom-ai-development",
    page: "custom-ai-development",
    icon: "custom",
    title: "Custom AI Development",
    // Audit 16 Dec 2026: summary only; the custom AI development page owns this topic in full.
    summaryOnly: true,
    intro: "Bespoke AI software built around your own process and data, with the model, the application and the interface your team uses delivered as one product. Scope, examples and how we build it are on the dedicated page.",
  },
  {
    id: "llm-development-fine-tuning",
    page: "llm-development-fine-tuning",
    icon: "llm",
    title: "Large Language Model (LLM) Development and Fine-Tuning",
    intro: "Fine-tuning adapts a pretrained large language model to your terminology, tone, output formats and tasks by training it further on curated examples. Parameter-efficient methods such as LoRA update a small fraction of the model's weights, which keeps training cost far below full retraining.",
    problems: "General-purpose models that misread sector terms, ignore house style, return inconsistent structured output, or cost too much per request at high volume.",
    listLabel: P,
    list: [
      "Classification and extraction from contracts, claims and tickets",
      "Drafting in a consistent, regulated house style",
      "Reliable JSON output for downstream systems",
      "Smaller open-weight models hosted privately for sensitive workloads",
    ],
    howLabel: H,
    how: "We benchmark current models with prompting first. If fine-tuning is justified, we build a labelled training set and a separate held-out evaluation set, train, then compare the tuned model against the baseline on accuracy, latency and cost per request before it is versioned and deployed.",
    techLabel: T,
    tech: ["Hugging Face Transformers", "PyTorch", "Llama & Mistral open-weight models", "Commercial model APIs", "Weights & Biases", "MLflow"],
    note: "Fine-tuning shapes behaviour and format. It is not the best way to keep a model current with facts that change often. That is the job of retrieval-augmented generation, below.",
  },
  {
    id: "rag-development",
    page: "rag-development",
    icon: "rag",
    title: "Retrieval-Augmented Generation (RAG) Development",
    intro: "RAG connects a language model to your own documents at the moment a question is asked. Documents are split into passages, converted into embeddings and stored in a vector index. For each question, the most relevant passages are retrieved and passed to the model, which answers from them and cites its sources.",
    problems: "Staff searching across SharePoint, PDFs, wikis and ticket history; chatbots that invent answers; knowledge that changes too often to retrain a model.",
    listLabel: P,
    list: [
      "Internal assistants for policy, HR and IT questions",
      "Support answers grounded in product documentation",
      "Analysts querying research, reports and filings",
      "Bid teams reusing approved past proposal content",
    ],
    howLabel: H,
    how: "Source audit and permission mapping, ingestion and chunking, embedding and hybrid keyword-plus-vector search, re-ranking, answer generation with citations, then evaluation against a question set for retrieval precision and answer faithfulness. Retrieval respects user permissions, so people only see content they are already allowed to access.",
    techLabel: T,
    tech: ["LangChain", "Embedding models", "PostgreSQL + pgvector", "Elasticsearch", "Cloud model endpoints"],
    diagram: "rag",
  },
  {
    id: "generative-ai-development",
    page: "generative-ai-development",
    icon: "genai",
    title: "Generative AI Development",
    intro: "Generative AI systems produce new content, such as text, images, transcripts and summaries, from instructions and context. The engineering challenge is consistency: getting output that meets your standards every time, not just in a trial run.",
    problems: "High-volume writing and documentation that follows predictable patterns, slow first drafts, and manual transcription of calls and meetings.",
    listLabel: P,
    list: [
      "Product descriptions and catalogue content for e-commerce",
      "Report and summary drafting from structured data",
      "Call and meeting transcription with summaries",
      "Image generation and variation for marketing workflows",
      "Learning content and assessment generation",
    ],
    howLabel: H,
    how: "We agree output standards and review rules first, then build prompt templates, retrieval of approved source material and automated checks. Wherever content is published or customer-facing, a human approval step stays in the workflow.",
    techLabel: T,
    tech: ["Commercial LLM APIs", "Open-weight LLMs", "Whisper (speech-to-text)", "Stable Diffusion", "LangChain"],
  },
  {
    // VERIFY: confirm tool-using agent capability before publishing (pack note).
    id: "ai-agent-development",
    page: "ai-agent-development",
    icon: "agent",
    title: "AI Agent and Assistant Development",
    intro: "An AI agent uses a language model to plan steps and call tools, such as APIs, databases, search and internal systems, to complete a task. A chatbot answers a message; an agent can look up a customer, check an order, draft a reply and raise a ticket.",
    problems: "Multi-step tasks that span several systems and currently need a person to copy information between screens.",
    listLabel: P,
    list: [
      "Support assistants that resolve routine requests and hand off exceptions",
      "Operations agents that triage, enrich and route work",
      "Dispatch and routing decision support",
      "Learning copilots for students and staff",
    ],
    howLabel: H,
    how: "We start with a narrow task and a defined set of tools. Every tool has permission limits, high-impact actions require human approval, and every step is logged for audit. Agents are tested against scripted scenarios for task success before their scope is widened.",
    techLabel: T,
    tech: ["LangChain", "Model tool-calling APIs", "Your REST and GraphQL APIs", "Audit logging"],
    note: "Agents are less predictable than fixed workflows. We recommend them where the flexibility is worth that trade-off, and a simple automation where it is not. For customer-facing conversational assistants, our guide to [customer support chatbots](/resources/blog/ai-chatbots-for-customer-support) explains where a chatbot fits, and our illustrative [case study on chatbots and agents in support workflows](/resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows) shows how the two share the work.",
  },
  {
    id: "machine-learning-development",
    page: "machine-learning",
    icon: "ml",
    title: "Machine Learning Development",
    intro: "Machine learning models learn patterns from historical, structured data to classify, cluster, recommend or detect anomalies. They suit problems where you have records of past outcomes and want consistent decisions at scale, and they are the core of our AI and machine learning development services for structured data.",
    problems: "Decisions based on rules of thumb, customer segments built by hand, and recommendations that ignore actual behaviour.",
    listLabel: P,
    list: [
      "Customer segmentation and clustering",
      "Recommendation engines for products and content",
      "Anomaly detection in transactions or sensor data",
      "Lead and propensity scoring",
    ],
    howLabel: H,
    how: "Feature engineering from your warehouse or operational data, then a comparison of simple baselines against more complex models. We choose the simplest model that meets the target, and package training and deployment so results are reproducible.",
    techLabel: T,
    tech: ["scikit-learn", "PyTorch", "TensorFlow / Keras", "MLflow", "Kubeflow", "AWS SageMaker"],
  },
  {
    id: "nlp-development",
    page: "nlp-development",
    icon: "nlp",
    title: "Natural Language Processing (NLP)",
    intro: "NLP pipelines let software read and organise large volumes of written language: classifying it, extracting entities, measuring sentiment, redacting personal data and powering semantic search.",
    problems: "Emails, reviews, tickets, case notes and records arriving faster than anyone can read them, so important signals are missed.",
    listLabel: P,
    list: [
      "Routing inbound emails and tickets to the right team",
      "Extracting names, dates, amounts and clauses from documents",
      "Theme and sentiment analysis on reviews and surveys",
      "Redacting personal data before records are shared or analysed",
    ],
    howLabel: H,
    how: "We test task-specific models and LLM-based approaches on a sample of your text, then choose on measured accuracy, cost and latency. High-volume pipelines often use a compact model for the bulk of the work and an LLM for the hard cases.",
    techLabel: T,
    tech: ["Hugging Face", "Named-entity recognition models", "Embedding models", "Elasticsearch"],
  },
  {
    id: "computer-vision-development",
    page: "computer-vision-development",
    icon: "vision",
    title: "Computer Vision Development",
    intro: "Computer vision models interpret images and video: detecting objects, classifying images, reading documents and layouts, and inspecting products for defects.",
    problems: "Manual visual inspection, scanned documents keyed in by hand, and checks that vary between shifts and sites.",
    listLabel: P,
    list: [
      "Quality-control inspection on production lines",
      "Document and layout scanning",
      "Image categorisation for product catalogues",
      "Multispectral crop health monitoring",
      "Decision support for medical imaging review",
    ],
    howLabel: H,
    how: "Image collection and labelling, fine-tuning of pretrained detection or classification models, then testing on images from the real environment, with its lighting, angles and camera quality. Models run in the cloud or at the edge, depending on latency and connectivity.",
    techLabel: T,
    tech: ["PyTorch", "TensorFlow", "Hugging Face vision models", "Docker"],
    note: "Facial recognition uses biometric data, which is special category data under UK GDPR, and clinical imaging tools may be regulated as medical devices by the MHRA. We plan these projects with your data protection and regulatory leads from day one.",
  },
  {
    id: "predictive-analytics",
    page: "predictive-analytics",
    icon: "predict",
    title: "Predictive Analytics",
    intro: "Predictive analytics applies statistical and machine learning models to estimate what is likely to happen next, such as which customers may leave, where demand will rise, or which transactions carry risk, and feeds that estimate into a decision.",
    problems: "Reactive planning, stock-outs and overstock, and churn or risk noticed only after the revenue is lost.",
    listLabel: P,
    list: [
      "Churn prediction and retention targeting",
      "Risk and fraud scoring",
      "Dynamic pricing support",
      "Inventory and seasonal demand forecasts",
      "Energy consumption and peak-load forecasting",
    ],
    howLabel: H,
    how: "We start from the decision the forecast feeds, backtest on past periods, and report ranges and confidence rather than single numbers. Forecasts are delivered into dashboards or directly into your ERP or CRM, with scheduled retraining as patterns shift.",
    techLabel: T,
    tech: ["scikit-learn", "Time-series models", "PostgreSQL", "MLflow", "Grafana"],
  },
  {
    id: "intelligent-process-automation",
    page: "ai-automation",
    icon: "automation",
    title: "Intelligent Process Automation",
    intro: "Intelligent process automation, the focus of our AI automation development services, combines rule-based robotic process automation (RPA) with AI for the steps that need judgement, such as reading a document, classifying a request or spotting an exception.",
    problems: "Repetitive back-office work, including document intake, re-keying data between systems and reconciling transactions, that ties up skilled staff.",
    listLabel: P,
    list: [
      "Invoice, claims and form ingestion",
      "Transaction and ledger reconciliation",
      "Onboarding document checks",
      "Records processing for compliance teams",
    ],
    howLabel: H,
    how: "We map the current process and measure volumes and error points, automate the stable steps, use AI for unstructured inputs, and route exceptions to people with the context they need. Throughput and exception rates are visible on a dashboard.",
    techLabel: "Integrations",
    tech: ["Salesforce", "SAP ERP", "ServiceNow", "HubSpot", "Microsoft Dynamics", "Oracle Cloud", "Jira"],
  },
  {
    id: "ai-consulting-strategy",
    page: "ai-consulting-strategy",
    icon: "consulting",
    title: "AI Consulting and Strategy",
    intro: "AI consulting and strategy development decides where AI fits in your organisation, what it should cost and how to deliver it safely, before significant build budget is committed.",
    problems: "Scattered pilots with no route to production, unclear return on investment, and pressure from the board to \"do something with AI\" without a plan.",
    listLabel: "Deliverables",
    list: [
      "Use-case inventory scored on value and feasibility",
      "Data readiness assessment",
      "Architecture discovery and build-or-buy recommendation",
      "ROI mapping and phased roadmap",
      "Audit of existing ML pipelines",
    ],
    howLabel: "Format",
    how: "Workshops with business and technical stakeholders, followed by a written assessment and roadmap your team can act on with or without us.",
    techLabel: "",
    tech: [],
    extra: [
      { label: "Who it suits", text: "Organisations at the start of their AI programme, and teams with a stalled pilot that need an independent technical view." },
      { label: "Before you book", text: `Get a first estimate of value with our [AI ROI calculator](${AI_ROI_CALCULATOR}) and check where you stand with the [AI readiness assessment](${AI_READINESS_ASSESSMENT}).` },
    ],
  },
];

/**
 * "AI and ML Development Services" section (Step 4 SEO task, Dec 2026), shown after the
 * last service card and before the technique comparison. `page` is the slug of a live
 * /services/ai-services/<page> route; the "Read more" link uses it.
 * VERIFY: "delivered by one team: the same engineers handle the data pipeline, the model,
 * the application and the integrations" describes how projects are actually staffed.
 */
export const AI_ML = {
  intro:
    "If you are unsure whether your problem calls for AI or for machine learning, the distinction matters less than it sounds: in most projects they are one piece of work. Artificial intelligence is the broad goal: software that performs tasks which normally need human judgement. Machine learning (ML) is the main way of getting there: models that learn patterns from data instead of following hand-written rules. Large language models, computer vision and forecasting models are all machine learning; what differs is the kind of data they learn from and how much of the model you build yourself.",
  headers: ["If your problem is…", "The usual approach", "Read more"],
  rows: [
    { problem: "Answering questions from your own documents", approach: "A language model with retrieval (RAG); no model training", anchor: "RAG development", page: "rag-development" },
    { problem: "Predicting a number or a category from past records", approach: "Custom machine learning on your structured data", anchor: "Machine learning development", page: "machine-learning" },
    { problem: "Reading emails, tickets or contracts at volume", approach: "NLP models or a language model, chosen by test results", anchor: "NLP development", page: "nlp-development" },
    { problem: "Checking images or video", approach: "Computer vision, fine-tuned on your own images", anchor: "Computer vision development", page: "computer-vision-development" },
    { problem: "Completing multi-step tasks across systems", approach: "An AI agent with scoped tools and approvals", anchor: "AI agent development", page: "ai-agent-development" },
    { problem: "Not yet clear which applies", approach: "A short assessment before any build", anchor: "AI consultancy", page: "ai-consulting-strategy" },
  ],
  outro:
    "Most AI development solutions we scope combine two of these, with conventional software around them. That is why our AI and machine learning services are delivered by one team: the same engineers handle the data pipeline, the model, the application and the integrations.",
};

export const COMPARISON = {
  intro:
    "The most common question in discovery is which technique a problem needs. This is how we compare them. Many production systems combine more than one.",
  headers: ["Approach", "Best when", "What you need", "Handles changing information", "Main trade-off"],
  rows: [
    ["Prompting a hosted model", "The task is general and volumes are modest", "Clear instructions and a few examples", "Yes, through the prompt", "Least control over behaviour; cost grows with volume"],
    ["Retrieval-augmented generation", "Answers must come from your own documents", "An organised document collection with access rules", "Yes, by re-indexing", "Answer quality depends on retrieval quality"],
    ["LLM fine-tuning", "You need consistent format, tone or domain behaviour", "Curated, labelled examples and an evaluation set", "No, it needs retraining", "Upfront data work and a retraining process"],
    ["Custom machine learning", "You are predicting or classifying from structured data", "Historical records with known outcomes", "Through scheduled retraining", "Needs data engineering and monitoring for drift"],
  ],
};

/**
 * AI software architecture and model selection. Describes how the page's own
 * services fit together; no new capability claims. Rich strings use [anchor](/path).
 */
export const ARCHITECTURE = {
  title: "AI Software Architecture: How a Production System Fits Together",
  intro:
    "A model is only one part of an AI application. Most of the engineering, and most of the risk, sits in the layers around it. We design each layer explicitly so the system can be tested, secured and changed without starting again.",
  layers: [
    { title: "Data and integration layer", text: "Connectors to your CRM, ERP, document stores and databases, with ingestion pipelines that clean, de-duplicate and version the data the AI depends on." },
    { title: "Knowledge and retrieval layer", text: "Embeddings, vector and keyword search and permission filters, so answers come from approved, current content. See [how we build RAG systems](/services/ai-services/rag-development)." },
    { title: "Model layer", text: "A hosted model, a privately hosted open-weight model, a [fine-tuned language model](/services/ai-services/llm-development-fine-tuning) or a [machine learning model trained on your data](/services/ai-services/machine-learning), chosen per task rather than per project." },
    { title: "Orchestration and application logic", text: "Prompts, business rules, tool calls and workflows. Where tasks span several systems this is where AI agents plan and act within set permissions; see [AI agent development](/services/ai-services/ai-agent-development)." },
    { title: "Interface and integration points", text: "The screens, APIs, chat surfaces or background jobs people actually use, designed so users can see sources and correct outputs." },
    { title: "Guardrails and evaluation", text: "Input and output checks, confidence thresholds, human approval steps and an evaluation set that every change is tested against." },
    { title: "Operations layer", text: "Logging, monitoring, cost tracking, versioning of prompts, data and models, and infrastructure defined as code." },
  ],
  selection: {
    title: "How We Select and Develop the Model",
    intro: "We benchmark candidate models on your data before recommending one. The criteria we compare:",
    criteria: [
      { title: "Accuracy on your evaluation set", text: "Measured on real questions and cases with known answers, not on public leaderboards." },
      { title: "Latency", text: "Response time at the volumes and concurrency the workflow needs." },
      { title: "Cost per request", text: "Model, hosting and retrieval cost at expected volume, including peaks." },
      { title: "Data handling and hosting", text: "Provider retention and training terms, UK or EU hosting needs, and whether private hosting is required." },
      { title: "Context and output needs", text: "How much material each request must include, and whether outputs must follow a strict structure." },
      { title: "Licence and longevity", text: "Licence terms for open-weight models and the provider's deprecation schedule for hosted ones." },
    ],
    outro:
      "We start with the simplest approach that could work, usually prompting or retrieval, and move to fine-tuning or custom training only when the evaluation results show it is needed. Generative use cases such as drafting and summarisation are covered in more depth on our [generative AI development](/services/ai-services/generative-ai-development) page, and our article on [choosing the right AI model for your business](/resources/blog/choose-the-right-ai-model-for-your-business) compares LLMs, RAG and machine learning in plain terms.",
  },
};

/** Deployment, monitoring, support, scalability and maintainability. */
export const OPERATE = {
  title: "AI Deployment, Monitoring and Ongoing Support",
  intro:
    "An AI system's inputs keep changing after launch: new documents, new customer behaviour, new model versions from providers. Planning for that is part of the build, not a separate project. Our article on [moving from AI pilot to production](/resources/blog/from-ai-pilot-to-production-ai-implementation-for-uk-businesses) explains why pilots stall and what production readiness involves.",
  stages: [
    { title: "Controlled release", text: "Shadow running against the current process or a staged roll-out to a small group first, with a tested rollback route." },
    { title: "Production monitoring", text: "Dashboards and alerts for accuracy, drift, latency, error rates, unusual outputs and running cost." },
    { title: "Retraining and re-indexing", text: "Scheduled or triggered updates as data changes, each one checked against the evaluation set before release." },
    { title: "Model lifecycle management", text: "New model versions are evaluated when providers release them, and migrations are planned before old versions are retired." },
    { title: "Support and handover", text: "Runbooks, architecture documentation and access for your team, with agreed ownership of code, data and trained models." },
  ],
  qualitiesTitle: "Built to Scale and to Maintain",
  qualities: [
    { title: "Scalability", text: "Stateless services, queues for long-running jobs, caching of repeat requests and autoscaling on AWS, Azure or Google Cloud." },
    { title: "Maintainability", text: "Prompts, datasets and models are versioned alongside the code, and evaluation runs in the deployment pipeline." },
    { title: "Cost control", text: "Right-sized models per task, usage limits and per-feature cost reporting, so running costs stay predictable." },
    { title: "Portability", text: "Model-agnostic interfaces, so a model can be replaced without rewriting the application around it." },
  ],
  outro:
    "Where the goal is automating a whole business process rather than adding AI to one step, see [AI automation services](/services/ai-services/ai-automation).",
};

/** Mid-page call to action (links to the working /contact enquiry form). */
export const MID_CTA = {
  title: "Get an AI Development Consultation",
  text: "Bring one process, the data behind it and the systems it touches. We will tell you whether AI fits, which approach we would test first and what a proof of concept would involve.",
  label: "Discuss your AI development project",
};

// VERIFY: confirm the company has worked in each listed sector (pack note).
// Cards match the eight /industries/* pages in app/config/navigation.ts, so
// every card links to a page that exists.
// TODO: Energy & Utilities and Public Sector were listed here before but have
// no industry page. Their use cases now live on /services/ai-services/predictive-analytics
// (consumption-spike and outage-risk forecasting) and /services/ai-services/nlp-development
// (records redaction and searchable case archives). Add /industries/energy and
// /industries/public-sector pages later if those sectors become a focus.
export const INDUSTRIES = [
  { icon: "health", title: "Healthcare & MedTech", href: INDUSTRY_PAGES.healthcare, text: "Clinical note summarisation, secure triage portals and imaging decision support.", considerations: ["UK GDPR health data", "NHS DTAC", "MHRA"] },
  { icon: "finance", title: "Finance & Fintech", href: INDUSTRY_PAGES.finance, text: "Ledger validation, risk models, fraud detection and automated audit preparation.", considerations: ["FCA Consumer Duty", "Model explainability"] },
  { icon: "retail", title: "E-Commerce", href: INDUSTRY_PAGES.ecommerce, text: "Recommendation engines, seasonal demand forecasts and catalogue content generation.", considerations: ["Consumer data consent", "Pricing transparency"] },
  { icon: "edtech", title: "EdTech & E-Learning", href: INDUSTRY_PAGES.edtech, text: "Learning copilots, assessment generation and syllabus building tools.", considerations: ["Children's data", "DfE generative AI guidance"] },
  { icon: "realestate", title: "Real Estate", href: INDUSTRY_PAGES.realEstate, text: "Lease and tenancy document extraction, listing description drafting and enquiry triage.", considerations: ["Tenant and buyer personal data", "Accurate listing information"] },
  { icon: "logistics", title: "Supply Chain & Logistics", href: INDUSTRY_PAGES.logistics, text: "Real-time fleet routing, dispatch decision support and load planning.", considerations: ["Real-time data latency", "Driver data"] },
  { icon: "saas", title: "Enterprise SaaS", href: INDUSTRY_PAGES.enterpriseSaas, text: "AI features inside multi-tenant products: in-app copilots, semantic search and usage insights.", considerations: ["Tenant data isolation", "Model cost per tenant"] },
  { icon: "manufacturing", title: "Smart Manufacturing", href: INDUSTRY_PAGES.manufacturing, text: "Predictive maintenance from equipment data, visual quality inspection and inventory updates.", considerations: ["Edge deployment", "OT network security"] },
];

export const PROCESS_INTRO =
  "Eight stages take a project from first conversation to a monitored production system. Smaller projects move through them faster; ClickMasters typically launches functional MVP pilots within 6–8 weeks, while full enterprise solutions take around 3–6 months.";

export const PROCESS = [
  { title: "Business Discovery", text: "Define the problem, the people affected, the decision the AI supports and how success will be measured.", deliverable: "Problem statement, success metrics, stakeholder map" },
  { title: "Technical Assessment", text: "Review data sources, quality, access, existing systems and security constraints.", deliverable: "Data readiness and integration report" },
  { title: "Strategy & Architecture", text: "Choose the approach (prompting, RAG, fine-tuning or ML), hosting and integration pattern.", deliverable: "Solution architecture, estimate and delivery plan" },
  { title: "Data Preparation", text: "Clean, label and structure data; build the evaluation set the model will be judged against.", deliverable: "Versioned datasets and evaluation benchmark" },
  { title: "Model Development", text: "Build and iterate on models and prompts, comparing each version against the baseline.", deliverable: "Working model with documented evaluation results" },
  { title: "Integration & Testing", text: "Connect to your systems, then test functionally, for security, for load and with real users.", deliverable: "Test reports and user acceptance sign-off" },
  { title: "Deployment", text: "Release to your cloud environment with infrastructure as code, rollback plans and access controls.", deliverable: "Production release and runbook" },
  { title: "Monitoring & Optimisation", text: "Track accuracy, drift, latency and cost; retrain and tune as data and models change.", deliverable: "Monitoring dashboards and optimisation reviews" },
];

// VERIFY: confirm every listed technology and model family is in active use.
export const STACK_INTRO =
  "Model releases move quickly, so we benchmark current model versions at the start of each project rather than committing in advance to a single provider.";

export const STACK = [
  { title: "Frameworks & libraries", items: ["Python", "PyTorch", "TensorFlow", "Keras", "scikit-learn", "Hugging Face", "LangChain"] },
  { title: "Language & foundation models", items: ["OpenAI GPT models", "Anthropic Claude", "Meta Llama", "Mistral", "Whisper", "Stable Diffusion"] },
  { title: "Data & retrieval", items: ["PostgreSQL", "pgvector", "Elasticsearch", "MongoDB", "Redis"] },
  { title: "MLOps", items: ["MLflow", "Kubeflow", "Weights & Biases", "AWS SageMaker", "GitHub Actions"] },
  { title: "Cloud & infrastructure", items: ["AWS", "Microsoft Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform"] },
  { title: "Monitoring & applications", items: ["Prometheus", "Grafana", "React", "Next.js", "Node.js", "Django"] },
];

export const SECURITY_INTRO =
  "AI systems touch sensitive data and make decisions people rely on. Security and governance are designed into the architecture from the first stage, not reviewed at the end.";

// VERIFY: confirm each practice is standard, incl. DPIA support and provider reviews.
export const SECURITY = [
  { icon: "lock", title: "Data protection", text: "Data is encrypted in transit and at rest, and we collect only what the use case needs. We work with your data protection officer and can supply the technical detail needed for a Data Protection Impact Assessment under UK GDPR." },
  { icon: "access", title: "Access control", text: "Role-based access, least-privilege service accounts and permission-aware retrieval, so an AI assistant is designed not to show a user content they could not open themselves." },
  { icon: "plug", title: "Secure integrations", text: "API credentials are held in a secrets manager, connections are scoped to the data each integration needs, and our engineering follows OWASP guidance, including the [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)." },
  { icon: "server", title: "Model provider data handling", text: "We review each model provider's retention and training terms. Where data must not leave your environment, we host open-weight models inside your own cloud account." },
  { icon: "pulse", title: "Model monitoring", text: "Production models are tracked for accuracy, drift, latency, cost and unusual outputs, with alerts and a defined process for rollback or retraining." },
  { icon: "cloud", title: "Infrastructure security", text: "Deployments run in isolated containers within a dedicated private cloud network (VPC) on AWS or Azure, defined as code so every environment is reviewable and repeatable." },
  { icon: "scales", title: "Responsible AI", text: "We test for bias on relevant groups, document model limitations, keep humans in the loop for consequential decisions and follow the [ICO's guidance on AI and data protection](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/)." },
  { icon: "shield", title: "Prompt injection defences", text: "RAG systems and agents treat retrieved content and user input as untrusted, with input filtering, tool permission limits and output checks." },
];

// No prices are published on the site (owner decision, audit D-09): every
// engagement is quoted after discovery.
export const PACKAGES = {
  intro: "Every project is quoted after discovery. These three engagement levels show what each one typically includes, so you can see where your project is likely to sit.",
  /** Shown on every tier in place of a price. */
  quoteLabel: "Quoted after discovery",
  quoteNote: "Fixed quote for the agreed scope",
  // One CTA for the whole section (one link per target per section).
  cta: "Discuss which engagement level fits your project",
  tiers: [
    { name: "Starter MVP", subtitle: "For rapid prototype validation", features: ["One custom model (fine-tuned where justified)", "Core API integrations", "Standard cloud deployment support", "Two weeks of post-launch QA monitoring"], highlighted: false },
    { name: "Professional", subtitle: "For scaling operational workloads", features: ["Multiple custom model architectures", "Full ERP and CRM integration", "Dedicated private VPC deployment", "Dedicated support specialist"], highlighted: true },
    { name: "Enterprise Core", subtitle: "For global operations", features: ["Isolated sandbox environments aligned to your compliance requirements", "High-availability, redundant deployments", "Priority support with agreed response times and monitoring"], highlighted: false },
  ],
};

export const WHY = [
  { icon: "stack", title: "AI and software under one roof", text: "Our AI development team also builds web, mobile, cloud and ERP/CRM systems, so AI product development happens inside a working product rather than as a separate prototype someone else has to integrate." },
  { icon: "shuffle", title: "Model-agnostic engineering", text: "We work with commercial and open-weight models and choose on measured accuracy, cost and data requirements, which keeps you free to switch as the market moves." },
  { icon: "plug", title: "Integration first", text: "We connect to the platforms enterprises already run, including Salesforce, SAP, ServiceNow, HubSpot, Microsoft Dynamics and Oracle Cloud." },
  { icon: "server", title: "Private deployment options", text: "Models can run in a dedicated private cloud network on AWS or Azure, for organisations that cannot send data to shared services." },
  { icon: "price", title: "A fixed quote after discovery", text: "Once discovery has defined the scope, we give you a fixed quote for it, with hosting and model API running costs estimated separately." },
  { icon: "heart", title: "Ethical AI as a working principle", text: "Privacy, human oversight and transparency are part of our core values and are built into how we scope and test every system." },
];

/**
 * FAQs: rendered on the page and used for FAQPage JSON-LD (identical text;
 * [anchor](/path) links are rendered as links and stripped in the JSON-LD).
 */
export const SERVICE_FAQS: { q: string; a: string[]; table?: { caption: string; headers: string[]; rows: string[][] } }[] = [
  {
    q: "What do artificial intelligence (AI) development services include?",
    a: ["They cover the full lifecycle of building an AI system: discovery and use-case definition, data assessment and preparation, solution architecture and model selection, model development and evaluation, building the application and integrations around the model, security testing, deployment, and monitoring and support after launch. Depending on the problem, the model may be a hosted language model, a retrieval-augmented generation system, a fine-tuned model or a machine learning model trained on your data. For an overview of every AI approach and where each fits, see our [AI services overview](/services/ai-services)."],
  },
  {
    q: "Does custom AI mean training our own model?",
    a: ["Rarely. Custom AI means building AI software around your own processes, data and systems, rather than using a general-purpose tool as it comes. Most custom systems combine an existing model with retrieval from your documents, your business rules, integrations and an evaluation set built from your real cases. If you already know the bespoke AI product you want, our [custom AI development](/services/ai-services/custom-ai-development) page covers that route in more detail."],
  },
  // Step 4 SEO task (Dec 2026). The second answer avoids an unverified UK-cloud-region
  // claim and a "cities we cover" claim (city pages are noindex placeholders).
  // VERIFY with the owner before restoring: "systems can be deployed in UK cloud regions".
  {
    q: "What is the difference between AI development and ML development?",
    a: ["AI development is the wider job of building software that performs tasks needing judgement, including the application, integrations and monitoring. ML development is the part that trains or adapts a model on data. Some AI projects need no model training at all, because a pre-trained language model with good retrieval is enough; others are mostly machine learning, such as demand forecasting from sales history."],
  },
  {
    q: "Do you provide AI and ML development services across the UK?",
    a: ["Yes. We work with clients across the UK, and projects are planned, built and supported remotely. Where data residency matters, hosting location is one of the criteria we assess when choosing models and infrastructure. Our [UK locations page](/locations) explains how remote delivery works."],
  },
  {
    q: "How much do AI development services cost in the UK?",
    a: [
      "Cost depends mainly on the amount of data preparation needed, the number of systems the AI must integrate with, whether models are fine-tuned or used through an API, hosting requirements (shared cloud or a private VPC) and the level of ongoing support. A focused proof of concept costs far less than a multi-system enterprise deployment.",
      `We work at three engagement levels, from a Starter MVP through Professional to Enterprise Core, and we do not publish fixed prices because scope varies so much. After discovery we provide a fixed quote for the agreed scope, and running costs such as cloud hosting and model API usage are estimated separately so you can see the total cost of ownership. For a first estimate before you talk to us, try our [AI ROI calculator](${AI_ROI_CALCULATOR}).`,
    ],
    table: {"caption":"What drives AI development cost","headers":["Cost driver","Usually lower when","Usually higher when"],"rows":[["Data preparation","Data is clean, labelled and accessible","Data must be collected, cleaned or labelled first"],["Integrations","One system, with a modern API","Several systems, including legacy ones"],["Model approach","A model used through an API","A fine-tuned or custom-trained model"],["Hosting","Shared cloud","Private VPC"],["Ongoing support","Light monitoring","Full monitoring, retraining and support"]]},
  },
  {
    q: "What should we look for in an AI development company?",
    a: ["Look for evidence that they measure results on your own data, integrate with the systems you already run, explain how your data is protected and tell you when AI is not the right answer. An AI software development company should also be able to build the software around the model, not just the model itself, and agree who owns the code, data and trained models before work starts."],
  },
  {
    q: "How long does it take to build a custom AI solution?",
    a: ["Most functional MVP pilots launch within 6–8 weeks. Full enterprise solutions with several integrations, security reviews and staged roll-out typically take 3–6 months. The biggest variables are data readiness, access to internal systems and how quickly stakeholders can review and approve each stage. To get a timeline for your own project, [book an AI discovery call](/contact)."],
    table: {"caption":"Typical AI project timelines","headers":["Stage","Typical duration","Biggest variables"],"rows":[["Functional MVP pilot","6–8 weeks","Data readiness and access to the systems involved"],["Full enterprise solution","3–6 months","Number of integrations, security reviews and staged roll-out"]]},
  },
  {
    q: "Should we fine-tune an LLM or use retrieval-augmented generation?",
    a: ["Use RAG when the model needs to answer from your documents and that information changes, because updating the index is quicker and cheaper than retraining. Use fine-tuning when you need consistent behaviour, such as a fixed output structure, a house style or specialist terminology. Many systems use both: a fine-tuned model for format and reliability, and RAG for current facts."],
  },
  {
    q: "Can AI integrate with our existing CRM, ERP and internal systems?",
    a: ["Yes. Integration is part of every project rather than an add-on. We connect AI systems to platforms such as Salesforce, SAP ERP, ServiceNow, HubSpot, Microsoft Dynamics, Oracle Cloud and Jira through their APIs, and to internal databases and legacy systems through secure middleware where no modern API exists."],
  },
  {
    q: "How do you keep our data secure during AI development?",
    a: ["Data is encrypted in transit and at rest, access is role-based and logged, and we use only the data the use case needs. For sensitive workloads, systems can be deployed inside a dedicated private cloud network, and open-weight models can be hosted in your own environment so data is not sent to a third-party model provider. We can also provide the technical information your team needs for a UK GDPR Data Protection Impact Assessment."],
  },
  {
    q: "How much data do we need to start an AI project?",
    a: ["Less than many teams expect. Pretrained language and vision models already understand language and images, so RAG projects need your documents rather than a training dataset, and fine-tuning can work from a curated set of examples. Predictive models need historical records with known outcomes. Data quality and consistency matter more than raw volume, and the technical assessment stage tells you whether your data is ready."],
  },
  {
    q: "Can we start with a proof of concept before committing to a full build?",
    a: ["Yes, and for new use cases we recommend it. A proof of concept tests the riskiest assumption, usually whether the model can reach the accuracy the business needs on your real data, before integration and production work begin. If the results are strong, the proof of concept becomes the foundation of the MVP, so AI MVP development starts from measured results rather than assumptions."],
  },
  {
    q: "How do you reduce AI hallucinations and make outputs reliable?",
    a: ["No language model is error-free, so we design for verification. RAG grounds answers in retrieved sources and shows citations. Each system is tested against an evaluation set of real questions with known answers, guardrails check outputs before they reach users, and confidence thresholds route uncertain cases to a person. Accuracy is then tracked in production, not just at launch."],
  },
  {
    q: "Which AI models and platforms do you work with?",
    a: ["We are model-agnostic. Depending on accuracy, cost, latency and data requirements, we use commercial models such as OpenAI's GPT family and Anthropic's Claude, or open-weight models such as Meta Llama and Mistral that can be hosted privately. Machine learning work uses PyTorch, TensorFlow and scikit-learn, deployed on AWS, Azure or Google Cloud."],
  },
  {
    q: "What is the difference between AI automation and traditional RPA?",
    a: ["Traditional RPA follows fixed rules on structured inputs, so it breaks when a document layout changes or a request is worded differently. AI-driven automation adds models that read unstructured documents, classify requests and make judgement calls, while rules still handle the predictable steps. The result covers more of the process and sends only genuine exceptions to people. Our [intelligent process automation](/services/ai-services/ai-automation) page compares rule-based automation, RPA, AI workflows and agents in detail."],
  },
  {
    q: "What ongoing maintenance does an AI system need after launch?",
    a: ["AI systems need more care than conventional software because their inputs change. Maintenance covers monitoring accuracy and drift, retraining or re-indexing as data changes, evaluating new model versions as providers release and retire them, managing cloud and API costs, and security updates. A Starter MVP engagement includes two weeks of post-launch QA monitoring, and Professional and Enterprise Core engagements add dedicated support and SLA-backed monitoring."],
  },
  {
    q: "How do we get started with AI development?",
    a: ["Bring one specific problem, the data behind it and the systems it touches to a free scoping call. From there, discovery confirms whether AI is the right tool, how success will be measured and whether your data is ready. Most projects then test the riskiest assumption in a proof of concept on your real data before a full build is quoted. If you want to prepare first, the [AI readiness assessment](/resources/free-tools/ai-readiness-assessment) is a useful starting point, and our [AI services](/services/ai-services) page compares the approaches if you are unsure which one fits. If you want engineers to join your own team rather than a delivered project, see how to [hire an AI developer](/hire/ai-developers)."],
  },
];

export const FINAL_CTA = {
  title: "Tell Us the Problem. We Will Map the AI System That Solves It.",
  primary: "Discuss your AI development project",
  secondary: "Explore AI solutions for your business",
  text: "Share the process you want to improve, the data you have and the systems involved. We will tell you which approach fits, what it is likely to involve and how to test it quickly, before you commit to a full build.",
};
