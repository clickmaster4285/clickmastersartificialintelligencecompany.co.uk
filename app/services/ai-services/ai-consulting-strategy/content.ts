import type { AiServicePageContent } from "../../../lib/ai-service-page";

/*
 * /services/ai-services/ai-consulting-strategy. Expanded from the "AI Consulting and
 * Strategy" section of /services/ai-services/ai-development.
 *
 * SEO audit 16 Dec 2026, ticket CAU-03: this existing page targets the "AI consultancy"
 * cluster (AI consultancy, AI consultancy UK / London / services / firm, data and AI
 * consultancy, generative AI consultancy). Do not create a separate consultancy page;
 * the URL is unchanged. London delivery is remote only (see app/locations/london).
 */
export const CONTENT = {
  slug: "ai-consulting-strategy",
  name: "AI Consultancy & Strategy",
  seo: {
    // Rendered as "AI Consultancy UK: Strategy to Delivery | ClickMasters" (54 chars).
    title: "AI Consultancy UK: Strategy to Delivery",
    description:
      "AI consultancy for UK businesses: we find the AI use cases worth funding, assess data readiness and plan implementation, from strategy to delivery.",
  },
  schema: {
    alternateName: "AI Strategy Consulting",
    serviceType: ["AI consultancy", "Artificial intelligence consulting", "AI strategy"],
    description:
      "AI consultancy that identifies where AI fits in an organisation, assesses data and technical readiness, recommends build or buy, selects suitable solutions and produces a phased implementation roadmap.",
  },
  hero: {
    eyebrow: "AI Consultancy UK",
    // H1: "AI Consultancy for UK Businesses: Strategy to Delivery" (54 chars).
    title: "AI Consultancy for UK Businesses:",
    titleAccent: "Strategy to Delivery",
    // Featured answer to "What does an AI consultancy do?" (52 words).
    lead:
      "An AI consultancy helps a business decide where artificial intelligence is worth using and how to deliver it. It identifies suitable use cases, assesses data and technical readiness, compares building with buying, selects appropriate solutions and produces a phased implementation plan, then supports the move from strategy to practical delivery.",
    audience:
      "For organisations at the start of their AI programme, and for teams with a stalled pilot that need an independent technical view.",
    stats: [
      { value: "Written roadmap", label: "Yours to keep" },
      { value: "Build or buy", label: "Independent advice" },
      { value: "Value × feasibility", label: "Use-case scoring" },
      { value: "With or without us", label: "Act on it your way" },
    ],
    figureLabel: "From ideas to a phased plan",
    flow: [
      { title: "Collect use cases", text: "Ideas from every team, in one inventory." },
      { title: "Score them", text: "Value, feasibility, data readiness and risk." },
      { title: "Check the foundations", text: "Data, architecture and existing pipelines." },
      { title: "Plan the phases", text: "ROI mapping and a sequenced roadmap." },
    ],
    figcaption: "Every recommendation includes the evidence behind it.",
  },
  overview: {
    heading: "What Does an AI Consultancy Do?",
    paragraphs: [
      "An AI consultancy turns a broad ambition, often a board asking the organisation to \"do something with AI\", into a short list of use cases worth funding and a realistic plan to deliver them. It combines business analysis, data assessment and architecture review, so the recommendations are both valuable and buildable.",
      "Our consultants are the same engineers who deliver our [AI development services](/services/ai-services/ai-development), which keeps advice grounded in what systems actually cost to build and run. Part of every engagement is checking whether an existing product would solve the problem more cheaply than a custom build; when it would, we say so. You can see how consultancy fits alongside the rest of our work on the [AI services](/services/ai-services) overview.",
      "If you want an early sense of value and readiness before speaking to us, try our [AI ROI calculator](/resources/free-tools/ai-roi-calculator) and [AI readiness assessment](/resources/free-tools/ai-readiness-assessment).",
    ],
  },
  problems: {
    heading: "Problems AI Consultancy Solves",
    intro: "Most stalled AI programmes share the same handful of causes.",
    items: [
      { title: "Scattered pilots", text: "Several experiments across teams, none with a route to production or an owner." },
      { title: "Unclear return on investment", text: "No agreed way to compare the value of one use case against another." },
      { title: "Pressure without a plan", text: "Leadership wants progress on AI but there is no shared roadmap or budget logic." },
      { title: "Unknown data readiness", text: "Nobody is sure whether the data needed is available, clean or allowed to be used." },
    ],
  },
  applications: {
    heading: "What You Receive",
    intro: "Deliverables are written for both business and technical readers, so they can be used to secure budget and to brief a delivery team.",
    items: [
      { title: "Use-case inventory", text: "Every candidate use case, scored on value and feasibility, with a recommended shortlist." },
      { title: "Data readiness assessment", text: "Which data exists, its quality and access, and what must change before build." },
      { title: "Architecture discovery", text: "How AI would fit your current systems, with a build-or-buy recommendation." },
      { title: "ROI mapping and roadmap", text: "Expected benefits, costs and risks per use case, sequenced into phases." },
      { title: "Audit of existing ML pipelines", text: "An independent review of models and pipelines already in place." },
    ],
  },
  process: {
    heading: "How an AI Consultancy Engagement Runs",
    intro: "Engagements combine workshops with business and technical stakeholders and a written assessment you keep.",
    steps: [
      { title: "Stakeholder workshops", text: "Gather goals, pain points and ideas from business and technical teams.", output: "Use-case long list" },
      { title: "Scoring", text: "Score each use case on value, feasibility, data readiness and risk with the people who own it.", output: "Scored inventory and shortlist" },
      { title: "Data and architecture review", text: "Assess data sources, quality and access, plus the systems AI would need to connect to.", output: "Readiness and architecture findings" },
      { title: "Build-or-buy analysis", text: "Compare custom builds with existing products for each shortlisted use case.", output: "Build-or-buy recommendation" },
      { title: "Roadmap", text: "Sequence use cases into phases with costs, benefits, dependencies and governance needs.", output: "Phased roadmap and ROI map" },
    ],
  },
  tech: {
    heading: "Platforms We Assess",
    intro: "Our reviews cover the commercial and open-source platforms organisations most often run or consider.",
    groups: [
      { title: "AI & data", items: ["Python", "Commercial model APIs", "Open-weight models", "MLflow"] },
      { title: "Cloud", items: ["AWS", "Microsoft Azure", "Google Cloud"] },
      { title: "Business systems", items: ["Salesforce", "SAP ERP", "Microsoft Dynamics", "ServiceNow"] },
    ],
  },
  compliance: {
    heading: "Governance and UK Regulation",
    paragraphs: [
      "Roadmaps include the governance each use case needs: UK GDPR and Data Protection Impact Assessments, the ICO's [guidance on AI and data protection](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/), and sector rules such as FCA Consumer Duty or MHRA medical device regulation where relevant.",
      "We also recommend practical controls, such as human oversight for consequential decisions, model documentation and monitoring, so responsible AI is built into delivery rather than reviewed at the end.",
    ],
  },
  /*
   * Step 5 SEO task (Dec 2026): CON-1 to CON-4; CAU-03 (16 Dec 2026) renamed them to the
   * AI consultancy cluster and added the generative AI, comparison and London sections.
   * VERIFY with the owner: each service listed is offered on its own as well as in a full
   * engagement (including AI governance planning and model development consulting for
   * in-house teams), and the "short written recommendation with the test evidence".
   */
  extraSections: [
    {
      id: "ai-consultancy-services",
      placement: "afterOverview",
      tone: "white",
      eyebrow: "What we offer",
      heading: "AI Consultancy Services",
      paragraphs: [
        "AI consultancy is sold under many names, including AI strategy consulting and AI advisory. These are the AI consultancy services we provide, each available on its own or as part of a full engagement that runs from strategy towards delivery.",
      ],
      items: [
        { title: "AI opportunity assessment", text: "Collecting candidate use cases from across the organisation and scoring them on value, feasibility, data readiness and risk." },
        { title: "AI strategy and roadmap", text: "A phased plan with costs, benefits and dependencies that a board can approve or reject." },
        { title: "Data and readiness assessment", text: "Which data the priority use cases depend on, who owns it, what condition it is in and what must change first." },
        { title: "Solution architecture", text: "How AI would connect to your current systems, with a build-or-buy comparison that includes running costs." },
        { title: "Implementation planning", text: "Scope, sequencing, evaluation criteria and the team needed for the first build, so delivery can start from a clear brief." },
        { title: "Technical guidance", text: "Independent advice on model choice, evaluation and hosting for in-house teams, and review of an AI pilot that has stalled." },
        { title: "AI governance planning", text: "The controls each use case needs, such as human review, documentation, monitoring and data protection impact assessments." },
      ],
    },
    {
      id: "data-and-ai-consultancy",
      placement: "afterApplications",
      tone: "white",
      eyebrow: "Data first",
      heading: "Data and AI Consultancy",
      paragraphs: [
        "Most AI plans fail on data, not on models. A use case that looks valuable on a slide can depend on records that are incomplete, held in a system with no API, or covered by terms that do not permit the intended use. That is why our data and AI consultancy work assesses data alongside every use case rather than in a separate workstream.",
        "For each shortlisted use case, the data part of the strategy answers these questions:",
      ],
      list: [
        "Where does the data live, who owns it, and can it be reached through an API or export?",
        "Is it complete and accurate enough for this purpose, and how do we know?",
        "How will it be integrated with the AI system and kept current once the system is live?",
        "Is this use permitted under UK GDPR, your contracts and internal policy?",
        "What security controls apply: access permissions, hosting location and what may be sent to third-party model providers?",
        "Who is accountable for its quality and governance afterwards?",
      ],
      after: [
        "Where the answers reveal a wider gap, we say so. Data management work, such as agreeing owners, definitions and quality checks for the datasets AI will rely on, often needs to come before the first build, and the roadmap sequences it that way. Forecasting and scoring use cases that pass this check usually move to [machine learning development](/services/ai-services/machine-learning).",
      ],
    },
    {
      id: "generative-ai-consultancy",
      placement: "afterApplications",
      tone: "faint",
      eyebrow: "Large language models",
      heading: "Generative AI Consultancy",
      paragraphs: [
        "Generative AI is often where boards want to start, and where it is easiest to spend money without a clear return. Our generative AI consultancy helps you choose the use cases where a large language model is a good fit, decide how it should use your own information, and plan the checks that keep its output reliable.",
      ],
      items: [
        { title: "Knowledge assistants", text: "Staff ask questions in plain English and get answers drawn from policies, manuals and past work, with sources shown. These are usually built with [retrieval-augmented generation (RAG)](/services/ai-services/rag-development)." },
        { title: "Document workflows", text: "Drafting, summarising, classifying and extracting from contracts, reports and correspondence, with a person reviewing the output where it matters. Delivered through [generative AI development](/services/ai-services/generative-ai-development) or [AI automation](/services/ai-services/ai-automation)." },
        { title: "Multi-step assistants", text: "Where a task spans several systems, we assess whether an [AI agent](/services/ai-services/ai-agent-development) is justified or a fixed workflow would be safer and cheaper." },
        { title: "Implementation planning", text: "Model shortlist, prompting versus retrieval versus fine-tuning, evaluation sets, usage costs and the guardrails needed before anything reaches customers." },
      ],
      itemColumns: "sm:grid-cols-2",
    },
    {
      id: "ai-model-development-consulting",
      placement: "afterProcess",
      tone: "white",
      eyebrow: "For in-house teams",
      heading: "AI Model Development Consulting for In-House Teams",
      paragraphs: [
        "Some organisations already have engineers and want a second opinion rather than a delivery partner. In that case we work alongside your team on the decisions that are expensive to reverse:",
      ],
      list: [
        "Whether the task needs prompting, [retrieval](/services/ai-services/rag-development), [fine-tuning](/services/ai-services/llm-development-fine-tuning) or a custom machine learning model.",
        "How to build an evaluation set, and what pass mark is defensible.",
        "Which commercial or open-weight models to shortlist, and how to compare them fairly on cost and accuracy.",
        "Whether to use a provider's API or host a model in your own environment.",
        "What monitoring, retraining and change control the system will need in production.",
      ],
      after: [
        "The output is a short written recommendation with the test evidence behind it. If you later want delivery help, our [AI development services](/services/ai-services/ai-development) pick up from the same document; if not, your team builds from it.",
      ],
    },
    {
      id: "consultancy-vs-development-vs-managed",
      placement: "afterProcess",
      tone: "faint",
      eyebrow: "Know what you are buying",
      heading: "AI Consultancy vs AI Development vs Managed AI Services",
      paragraphs: [
        "These are different stages of the same lifecycle, not competing options. Which one you need depends on where you are: deciding what to do, building it, or keeping it running well.",
      ],
      table: {
        caption: "Comparison of AI consultancy, AI development and managed AI services",
        headers: ["", "AI consultancy", "AI development", "Managed AI services"],
        rows: [
          ["Main purpose", "Decide where AI is worth using, in what order and at what cost.", "Design, build, test and deploy a working AI system.", "Keep AI systems in production accurate, secure and cost-effective."],
          ["Typical activities", "Workshops, use-case scoring, data and architecture review, build-or-buy analysis, roadmap.", "Data preparation, model selection, software build, integration, evaluation and deployment.", "Monitoring, incident handling, model and prompt updates, retraining, usage and cost tracking."],
          ["When a business needs it", "Many ideas but no shortlist, a stalled pilot, or a board asking for an AI plan.", "A use case is agreed, the data is ready and there is budget to build.", "A system is live and needs ongoing ownership the in-house team cannot fully provide."],
          ["Expected deliverables", "Scored use cases, data findings, architecture recommendation and a phased roadmap.", "Working software, integrations, test results and documentation.", "Service reports, performance and cost metrics, updates and support."],
          ["How they work together", "Sets the priorities and brief for development.", "Turns the brief into a system that can be operated.", "Feeds production results back into the next round of consultancy."],
        ],
      },
      after: [
        "We provide consultancy and [AI development](/services/ai-services/ai-development), and monitoring and support after launch can be agreed as part of a development engagement. You can also take the consultancy roadmap to another supplier or your own team.",
      ],
    },
    {
      id: "ai-consultancy-london",
      placement: "beforeRelated",
      tone: "white",
      eyebrow: "London",
      heading: "AI Consultancy in London",
      paragraphs: [
        "London businesses often face the same AI questions as anywhere else in the UK, with some added pressure: competitive sectors moving quickly, regulated work in financial and professional services, and teams split between offices and home. AI consultancy for London organisations follows the same process described above, run remotely with video workshops, a shared workspace and written deliverables.",
        "We do not have a London office, so we will not claim local presence we do not have. What matters more is whether the consultants understand your sector's rules, such as FCA expectations for financial services, and can assess the systems you already run. Our [AI services for London businesses](/locations/london) page explains how remote delivery works and which services London teams most often start with.",
      ],
    },
    {
      id: "choosing-ai-consultancy",
      placement: "beforeRelated",
      tone: "faint",
      eyebrow: "Buyer's checklist",
      heading: "How to Choose an AI Consultancy Firm",
      paragraphs: [
        "Whichever AI consultancy firm you speak to, these questions separate useful advice from a sales process.",
      ],
      itemColumns: "sm:grid-cols-2 lg:grid-cols-3",
      items: [
        { title: "Ask who will do the work", text: "Advice on feasibility should come from people who build and run AI systems, not only from analysts." },
        { title: "Ask what you keep", text: "You should receive the scored use cases, the data findings and the roadmap in a form you can use with any supplier." },
        { title: "Ask how conflicts of interest are handled", text: "A consultancy that also builds should be willing to recommend buying a product, or doing nothing." },
        { title: "Ask how estimates are produced", text: "Costs should separate build, model usage, hosting and support, with the assumptions stated." },
        { title: "Ask what is out of scope", text: "An AI consultancy should not be giving legal opinions; regulatory questions need your legal and data protection advisers involved." },
      ],
    },
  ],
  industries: {
    heading: "Where AI Consultancy Helps Most",
    intro: "Consultancy is most valuable where AI choices carry significant cost or regulatory weight.",
    items: [
      { href: "/industries/finance", title: "Finance & Fintech", text: "Prioritising AI use cases against FCA expectations, model risk and explainability needs." },
      { href: "/industries/enterprise-saas", title: "Enterprise SaaS", text: "Deciding which AI features to build into a product and how to price and host them." },
    ],
  },
  related: {
    heading: "Related AI Services",
    intro: "Once the roadmap is agreed, these services deliver it.",
    items: [
      { href: "/services/ai-services", title: "AI Services", text: "Every AI service we offer, and how to choose between them." },
      { href: "/services/ai-services/ai-development", title: "AI Development Services", text: "The full AI lifecycle, from discovery to monitored production." },
      { href: "/services/ai-services/generative-ai-development", title: "Generative AI Development", text: "Assistants, drafting and summarising tools built on large language models." },
      { href: "/services/ai-services/rag-development", title: "RAG Development", text: "Answers from your own documents, with sources shown." },
      { href: "/services/ai-services/ai-agent-development", title: "AI Agent Development", text: "Agents that complete multi-step tasks across your systems." },
      { href: "/services/ai-services/ai-automation", title: "AI Automation Services", text: "Automate routine document and enquiry work identified in the roadmap." },
      { href: "/services/ai-services/custom-ai-development", title: "Custom AI Development", text: "Build the shortlisted use cases as integrated products." },
      { href: "/services/ai-services/machine-learning", title: "Machine Learning Development", text: "Deliver forecasting and scoring use cases from the roadmap." },
      { href: "/hire/ai-developers", title: "Hire AI Developers", text: "Add AI engineers to deliver the roadmap in-house." },
    ],
  },
  faqs: [
    {
      q: "What does an AI consultancy do?",
      a: ["An AI consultancy helps a business decide where AI is worth using and how to deliver it. It identifies and scores use cases, assesses data and technical readiness, recommends whether to build or buy, and produces a phased implementation plan. Some consultancies, including ours, can also support delivery."],
    },
    {
      q: "How much do AI consultancy services cost in the UK?",
      a: ["There is no standard price. Cost depends on the scope (one pilot review or a company-wide assessment), the number of teams and use cases involved, how ready your data is, and whether implementation planning or delivery support is included. We agree scope first and give a written estimate with its assumptions before any work starts."],
    },
    {
      q: "What is the difference between AI consultancy and AI development?",
      a: ["AI consultancy decides what to build and why: it chooses and sequences use cases, checks data readiness and makes the business case. AI development builds, integrates and deploys the chosen system. Consultancy usually comes first and produces the brief that development works from."],
    },
    {
      q: "Can an AI consultancy help a business implement generative AI?",
      a: ["Yes. A generative AI consultancy engagement identifies suitable use cases, such as knowledge assistants or document workflows, decides between prompting, retrieval-augmented generation and fine-tuning, and plans evaluation, guardrails and costs. Delivery can then follow through [generative AI development](/services/ai-services/generative-ai-development)."],
    },
    {
      q: "How can a business choose an AI consultancy in the UK?",
      a: ["Check who will actually do the work and whether they build AI systems as well as advise on them. Ask what deliverables you keep, how conflicts of interest are handled, how estimates are produced and how UK GDPR and sector rules are covered. A good AI consultancy will recommend buying a product, or doing nothing, when that is the better option."],
    },
    {
      q: "What is the difference between AI consultancy and AI strategy consulting?",
      a: ["AI consultancy is the wider term and can include hands-on technical advice during a build. AI strategy consulting is the planning stage that comes first: choosing and sequencing use cases and making the business case. Most engagements with us include both."],
    },
    {
      q: "What do we get at the end of an AI consultancy engagement?",
      a: ["A written assessment and roadmap: a scored use-case inventory, data readiness findings, architecture and build-or-buy recommendations, ROI mapping and a phased plan your team can act on with or without us."],
    },
    {
      q: "Is AI consultancy independent if you also build AI?",
      a: ["Our recommendations include buying existing products where they solve the problem at lower cost, and the roadmap is yours to deliver with any partner. Being engineers keeps our estimates realistic."],
    },
    {
      q: "Can you review an AI pilot that has stalled?",
      a: ["Yes. We assess the use case, data, model, architecture and the gap to production, then recommend whether to fix, re-scope or stop it."],
    },
    {
      q: "How long does an AI consultancy engagement take?",
      a: ["It depends on the number of teams and use cases involved. A focused review of a single pilot is short; a company-wide assessment with workshops for several departments takes longer. We agree the format and timetable on the first call."],
    },
    {
      // Remote UK delivery is owner-verified (see app/locations/page.jsx).
      q: "Do you work with UK organisations outside London?",
      a: ["Yes. Engagements are run remotely with video workshops, so location within the UK does not affect how we work."],
    },
    {
      q: "How do we get started?",
      a: ["Start with a short discovery call to agree the scope of workshops and who should attend. [Book a free consultation](/contact) and we will propose a format."],
    },
  ],
  cta: {
    title: "Turn AI Ideas Into a Plan",
    titleAccent: "Your Board Can Fund.",
    body: {
      text: "Tell us where you are: early ideas, scattered pilots or a stalled project. We will propose the right AI consultancy format. When you are ready to build, our [[link]] can deliver it.",
      link: { anchor: "custom AI development services", href: "/services/ai-services/custom-ai-development" },
    },
    bring: ["Use cases under discussion", "Any pilots already running", "Key stakeholders and timelines"],
  },
  og: {
    title: "AI Consultancy UK",
    accent: "Strategy to delivery",
    rows: [
      [["Phased AI roadmap", "purple"]],
      [["Use cases", "plain"], ["Data", "plain"], ["ROI", "plain"]],
      [["Build", "teal"], ["Buy", "teal"]],
      [["Governance · UK GDPR", "sun"]],
    ],
  },
} satisfies AiServicePageContent;
