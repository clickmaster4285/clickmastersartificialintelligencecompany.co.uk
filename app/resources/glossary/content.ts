/*
 * /resources/glossary: Software & AI Glossary.
 *
 * Built in the SEO topical map implementation (3 Dec 2026) to replace the noindex
 * placeholder. Scope is deliberately small: the terms that come up in our own
 * service, technology and guide pages, each defined in plain English and linked to
 * the one page that explains it in more depth. Add a term only when a page on the
 * site uses it; do not pad the list with shallow entries.
 *
 * Each entry's `id` is a stable anchor (/resources/glossary#rag). Other pages may
 * link to these anchors; do not rename an id once published.
 */

export const PATH = "/resources/glossary";

export const SEO = {
  // Rendered as "Software & AI Glossary: Key Terms Explained | ClickMasters" (57 chars).
  title: "Software & AI Glossary: Key Terms Explained",
  description:
    "Plain-English definitions of software development and AI terms, from APIs, SaaS and microservices to LLMs, RAG, embeddings and AI agents, with links to learn more.",
  ogTitle: "Software & AI Glossary: Key Terms Explained | ClickMasters",
  ogDescription:
    "Plain-English definitions of the software and AI terms that come up in real projects: APIs, SaaS, DevOps, ERP, LLMs, RAG, embeddings, AI agents and more.",
};

export const HERO = {
  title: "Software & AI Glossary",
  titleAccent: "Key Terms in Plain English",
  lead:
    "Short, practical definitions of the terms that come up when planning, buying or building software and AI. Each entry explains what the term means, why it matters to a business and where to read more.",
};

export type GlossaryCategory = "software" | "cloud" | "business" | "ai";

export const CATEGORIES: { key: GlossaryCategory; title: string; intro: string }[] = [
  { key: "software", title: "Software Development & Architecture", intro: "How software is planned, structured and built." },
  { key: "cloud", title: "Cloud, DevOps & Data", intro: "Where software runs and how it is released and stored." },
  { key: "business", title: "Business Systems", intro: "Common types of business software." },
  { key: "ai", title: "Artificial Intelligence", intro: "The terms behind modern AI projects." },
];

export type GlossaryTerm = {
  id: string;
  term: string;
  category: GlossaryCategory;
  definition: string;
  /** Why it matters to a business; may contain [anchor](/path) links. */
  why: string;
};

export const TERMS: GlossaryTerm[] = [
  // ── Software development & architecture ──
  { id: "api", term: "API (application programming interface)", category: "software",
    definition: "A defined way for one piece of software to request data or actions from another, such as a mobile app asking a server for a customer's orders.",
    why: "APIs are how new software connects to the systems you already use. See the [REST API design guide](/resources/guides/rest-api-design-guide)." },
  { id: "rest-api", term: "REST API", category: "software",
    definition: "A common style of web API in which resources, such as customers or invoices, are reached at predictable URLs and changed with standard HTTP methods.",
    why: "A well-designed REST API makes integrations easier to build, test and maintain. Our [Node.js development](/technologies/nodejs) page covers API work." },
  { id: "saas", term: "SaaS (software as a service)", category: "software",
    definition: "Software that customers use through a subscription over the internet rather than installing and running it themselves.",
    why: "Building a SaaS product brings extra concerns such as billing, onboarding and tenant isolation. See [MVP and SaaS development](/services/software-development/mvp-saas-development)." },
  { id: "multi-tenancy", term: "Multi-tenancy", category: "software",
    definition: "An architecture in which one running application serves many customer organisations (tenants) while keeping each tenant's data separate.",
    why: "It keeps SaaS running costs down but needs careful data isolation. See the [multi-tenant SaaS architecture case study](/resources/case-studies/multi-tenant-saas-architecture)." },
  { id: "mvp", term: "MVP (minimum viable product)", category: "software",
    definition: "The smallest version of a product that real users can use, built to test whether the core idea works before investing in everything else.",
    why: "An MVP reduces the risk of building features nobody needs. Read [how to build a SaaS MVP](/resources/guides/how-to-build-a-saas-mvp)." },
  { id: "srs", term: "Software requirements specification (SRS)", category: "software",
    definition: "A document that describes what a system must do, who uses it and the constraints it must meet, agreed before or during development.",
    why: "Clear requirements are the best protection against overruns. See the [SRS writing guide](/resources/guides/software-requirements-specification-guide)." },
  { id: "monolith", term: "Monolith", category: "software",
    definition: "An application built and deployed as a single unit, with all of its features in one codebase.",
    why: "A well-structured monolith is often the simplest and cheapest starting point. Compare the options in [monolith vs microservices](/resources/guides/monolith-vs-microservices)." },
  { id: "microservices", term: "Microservices", category: "software",
    definition: "An architecture in which an application is split into small, independently deployed services that communicate through APIs.",
    why: "Useful when parts of a system must scale or change independently, at the cost of extra complexity. See [microservices architecture services](/services/software-development/microservices-architecture)." },
  { id: "legacy-modernisation", term: "Legacy system modernisation", category: "software",
    definition: "Updating or replacing ageing software so it is secure, supportable and able to change, often in stages rather than one large rewrite.",
    why: "Staged modernisation keeps the business running while risk is reduced. Our [custom software development](/services/software-development/custom-software-development) service covers it." },

  // ── Cloud, DevOps & data ──
  { id: "cloud-hosting", term: "Cloud hosting", category: "cloud",
    definition: "Running software on infrastructure rented from a provider such as AWS, Azure or Google Cloud, rather than on servers you own.",
    why: "It lets capacity grow with demand, but costs need monitoring. Try the [cloud hosting cost planner](/resources/free-tools/cloud-hosting-cost-planner)." },
  { id: "devops", term: "DevOps", category: "cloud",
    definition: "Practices that bring development and operations together so software can be built, tested, released and monitored reliably and often.",
    why: "DevOps shortens the time between writing a change and users benefiting from it. See [cloud application development and DevOps](/services/enterprise-cloud/cloud-devops)." },
  { id: "ci-cd", term: "CI/CD (continuous integration and delivery)", category: "cloud",
    definition: "Automated pipelines that build and test every code change and prepare it for release, so deployments are routine rather than risky events.",
    why: "Automated testing and release reduce human error in deployments. Covered in our [cloud and DevOps service](/services/enterprise-cloud/cloud-devops)." },
  { id: "infrastructure-as-code", term: "Infrastructure as code", category: "cloud",
    definition: "Defining servers, networks and other cloud resources in version-controlled files, so environments can be created and changed repeatably.",
    why: "It makes infrastructure reviewable and recoverable. See [AWS cloud development](/technologies/aws-cloud)." },
  { id: "serverless", term: "Serverless", category: "cloud",
    definition: "A way of running code in which the cloud provider manages the servers and charges only when the code runs.",
    why: "Well suited to irregular workloads and event-driven tasks. See [AWS cloud development](/technologies/aws-cloud)." },
  { id: "relational-database", term: "Relational database", category: "cloud",
    definition: "A database that stores data in related tables with defined structure, queried with SQL; PostgreSQL and MySQL are common examples.",
    why: "Most business data fits a relational model well. Read the [PostgreSQL database design guide](/resources/guides/postgresql-database-design)." },

  // ── Business systems ──
  { id: "erp", term: "ERP (enterprise resource planning)", category: "business",
    definition: "Software that runs core operations, such as stock, orders, purchasing, production and finance, from one shared set of data.",
    why: "An ERP removes double entry between departments. See [ERP software](/solutions/erp-software) and [ERP and CRM development](/services/enterprise-cloud/erp-crm-development)." },
  { id: "crm", term: "CRM (customer relationship management)", category: "business",
    definition: "Software that records customers, contacts, sales opportunities and service history in one place.",
    why: "A CRM shaped around your sales process is used more than a generic one. See [CRM software](/solutions/crm-software)." },
  { id: "lms", term: "LMS (learning management system)", category: "business",
    definition: "Software for delivering courses, tracking learner progress, running assessments and reporting on training.",
    why: "Custom rules such as accreditation often push organisations beyond off-the-shelf platforms. See [LMS development](/solutions/lms-development)." },

  // ── Artificial intelligence ──
  { id: "machine-learning", term: "Machine learning", category: "ai",
    definition: "A branch of AI in which software learns patterns from historical data to make predictions or classifications, rather than following hand-written rules.",
    why: "Useful for forecasting, scoring and spotting anomalies. See [machine learning development](/services/ai-services/machine-learning)." },
  { id: "llm", term: "Large language model (LLM)", category: "ai",
    definition: "An AI model trained on large amounts of text that can generate and interpret language, used for drafting, summarising, classifying and answering questions.",
    why: "LLMs power most modern AI assistants. See [LLM development and fine-tuning](/services/ai-services/llm-development-fine-tuning)." },
  { id: "generative-ai", term: "Generative AI", category: "ai",
    definition: "AI that creates new content, such as text, images or code, in response to instructions.",
    why: "Best used with human review for drafts, summaries and first versions. See [generative AI development](/services/ai-services/generative-ai-development)." },
  { id: "rag", term: "Retrieval-augmented generation (RAG)", category: "ai",
    definition: "A technique that finds relevant passages in your own documents and gives them to a language model, so answers are based on your sources rather than the model's memory.",
    why: "RAG makes AI answers traceable to approved sources. Read [how to build a RAG application](/resources/guides/how-to-build-a-rag-application) or see [RAG development](/services/ai-services/rag-development)." },
  { id: "embeddings", term: "Embeddings", category: "ai",
    definition: "Lists of numbers that represent the meaning of a piece of text, so that passages with similar meanings sit close together and can be found by similarity.",
    why: "Embeddings are what let a RAG system find relevant passages even when the wording differs. See [RAG development](/services/ai-services/rag-development)." },
  { id: "vector-database", term: "Vector database", category: "ai",
    definition: "A database designed to store embeddings and quickly find the entries most similar to a query.",
    why: "It is the search layer behind most document-based AI assistants. See [Python AI development](/technologies/python-ai)." },
  { id: "fine-tuning", term: "Fine-tuning", category: "ai",
    definition: "Further training an existing model on your own examples so it follows a particular format, tone or task more reliably.",
    why: "Fine-tuning changes how a model behaves; it is not the best way to give it new facts, which RAG usually handles better. See [LLM fine-tuning](/services/ai-services/llm-development-fine-tuning)." },
  { id: "prompt-engineering", term: "Prompt engineering", category: "ai",
    definition: "Designing the instructions, examples and context given to a language model so it produces consistent, useful output.",
    why: "Good prompts are the cheapest way to improve an AI feature before considering RAG or fine-tuning. See [AI development services](/services/ai-services/ai-development)." },
  { id: "hallucination", term: "Hallucination", category: "ai",
    definition: "When an AI model produces a confident answer that is false or not supported by its sources.",
    why: "Grounding answers in your documents, showing citations and keeping a person in the loop all reduce the risk. See [RAG development](/services/ai-services/rag-development)." },
  { id: "ai-agent", term: "AI agent", category: "ai",
    definition: "Software in which a language model plans and carries out multi-step tasks by calling tools such as your APIs or business systems, usually within limits and with human approval for risky actions.",
    why: "Agents can complete routine multi-step work, but need clear guardrails. See [AI agent development](/services/ai-services/ai-agent-development)." },
  { id: "nlp", term: "Natural language processing (NLP)", category: "ai",
    definition: "AI techniques for working with human language, such as classifying, extracting details from or redacting text.",
    why: "NLP automates reading tasks such as sorting emails or pulling data from documents. See [NLP development](/services/ai-services/nlp-development)." },
  { id: "computer-vision", term: "Computer vision", category: "ai",
    definition: "AI that interprets images or video, for example to read documents, count items or spot defects.",
    why: "Common uses include visual inspection and document scanning. See [computer vision development](/services/ai-services/computer-vision-development)." },
  { id: "model-drift", term: "Model drift", category: "ai",
    definition: "The gradual loss of accuracy in a machine learning model as real-world data changes from the data it was trained on.",
    why: "Monitoring and periodic retraining keep models reliable over time. See [predictive analytics](/services/ai-services/predictive-analytics)." },
];

export const RELATED = {
  title: "Go Further",
  links: [
    { label: "Guides & whitepapers", href: "/resources/guides" },
    { label: "Free tools and calculators", href: "/resources/free-tools" },
    { label: "Free templates", href: "/resources/templates" },
    { label: "Technologies we use", href: "/technologies" },
    { label: "AI development services", href: "/services/ai-services/ai-development" },
    { label: "All resources", href: "/resources" },
  ],
};
