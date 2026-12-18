/*
 * /hire/ai-developers: the Hire AI Developers page.
 * Content from "ClickMasters Hire AI Developers Page: SEO Content Pack" (2 Dec 2026)
 * and its hire-ai-developers-schema.json. Edit copy here; page.jsx only renders it.
 *
 * This page owns "hire AI developers (UK)", "hire dedicated AI developers" and the
 * "hire generative AI / LLM / AI agent / machine learning developers" variants. The
 * general engagement comparison belongs to /hire, and "AI development services" phrasing
 * to /services/ai-services/ai-development: both are linked rather than repeated (pack section 11).
 * Inline links use [anchor](/path) and render through <RichText>.
 * VERIFY comments mark items the pack says need owner confirmation (section 16).
 */

export const PATH = "/hire/ai-developers";

export const SEO = {
  // The site title template appends " | ClickMasters" (59 characters rendered; CAU-05 kept it under 60).
  title: "Hire AI Developers UK: LLM, RAG & ML Experts",
  description:
    "Hire AI developers for UK businesses: generative AI, LLM, RAG, AI agent and machine learning engineers, as a dedicated developer, team or project.",
  ogTitle: "Hire AI Developers | ClickMasters",
  ogDescription:
    "Generative AI, LLM, RAG, AI agent and machine learning developers who work with your team and systems.",
};

/** /contact pre-fills the enquiry from ?service= (see ScopingCallBlock). */
export const CONTACT_HREF = `/contact?service=${encodeURIComponent("hiring AI developers")}#contact-form`;

export const HERO = {
  eyebrow: "Hire AI Developers UK",
  title: "Hire AI Developers",
  titleAccent: "to Build Intelligent Business Solutions",
  lead:
    "When an AI idea needs to become dependable software, you need engineers who understand both the models and the systems around them. Whether you want to hire AI developer expertise for a single feature or a whole team for a new product, ClickMasters helps UK businesses hire AI developers who design, build and integrate generative AI, large language model (LLM), AI agent and machine learning features into real products and workflows.",
  audience:
    "Whether you need one specialist to strengthen your in-house team, a dedicated developer for an ongoing roadmap or a small team to take a use case from proof of concept to production, we start by understanding the problem, your data and your existing systems, then recommend the skills that fit. If you prefer to hand over the whole outcome rather than hire artificial intelligence developers, our [AI development services](/services/ai-services/ai-development) cover end-to-end delivery.",
  // Hero trust row: condensed from the pack's four hero bullets (verified capabilities only).
  stats: [
    { label: "Specialisms", value: "LLM, RAG, agents, NLP, ML" },
    { label: "Integration", value: "Apps, APIs, CRM and ERP" },
    { label: "Engagement", value: "Developer, team or project" },
    { label: "Built in", value: "Evaluation and human review" },
  ],
  figureAlt:
    "Types of AI developers: AI software, generative AI, LLM, AI agent, RAG, machine learning and NLP developers, engaged as an individual, dedicated developer, team or project",
};

export const ROLES = {
  title: "Which AI Developer Does Your Project Need?",
  intro:
    "\"AI developer\" covers several distinct jobs. A developer who is excellent at training a forecasting model may not be the right person to build a secure agent that updates your CRM, and the reverse is also true. The AI software developers for hire through ClickMasters are matched by specialisation, so it helps to know how the roles differ.",
  // `id` values are the jump-link anchors suggested in the pack.
  items: [
    {
      id: "ai-software-developers", icon: "software", short: "AI software", title: "AI Software Developers",
      text: "AI software developers are software engineers first. They build the application, APIs and workflows that put an AI capability in front of users and connect it to your systems.",
      responsibilities: "Application and API design, integrating model or AI-service calls, handling authentication and permissions, logging, error handling, testing and deployment.",
      useWhen: "You are adding AI features to an existing product, or building a new application where AI is one component among many.",
      noteLabel: "Not the same as",
      note: "A machine learning developer. Most AI software developers consume models rather than train them.",
      more: "For bespoke AI applications built around your data, see [custom AI development](/services/ai-services/custom-ai-development).",
    },
    {
      id: "generative-ai-developers", icon: "genai", short: "Generative AI", title: "Generative AI Developers",
      text: "Generative AI developers build features that produce text, summaries, structured drafts or images, and make that output consistent enough for business use.",
      responsibilities: "Prompt and output design, templates and style constraints, structured output (for example JSON that downstream systems can read), review workflows, content safety filters and cost monitoring.",
      useWhen: "You want to draft proposals, product descriptions, reports or responses faster, with people reviewing the result.",
      noteLabel: "Consider",
      note: "Generative output must be checked. Good developers design review steps and evaluation tests, rather than assuming the model is right.",
      more: "If you are looking to hire generative AI developers, our [generative AI development](/services/ai-services/generative-ai-development) page explains the solutions we build.",
    },
    {
      id: "llm-developers", icon: "llm", short: "LLM", title: "LLM Developers",
      text: "LLM developers specialise in the architecture of applications built on large language models: which model to use, how to give it context, how to control its behaviour and how to measure quality.",
      responsibilities: "Model selection against cost, latency, privacy and quality requirements; prompt engineering; context and token management; structured outputs and tool calling; evaluation datasets; and, where justified, fine-tuning.",
      useWhen: "The LLM is central to the product and decisions about models, prompts and evaluation will determine whether it works.",
      noteLabel: "Consider",
      note: "Fine-tuning is not always needed. Many use cases are better served by retrieval and well-designed prompts. An experienced LLM developer will tell you which applies.",
      more: "Businesses that want to hire LLM developers for deeper model work can read about our [LLM development and fine-tuning](/services/ai-services/llm-development-fine-tuning) approach.",
    },
    {
      id: "ai-agent-developers", icon: "agent", short: "AI agent", title: "AI Agent Developers",
      text: "AI agent developers build systems in which a model plans and carries out multi-step tasks by calling tools such as your APIs, databases or business applications.",
      responsibilities: "Defining tools and their permissions, orchestration of multi-step workflows, state and memory handling, approval steps for risky actions, guardrails, audit logging, and testing against realistic scenarios.",
      useWhen: "A process involves several systems and decisions, such as triaging a request, gathering data from two platforms and preparing an action for approval.",
      noteLabel: "Consider",
      note: "Agents should be semi-autonomous until they have earned trust. Read-only access and human approval for actions that change data are sensible defaults.",
      more: "To hire AI agent developers, or to see how we deliver agents as a project, visit [AI agent development](/services/ai-services/ai-agent-development).",
    },
    {
      id: "rag-developers", icon: "rag", short: "RAG", title: "RAG Developers",
      text: "RAG developers build systems that answer questions from your own documents and data, retrieving relevant passages and passing them to a language model so the response is grounded in your sources.",
      responsibilities: "Document ingestion and parsing, chunking strategy, embeddings, vector and hybrid search, re-ranking, access control that respects document permissions, citations, and retrieval evaluation.",
      useWhen: "Staff or customers need accurate answers from policies, manuals, contracts, tickets or knowledge bases.",
      noteLabel: "Consider",
      note: "Most RAG quality problems are retrieval problems, not model problems. Look for developers who measure retrieval quality separately from answer quality.",
      more: "Our [RAG development](/services/ai-services/rag-development) page covers enterprise retrieval in more detail.",
    },
    {
      id: "machine-learning-developers", icon: "ml", short: "Machine learning", title: "Machine Learning Developers",
      text: "Machine learning developers (often called machine learning engineers) build models that learn from your historical data to predict, classify, score or recommend.",
      responsibilities: "Data preparation and feature engineering, choosing and training models, evaluation against agreed metrics, deployment behind an API, monitoring for drift and retraining.",
      useWhen: "You have structured data and a specific decision to improve, such as forecasting demand, scoring leads or flagging unusual transactions.",
      noteLabel: "Consider",
      note: "The quality and quantity of your data decide what is achievable. A data assessment should come before any commitment to accuracy.",
      more: "When you hire machine learning developers through us, they can draw on our wider [machine learning development](/services/ai-services/machine-learning) and [predictive analytics](/services/ai-services/predictive-analytics) practice.",
    },
    {
      id: "nlp-developers", icon: "nlp", short: "NLP", title: "NLP Developers",
      text: "Natural language processing (NLP) developers work with text: classifying it, extracting information from it, searching it by meaning and building conversational interfaces.",
      responsibilities: "Text classification, entity and information extraction, semantic search, redaction of personal data, sentiment and intent detection, and choosing between LLMs and smaller task-specific models.",
      useWhen: "You process high volumes of emails, forms, tickets or documents, or need search that understands meaning rather than exact words.",
      noteLabel: "Consider",
      note: "For narrow, high-volume tasks, a smaller fine-tuned model can be cheaper and more predictable than a general LLM.",
      more: "See [NLP development](/services/ai-services/nlp-development) for the text AI solutions we build.",
    },
  ],
  visionNote:
    "Computer vision work, such as document scanning and visual inspection, is also available through our machine learning practice. Tell us about it in your enquiry.",
  cta: {
    text: "Not sure which role you need? Describe the problem and we will recommend the right mix of AI skills.",
    label: "Get a recommendation",
  },
};

export const TECH = {
  title: "Technical Skills and Technologies",
  intro:
    "Technology choices should follow your requirements, existing systems, security constraints and deployment environment. No developer uses every tool below on every project, and we do not add frameworks for their own sake. The groups show where each technology fits.",
  groups: [
    {
      icon: "code", title: "Programming languages", logos: ["TypeScript"],
      items: [
        ["Python", "the main language for machine learning, data processing, model work and many AI back ends. See our [Python and AI development](/technologies/python-ai) expertise."],
        ["JavaScript and TypeScript", "used for AI features inside web applications and for back-end services, with TypeScript adding type safety on larger codebases."],
      ],
    },
    {
      icon: "ml", title: "Machine learning frameworks and model libraries",
      items: [
        ["PyTorch and TensorFlow", "deep learning frameworks for training and fine-tuning neural networks."],
        ["scikit-learn", "classical machine learning (regression, classification, clustering) on structured data, often the right choice before deep learning."],
        ["Hugging Face", "a hub and set of libraries (such as Transformers) for open-weight models, datasets and fine-tuning."],
      ],
    },
    {
      icon: "llm", title: "Model providers and LLM APIs",
      items: [
        ["OpenAI and Anthropic APIs", "hosted access to commercial models, including features such as tool calling and structured outputs."],
        ["Open-weight models", "models that can be run in your own cloud environment when data residency, control or cost makes that preferable."],
      ],
      note: "Model selection is made per use case, balancing quality, latency, cost, data handling terms and where the model runs.",
    },
    {
      icon: "flow", title: "LLM orchestration and retrieval tooling",
      items: [
        ["LangChain and LlamaIndex", "frameworks for building LLM applications, retrieval pipelines and agent workflows. They speed up some projects; for others, direct API calls with a small amount of custom code are clearer and easier to maintain. A good developer can explain the trade-off."],
      ],
    },
    {
      icon: "database", title: "Data stores and vector search", logos: ["PostgreSQL", "MongoDB"],
      items: [
        ["Vector databases", "store embeddings for semantic search and RAG. This can be a dedicated vector database or a vector extension to an existing database."],
        ["PostgreSQL", "relational data, and vector search through the pgvector extension where that keeps the architecture simpler."],
        ["MongoDB", "document data, with vector search available in its Atlas platform."],
      ],
    },
    {
      icon: "cloud", title: "Application, API and cloud infrastructure", logos: ["Node.js", "React", "Next.js", "AWS"],
      items: [
        ["Node.js", "APIs and real-time services around AI features. See [Node.js backend development](/technologies/nodejs)."],
        // Pack 16.8: /technologies/nextjs is now indexable, so its link is added beside React.
        ["React and Next.js", "user interfaces for AI applications, including streaming responses and review screens. See [React development](/technologies/react) and [Next.js development](/technologies/nextjs)."],
        ["REST APIs", "the usual way AI services connect to your applications and third-party platforms."],
        ["Cloud deployment and AWS", "hosting, managed AI services, secrets management, monitoring and scaling. See [AWS cloud development](/technologies/aws-cloud)."],
      ],
    },
  ],
};

export const PROJECTS = {
  title: "What Can You Build With AI Developers?",
  intro:
    "The projects below are typical of what businesses ask AI developers to build. Each starts with a business problem; the technical approach is shaped by your data, systems and risk tolerance.",
  labels: { problem: "Problem", approach: "Approach", application: "Application" },
  items: [
    { icon: "web", title: "AI-powered web applications", problem: "A product needs features such as smart search, summarisation or automated recommendations that users now expect.", approach: "AI services behind an API, a responsive interface, usage limits and monitoring. Related: [web application development](/services/software-development/web-application-development).", application: "Customer portals, internal tools and B2B platforms." },
    { icon: "assistant", title: "Enterprise AI assistants", problem: "Staff lose time finding information across systems and documents.", approach: "An assistant that respects existing user permissions, retrieves from approved sources and cites them.", application: "HR and policy questions, IT help, sales enablement." },
    { icon: "llm", title: "Custom LLM applications", problem: "An off-the-shelf chatbot cannot follow your processes, terminology or output formats.", approach: "Model selection, prompt design, structured outputs, evaluation sets and, where justified, fine-tuning.", application: "Contract review support, report drafting, classification of incoming requests." },
    { icon: "rag", title: "RAG-based knowledge management systems", problem: "Knowledge is spread across file shares, wikis and tickets, and keyword search misses the answer.", approach: "Ingestion pipelines, hybrid search, re-ranking, permission-aware retrieval and answer citations.", application: "Technical support knowledge bases, compliance libraries, onboarding." },
    { icon: "agent", title: "AI agents and workflow automation", problem: "Repetitive multi-step work moves between several systems and people.", approach: "Agents with tightly scoped tools, approval steps and audit logs, or simpler rule-plus-AI automation where an agent is not needed. Related: [AI automation services](/services/ai-services/ai-automation).", application: "Request triage, data entry across systems, follow-up preparation." },
    { icon: "document", title: "Intelligent document processing", problem: "Invoices, forms, applications or claims are re-keyed by hand.", approach: "Document parsing, extraction to a defined schema, validation rules and human review of low-confidence fields.", application: "Accounts payable, onboarding documents, insurance and property paperwork." },
    { icon: "predict", title: "Predictive analytics applications", problem: "Decisions about stock, staffing or risk rely on spreadsheets and judgement.", approach: "A model trained on historical data, served through an API or dashboard, with monitoring for drift.", application: "Demand forecasting, churn risk, late payment risk." },
    { icon: "recommend", title: "Recommendation systems", problem: "Users struggle to find relevant products, content or next actions.", approach: "Collaborative filtering, content-based or hybrid models, plus testing to confirm recommendations help users.", application: "E-commerce catalogues, learning platforms, content libraries." },
    { icon: "nlp", title: "Natural language processing solutions", problem: "Large volumes of text are read and sorted manually.", approach: "Classification, entity extraction, redaction and semantic search, using LLMs or smaller task-specific models.", application: "Email and ticket routing, feedback analysis, personal-data redaction." },
    { icon: "crm", title: "AI integrations with CRM, ERP and business platforms", problem: "AI insight is useless if it sits outside the systems where people work.", approach: "Secure API integration that reads and writes records with the least access needed, with logging. Related: [ERP and CRM development](/services/enterprise-cloud/erp-crm-development).", application: "Lead summaries in a CRM, AI-assisted order handling in an ERP." },
    { icon: "saas", title: "SaaS products with embedded AI capabilities", problem: "A SaaS product needs AI features that work for every customer without mixing their data.", approach: "Tenant-aware retrieval and storage, usage metering, cost controls and per-tenant configuration. Related: [MVP and SaaS development](/services/software-development/mvp-saas-development).", application: "AI writing tools, analytics assistants and automation inside existing SaaS products." },
    { icon: "support", title: "AI-powered customer support applications", problem: "Support teams answer the same questions repeatedly and response times suffer at peak.", approach: "Answers grounded in approved content, clear hand-off to a person, and agent-assist tools that draft replies for staff to edit.", application: "Help centres, live chat assistance, ticket summarisation." },
  ],
};

// VERIFY (pack 16.3): confirm the four engagement models (especially short individual
// engagements) and any minimum terms.
export const ENGAGEMENT = {
  title: "An AI Developer, a Dedicated Developer or an AI Development Team?",
  intro:
    "The right arrangement depends on how much AI work there is, how much of the surrounding software already exists and how much engineering leadership you have in-house. Our [hire developers](/hire) page compares engagement models in general, and [IT staff augmentation](/hire/staff-augmentation) explains adding specialists to your existing team; here is how they apply to AI work.",
  items: [
    { icon: "developer", tag: "Contained task", title: "Individual AI developer", text: "One AI specialist works on a defined piece of work, such as building a RAG prototype or integrating an LLM feature, alongside your team.", bestFor: "A clear, contained task where your team owns the wider product and can review the work.", provide: "Technical direction, code review and access to the systems involved." },
    { icon: "dedicated", tag: "Ongoing roadmap", title: "Dedicated AI developer", text: "A named developer works on your product on an ongoing basis, joining your stand-ups, tools and backlog.", bestFor: "A continuing AI roadmap where knowledge of your codebase and data builds up over time.", provide: "Priorities, product ownership and day-to-day collaboration. We provide continuity and engineering oversight." },
    { icon: "team", tag: "Several disciplines", title: "Multidisciplinary AI development team", text: "A small team combines the skills a production AI system needs, for example an LLM or ML developer, a backend developer, a frontend developer and QA, with technical leadership. For how a wider [dedicated software development team](/hire/dedicated-team) is shaped and run, see our team page.", bestFor: "Building a new AI product or a substantial AI capability where no in-house team is in place, or where several disciplines are needed at once.", provide: "A product owner who makes decisions and is available for reviews." },
    { icon: "project", tag: "Defined outcome", title: "Project-based AI development", text: "We deliver an agreed scope as a project, taking responsibility for planning and delivery.", bestFor: "A well-defined outcome, such as a document processing pipeline or an internal assistant, where you want delivery rather than capacity.", provide: "Requirements, access, approvals at agreed milestones and user acceptance testing." },
  ],
  compareTitle: "Comparing the options",
  headers: ["", "Individual AI developer", "Dedicated AI developer", "AI development team", "Project-based"],
  rows: [
    ["Typical scope", "Contained task", "Ongoing roadmap", "New product or major capability", "Defined outcome"],
    ["Who directs the work", "Your team", "Your team, with our oversight", "Shared, with our technical lead", "ClickMasters, against agreed scope"],
    ["Disciplines", "One AI specialism", "One AI specialism", "Several (AI, backend, frontend, QA)", "As the scope requires"],
    ["In-house engineering needed", "Yes", "Helpful", "Product owner at minimum", "Product owner at minimum"],
    ["Commercial basis", "Time and materials", "Time and materials", "Time and materials", "Fixed price or time and materials"],
  ],
  note: "Rates, availability and contract terms are confirmed in a written proposal once we understand the requirement.",
  cta: {
    text: "Still deciding between one developer, a team or a fixed project?",
    label: "Compare options with us",
  },
};

export const ASSESSMENT = {
  title: "How to Assess an AI Developer's Suitability",
  intro:
    "AI is a field where impressive prototypes are easy and reliable systems are not. Whoever you hire, these questions separate the two:",
  items: [
    { title: "Can they explain a past AI system end to end?", text: "Data sources, architecture, how quality was measured and what went wrong. Vague answers about \"using GPT\" are a warning sign." },
    { title: "How do they evaluate output?", text: "Look for test sets, defined metrics, regression checks when prompts or models change, and human review where it matters." },
    { title: "Do they treat retrieval, prompts and models as separate problems?", text: "Strong developers diagnose which layer is failing before changing anything." },
    { title: "How do they handle data access?", text: "Least-privilege access, secrets management and awareness of what is sent to third-party model APIs." },
    { title: "Can they integrate, not just prototype?", text: "Experience with APIs, authentication, error handling, logging and deployment matters as much as model knowledge." },
    { title: "Do they explain limitations honestly?", text: "A developer who says \"this needs a human check\" or \"your data may not support this\" is protecting your project." },
    { title: "Is their code maintainable?", text: "Ask about testing, documentation and how another developer would pick up their work." },
  ],
  outro:
    "When we propose a developer, we explain how their experience matches your requirement. You can meet them and discuss your use case before the engagement begins.",
};

export const PROCESS = {
  title: "Our AI Developer Engagement Process",
  steps: [
    { title: "Requirement discovery", text: "We discuss the problem you want to solve, who will use the system, the data involved and what success looks like. An NDA can be signed first if you ask." },
    { title: "Technical and project assessment", text: "We review your existing systems, data availability and quality, integration points, security constraints and any proof of concept." },
    { title: "Developer skill and expertise alignment", text: "We identify the specialisms needed (for example RAG plus backend integration) and propose suitable developers or a team." },
    { title: "Scope and engagement planning", text: "We agree the engagement model, responsibilities, reporting, communication rhythm and commercial basis in writing." },
    { title: "Development environment and access preparation", text: "You grant access to repositories, environments and data using least-privilege accounts; we agree how secrets and test data are handled." },
    { title: "Architecture and implementation", text: "Work proceeds in short iterations, typically two-week sprints with regular progress reviews, so you see progress and can change direction early." },
    { title: "Testing, evaluation and security review", text: "Functional tests, AI output evaluation against agreed test sets, security checks on integrations and review of sensitive workflows." },
    { title: "Deployment and ongoing improvement", text: "Where included in the agreed scope, we support release, monitoring, prompt and model updates, and handover documentation." },
  ],
  yourRole:
    "A named product owner who sets priorities, answers questions, provides access and data, reviews progress and approves releases. AI projects move fastest when domain experts are available to judge whether output is correct.",
  cta: {
    text: "The first step is a conversation, with no obligation.",
    label: "Start the conversation",
  },
};

// VERIFY (pack 16.4–16.5): {{IP_TRANSFER_POINT}} in the terms, and whether a DPA is offered
// where ClickMasters acts as processor (if so, mention it under data privacy).
export const GOVERNANCE = {
  title: "Quality, Security and Governance in AI Development",
  intro:
    "AI systems introduce risks that ordinary software does not: outputs that sound right but are wrong, data sent to external services and actions taken without a person checking. These are the practices our developers work to. Specific legal and regulatory requirements, such as UK GDPR obligations, sector rules or client security policies, are assessed for each project.",
  items: [
    { icon: "privacy", title: "Data privacy and access controls", text: "Least-privilege access, separate development and production data, anonymised or synthetic test data where possible, and agreement on what data may be sent to which model provider." },
    { icon: "api", title: "Secure API integrations", text: "Secrets kept in a secrets manager rather than in code, scoped credentials, input validation and rate limiting." },
    { icon: "lock", title: "Confidential business information", text: "An NDA on request, access removed at the end of the engagement and no reuse of your data or confidential material on other projects." },
    { icon: "evaluate", title: "LLM output evaluation and reliability", text: "Evaluation sets built with your domain experts, automated checks for regressions and monitoring of quality in production." },
    { icon: "human", title: "Human review for sensitive or high-impact workflows", text: "Approval steps before AI-driven actions that affect customers, money, health, employment or legal positions." },
    { icon: "warning", title: "Model limitations and hallucination risk", text: "Grounding answers in your sources, showing citations, saying \"I don't know\" when evidence is missing, and explaining residual risk to stakeholders." },
    { icon: "monitor", title: "Testing, monitoring and error handling", text: "Fallbacks when a model or API fails, logging for diagnosis and alerts for cost or quality changes." },
    { icon: "docs", title: "Documentation and maintainability", text: "Architecture notes, prompt and model version history and runbooks, so your team can maintain and extend the system." },
    { icon: "ip", title: "Intellectual property and ownership", text: "Ownership of bespoke work transfers to you as set out in your agreement; pre-existing tools and components we bring are licensed for your use. Third-party model and API terms also apply." },
  ],
  disclaimer:
    "This section describes our approach and is not legal advice. Review contractual and regulatory points with your own advisers.",
  cta: {
    text: "Need an NDA before sharing details? Ask, and we will sign a reasonable one first.",
    label: "Request an NDA",
  },
};

export const INDUSTRIES = {
  title: "AI Developers for Your Industry",
  intro:
    "The same technique does not suit every sector. Data sensitivity, regulation and how decisions are reviewed all change what a sensible AI system looks like.",
  items: [
    { icon: "health", title: "Healthcare and health technology", text: "Document summarisation, triage support for administrative requests and search across clinical guidance, with strict data handling and clinicians making clinical decisions. See [healthcare software development](/industries/healthcare)." },
    { icon: "finance", title: "Financial services", text: "Document extraction for onboarding, transaction anomaly detection and assistants for internal policy questions, with audit trails and explainability considered from the start. See [finance and FinTech software](/industries/finance)." },
    { icon: "education", title: "Education and EdTech", text: "Learning content support, feedback drafting for educators to review and recommendations within learning platforms, designed with safeguarding and age-appropriate use in mind. See [EdTech software development](/industries/edtech)." },
    { icon: "cart", title: "E-commerce and retail", text: "Product description generation, semantic product search, recommendations and demand forecasting, connected to catalogue and order systems. See [e-commerce development](/industries/ecommerce)." },
    { icon: "home", title: "Real estate", text: "Listing description drafting, document processing for lettings and conveyancing paperwork, and enquiry handling that routes qualified leads to agents. See [real estate software development](/industries/real-estate)." },
    { icon: "truck", title: "Logistics and supply chain", text: "Demand and capacity forecasting, extraction from shipping documents and exception handling that flags delays for a person to act on. See [logistics software development](/industries/logistics)." },
    { icon: "enterprise", title: "Enterprise software", text: "Permission-aware knowledge assistants, AI features inside internal systems and integration with existing identity, CRM and ERP platforms." },
    { icon: "saas", title: "SaaS businesses", text: "Embedded AI features with tenant isolation, usage-based cost control and evaluation that keeps quality consistent across customers. See [enterprise SaaS development](/industries/enterprise-saas)." },
  ],
};

export const WHY = {
  title: "Why Hire AI Developers Through ClickMasters?",
  items: [
    { icon: "requirements", title: "Requirements before technology", text: "We start with the business problem and the data, and we will say so if AI is not the right answer." },
    { icon: "architecture", title: "Appropriate architecture", text: "We choose between prompts, retrieval, fine-tuning, classical machine learning and plain automation based on what the use case needs." },
    { icon: "api", title: "Integration with what you already run", text: "AI features connected to your applications, APIs, CRM, ERP and cloud environment." },
    { icon: "code", title: "Software engineering discipline", text: "Version control, code review, automated tests and documentation as standard." },
    { icon: "chat", title: "Clear communication", text: "Regular progress reviews, written updates and direct access to the developers doing the work." },
    { icon: "rocket", title: "Testing and practical deployment planning", text: "Evaluation, monitoring and rollout plans agreed before release." },
    { icon: "flex", title: "Flexible engagement", text: "An individual developer, a dedicated developer, a team or a project, adjusted as your needs change." },
  ],
  about:
    "Learn more [about ClickMasters](/about), or if you are still deciding where AI fits, start with [AI consultancy](/services/ai-services/ai-consulting-strategy).",
};

/** 18 FAQs (3 added for audit CAU-05). The FAQPage JSON-LD is built from this same array, so text matches exactly. */
// VERIFY (pack 16.2): FAQ 3 deliberately avoids "UK-based"; confirm location and hours before changing it.
export const FAQS = [
  { q: "How can I hire AI developers for my business?", a: ["Start by describing the problem, the data involved and the systems the solution must connect to. We review this, recommend the specialisms and engagement model that fit, and propose suitable developers or a team. You can discuss the work with them before agreeing scope and terms in writing. The engagement then runs in short iterations with regular progress reviews."] },
  { q: "What skills should I look for when hiring an AI developer?", a: ["Look for strong software engineering (APIs, testing, deployment), the AI specialism your project needs (for example LLMs, RAG or machine learning), a clear approach to evaluating output and sound data security habits. Ask candidates to explain a past system end to end, including how they measured quality and what they would do differently."] },
  { q: "Can I hire dedicated AI developers in the UK?", a: ["Yes. We work with UK businesses on dedicated engagements, where a named developer works on your product on an ongoing basis and joins your tools and ceremonies. Collaboration is remote, by video call and shared tools. Working hours, location and availability are confirmed in the proposal for your engagement."] },
  { q: "What is the difference between an AI developer and a machine learning engineer?", a: ["A machine learning engineer trains, evaluates and deploys models on your data, such as forecasting or classification models. \"AI developer\" is broader and often describes engineers who build applications using existing models, for example LLM features, RAG or agents. Some projects need both; if you plan to hire machine learning developers, check that your data can support a model first."] },
  { q: "Can I hire generative AI developers?", a: ["Yes. Generative AI developers build features that draft, summarise or transform content, with prompt design, structured output, review steps and cost controls. They are a good fit when output can be checked by people or validated automatically before it is used."] },
  { q: "Can AI developers build custom LLM applications?", a: ["Yes. LLM developers select a suitable model, design prompts and context, use structured outputs and tool calling, and build evaluation sets to measure quality. Fine-tuning is considered when prompting and retrieval are not enough, rather than by default."] },
  { q: "What experience should an AI agent developer have?", a: ["They should have built tool-calling workflows that connect to real APIs, with permission scoping, approval steps for risky actions, audit logging and tests for failure cases. Solid backend engineering matters as much as model knowledge, because agents fail most often at the integration and error-handling layer."] },
  { q: "Can AI developers integrate AI into an existing application?", a: ["Yes, and this is one of the most common requests. Developers add AI features through your existing APIs and architecture, respecting your authentication, data model and deployment process, so the feature feels native rather than bolted on."] },
  { q: "Can I hire developers for RAG-based applications?", a: ["Yes. RAG developers handle document ingestion, chunking, embeddings, vector or hybrid search, permission-aware retrieval and citations. They should measure retrieval quality separately from answer quality, since most RAG problems start with retrieval."] },
  { q: "What programming languages are used in AI development?", a: ["Python is the main language for machine learning, data work and many AI back ends. JavaScript and TypeScript are common for AI features in web applications and Node.js services. The choice depends on your existing stack and where the AI component runs."] },
  { q: "Can I hire a dedicated AI development team?", a: ["Yes. A team typically combines an AI or ML specialist with backend, frontend and QA skills under a technical lead. Team composition is set according to your project and can change as it moves from build to improvement."] },
  { q: "How does remote AI developer collaboration work?", a: ["Remote AI developers join your communication channels, repository and project tools, attend agreed meetings and show progress regularly. Access is granted through accounts you control, and work happens in your version control or a repository agreed with you, so you can see progress at any time."] },
  { q: "How do you approach AI project security and data privacy?", a: ["We use least-privilege access, keep secrets out of code, agree which data can be sent to which model provider and use anonymised or test data where possible. Sensitive workflows include human review. Project-specific legal and regulatory requirements, including UK GDPR, are assessed with you at the start."] },
  { q: "Can AI developers work with existing ERP and CRM systems?", a: ["Yes, where the platform offers suitable APIs or integration options. Developers connect AI features to read and update records with scoped permissions, logging and approval steps for changes, so outputs appear where your teams already work."] },
  { q: "How much does it cost to hire an AI developer?", a: ["There is no single rate. Cost depends on the specialism (for example LLM, RAG or machine learning), the engagement model (an individual developer, a dedicated developer, a team or a fixed project), how long the work runs and how much integration and testing it involves. Model API usage and cloud hosting are separate running costs. Rates and terms are confirmed in a written proposal once we understand the requirement."] },
  { q: "Should I hire AI developers or use AI development services?", a: ["Hire AI developers when you have a product owner or technical lead who can direct the work and you want to build capability inside your own team. Choose [AI development services](/services/ai-services/ai-development) when you want ClickMasters to take responsibility for delivering an agreed outcome. If you are not yet sure which use case to tackle first, start with [AI consultancy](/services/ai-services/ai-consulting-strategy); our [AI services](/services/ai-services) overview compares the options."] },
  { q: "Can I hire an AI developer for a proof of concept?", a: ["Yes. An individual AI developer can take on a contained task, such as a RAG prototype or an LLM feature tested on your real data, alongside your team. Agree beforehand how success will be measured, which data may be used and what happens if the results are good, so a promising prototype has a route to production."] },
  { q: "What information should I prepare before hiring an AI developer?", a: ["Prepare a short description of the problem and users, examples of the data or documents involved, a list of systems to integrate with, any existing prototype or code, security and compliance requirements, your preferred engagement model and timescale, and who will act as product owner."] },
];

export const FINAL_CTA = {
  title: "Tell Us About",
  titleAccent: "Your AI Project",
  body: {
    text: "Tell us what you want to build and we will recommend the AI skills and engagement model that fit. It helps to include the points listed here. Our contact form opens your email app with your details filled in, ready to send.",
  },
  bring: [
    "The problem you want to solve and who will use the solution",
    "The data and documents involved, and where they are held",
    "The systems the AI needs to connect to",
    "Any existing prototype, code or team",
    "Security, privacy or regulatory requirements",
    "Whether you want one developer, a dedicated developer, a team or a project",
    "Your preferred start date",
  ],
};

/** Service node for the JSON-LD graph (hire-ai-developers-schema.json). No prices, ratings or availability. */
export const SCHEMA_SERVICE = {
  name: "Hire AI Developers",
  serviceType: ["AI developer hiring and dedicated AI development teams"],
  description:
    "Generative AI, LLM, RAG, AI agent, machine learning and NLP developers engaged as an individual developer, a dedicated developer, a team or a defined project.",
  catalogName: "AI developer specialisations and engagement models",
  catalog: [...ROLES.items.map((r) => r.title), ...ENGAGEMENT.items.map((m) => m.title)],
};
