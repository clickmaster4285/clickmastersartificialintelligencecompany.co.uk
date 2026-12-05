/*
 * /technologies/python-ai: Python AI Development Services.
 * Content from the "ClickMasters Python AI Technology Page: SEO Content Pack" (1 Dec 2026).
 * Edit copy here; page.jsx only renders it.
 *
 * Boundary: this page owns the AI engineering layer (data, models, evaluation,
 * inference and Python AI services). Interfaces belong to /technologies/react and
 * /technologies/nextjs, general orchestration to /technologies/nodejs. Always pair
 * "AI" with "Python" so this page does not compete with /services/aiservices/ai-development.
 * Exactly four contextual links (RAG Development, Generative AI Development,
 * Machine Learning Development, AI Agent Development).
 *
 * Inline links use [anchor](/path); **bold**, *italic* and `code` are supported in
 * body copy (not in FAQs, which are also used verbatim in JSON-LD).
 * Avoid library version numbers in visible copy (pack section 8).
 * VERIFY comments mark claims that need owner confirmation (pack section 10).
 */

export const PATH = "/technologies/python-ai";

export const SEO = {
  // Rendered as "Python AI Development Services UK | ClickMasters" (48 chars; audit 1 Dec 2026: keep titles to 60).
  title: "Python AI Development Services UK",
  description:
    "Python AI development services for UK businesses: machine learning, LLM and RAG applications, AI agents, NLP, computer vision and production-ready AI APIs.",
  ogTitle: "Python AI Development Services UK | ClickMasters",
  ogDescription:
    "Machine learning, LLM, RAG, agent, NLP and computer vision systems built in Python and integrated into your business software.",
};

export const HERO = {
  eyebrow: "Python AI Development Company UK",
  title: "Python AI Development Services for",
  titleAccent: "Intelligent, Production-Ready Business Applications",
  lead:
    "Python is the language much of modern artificial intelligence is built in. Most of today's machine learning models, deep learning research, language model tooling and data science workflows start in Python. But a promising notebook is not a business system. The value comes when AI is connected to your data, built into the tools your people use, evaluated honestly and run reliably in production.",
  audience:
    "ClickMasters provides Python AI development services for UK businesses that want AI to do real work. We build machine learning models that forecast and detect, LLM and RAG applications that answer questions from your own documents, AI agents that carry out multi-step tasks with the right permissions, and NLP and computer vision systems that read text and images at scale. Each one is delivered as a secure, monitored Python service connected to your existing software.",
  // Verified facts only (pack: trust line under the CTAs).
  stats: [
    { label: "Machine learning", value: "PyTorch, scikit-learn" },
    { label: "Language models", value: "Hugging Face, LangChain" },
    { label: "Retrieval and tracking", value: "pgvector, MLflow" },
    { label: "Enquiries", value: "We reply within a few hours" },
  ],
  figureAlt:
    "Python AI development stack: business data flows through Python data pipelines and AI libraries such as PyTorch, scikit-learn, Hugging Face and LangChain into models, which are served as secure Python APIs to business applications and monitored in production",
};

/** Hero diagram: data → Python AI layer → secure API → business apps. */
export const HERO_FLOW = {
  data: ["Databases", "Documents", "Business APIs"],
  python: "Python AI layer",
  libraries: ["pandas", "scikit-learn", "PyTorch", "Hugging Face", "LangChain", "pgvector"],
  outputs: ["Predictions", "Grounded answers", "Extracted data"],
  serving: "Secure Python API · monitored with MLflow",
  apps: ["CRM / ERP", "Web apps", "Dashboards"],
};

export const WHAT = {
  title: "What Is Python AI Development?",
  intro:
    "**Python** is a general-purpose programming language, known for readable code and a vast library of open-source packages. On its own, Python is not artificial intelligence. Its strength for AI comes from the **frameworks and libraries** built around it, such as NumPy and pandas for data, scikit-learn for classical machine learning, PyTorch and TensorFlow for deep learning, and Hugging Face for pretrained models. Python is the language that ties these tools together.",
  listIntro: "Python AI development means using that ecosystem to build software that learns from data or works with language, images and decisions. It covers:",
  items: [
    { title: "Machine learning", text: "Models that learn patterns from historical data to predict, classify or detect, such as forecasting demand or flagging unusual transactions." },
    { title: "Deep learning", text: "A branch of machine learning using multi-layered neural networks, suited to complex data such as images, audio and free text." },
    { title: "Natural language processing (NLP)", text: "Software that classifies, extracts and summarises information from text." },
    { title: "Computer vision", text: "Software that interprets images and video, from detecting defects to reading scanned documents." },
    { title: "Generative AI", text: "Models that produce new text, images or code, most visibly large language models (LLMs)." },
    { title: "LLM integrations", text: "Connecting applications to language models through APIs or self-hosted models, with retrieval, tools and safeguards around them." },
    { title: "Data processing and analytics", text: "The cleaning, transformation and analysis that every AI project depends on." },
    { title: "Model deployment and integration", text: "Packaging models as services, exposing them through APIs, and connecting them to business systems." },
  ],
  keyIdea:
    "**For decision-makers, the key idea is simple.** Python is the workshop, the libraries are the specialist tools, and the AI system is what gets built. Choosing the right tools for the problem, and building them into reliable software, is the engineering work.",
};

export const WHY_PYTHON = {
  title: "Why Python for Artificial Intelligence Development?",
  intro: "Python's lead in AI comes from its ecosystem, not from the language alone. These are the reasons it is the default choice for AI engineering.",
  items: [
    { icon: "ecosystem", title: "An extensive AI and machine learning ecosystem", text: "Almost every major AI framework, model library and research codebase offers Python as its primary interface. New techniques usually appear in Python first." },
    { icon: "data", title: "Libraries for data processing and analysis", text: "NumPy and pandas make loading, cleaning, joining and analysing data efficient, and data preparation is often most of the work in AI." },
    { icon: "ml", title: "Machine learning framework support", text: "scikit-learn and gradient-boosting libraries such as XGBoost and LightGBM provide well-tested implementations of classical algorithms for tabular business data." },
    { icon: "deep", title: "Deep learning capabilities", text: "PyTorch and TensorFlow provide neural network building blocks, automatic differentiation and GPU acceleration for training and running deep learning models." },
    { icon: "nlp", title: "Natural language processing ecosystem", text: "Hugging Face's transformer models and tokenisers, and embedding libraries, cover classification, extraction, summarisation and semantic search." },
    { icon: "vision", title: "Computer vision tools", text: "OpenCV for image processing, together with deep learning vision models, supports detection, classification, segmentation and OCR pipelines." },
    { icon: "genai", title: "Generative AI integrations", text: "Official SDKs from leading model providers, open-weight model tooling and orchestration frameworks such as LangChain make Python a natural home for LLM applications." },
    { icon: "prototype", title: "Rapid prototyping and experimentation", text: "Notebooks and concise syntax let teams test whether an AI idea works with real data in days, before committing to a full build." },
    { icon: "evaluate", title: "Model training and evaluation", text: "Mature tooling for training loops, cross-validation, metrics and experiment tracking (such as MLflow) supports disciplined, reproducible model development." },
    // VERIFY (pack 10.1): FastAPI is not named elsewhere on the site (Django is).
    { icon: "api", title: "API and application integration", text: "Python web frameworks such as FastAPI and Django expose models and AI workflows as secure APIs that any application can call." },
    { icon: "production", title: "From research to production", text: "The same language serves research, prototype and production, which reduces translation errors between data science and engineering." },
    { icon: "cloud", title: "Integration with cloud infrastructure", text: "AWS, Azure and Google Cloud all provide Python SDKs, GPU instances and managed services for training, storage and deployment." },
  ],
  fit:
    "**Where Python fits, and where it does not:** Python is the default choice for model development, data pipelines and AI services. It is not automatically the fastest option. Performance-critical numerical work runs inside libraries written in C, C++ and CUDA that Python calls. High-concurrency web workflows are often handled by Node.js or another backend, and user interfaces are built in React or Next.js. Mobile and edge devices may run models exported to other formats. Good AI architecture uses Python where it is strongest and lets other technologies do the rest.",
};

export const SERVICES = {
  title: "Our Python AI Development Services",
  intro:
    "The services below describe how the Python ecosystem supports each capability. Dedicated service pages cover several of them in more depth.",
  items: [
    {
      id: "custom-python-ai-development",
      icon: "custom",
      title: "Custom Python AI development",
      fields: [
        { label: "Purpose", text: "Building AI around a specific business problem rather than adapting a generic tool." },
        { label: "Application", text: "A claims triage system that reads submissions, extracts details, scores urgency and routes cases. Or an operations assistant that combines forecasts with your business rules." },
        { label: "Value", text: "AI that fits your process, data and controls, delivered as Python services your existing software can call." },
      ],
    },
    {
      id: "python-machine-learning-development",
      icon: "ml",
      title: "Python machine learning development",
      fields: [
        { label: "Purpose", text: "Learning from historical data to make predictions. We cover **supervised learning** (classification such as \"will this customer churn?\" and regression such as \"how many units will we sell?\"), **unsupervised learning** (clustering customers or discovering patterns), and rigorous **model evaluation** on held-out data." },
        { label: "Application", text: "Churn prediction, lead scoring, risk scoring and predictive maintenance." },
        { label: "Value", text: "Decisions informed by evidence, with measurable, monitored model performance." },
      ],
    },
    {
      id: "python-deep-learning-development",
      icon: "deep",
      title: "Python deep learning development",
      // VERIFY (pack 10.6): confirm the scale of GPU training you take on.
      fields: [
        { label: "Purpose", text: "Neural networks for complex, unstructured data. We design or adapt architectures (convolutional networks for images, transformers for text and sequences), build training workflows with **GPU acceleration**, and evaluate models against realistic test data." },
        { label: "Application", text: "Visual defect detection, document layout understanding and audio classification." },
        { label: "Value", text: "Automation of perception tasks that rule-based software cannot handle. Pretrained models are used wherever possible to reduce data and cost." },
      ],
    },
    {
      id: "python-generative-ai-development",
      icon: "genai",
      title: "Python generative AI development",
      fields: [
        { label: "Purpose", text: "Applications that generate text, summaries, drafts or structured content using LLMs." },
        { label: "Application", text: "AI assistants, proposal and report drafting, email triage and response suggestions, content transformation and document summarisation, grounded in your data and tone." },
        { label: "Value", text: "Faster knowledge work, with review steps where accuracy matters." },
      ],
    },
    {
      id: "python-llm-application-development",
      icon: "llm",
      title: "Python LLM application development",
      fields: [
        { label: "Purpose", text: "The engineering around a language model that makes it dependable. That includes model integration, **prompt orchestration**, **structured outputs** validated against schemas, **tool calling** so the model can query systems safely, **evaluation** against test sets, and application-level **safeguards** such as input filtering, output validation, rate limits and cost controls." },
        { label: "Value", text: "LLM features that behave predictably enough for real business use." },
      ],
    },
    {
      id: "python-rag-development",
      icon: "rag",
      title: "Python RAG development",
      fields: [
        { label: "Purpose", text: "Retrieval-augmented generation answers questions from *your* documents rather than from the model's general training. The Python pipeline covers **document ingestion** (PDFs, intranets, tickets), **chunking** into meaningful passages, **embeddings** that capture meaning, **vector search** to retrieve relevant passages, reranking for **retrieval quality**, and **grounded responses** with citations." },
        { label: "Value", text: "Trustworthy answers that users can verify against the source, without retraining a model. Our [RAG Development](/services/aiservices/rag-development) service delivers complete enterprise knowledge assistants built this way." },
      ],
    },
    {
      id: "python-ai-agent-development",
      icon: "agent",
      title: "Python AI agent development",
      fields: [
        { label: "Purpose", text: "AI agents that plan and carry out multi-step tasks by calling tools, such as searching records, drafting updates or creating tickets. Python handles **tool integrations**, **task orchestration** and **workflow execution**, with **scoped permissions** for each tool and **human approval** before high-impact actions." },
        { label: "Value", text: "Automation of complex, judgement-heavy workflows, with control and an audit trail." },
      ],
    },
    {
      id: "python-nlp",
      icon: "nlp",
      title: "Python natural language processing",
      fields: [
        { label: "Purpose", text: "Turning unstructured text into structured information. Capabilities include text classification, entity extraction (names, dates, amounts, products), sentiment analysis, document understanding and semantic search, using transformer models or LLMs depending on accuracy, cost and privacy needs." },
        { label: "Value", text: "Faster handling of emails, contracts, reviews and tickets." },
      ],
    },
    {
      id: "python-computer-vision",
      icon: "vision",
      title: "Python computer vision development",
      fields: [
        { label: "Purpose", text: "Interpreting images and video. Capabilities include image classification, object detection, image processing, visual inspection and **document image analysis** (deskewing, layout detection and OCR)." },
        { label: "Value", text: "Consistent inspection and data capture at a scale people cannot sustain manually." },
      ],
    },
    {
      id: "python-predictive-analytics",
      icon: "predict",
      title: "Python predictive analytics",
      fields: [
        { label: "Purpose", text: "Forecasting and anticipating outcomes. Capabilities include demand and sales forecasting, customer behaviour analysis, anomaly detection and decision-support dashboards fed by model outputs." },
        { label: "Value", text: "Better planning, earlier warnings and more confident decisions, always presented with appropriate uncertainty." },
      ],
    },
    {
      id: "python-ai-automation",
      icon: "automation",
      title: "Python AI automation",
      fields: [
        { label: "Purpose", text: "Coordinating intelligent workflows end to end. Python services read documents, classify and extract data, call business systems, and hand exceptions to people. They are scheduled or triggered by events." },
        { label: "Value", text: "Less repetitive manual work, with AI used only for the steps that genuinely need it." },
      ],
    },
    {
      id: "python-model-deployment",
      icon: "deploy",
      title: "Python AI model integration and deployment",
      fields: [
        { label: "Purpose", text: "Getting models into production safely. We provide **model serving** through APIs, batch and real-time **inference**, **model versioning** in a registry, staged rollouts, and **monitoring** of accuracy, drift, latency and cost." },
        { label: "Value", text: "AI that keeps working after launch, and can be improved or rolled back with confidence." },
      ],
    },
  ],
};

export const ECOSYSTEM = {
  title: "The Python AI and Machine Learning Ecosystem",
  intro: "Each library does a specific job, and most projects use only a few. Three stages are worth distinguishing:",
  stages: [
    { title: "Training", text: "creates or adapts a model from data." },
    { title: "Inference", text: "uses a trained model to make predictions or generate outputs." },
    { title: "Integration", text: "connects that model to applications and business systems." },
  ],
  headers: ["Technology", "What it does", "Typical stage", "When we use it"],
  // VERIFY (pack 10.2, 10.3): LangGraph, OpenCV, FastAPI and vector stores other than pgvector are ecosystem tools, not confirmed company tooling.
  rows: [
    ["NumPy", "Fast numerical arrays and mathematical operations, the foundation most scientific Python libraries build on", "Data, training, inference", "Almost always, directly or indirectly"],
    ["pandas", "Loading, cleaning, transforming and analysing tabular data", "Data preparation, analysis", "Structured business data, feature engineering, reporting"],
    ["scikit-learn", "Classical machine learning: classification, regression, clustering, preprocessing, pipelines and evaluation metrics", "Training, evaluation, inference", "Tabular prediction and baselines. Often the right first model."],
    ["PyTorch", "Deep learning: tensors, automatic differentiation, neural network modules and GPU training", "Training, fine-tuning, inference", "Custom and adapted deep learning models, open-weight LLM fine-tuning"],
    ["TensorFlow and Keras", "Deep learning frameworks. Keras 3 offers a high-level API that can run on JAX, TensorFlow or PyTorch. TensorFlow provides deployment tooling for servers, mobile and the browser.", "Training, deployment", "Existing TensorFlow estates, or where its deployment targets fit"],
    ["Hugging Face", "Hubs of pretrained models and datasets, plus the Transformers library for text, vision and audio models", "Inference, fine-tuning", "NLP, embeddings, vision and open-weight LLMs without training from scratch"],
    ["LangChain and LangGraph", "LangChain: components for LLM applications (model interfaces, retrievers, tools). LangGraph: stateful, multi-step agent workflows with checkpoints and human-in-the-loop steps.", "Integration and orchestration", "Complex LLM and agent workflows. Plain, well-tested code where a framework adds little."],
    ["FastAPI", "A modern Python web framework for building typed, documented APIs, with automatic OpenAPI documentation", "Integration", "Exposing models and AI workflows to other applications"],
    ["OpenCV", "Image and video processing: transformations, filtering, feature detection, camera input", "Pre- and post-processing", "Computer vision pipelines, document image clean-up"],
    ["Vector databases and embeddings", "Embedding models convert text or images into vectors that capture meaning. Vector stores (for example PostgreSQL with pgvector) find the most similar items quickly.", "Retrieval at inference time", "RAG, semantic search, recommendations and deduplication"],
  ],
  outro:
    "Libraries are not interchangeable. scikit-learn and PyTorch solve different problems, and a RAG system needs retrieval components, not a training framework. We choose the smallest set of well-supported tools that solves the problem, pin their versions, and keep them up to date.",
  // Only tools verified on the site's own service pages, with logo files available.
  logos: ["Python & Django", "PostgreSQL", "MongoDB", "Redis", "Docker", "AWS", "Azure", "Google Cloud"],
};

export const GENAI = {
  title: "Python for Generative AI and LLM Applications",
  intro:
    "Generative AI has moved quickly from experiments to business tools. The difference between an impressive demo and a dependable product lies in the engineering around the model, and Python is where that engineering is usually done. For complete solutions designed around your use case, see our [Generative AI Development](/services/aiservices/generative-ai-development) service.",
  buildTitle: "What we build",
  build: [
    "**LLM-powered applications** that draft, summarise, classify and transform content inside business workflows.",
    "**AI chatbots and business knowledge assistants** that answer staff or customer questions from approved sources.",
    "**RAG-powered enterprise search and document question-answering,** with citations back to the source passage.",
    "**AI agents and multi-step workflows** that plan, call tools and complete tasks.",
  ],
  reliableTitle: "The engineering that makes it reliable",
  reliable: [
    "**Tool calling and function execution:** the model requests actions, and Python code validates them, enforces permissions and executes them.",
    "**Structured outputs:** responses are constrained to a schema (for example JSON validated with Pydantic) so downstream systems can rely on them.",
    "**Embedding generation and vector search** for retrieval.",
    "**Prompt engineering:** clear instructions, examples and constraints, maintained in version control and tested like code.",
    "**Context management:** selecting what information the model sees, within its context limits and the user's permissions.",
    "**Model evaluation:** test sets of real questions with expected answers, scored automatically and reviewed by people, and re-run whenever prompts, models or data change.",
    "**AI safety and output validation:** checks for unsupported claims, prohibited content and data leakage, and defences against prompt injection.",
    "**Human-in-the-loop review** for outputs that affect customers, money or rights.",
  ],
  optionsTitle: "Four ways to use a model and when each makes sense",
  optionsHeaders: ["Option", "What it means", "Typical use", "Considerations"],
  options: [
    ["1. Use a foundation model through an API", "Call a commercial model (for example GPT or Claude) from your application", "The fastest route for most business applications", "Data handling terms, usage costs, provider dependency"],
    ["2. Deploy an open-weight model", "Run a model such as Llama or Mistral on your own cloud infrastructure", "Data must stay in your environment, or costs at scale favour self-hosting", "GPU infrastructure, operations and keeping the model updated"],
    ["3. Fine-tune an existing model", "Further train a model on your examples to adjust style, format or specialist behaviour", "Consistent formats, terminology or tasks that prompting and RAG cannot achieve", "Needs quality training examples and evaluation. Not needed for most applications. Retrieval is usually the better way to add knowledge."],
    ["4. Train a model from scratch", "Build a new model from initial weights", "Rarely justified. Mainly for organisations with unique data at very large scale.", "Requires very large datasets, substantial GPU compute, specialist expertise and significant cost"],
  ],
  optionsOutro:
    "For most business AI applications, the right starting point is option 1 or 2, combined with good retrieval, prompts and evaluation. Fine-tuning is a targeted tool, and training from scratch is almost never the economical choice.",
};

export const ML = {
  title: "Python Machine Learning and Predictive Intelligence",
  intro: "Most business AI value still comes from well-evaluated predictive models on data you already hold.",
  items: [
    { icon: "supervised", title: "Supervised learning", text: "Models learn from labelled examples. **Classification** predicts a category, such as fraud or not fraud, likely to churn, or the type of support ticket. **Regression** predicts a number, such as next month's demand, delivery time or customer lifetime value." },
    { icon: "unsupervised", title: "Unsupervised learning", text: "Models find structure without labels. **Clustering** groups similar customers or products, **anomaly detection** flags unusual transactions, readings or behaviour, and **pattern discovery** reveals relationships worth investigating." },
    { icon: "predict", title: "Predictive analytics", text: "Machine learning applied to planning: **demand forecasting** for stock and staffing, **customer behaviour analysis** for retention and cross-selling, and **operational predictions** such as equipment failure or delivery delays." },
    { icon: "evaluate", title: "Model evaluation", text: "A model is only as trustworthy as its evaluation. We split data into **training**, **validation** and **test** sets (respecting time order for forecasts), choose **metrics** that reflect business cost (precision versus recall, forecast error), compare against simple baselines, and check for **overfitting**, where a model memorises its training data but fails on new cases. We also check performance across different groups to surface unfair or uneven results." },
    { icon: "features", title: "Feature engineering", text: "Raw data rarely predicts well on its own. **Feature engineering** creates useful inputs, such as days since last order, rolling averages, seasonality markers or ratios, using domain knowledge from your team. It often matters more than the choice of algorithm." },
    { icon: "deploy", title: "Model deployment", text: "Models are served through APIs for real-time predictions, or run on schedules for batch scoring. Results are written back to CRM, ERP or dashboards where people act on them." },
  ],
  outro:
    "**Reliable data, honest evaluation and ongoing monitoring** determine success. Models degrade as behaviour, markets and data change (known as drift), so they are monitored and periodically re-evaluated and retrained. No model's accuracy can be guaranteed in advance. It is measured, reported and improved. Our [Machine Learning Development](/services/aiservices/machine-learning) service covers predictive models from data assessment through to monitored production deployment.",
};

export const PERCEPTION = {
  title: "Python Computer Vision and Natural Language Processing",
  groups: [
    {
      icon: "vision",
      title: "Computer vision",
      items: [
        "**Image classification:** sorting images into categories, such as product types or acceptable versus defective.",
        "**Object detection:** locating items within images, for example counting stock or spotting safety equipment.",
        "**Visual inspection:** detecting scratches, misalignments or missing components on production lines.",
        "**Document image processing:** cleaning, deskewing and detecting the layout of scans and photos.",
        "**Image segmentation:** outlining exact regions, such as damaged areas.",
        "**OCR integrations:** extracting text from images and scanned documents for downstream processing.",
        "**Video analysis,** where appropriate and lawful, such as counting or monitoring processes. This always requires careful privacy assessment.",
      ],
      examples: "Quality checks in manufacturing, reading delivery notes and invoices, verifying photos submitted with claims, and stock counting from shelf images.",
    },
    {
      icon: "nlp",
      title: "Natural language processing",
      items: [
        "**Text classification:** routing emails and tickets, tagging documents.",
        "**Sentiment analysis:** understanding tone in reviews and feedback.",
        "**Entity extraction and information extraction:** names, dates, amounts, product codes and clauses.",
        "**Text summarisation:** condensing long reports, calls and threads.",
        "**Semantic search:** finding documents by meaning, not just keywords.",
        "**Document processing and language understanding:** reading contracts, forms and correspondence into structured data.",
      ],
      examples: "Support ticket triage, contract review assistance, customer feedback analysis and knowledge-base search.",
    },
  ],
};

export const USE_CASES = {
  title: "Python AI for Business Applications",
  note: "These are illustrative development opportunities that show where Python AI fits well. They are not completed ClickMasters client projects, and any value depends on data quality, adoption and implementation.",
  headers: ["Use case", "Business challenge", "Python AI functionality", "Potential integrations", "Business value"],
  rows: [
    ["AI-powered customer support", "High volumes of repetitive questions", "LLM assistant grounded in help content, ticket classification, suggested replies", "Helpdesk, CRM, website chat", "Faster responses, agents focus on complex cases"],
    ["Enterprise knowledge assistant", "Staff struggle to find policies and procedures", "RAG over internal documents with permission-aware retrieval and citations", "SharePoint or intranet, identity provider", "Less time searching, more consistent answers"],
    ["Intelligent document processing", "Manual keying of invoices, forms and contracts", "OCR, layout analysis, entity extraction, validation rules, human review queue", "ERP, accounting, document storage", "Lower processing time and fewer errors"],
    ["AI-powered CRM", "Sales teams miss signals in customer data", "Lead scoring, churn risk, email summarisation, next-best-action suggestions", "CRM, email, calendar", "Better prioritisation and follow-up"],
    ["Predictive inventory management", "Stock-outs and overstock", "Demand models feeding reorder suggestions", "Inventory, ERP, suppliers", "Healthier stock levels"],
    ["Demand forecasting", "Planning based on gut feel", "Time-series forecasting with seasonality and promotions", "Sales data, data warehouse", "More confident planning"],
    ["AI-powered business analytics", "Reports describe the past but do not explain it", "Anomaly detection, driver analysis, natural-language summaries", "BI tools, databases", "Earlier insight into issues and opportunities"],
    ["Intelligent workflow automation", "Multi-step processes with manual hand-offs", "Classification, extraction and agents with approval steps", "Email, ERP, ticketing", "Less repetitive work, with control retained"],
    ["Document search and retrieval", "Keyword search misses relevant documents", "Embeddings and semantic search with filters", "Document management systems", "Faster, more relevant results"],
    ["AI agent management platform", "Multiple agents need oversight", "Agent orchestration, tool permissions, logs, evaluation dashboards", "Business systems the agents act on", "Safe scaling of AI automation"],
    ["Fraud and anomaly detection support", "Suspicious activity hidden in volume", "Anomaly and classification models that flag cases for investigators", "Transaction systems, case management", "Better targeting of human review"],
    ["Customer behaviour analysis", "Unclear why customers leave or buy", "Segmentation, churn modelling, purchase pattern analysis", "CRM, e-commerce, analytics", "Targeted retention and marketing"],
    ["Computer vision inspection", "Inconsistent manual inspection", "Defect detection models with confidence thresholds and operator review", "Cameras, MES, quality systems", "More consistent quality checks"],
    ["Intelligent enterprise search", "Knowledge scattered across systems", "Unified semantic search across sources, respecting access rights", "Intranet, CRM, ticketing, file stores", "One place to find information"],
    ["AI-powered SaaS features", "SaaS products need AI to stay competitive", "Python AI microservices for summarisation, recommendations, extraction", "SaaS backend (Node.js or Python), billing for usage", "New product value and differentiation"],
  ],
};

export const ARCHITECTURE = {
  title: "Python AI Application Architecture",
  intro: "Production AI is a system, not a model. A typical Python AI application has these layers:",
  layers: [
    { title: "Data ingestion", text: "Collect data from databases, files, APIs and documents, then validate formats and completeness on arrival." },
    { title: "Data processing", text: "Clean, deduplicate, transform and prepare data, with reproducible pipelines rather than one-off scripts." },
    { title: "Model development", text: "Train, evaluate and select models, or choose and configure foundation models, with experiments tracked and results recorded." },
    { title: "AI application layer", text: "Business rules, orchestration, prompts, retrieval logic and safeguards that turn model outputs into useful, safe actions." },
    { title: "API development", text: "Expose AI capabilities through secure, authenticated APIs, built with FastAPI or another suitable framework, with documented contracts." },
    { title: "Database and vector storage", text: "Structured data in relational databases such as PostgreSQL, documents in object storage, and embeddings in a vector store such as pgvector, with access controls throughout." },
    { title: "Model inference", text: "Run predictions or generate outputs in real time for interactive features, or in batches for large volumes." },
    { title: "Background processing", text: "Use queues and workers for long-running tasks such as document processing, bulk scoring and re-indexing, with retries and progress tracking." },
    { title: "Monitoring and observability", text: "Track model quality, drift, application errors, latency, token usage and cost, with alerts and dashboards." },
    { title: "Deployment and scaling", text: "Deploy containerised services on cloud infrastructure through CI/CD pipelines, with GPU resources only where needed and autoscaling for variable load." },
  ],
  note:
    "**Training and inference are different workloads.** Training is periodic and compute-intensive, often needing GPUs for hours or days. Inference runs continuously and must be fast and cost-efficient. It may run on CPUs, smaller GPUs or a provider's API. Planning them separately avoids paying for training-scale infrastructure all the time.",
};

export const RESPONSIBLE = {
  title: "Python AI Security, Privacy and Responsible AI",
  intro: "AI introduces new risks alongside familiar security concerns. We design for both.",
  groups: [
    {
      icon: "security",
      title: "Security",
      items: [
        "**Data protection:** encryption in transit and at rest, and data kept in agreed regions.",
        "**Secure API integration:** authenticated, rate-limited endpoints, and verified connections to AI providers.",
        "**Authentication and authorisation:** users and services are identified, and AI features and retrieved documents respect each user's permissions.",
        "**Sensitive data handling and access controls:** least-privilege access to training data, prompts, logs and models.",
        "**Secure secrets management:** API keys and credentials kept in secret stores, never in code or notebooks.",
      ],
    },
    {
      icon: "privacy",
      title: "Privacy",
      items: [
        "**Data minimisation:** only the data a use case needs, with personal data removed or masked where possible.",
        "**Data retention and deletion:** defined retention for prompts, outputs, logs and training data, and the ability to delete data on request.",
        "**UK GDPR and the Data Protection Act 2018** apply wherever personal data is processed. That includes lawful basis, transparency and data protection impact assessments where risk is high. The rules on automated decision-making, as updated by the Data (Use and Access) Act 2025, require safeguards such as meaningful human involvement and the ability to contest decisions that significantly affect people.",
      ],
    },
    {
      icon: "responsible",
      title: "Responsible AI",
      items: [
        "**Model evaluation** before launch and after every change.",
        "**Output validation:** schema checks, grounding checks and content filters.",
        "**Prompt injection:** treating all retrieved and user-supplied text as untrusted, separating instructions from data, and limiting what tools an AI can call.",
        "**Hallucination risks:** grounding answers in retrieved sources, showing citations, and designing interfaces that make uncertainty visible. AI outputs are not inherently accurate or unbiased, and they are treated accordingly.",
        "**Human oversight** for consequential decisions.",
        "**Auditability:** logs of inputs, outputs, model versions and approvals.",
        "**Model monitoring** for drift, quality and misuse.",
      ],
    },
  ],
  governanceTitle: "Governance",
  // VERIFY (pack 10.5 and section 9): legal content to be reviewed; UK AI policy may change.
  governance:
    "The UK currently regulates AI largely through existing laws and sector regulators (such as the ICO, FCA and CMA), guided by cross-sector principles including safety, transparency, fairness, accountability and contestability. Organisations operating in the EU may also have obligations under the EU AI Act. The appropriate requirements depend on the application, the data and its intended use. We help you design for them, but compliance is a shared responsibility that no technology or supplier can guarantee.",
};

export const STACK = {
  title: "Python AI Within Modern Software Architecture",
  intro: "Python AI services rarely stand alone. A common, effective architecture looks like this:",
  layers: [
    { name: "React or Next.js", text: "provides the user interface, with chat, review screens, dashboards and approval queues." },
    { name: "Node.js (often with Express.js)", text: "handles application workflows, users, sessions and integrations, calling AI services as needed." },
    { name: "Python services (FastAPI or Django)", text: "provide specialised AI and machine learning capabilities through internal APIs, such as predictions, retrieval, extraction and generation." },
  ],
  headers: ["Technology", "Role alongside Python AI"],
  rows: [
    ["React and Next.js", "Present AI results, stream responses and capture human feedback and approvals"],
    ["Node.js and Express.js", "Orchestrate application workflows and call Python AI APIs, or queue tasks for them"],
    ["MongoDB", "Store flexible documents such as conversation histories or extracted records"],
    ["PostgreSQL", "System of record, with pgvector for embeddings, keeping relational and vector data together"],
    ["REST APIs", "The default contract between applications and Python AI services"],
    ["GraphQL", "Flexible querying where AI results combine with complex application data"],
    ["FastAPI", "Typed, documented Python APIs for model inference and AI workflows"],
    ["Cloud infrastructure", "Containers, GPUs, object storage and managed databases on AWS, Azure or Google Cloud"],
    ["Vector databases", "Semantic retrieval for RAG and search"],
    ["External LLM providers", "Commercial foundation models accessed through their APIs, with data handling agreed"],
    ["Enterprise CRM and ERP platforms", "Sources of data for models, and destinations for predictions, summaries and automated updates"],
  ],
  outro:
    "The right architecture depends on the system. A small internal tool might be a single Python application. A SaaS product might separate the interface, application backend and AI services so each can scale and evolve independently.",
};

export const WHY = {
  title: "Why Choose ClickMasters as Your Python AI Development Company?",
  intro:
    "AI creates value only when it is connected to real processes, real data and real users. Our strength is combining AI engineering with the software engineering needed to put it to work.",
  items: [
    { icon: "ecosystem", title: "AI across the full range", text: "Machine learning, deep learning, NLP, computer vision, generative AI, RAG, AI agents and AI automation. Each has dedicated services on our site." },
    { icon: "production", title: "Production systems, not just prototypes", text: "Our Python AI developers build production systems using evaluation, monitoring and MLflow-tracked experiments." },
    { icon: "llm", title: "Model choice without bias", text: "Commercial models such as GPT and Claude, or open-weight models such as Llama and Mistral served in your own AWS or Azure account when data must stay in your environment." },
    { icon: "stack", title: "Full-stack integration", text: "React and Next.js interfaces, Node.js and Python back ends, and APIs into your CRM, ERP and line-of-business systems." },
    { icon: "data", title: "Data and database architecture", text: "PostgreSQL with pgvector, MongoDB and Redis, with data pipelines built to last." },
    { icon: "cloud", title: "Cloud and DevOps", text: "Containerised deployment, CI/CD and GPU resources only where they pay off." },
    { icon: "responsible", title: "Responsible by design", text: "UK GDPR-aware data handling, human oversight, auditability and honest communication about accuracy and limits." },
    { icon: "honest", title: "Honest advice", text: "If conventional software would solve your problem more reliably or cheaply than AI, we will say so." },
  ],
};

export const PROCESS = {
  title: "Our Python AI Development Process",
  intro:
    "Not every business problem needs machine learning. Sometimes well-designed conventional software, such as rules, workflows or better data, is more reliable and cost-effective. The process starts by finding out.",
  steps: [
    { title: "Business problem discovery", text: "We define the decision or task, who is affected, and what success looks like in measurable terms." },
    { title: "AI feasibility assessment", text: "We decide whether AI is the right tool, and which kind: rules, classical ML, deep learning, an LLM, RAG or an agent." },
    { title: "Data availability and quality assessment", text: "We check what data exists, its quality and coverage, and the legal basis for using it." },
    { title: "Solution architecture", text: "We design components, integrations, hosting, security and how people stay in control." },
    { title: "Model and technology selection", text: "We choose models, providers and libraries based on accuracy, cost, latency, privacy and maintainability." },
    { title: "Data preparation", text: "We clean, label, structure and build pipelines that can be re-run." },
    { title: "AI development and integration", text: "We build models, prompts, retrieval, agents and APIs, connected to your systems in iterative sprints." },
    { title: "Testing and model evaluation", text: "We run functional tests, evaluation sets, edge cases and comparisons against baselines and human performance." },
    // VERIFY (pack 10.7): confirm you help clients prepare DPIAs.
    { title: "Security and responsible AI review", text: "We review data protection, prompt-injection defences, fairness checks, DPIA support and approval workflows." },
    { title: "Production deployment", text: "We stage rollouts, train users and keep fallbacks available." },
    { title: "Monitoring and continuous improvement", text: "We track quality, drift, cost and feedback, with retraining and refinement as needed." },
  ],
  outro: "The exact stages and their depth depend on the problem, data and risk.",
};

// Plain text only (no `code` or **bold**): these strings are also the FAQPage JSON-LD.
export const FAQS = [
  { q: "What is Python AI development?", a: ["Python AI development is the use of the Python programming language and its AI ecosystem to build intelligent software. That includes machine learning models that predict and classify, deep learning for images and text, NLP and computer vision systems, and generative AI applications built on large language models. It covers the whole lifecycle: preparing data, building or selecting models, evaluating them, and deploying them as secure services integrated with business systems."] },
  { q: "Why is Python widely used for artificial intelligence?", a: ["Python combines readable syntax with the richest ecosystem of AI tools available. NumPy and pandas handle data, scikit-learn covers classical machine learning, PyTorch and TensorFlow power deep learning, and Hugging Face provides thousands of pretrained models. Most model providers offer official Python SDKs, and new research usually appears in Python first. Performance-critical computation runs in optimised C, C++ and GPU code underneath, so teams get both productivity and speed."] },
  { q: "What types of AI applications can be developed using Python?", a: ["Python is used for AI assistants and chatbots, RAG-based knowledge search, AI agents that complete multi-step tasks, predictive analytics such as demand forecasting and churn prediction, anomaly and fraud detection support, NLP for classifying and extracting information from text, computer vision for inspection and document processing, recommendation systems, and intelligent workflow automation. These are usually delivered as APIs that web applications, CRMs or ERPs can call."] },
  { q: "What is the difference between Python machine learning and deep learning?", a: ["Machine learning is the broad field of models that learn patterns from data. Classical machine learning, using libraries such as scikit-learn, XGBoost or LightGBM, works very well on structured, tabular business data, is efficient to train and is easier to explain. Deep learning is a subset that uses multi-layered neural networks, typically built with PyTorch or TensorFlow. It excels with unstructured data such as images, audio and free text, but usually needs more data and computing power. Generative AI models are a type of deep learning."] },
  { q: "Can Python be used to develop generative AI and LLM applications?", a: ["Yes. Python is the most common language for LLM applications. It can call commercial foundation models through official SDKs, run open-weight models such as Llama or Mistral on your own infrastructure, and orchestrate workflows with frameworks like LangChain or LangGraph, or with plain code. Python also handles embeddings, vector search for RAG, structured outputs, tool calling, evaluation and safety checks. Most business applications do not need fine-tuning or a custom-trained model."] },
  { q: "What is Python RAG development, and how does it work?", a: ["RAG, or retrieval-augmented generation, lets a language model answer from your own documents. In Python, the pipeline ingests documents and splits them into meaningful chunks, converts each chunk into an embedding that captures its meaning, and stores those embeddings in a vector database such as PostgreSQL with pgvector. When a user asks a question, the system retrieves the most relevant chunks, optionally reranks them, and passes them to the model with instructions to answer only from that context and cite sources."] },
  { q: "Can Python AI applications integrate with React, Next.js and Node.js?", a: ["Yes, and this is a common architecture. React or Next.js provides the user interface, Node.js handles application workflows, users and integrations, and Python provides AI and machine learning capabilities through internal APIs, often built with FastAPI. The services communicate over REST or through message queues for long-running tasks, and AI responses can be streamed to the interface. Each layer can then be built and scaled with the technology best suited to it."] },
  { q: "Which Python frameworks are used for AI and machine learning development?", a: ["The main options are scikit-learn for classical machine learning, PyTorch and TensorFlow (with Keras) for deep learning, and Hugging Face Transformers for pretrained language, vision and audio models. LangChain and LangGraph orchestrate LLM applications and agents, and FastAPI is commonly used to expose models as APIs. NumPy and pandas underpin data work, and OpenCV supports image processing. The right combination depends on the problem, and most projects use only a few of them."] },
  { q: "Can Python AI solutions be integrated into existing business software?", a: ["Yes. Python AI capabilities are typically packaged as secure APIs that existing systems call. They can also run as background services that read from and write to your databases, CRM, ERP or document management systems. Integration includes authentication, respecting user permissions, mapping data between systems, handling errors and fallbacks, and logging for audit. Predictions or AI outputs then appear where people already work, rather than in a separate tool."] },
  { q: "How much does Python AI development cost in the UK?", a: ["Cost depends on the business problem and technical scope. The main factors are project complexity, data availability and quality, model selection, whether you use a provider's API or need fine-tuning or custom training, infrastructure and GPU requirements, ongoing third-party AI usage costs, the number of system integrations, security and evaluation needs, and deployment and maintenance. A focused proof of concept costs far less than a production platform. The most reliable starting point is an AI project assessment covering feasibility, data readiness and a scoped estimate."] },
];

export const FINAL_CTA = {
  title: "Put Python AI to Work",
  titleAccent: "in Your Business",
  body: {
    text: "The most valuable AI is focused: it forecasts what you need to plan, reads what your team spends hours processing, answers questions from knowledge you already own, and handles routine steps so people can concentrate on judgement. Custom Python AI applications make that possible when they are built on reliable data, evaluated honestly and integrated into the systems your business runs on. For workflows where AI needs to take action as well as advise, our [[link]] service builds agents with scoped tools, human approval and full audit trails. Tell us about the problem you want to solve. We will assess feasibility, data readiness and the right approach, including whether AI is the best answer at all.",
    link: { href: "/services/aiservices/ai-agent-development", anchor: "AI Agent Development" },
  },
  bring: ["The decision or task you want AI to help with", "What data you have, and where it lives", "The systems the results need to reach"],
};

export const SCHEMA_SERVICE = {
  name: "Python AI Development Services",
  alternateName: "Python AI Development",
  serviceType: [
    "Python AI development services",
    "Custom Python AI development",
    "Python machine learning development",
    "Python deep learning development",
    "Python generative AI development",
    "Python LLM application development",
    "Python RAG development",
    "Python AI agent development",
    "Python natural language processing",
    "Python computer vision development",
    "Python predictive analytics",
    "Python AI automation",
    "Python AI model integration and deployment",
  ],
  description:
    "Python AI development services for UK businesses: machine learning, deep learning, LLM and RAG applications, AI agents, NLP and computer vision, delivered as secure, monitored Python services integrated with existing business software.",
  catalogName: "Python AI development services",
  catalog: [
    "Custom Python AI development",
    "Python machine learning development",
    "Python deep learning development",
    "Python generative AI development",
    "Python LLM application development",
    "Python RAG development",
    "Python AI agent development",
    "Python natural language processing",
    "Python computer vision development",
    "Python predictive analytics",
    "Python AI automation",
    "Python AI model integration and deployment",
  ],
  relatedServicePath: "/services/aiservices/ai-development",
};

/** Social sharing image (opengraph-image.tsx). */
type OgTone = "plain" | "purple" | "teal" | "sun";
export const OG: { title: string; accent: string; rows: [string, OgTone][][] } = {
  title: "Python AI Development",
  accent: "Intelligent, production-ready business applications",
  rows: [
    [["Data", "plain"], ["Documents", "plain"], ["APIs", "plain"]],
    [["PyTorch · scikit-learn · Hugging Face · LangChain", "purple"]],
    [["ML", "teal"], ["LLM & RAG", "teal"], ["Agents", "teal"]],
    [["Secure Python API · monitored", "sun"]],
  ],
};
