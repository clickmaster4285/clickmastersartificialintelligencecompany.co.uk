/*
 * /resources: the Resources hub.
 * Content from "ClickMasters Resources Hub (/resources): SEO Content Pack" (2 Dec 2026)
 * and its resources-hub-schema.json. Edit copy here; page.jsx only renders it.
 *
 * Role: route visitors to every educational resource on the site. Only genuine resources are
 * shown. Case studies, blog, guides, free tools, templates and the glossary (live since 3 Dec 2026)
 * are linked; this page also keeps a short glossary preview.
 *
 * Never list unpublished articles as available, call anything a "whitepaper", show "Updated" dates
 * (sitemap lastmod values are build times, not editorial dates) or present the case studies as
 * client results. Guide links go to section anchors on live pages; every anchor was checked on
 * the rendered site (2 Dec 2026). Inline links use [anchor](/path) and render through <RichText>.
 */

export const PATH = "/resources";

export const SEO = {
  // Rendered as "Software Development & AI Resources | ClickMasters" (50 characters).
  title: "Software Development & AI Resources",
  description:
    "Software development and AI resources from ClickMasters: example projects, in-depth guides, comparisons, a plain-English glossary and answers to common questions.",
  ogTitle: "Software Development & AI Resources | ClickMasters",
  ogDescription:
    "Guides, comparisons, example projects, a glossary and FAQs to help you plan and understand software and AI projects.",
};

export const HERO = {
  eyebrow: "Resource centre",
  title: "Software Development",
  titleAccent: "& AI Resources",
  lead:
    "Good technology decisions start with clear information. This resource centre brings together ClickMasters' guides, comparisons, example projects and plain-English explanations to help you understand software development and AI before you commit budget or choose a supplier.",
  audience:
    "It is written for business owners and founders weighing up a first build, technology leaders comparing approaches, developers and engineering teams looking for practical detail, and organisations working out where AI fits. Start with a category below, or go straight to the guides on the topic you are researching.",
  figureAlt: "Software development and AI resources: guides, comparisons, example projects and a glossary",
};

export const HOW_TO_USE = {
  title: "Find Your Way Around",
  intro: "Most technology questions fall into one of three stages, and the resources are organised to match:",
  stages: [
    { icon: "understand", title: "Understanding the options", text: "What is retrieval-augmented generation? When does a cross-platform app make sense? Start with the explainers in the [guides section](#guides) and the [Software & AI Glossary](/resources/glossary)." },
    { icon: "compare", title: "Comparing approaches", text: "Custom or off-the-shelf? RAG or fine-tuning? A dedicated team or staff augmentation? The comparison guides set out the trade-offs plainly, including when each option is the wrong choice." },
    { icon: "plan", title: "Planning a project", text: "What affects cost, what to prepare, and what good delivery looks like. The cost guides, example projects and [FAQs](#faqs) cover these." },
  ],
  outro:
    "Each guide links to the related service or technology page if you want to go further. Those pages describe how ClickMasters works; the guides themselves aim to be useful whoever you choose to work with.",
};

/**
 * The seven Resources navigation categories, with honest status:
 * "available" (a live destination), "preparing" (exists but empty so far) or "planned" (nothing yet).
 */
export const CATEGORIES = {
  title: "Browse Resources by Category",
  items: [
    {
      id: "case-studies", icon: "cases", status: "available", title: "Case Studies",
      lead: "Case studies and use cases across software and AI.",
      text: "Worked implementation scenarios, from a RAG knowledge assistant and a customer portal to multi-tenant SaaS architecture and an AWS migration, each covering the problem, architecture, technology choices and trade-offs. Every entry is labelled: illustrative scenarios are not named client results.",
      link: { label: "Explore case studies and use cases", href: "/resources/case-studies" },
    },
    {
      id: "blog", icon: "blog", status: "available", title: "Blog",
      lead: "Editorial articles on business technology and the software industry.",
      text: "Commentary for UK organisations: why businesses invest in custom software, the hidden cost of disconnected systems and moving from spreadsheets to business software. More articles, on AI, security and delivery, are in preparation.",
      link: { label: "Read the blog", href: "/resources/blog" },
    },
    {
      // No whitepaper is published yet; the guides hub says so.
      id: "guides", icon: "guides", status: "available", title: "Guides & Whitepapers",
      lead: "In-depth guides and comparisons.",
      text: "Step-by-step guides on building RAG applications, writing requirements, API and database design, SaaS MVPs, architecture choices, publishing apps and preparing for AI. More guides sit within our service pages and are collected [below](#guides).",
      link: { label: "Browse the guides library", href: "/resources/guides" },
    },
    {
      id: "tools", icon: "tools", status: "available", title: "Free Tools & Calculators",
      lead: "Calculators and assessments that run in your browser.",
      text: "An AI ROI calculator, an AI readiness assessment, software and mobile app effort estimators, SaaS MRR and pricing calculators, cloud and database planners and a requirements generator. Every tool shows its formulas; nothing you enter is sent or stored.",
      link: { label: "Use the free tools", href: "/resources/free-tools" },
    },
    {
      // UI kits are not published yet; the templates hub says so.
      id: "templates", icon: "templates", status: "available", title: "Free Templates & UI Kits",
      lead: "Editable Word, Excel and Markdown templates.",
      text: "Free templates for requirements (SRS), project scope, architecture, API documentation, test cases, MVP planning, roadmaps, RICE prioritisation, launch checklists and AI projects. Free to download and use, including commercially, with no sign-up. UI kits are planned and not yet available.",
      link: { label: "Download free templates", href: "/resources/templates" },
    },
    {
      // The full glossary is live at /resources/glossary (3 Dec 2026); a preview stays on this page.
      id: "glossary", icon: "glossary", status: "available", title: "Software & AI Glossary",
      lead: "Plain-English definitions.",
      text: "Short explanations of the terms that come up in software and AI projects, from APIs and SaaS to large language models, RAG and AI agents, with links to the guides that explain each one in more depth. A preview is [below](#glossary).",
      link: { label: "Open the full glossary", href: "/resources/glossary" },
    },
    {
      id: "faqs", icon: "faq", status: "available", title: "FAQs",
      lead: "Answers to common questions.",
      text: "Direct answers on timelines, support after launch, integrating with existing systems, technologies, data security and pricing, plus question-and-answer sections on each service and technology page.",
      link: { label: "Read common questions", href: "/#faq" },
    },
  ],
};

export const STATUS_LABEL = {
  available: "Available",
  preparing: "In preparation",
  planned: "Not yet available",
};

export const FEATURED = {
  title: "Featured Guides",
  intro:
    "Six guides that help with the decisions people most often get stuck on. Each one sets out the trade-offs, including when an option is not the right fit.",
  items: [
    { type: "Comparison", title: "Custom Software vs Off-the-Shelf Software", learn: "How to decide whether your process is distinctive enough to justify building, and when buying and configuring an existing product is the better route.", href: "/services/softwaredevelopment/custom-software-development#compare-heading" },
    { type: "Comparison", title: "RAG vs Fine-Tuning vs a Standard LLM Integration", learn: "Which approach suits answering from your documents, changing a model's behaviour or simply calling a model API, and what each costs to run and maintain.", href: "/services/aiservices/rag-development#compare-heading" },
    { type: "Comparison", title: "Native vs Cross-Platform App Development", learn: "The features, budgets and long-term plans that favour native apps, cross-platform frameworks or a mix of both.", href: "/services/softwaredevelopment/mobile-app-development#native-heading" },
    { type: "Cost guide", title: "How Much Does Custom Software Development Cost?", learn: "The factors that drive cost, why single headline prices mislead, and how to get an estimate you can rely on.", href: "/services/softwaredevelopment/custom-software-development#cost-heading" },
    { type: "Decision guide", title: "Dedicated Developer, Development Team or Project-Based Delivery?", learn: "How the three main ways of engaging developers differ in control, flexibility and commercial basis.", href: "/hire#models-heading" },
    { type: "Checklist", title: "How to Assess an AI Developer's Suitability", learn: "Questions that separate engineers who build reliable AI systems from those who build impressive demos.", href: "/hire/ai-developers#assessment-heading" },
  ],
};

export const GUIDES = {
  title: "In-Depth Guides by Topic",
  intro: "These guides sit within our service, technology and hiring pages. Each link goes straight to the relevant section.",
  topics: [
    {
      icon: "ai", title: "Artificial intelligence and machine learning",
      items: [
        { label: "How a RAG system works", href: "/services/aiservices/rag-development#how-heading", text: "the two pipelines behind retrieval-augmented generation, and why retrieval quality matters more than the model." },
        { label: "Prompt engineering vs RAG vs fine-tuning", href: "/services/aiservices/llm-development-fine-tuning#compare-heading", text: "three ways to adapt a language model, and the problems each one solves." },
        { label: "When fine-tuning is, and is not, the right answer", href: "/services/aiservices/llm-development-fine-tuning#when-heading", text: "the signs that fine-tuning will help, and the cases where it adds cost without benefit." },
        { label: "What AI consulting involves", href: "/services/aiservices/ai-consulting-strategy#overview-heading", text: "how a broad AI ambition becomes a short list of scored, achievable use cases." },
        { label: "Quality, security and governance in AI development", href: "/hire/ai-developers#governance-heading", text: "evaluation, hallucination risk, human review and data handling in plain terms." },
      ],
      more: "For an overview of AI services, see [AI development services](/services/aiservices).",
    },
    {
      icon: "code", title: "Software development and architecture",
      items: [
        { label: "Custom software vs off-the-shelf software", href: "/services/softwaredevelopment/custom-software-development#compare-heading" },
        { label: "How much custom software development costs", href: "/services/softwaredevelopment/custom-software-development#cost-heading" },
        { label: "Choosing the right solution for your business", href: "/solutions#choose-heading", text: "questions that point to a custom build, an adapted solution such as CRM or ERP, or a combination." },
        { label: "What Node.js is", href: "/technologies/nodejs#what-heading", text: "the runtime behind many APIs and backends, explained without jargon." },
        // Added after the pack: section on a page published since (anchor verified on the rendered page).
        { label: "Node.js, Express.js, NestJS or Fastify", href: "/hire/nodejs-developers#frameworks-heading", text: "what each backend framework is suited to, and which experience to look for." },
      ],
      more: "For delivery options, see [software development services](/services/softwaredevelopment).",
    },
    {
      icon: "devices", title: "Web and mobile development",
      items: [
        { label: "Why businesses choose React for web applications", href: "/technologies/react#why-react-heading", text: "component-based interfaces and when React is, and is not, the right choice." },
        { label: "Next.js and SEO", href: "/technologies/nextjs#seo-heading", text: "how rendering choices affect whether public pages can be found and indexed." },
        { label: "Native vs cross-platform app development", href: "/services/softwaredevelopment/mobile-app-development#native-heading" },
        { label: "Flutter vs React Native vs native development", href: "/technologies/flutter#comparison-heading", text: "how the main mobile approaches differ in language, rendering and maintenance." },
        { label: "When businesses should not choose Flutter", href: "/technologies/flutter#fit-heading", text: "an honest look at Flutter's limits." },
        { label: "Mobile app development cost in the UK", href: "/services/softwaredevelopment/mobile-app-development#cost-heading" },
      ],
      more: "For complete builds, see [web application development](/services/softwaredevelopment/web-application-development) and [mobile app development](/services/softwaredevelopment/mobile-app-development).",
    },
    {
      icon: "partner", title: "Working with a development partner",
      items: [
        { label: "Dedicated developer, development team or project-based delivery?", href: "/hire#models-heading" },
        { label: "Dedicated team, staff augmentation, fixed-scope project or freelancers?", href: "/hire/dedicated-team#compare-heading", text: "a four-way comparison of who manages the work and how flexible each model is." },
        // Added after the pack: section on a page published since (anchor verified on the rendered page).
        { label: "Staff augmentation, dedicated team or project outsourcing?", href: "/hire/staff-augmentation#comparison-heading", text: "who directs the work, who is accountable for delivery and what you need in-house." },
        { label: "How to assess an AI developer", href: "/hire/ai-developers#assessment-heading" },
      ],
      more: "Sector-specific considerations are covered on our [industry pages](/industries).",
    },
  ],
};

export const BLOG = {
  title: "From the Blog",
  intro: "No articles have been published yet. These are the topics our engineers are currently writing about:",
  // The topic list itself is imported from app/lib/blog-topics.ts, shared with /resources/blog.
  link: { label: "Visit the blog to be notified when they are published", href: "/resources/blog" },
};

export const GLOSSARY = {
  title: "Software & AI Glossary: Key Terms",
  intro: "Eight of the terms we are asked about most.",
  // Hub preview only. The full glossary lives at /resources/glossary (see ./glossary/content.ts).
  link: { label: "See all terms in the Software & AI Glossary", href: "/resources/glossary" },
  terms: [
    { term: "API (application programming interface)", text: "A defined way for one piece of software to request data or actions from another, such as a mobile app asking a server for a customer's orders." },
    { term: "SaaS (software as a service)", text: "Software that customers use through a subscription over the internet rather than installing it themselves." },
    { term: "Large language model (LLM)", text: "An AI model trained on large amounts of text that can generate and interpret language, used for drafting, summarising, classifying and answering questions." },
    { term: "Retrieval-augmented generation (RAG)", text: "A technique that finds relevant passages in your own documents and gives them to a language model, so answers are based on your sources rather than the model's memory. [Learn how it works](/services/aiservices/rag-development#how-heading)." },
    { term: "AI agent", text: "Software in which a language model plans and carries out multi-step tasks by calling tools such as your APIs or business systems, usually with limits and human approval for risky actions." },
    { term: "Cross-platform app", text: "A mobile app built from one shared codebase that runs on both Android and iOS, for example with Flutter or React Native." },
    { term: "ERP and CRM", text: "Enterprise resource planning systems run operations such as stock, finance and orders; customer relationship management systems track customers, sales and service." },
    { term: "DevOps and CI/CD", text: "Practices and automated pipelines that build, test and release software frequently and reliably." },
  ],
};

/** 8 FAQs. The FAQPage JSON-LD is built from this same array, so text matches exactly. */
export const FAQS = [
  { q: "What can I find in the ClickMasters resource centre?", a: ["Guides and comparisons on software development and AI, example AI project types, a glossary of common terms and answers to frequent questions. Free calculators and editable templates are also available. Blog articles are in preparation."] },
  { q: "Who are these software development resources for?", a: ["Business owners and founders planning a project, technology leaders comparing approaches, developers and engineering teams looking for practical detail, and organisations exploring how AI could help them."] },
  { q: "Where can I find guides on artificial intelligence?", a: ["In the AI section of the guides list on this page, covering how RAG works, the differences between prompting, RAG and fine-tuning, when fine-tuning is worthwhile, AI consulting and AI governance. The glossary explains terms such as LLM, embeddings and hallucination."] },
  { q: "Are the resources suitable for non-technical readers?", a: ["Yes. The guides are written in plain English and explain trade-offs rather than code, and the glossary defines technical terms. Developers will find more technical detail in the technology pages linked from each guide."] },
  { q: "Where can I find information about a particular technology?", a: ["Use the web and mobile development guides, or go to our technology pages for React, Next.js, Node.js, Python and AI, Flutter, Laravel and AWS. Each explains what the technology is good for and when another option may suit you better."] },
  { q: "Are the case studies real client projects?", a: ["The case studies page describes example project types and how we approach them. They are not presented as named client results, because we only publish client details and outcomes with permission and verifiable figures."] },
  { q: "How often are new resources added?", a: ["We add resources as they are ready rather than on a fixed schedule. You can ask to be notified about new articles on the blog page."] },
  { q: "How can I discuss a software project after reading the resources?", a: ["Get in touch through our contact page with a short description of what you are planning. We will discuss your requirements and suggest a sensible next step, with no obligation."] },
];

export const OTHER_ANSWERS = {
  title: "Answers on other pages",
  intro: "Question-and-answer sections on our main pages cover specific topics in more depth:",
  items: [
    ["Costs and timelines:", "[common questions on timelines and pricing](/#faq) and [what affects custom software cost](/services/softwaredevelopment/custom-software-development#cost-heading)"],
    ["AI projects:", "[RAG development FAQs](/services/aiservices/rag-development#faq-heading) and [AI consulting FAQs](/services/aiservices/ai-consulting-strategy#faq-heading)"],
    ["Web and mobile:", "[React FAQs](/technologies/react#faq-heading) and [mobile app development FAQs](/services/softwaredevelopment/mobile-app-development#faq-heading)"],
    ["Business systems:", "[solutions FAQs](/solutions#faq-heading) covering CRM, ERP and other business software"],
    ["Working with developers:", "[hiring FAQs](/hire#faq-heading) on engagement models, collaboration and ownership"],
  ],
};

export const FINAL_CTA = {
  title: "Ready to Talk About",
  titleAccent: "Your Project?",
  body: {
    text: "If the guides have helped you narrow down what you need, the next step is a conversation about your specific situation. Explore the services below, or tell us what you are planning.",
  },
  // Rendered by FinalCta's `links` prop as a row of links under the body.
  explore: [
    { label: "AI development services", href: "/services/aiservices" },
    { label: "Custom software development", href: "/services/softwaredevelopment/custom-software-development" },
    { label: "Web application development", href: "/services/softwaredevelopment/web-application-development" },
  ],
};

/** ItemList for the CollectionPage schema: live category destinations plus the six featured guides. */
export const RESOURCE_LIST = {
  name: "ClickMasters resources",
  items: [
    { name: "Case Studies: software development and AI case studies and use cases", path: "/resources/case-studies" },
    { name: "Blog: AI and software development articles", path: "/resources/blog" },
    { name: "Guides: software development and AI guides", path: "/resources/guides" },
    { name: "Free tools and calculators", path: "/resources/free-tools" },
    { name: "Free software development templates", path: "/resources/templates" },
    { name: "Software & AI Glossary", path: "/resources/glossary" },
    { name: "Frequently asked questions", path: "/#faq" },
    ...FEATURED.items.map((g) => ({ name: g.title, path: g.href })),
  ],
};
