import type { AiServicePageContent } from "../../../lib/ai-service-page";

/*
 * /services/ai-services/custom-ai-development. Expanded from the "Custom AI Development"
 * section of /services/ai-services/ai-development. Rich strings use [anchor](/path).
 */
export const CONTENT = {
  slug: "custom-ai-development",
  name: "Custom AI Development",
  seo: {
    // Search Console query map postmortem (10 Dec 2026): carry "bespoke" and "company" in the title.
    title: "Custom & Bespoke AI Development Company UK",
    description:
      "Custom AI development company for UK businesses: bespoke AI software, custom AI solutions and AI applications built around your process, data and systems.",
  },
  schema: {
    alternateName: "Bespoke AI Development",
    serviceType: ["Custom artificial intelligence software development", "Custom machine learning development"],
    description:
      "Design and development of bespoke AI software, delivering the model layer, application logic, APIs and user interface as one product integrated with existing business systems.",
  },
  hero: {
    eyebrow: "Custom AI Development UK",
    title: "Custom AI Development Services in the UK:",
    titleAccent: "Bespoke AI Software Built Around Your Process and Data",
    lead:
      "ClickMasters builds bespoke AI software where off-the-shelf tools fall short. We deliver the model, the application logic, the APIs and the interface your team works in as one product, designed to fit the way your business already operates and the systems it already runs.",
    audience:
      "For operations, finance and product leaders who have a specific decision or task to improve, data to work with, and no packaged tool that fits.",
    stats: [
      { value: "6–8 weeks", label: "Typical MVP pilot" },
      { value: "One product", label: "Model, app and APIs" },
      { value: "AWS · Azure · GCP", label: "Cloud deployment" },
      { value: "Model-agnostic", label: "No vendor lock-in" },
    ],
    figureLabel: "How a custom AI product comes together",
    flow: [
      { title: "Define the decision", text: "The task the AI supports and the acceptance criteria it must meet." },
      { title: "Build the model layer", text: "Prompting, retrieval, fine-tuning or classic ML, chosen on evidence." },
      { title: "Wrap it in software", text: "Interface, business rules, permissions and audit trail." },
      { title: "Integrate and monitor", text: "Connected to your systems and tracked after launch." },
    ],
    figcaption: "Integration is designed in from the start, not added at the end.",
  },
  overview: {
    heading: "What Is Custom AI Development?",
    paragraphs: [
      "Custom AI development means building AI software around one organisation's process and data rather than adapting a generic product. The result is usually a working application, such as an internal copilot, an AI feature inside an existing SaaS product, or a decision-support dashboard, rather than a standalone model that someone else must integrate.",
      "The model is only one part. Most of the engineering effort goes into the software around it: the screens people use, the business rules that decide what happens with a model's output, access control, logging, and connections to the CRM, ERP and data platforms you already run. Treating these as one product is what moves a pilot into daily use.",
      "Custom AI is one of the capabilities covered by our [AI development services](/services/ai-services/ai-development). When the bulk of the work is application engineering rather than AI, our [custom software development services](/services/software-development/custom-software-development) team leads the build and we add the AI components where they earn their place.",
    ],
  },
  problems: {
    heading: "Problems Custom AI Solves",
    intro: "Teams usually come to us after a packaged tool has hit its limits, or when a pilot works in testing but cannot reach the data or workflows it needs.",
    items: [
      { title: "Tools that do not fit the workflow", text: "Generic AI products force staff to copy information between screens because they cannot see your records or follow your rules." },
      { title: "No access to proprietary data", text: "The knowledge that makes your business different sits in internal systems a third-party tool cannot reach safely." },
      { title: "Vendor roadmap and pricing risk", text: "Building on one provider's product ties your costs and features to their decisions; a custom layer keeps you free to switch models." },
      { title: "Pilots that never reach production", text: "Prototypes built without integration, security or monitoring stall when the time comes to roll them out." },
    ],
  },
  applications: {
    heading: "Custom AI Solutions: Practical Applications",
    intro: "Examples of what custom AI software can look like. Each one is scoped to a defined task and measured against agreed acceptance criteria.",
    items: [
      { title: "Internal copilots", text: "Assistants for operations and finance teams that draft, check and summarise using your own records and policies." },
      { title: "AI features in a SaaS product", text: "Search, summarisation, classification or recommendations added to an existing product, with per-customer data isolation." },
      { title: "Decision-support dashboards", text: "Model outputs shown alongside the reasons behind them, so managers can see why a case was flagged." },
      { title: "Customer and partner portals", text: "Self-service portals where AI answers questions, pre-fills forms or triages requests before a person picks them up." },
      { title: "Document-heavy back-office tools", text: "Applications that read incoming documents, extract the fields that matter and route exceptions to the right person." },
      { title: "Quality and compliance checks", text: "Automated first-pass reviews of records against your rules, with every decision logged for audit." },
    ],
  },
  process: {
    heading: "How We Build Custom AI Software",
    intro: "We define the decision or task first, then build the model layer and the software around it together, so the result can be tested end to end from the first sprint.",
    steps: [
      { title: "Discovery and acceptance criteria", text: "Agree the task, the users, the systems involved and what good output looks like, including a check on whether an existing product would do the job.", output: "Problem statement, success metrics and scope" },
      { title: "Data and integration review", text: "Map the data sources, access rules and APIs the application needs, and the security constraints around them.", output: "Data readiness and integration plan" },
      { title: "Model approach", text: "Benchmark prompting, retrieval, fine-tuning or classic machine learning against a test set drawn from your real data.", output: "Evaluated model choice with cost per request" },
      { title: "Application build", text: "Interface, business rules, permissions and audit logging built in two-week sprints with weekly progress reviews.", output: "Working application in a test environment" },
      { title: "Testing and roll-out", text: "Functional, security and user acceptance testing, then a staged release to your cloud environment.", output: "Production release and runbook" },
      { title: "Monitoring and iteration", text: "Accuracy, latency, cost and usage tracked after launch, with retraining or prompt changes as needs evolve.", output: "Monitoring dashboard and review cycle" },
    ],
  },
  tech: {
    heading: "Technologies We Use for Custom AI",
    intro: "We choose components on measured accuracy, cost and data requirements for each project rather than committing to one provider in advance.",
    groups: [
      { title: "AI & data", items: ["Python", "PyTorch", "Hugging Face", "LangChain", "scikit-learn"] },
      { title: "Applications", items: ["React", "Next.js", "Node.js", "Django"] },
      { title: "Data & infrastructure", items: ["PostgreSQL", "Docker", "AWS", "Microsoft Azure"] },
    ],
  },
  compliance: {
    heading: "UK Compliance Considerations",
    paragraphs: [
      "Custom AI often processes personal data, so we design with UK GDPR in mind from the start: data minimisation, role-based access and the technical detail your team needs for a Data Protection Impact Assessment.",
      "Where an AI output contributes to decisions with legal or similarly significant effects on people, UK GDPR sets specific safeguards, so we keep a person in the loop and log the reasons behind each recommendation. We also follow the ICO's [guidance on AI and data protection](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/).",
    ],
  },
  extraSections: [
    {
      id: "bespoke-ai-development",
      placement: "afterOverview",
      tone: "white",
      eyebrow: "Bespoke AI",
      heading: "Bespoke AI Development for UK Businesses",
      paragraphs: [
        "Bespoke AI development and custom AI development describe the same service: AI software designed for one organisation's task, data and systems, rather than a general product configured to fit. The model underneath is often the same one a packaged tool uses. The difference is how tightly the work is defined, tested and connected to your business.",
        "A bespoke AI project rests on a few commitments that are agreed before any code is written:",
      ],
      list: [
        "A clearly defined business task: one decision or job the software supports, such as classifying incoming documents or drafting a first reply, with named users and a known starting point.",
        "Your own data, with controlled access: the system reads only the sources it needs, through permissions your team approves, and that access is logged.",
        "Acceptance criteria agreed before development: what a correct output looks like, the error rate the business can tolerate and the cases that must always go to a person.",
        "Testing with measurable results: the system is scored against a test set drawn from real examples, so performance is reported as numbers rather than impressions.",
        "A defined point to stop or reassess: if testing shows the approach cannot meet the agreed requirements, the project pauses for a decision before more budget is committed.",
        "UK GDPR considered from the start: data minimisation, lawful basis, retention, and the information needed for a Data Protection Impact Assessment where one is required.",
      ],
      after: [
        "Compliance stays with your organisation as the data controller. We design with UK GDPR in mind and provide the technical documentation your data protection lead needs, but no supplier can certify a system as compliant on your behalf.",
      ],
    },
    {
      id: "custom-vs-off-the-shelf",
      placement: "afterApplications",
      tone: "white",
      eyebrow: "Build or buy",
      heading: "Custom AI Solutions vs Off-the-Shelf AI Tools",
      paragraphs: [
        "Off-the-shelf AI tools are products you subscribe to and configure. Custom AI solutions are built for your process and run where you decide. Neither is better in general: the right choice depends on how closely an existing product already fits the task.",
      ],
      table: {
        caption: "Comparison of custom AI solutions and off-the-shelf AI tools",
        headers: ["Factor", "Custom AI solution", "Off-the-shelf AI tool"],
        rows: [
          ["Process fit", "Built around your workflow, rules and exceptions", "Your process adapts to the product's features and settings"],
          ["Data access", "Connects to internal systems and proprietary data through agreed integrations", "Limited to the connectors and data formats the vendor supports"],
          ["Data processing environment", "Can run in a cloud account and region you choose, subject to the model provider used", "Processed in the vendor's environment, under its terms and data locations"],
          ["Cost structure", "Upfront build cost, then hosting, model usage and support", "Subscription or per-user fees, usually with a low upfront cost"],
          ["Model provider flexibility", "The model can be changed when testing shows a better or cheaper option", "Tied to the models and roadmap the vendor chooses"],
          ["Implementation time", "Longer: discovery, build, testing and integration come first", "Shorter: often usable soon after set-up, where the product fits as supplied"],
        ],
      },
      after: [
        "If an off-the-shelf product already meets the requirement at an acceptable cost and risk, it is usually the better choice, and a good supplier should tell you so. Many businesses use both: packaged tools for general productivity, and a custom layer where their own data or process makes the difference. Our article on [custom AI software vs off-the-shelf AI tools](/resources/blog/custom-ai-software-vs-off-the-shelf-ai-tools) walks through that decision in more detail.",
      ],
    },
    {
      id: "what-gets-built",
      placement: "afterProcess",
      tone: "white",
      eyebrow: "Model approaches",
      heading: "Custom AI Software Development and Custom Machine Learning: What Gets Built",
      paragraphs: [
        "Custom AI software is rarely just a model. It is a model approach chosen for the task, wrapped in application logic, validation and integrations. Four approaches cover most projects, and one product often combines two of them.",
      ],
      itemColumns: "sm:grid-cols-2",
      items: [
        { title: "Prompting a pre-trained model", text: "An existing language model is instructed through carefully designed prompts, with output validation and application logic around it to check the format, apply business rules and catch errors. Suited to drafting, summarising and classification, and usually the quickest route to a working version. This is the core of our [generative AI development](/services/ai-services/generative-ai-development) work." },
        { title: "Retrieval-augmented generation (RAG)", text: "Your documents are indexed so the system retrieves the relevant passages when a question is asked and answers from them, with the sources shown. Suited to company knowledge that changes often, such as policies, product information and procedures, because updating a document updates the answers. See [retrieval-augmented generation services](/services/ai-services/rag-development)." },
        { title: "Fine-tuning", text: "A model is further trained on a curated set of examples so it reliably follows specialised formats, terminology and task behaviour. Fine-tuning teaches a model how to respond rather than what the latest facts are, so it is often paired with retrieval. See [LLM fine-tuning](/services/ai-services/llm-development-fine-tuning)." },
        { title: "Custom machine learning", text: "Models trained on your structured data, such as transactions, sensor readings or customer records, for forecasting, scoring, anomaly detection and recommendations. These are not language models: they predict a number or a category from historic patterns. See our [machine learning development](/services/ai-services/machine-learning) service." },
      ],
      after: [
        "The approach is not fixed in advance. It follows from the business requirement and from testing: candidate approaches are compared against examples from your own data, and the choice is made on measured accuracy, cost per request and maintenance effort. Often the simplest approach that meets the acceptance criteria is the one that goes into production.",
      ],
    },
    {
      id: "cost-factors",
      placement: "beforeRelated",
      tone: "faint",
      eyebrow: "Budgeting",
      heading: "What Affects the Cost of Custom AI Development?",
      paragraphs: [
        "There is no standard price for custom AI development, because the cost is driven more by the work around the model than by the model itself. Six factors account for most of the difference between a small, contained project and a large one.",
      ],
      items: [
        { title: "Data preparation", text: "Finding, cleaning, labelling and documenting the data the system needs. Well-organised data shortens this stage; scattered spreadsheets, scanned documents and inconsistent records lengthen it." },
        { title: "Number of integrations", text: "Each connection to a CRM, ERP, document store or internal API needs mapping, authentication, error handling and testing. Read-only access is simpler than writing data back." },
        { title: "Model approach", text: "Prompting a hosted model is usually quicker to build than fine-tuning or training a custom machine learning model, which need curated training data, more evaluation and more compute." },
        { title: "User interface requirements", text: "An API, or a feature inside an existing screen, needs less work than a new web or mobile application with its own users, roles, dashboards and accessibility requirements." },
        { title: "Hosting and security requirements", text: "Private cloud deployment, specific data residency, single sign-on, detailed audit logging and security reviews all add design and testing work." },
        { title: "Ongoing model usage, hosting and support", text: "Costs continue after launch: model usage charged by the provider, hosting, monitoring, updates when models or data change, and support. Estimate these alongside the build cost, not after it." },
      ],
      after: [
        "A reliable estimate needs these factors to be known, which is why pricing is confirmed after discovery rather than before it.",
      ],
    },
    {
      id: "choosing-a-company",
      placement: "beforeRelated",
      tone: "white",
      eyebrow: "Buyer's checklist",
      heading: "How to Choose a Custom AI Development Company",
      paragraphs: [
        "A good proof of concept shows that a model can work. It does not show how a supplier will handle your data, your systems, or a project that does not go to plan. These questions help you compare custom AI development companies on what decides whether a system reaches daily use:",
      ],
      list: [
        "How is AI performance measured? Look for a test set drawn from your own examples and acceptance criteria agreed in writing, not a general accuracy claim.",
        "What happens if the system fails the acceptance criteria? There should be a defined point to stop, change approach or reduce scope, with the cost implications explained.",
        "Where is data processed? Ask which cloud region and sub-processors are used, and what is retained, including by the model provider.",
        "Which model providers are involved? Ask whether the design allows a change of provider, and how a model change would be tested.",
        "Who owns the source code and project assets? Check that the contract covers code, prompts, trained models, evaluation data and documentation.",
        "How are integrations and permissions managed? The system should have the least access it needs, with credentials stored securely and actions logged.",
        "What support is available after launch? Ask about monitoring, response times, model updates, and who maintains the system if your team takes it over.",
        "When is an off-the-shelf solution preferable? A supplier that answers this honestly is more likely to recommend a build only when one is justified.",
      ],
      after: [
        "If you are still deciding which kind of AI work you need, our [AI services overview](/services/ai-services) shows where custom development sits alongside consulting, automation and other AI capabilities.",
      ],
    },
  ],
  industries: {
    heading: "Where Custom AI Helps Most",
    intro: "Custom builds pay off where data and workflows are specific to the business. Two sectors where that is common:",
    items: [
      { href: "/industries/enterprise-saas", title: "Enterprise SaaS", text: "AI features inside multi-tenant products, with tenant data isolation and model costs tracked per customer." },
      { href: "/industries/finance", title: "Finance & Fintech", text: "Decision-support tools for reconciliation, risk review and audit preparation, with explainable outputs." },
    ],
  },
  related: {
    heading: "Related AI Services",
    intro: "Custom AI products usually combine several capabilities. These are the ones most often paired with it.",
    items: [
      { href: "/services/ai-services/ai-development", title: "AI Development Services", text: "The full AI lifecycle, from discovery to monitored production systems." },
      { href: "/services/ai-services/llm-development-fine-tuning", title: "LLM Development & Fine-Tuning", text: "Adapt a language model to your terminology, tone and output formats." },
      { href: "/services/ai-services/rag-development", title: "RAG Development", text: "Ground answers in your own documents, with citations and permissions." },
      { href: "/services/software-development/web-application-development", title: "Web Application Development", text: "The secure, scalable web application layer around your AI features." },
      { href: "/hire/ai-developers", title: "Hire AI Developers", text: "Add ML, LLM and automation engineers to your own team." },
    ],
  },
  faqs: [
    {
      q: "Is bespoke AI development different from custom AI development?",
      a: ["No. The two terms are used interchangeably for AI software designed around one organisation's task, data and systems. Some suppliers prefer \"bespoke\" to stress that the work is made to order, but the scope, process and deliverables are the same."],
    },
    {
      q: "When is custom AI development better than an off-the-shelf tool?",
      a: ["When the task depends on your own data or rules, needs to sit inside existing workflows, or must run in infrastructure you control. If a packaged product covers the need at lower cost, we will say so during discovery."],
    },
    {
      q: "What kinds of custom AI solutions can you build?",
      a: ["Common examples are internal copilots for operations and finance teams, AI features inside SaaS products, document processing tools, decision-support dashboards, customer and partner portals, and automated first-pass quality checks. Each one supports a specific task rather than being a general-purpose assistant."],
    },
    {
      q: "Do custom AI development services include machine learning?",
      a: ["Yes. Alongside work with language models, a custom AI project can include machine learning models trained on your structured data, for example to forecast demand, score leads or risk, detect anomalies or recommend products. Projects that are mainly predictive are covered by our [machine learning services](/services/ai-services/machine-learning)."],
    },
    {
      q: "Can you build a custom AI application for web or mobile?",
      a: ["Yes. AI features can be delivered as a new web application, built into an existing web product, or exposed through an API that a mobile app calls. The application layer is built with our [web application development](/services/software-development/web-application-development) and [mobile app development](/services/software-development/mobile-app-development) teams."],
    },
    {
      q: "Do you work with businesses in London and elsewhere in the UK?",
      a: ["Yes. We work with businesses in London and across the rest of the UK. Discovery workshops and progress reviews usually run remotely, and in-person sessions can be arranged where a project needs them."],
    },
    {
      q: "How much data do we need for a custom AI project?",
      a: ["It depends on the approach. Prompting and retrieval can often start from your existing documents plus a modest set of well-chosen test examples. Fine-tuning needs a curated set of example inputs and outputs, and custom machine learning needs enough historic records to show the pattern being predicted. A data review during discovery checks whether what you have is enough before build work starts."],
    },
    {
      q: "Can we start with a proof of concept?",
      a: ["Yes. A proof of concept tests one task against your own data and the agreed acceptance criteria before you commit to a full build. It shows whether the approach works well enough and what a production version would need; if it falls short, you have a clear point to stop or change direction."],
    },
    {
      q: "How long does a custom AI project take?",
      a: ["Most functional MVP pilots launch within 6–8 weeks. Full enterprise solutions with several integrations and a staged roll-out typically take 3–6 months, depending mainly on data readiness and access to internal systems."],
    },
    {
      q: "How much does custom AI development cost in the UK?",
      a: ["There is no fixed price list. Cost depends mainly on data preparation, the number of integrations, the model approach, the interface, hosting and security, and running costs after launch. Our [AI development engagement packages](/services/ai-services/ai-development#packages) give a starting reference, and we provide a fixed quote after discovery."],
    },
    {
      q: "Will we own the code and the models?",
      a: ["Ownership terms are agreed in the contract before work starts. Systems are deployed into cloud accounts you control, and we document models, prompts and data pipelines so your team can maintain them."],
    },
  ],
  cta: {
    title: "Tell Us the Task.",
    titleAccent: "We Will Design the AI Product Around It.",
    body: {
      text: "Share the process you want to improve, the data you have and the systems involved. If you would rather grow your own team, you can also [[link]].",
      link: { anchor: "hire AI developers", href: "/hire/ai-developers" },
    },
    bring: ["The task or decision to improve", "Where the data lives today", "The systems it must connect to"],
  },
  og: {
    title: "Custom AI Development",
    accent: "Bespoke AI software for UK teams",
    rows: [
      [["Interface · Business rules", "purple"]],
      [["Model", "plain"], ["APIs", "plain"], ["Audit", "plain"]],
      [["Your data", "teal"], ["Your cloud", "teal"]],
      [["CRM · ERP · Data platforms", "sun"]],
    ],
  },
} satisfies AiServicePageContent;
