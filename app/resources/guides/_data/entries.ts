/*
 * Guides & Whitepapers library: the 80-topic research inventory from the Guides
 * Library SEO pack (2 Dec 2026). 57 topics were approved; the rest were merged into
 * another guide or not created (the reason is in `decision`).
 *
 * Publishing rules (same as the case studies library):
 *   • Only "published" guides get a page (/resources/guides/<slug>) and appear on the
 *     hub, in the sitemap, in JSON-LD and as related links. To publish, add the text to
 *     ./articles.ts, then set status "published" and the dates here.
 *   • "draft": the page structure exists but the text is not final. A draft is never
 *     listed (hub, blog, sitemap, JSON-LD, related links) and returns 404 in production
 *     builds; under `next dev` it renders with noindex and a visible draft banner so the
 *     structure can be reviewed. Do not give a draft a `published` date.
 *   • Store rules, standards and legal points must be re-checked against the cited
 *     source when a guide is updated.
 */

export type GuideClusterKey =
  | "ai" | "custom-software" | "web" | "mobile" | "saas-crm-erp" | "cloud-devops-data" | "architecture" | "business-technology";
export type GuideType = "guide" | "how-to" | "comparison" | "checklist";

export type GuideTopic = {
  id: string;
  cluster: GuideClusterKey;
  /** The topic as it appeared in the brief. */
  brief: string;
  /** "Approved", "Merged → <ID> (…)" or "Not created: <reason>". */
  decision: string;
  title?: string;
  slug?: string;
  type?: GuideType;
  /** <title> without the " | ClickMasters" suffix the layout template adds. */
  seoTitle?: string;
  description?: string;
  mainLink?: string;
  /** Planning fields (no volumes or rankings are stored). */
  primaryKeyword?: string;
  searchIntent?: string;
  status?: "published" | "draft" | "planned";
  published?: string;
  updated?: string;
};

export type Guide = GuideTopic & Required<Pick<GuideTopic, "title" | "slug" | "type" | "seoTitle" | "description" | "status">>;

export const GUIDES_BASE = "/resources/guides";

export const GUIDE_CLUSTERS: { key: GuideClusterKey; title: string; icon: string }[] = [
  { key: "ai", icon: "ai", title: "AI Development Guides" },
  { key: "custom-software", icon: "code", title: "Custom Software & Enterprise Development" },
  { key: "web", icon: "web", title: "Web Application Development" },
  { key: "mobile", icon: "mobile", title: "Mobile Application Development" },
  { key: "saas-crm-erp", icon: "saas", title: "SaaS, CRM & ERP" },
  { key: "cloud-devops-data", icon: "cloud", title: "Cloud, DevOps & Databases" },
  { key: "architecture", icon: "architecture", title: "Software Architecture & Engineering" },
  { key: "business-technology", icon: "transform", title: "Business Technology & Digital Transformation" },
];

export const GUIDE_TYPE_LABEL: Record<GuideType, string> = {
  guide: "Guide",
  "how-to": "How-to guide",
  comparison: "Comparison",
  checklist: "Checklist guide",
};

export const TOPICS: GuideTopic[] = 
[
  {
    "id": "A01",
    "cluster": "ai",
    "brief": "Complete Guide to AI Application Development",
    "decision": "Merged → H83 (custom-ai-development-planning-guide, 14 Dec 2026)"
  },
  {
    "id": "A02",
    "cluster": "ai",
    "brief": "How to Build an AI-Powered Business Application",
    "decision": "Merged → A01 (same intent as the AI application development guide)"
  },
  {
    "id": "A03",
    "cluster": "ai",
    "brief": "Generative AI Application Development: A Practical Guide",
    "decision": "Approved",
    "title": "How to Build a Generative AI Application",
    "slug": "generative-ai-application-guide",
    "type": "how-to",
    "seoTitle": "How to Build a Generative AI Application",
    "description": "A practical guide to building generative AI features: use-case fit, prompt and output design, review steps, evaluation and cost control.",
    "mainLink": "/services/ai-services/generative-ai-development",
    "status": "planned"
  },
  {
    "id": "A04",
    "cluster": "ai",
    "brief": "Large Language Model Integration Guide",
    "decision": "Approved",
    "title": "LLM Integration Guide: Adding a Language Model to Your Software",
    "slug": "llm-integration-guide",
    "type": "guide",
    "seoTitle": "LLM Integration Guide for Existing Software",
    "description": "How to integrate a large language model into an application: provider choice, prompts, structured outputs, latency, cost, privacy and testing.",
    "mainLink": "/services/ai-services/llm-development-fine-tuning",
    "status": "planned"
  },
  {
    "id": "A05",
    "cluster": "ai",
    "brief": "How to Build a RAG Application",
    "decision": "Approved",
    "title": "How to Build a RAG Application: A Step-by-Step Guide",
    "slug": "how-to-build-a-rag-application",
    "type": "how-to",
    "seoTitle": "How to Build a RAG Application, Step by Step",
    "description": "A step-by-step guide to building a retrieval-augmented generation application: ingestion, chunking, embeddings, retrieval, generation and evaluation.",
    "mainLink": "/services/ai-services/rag-development",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-02"
  },
  {"id":"A06","cluster":"ai","brief":"AI Agent Development: Architecture and Implementation","decision":"Merged → H86 (ai-agent-development-guide, 16 Dec 2026)"},
  {
    "id": "A07",
    "cluster": "ai",
    "brief": "AI Chatbot Development Guide for Businesses",
    "decision": "Approved",
    "title": "How to Build an AI Chatbot for Your Business",
    "slug": "ai-chatbot-development-guide",
    "type": "how-to",
    "seoTitle": "How to Build an AI Chatbot for Your Business",
    "description": "Plan and build a business AI chatbot that answers from approved content, hands over to people and is measured properly after launch.",
    "mainLink": "/services/ai-services/generative-ai-development",
    "status": "planned"
  },
  {
    "id": "A08",
    "cluster": "ai",
    "brief": "Machine Learning Application Development Guide",
    "decision": "Approved",
    "title": "The Machine Learning Project Lifecycle, Explained",
    "slug": "machine-learning-project-lifecycle",
    "type": "guide",
    "seoTitle": "The Machine Learning Project Lifecycle Explained",
    "description": "From problem framing and data to training, evaluation, deployment and monitoring: how machine learning projects actually run.",
    "mainLink": "/services/ai-services/machine-learning",
    "status": "planned"
  },
  {
    "id": "A09",
    "cluster": "ai",
    "brief": "AI Automation Implementation Guide",
    "decision": "Merged → H84 (ai-automation-implementation-guide-uk-businesses, 16 Dec 2026)"
  },
  {
    "id": "A10",
    "cluster": "ai",
    "brief": "How to Integrate AI into Existing Business Software",
    "decision": "Merged → H82 (ai-integration-planning-guide, 14 Dec 2026)"
  },
  {
    "id": "B11",
    "cluster": "custom-software",
    "brief": "Custom Software Development: A Complete Business Guide",
    "decision": "Approved",
    "title": "Custom Software Development: A Guide for Business Owners",
    "slug": "custom-software-development-guide",
    "type": "guide",
    "seoTitle": "Custom Software Development: A Business Guide",
    "description": "What custom software involves, when it is worth it, how projects run, what you own and how to avoid the common pitfalls.",
    "mainLink": "/services/software-development/custom-software-development",
    "status": "planned"
  },
  {
    "id": "B12",
    "cluster": "custom-software",
    "brief": "How to Plan a Custom Software Development Project",
    "decision": "Approved",
    "title": "How to Plan a Software Development Project",
    "slug": "how-to-plan-a-software-project",
    "type": "how-to",
    "seoTitle": "How to Plan a Software Development Project",
    "description": "A step-by-step approach to planning a software project: goals, scope, priorities, roles, risks, budget and the first release.",
    "mainLink": "/services/software-development/custom-software-development",
    "status": "planned"
  },
  {
    "id": "B13",
    "cluster": "custom-software",
    "brief": "Software Requirements Specification (SRS) Guide",
    "decision": "Approved",
    "title": "How to Write a Software Requirements Specification (SRS)",
    "slug": "software-requirements-specification-guide",
    "type": "how-to",
    "seoTitle": "How to Write a Software Requirements Specification",
    "description": "What an SRS is, what to include, how to write requirements people can build and test, and how much documentation a project really needs.",
    "mainLink": "/services/software-development/custom-software-development",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-02"
  },
  {
    "id": "B14",
    "cluster": "custom-software",
    "brief": "Software Development Lifecycle Explained",
    "decision": "Approved",
    "title": "The Software Development Life Cycle (SDLC) Explained",
    "slug": "software-development-life-cycle",
    "type": "guide",
    "seoTitle": "The SDLC Explained: Phases and Models",
    "description": "The phases of the software development life cycle, how Agile and Waterfall differ, and what each stage means for a business commissioning software.",
    "mainLink": "/services/software-development",
    "status": "planned"
  },
  {
    "id": "B15",
    "cluster": "custom-software",
    "brief": "Enterprise Application Architecture Guide",
    "decision": "Merged → G61 (architecture patterns guide covers enterprise patterns)"
  },
  {
    "id": "B16",
    "cluster": "custom-software",
    "brief": "Legacy Software Modernisation Guide",
    "decision": "Approved",
    "title": "Legacy System Modernisation: Options and How to Choose",
    "slug": "legacy-system-modernisation-guide",
    "type": "guide",
    "seoTitle": "Legacy System Modernisation: Options Explained",
    "description": "The main ways to modernise legacy software, from rehosting to rebuilding, and how to choose a safe path without stopping the business.",
    "mainLink": "/services/software-development/custom-software-development",
    "status": "planned"
  },
  {
    "id": "B17",
    "cluster": "custom-software",
    "brief": "Custom Software vs Off-the-Shelf Software",
    "decision": "Merged → H73 (now titled Custom Software vs Off-the-Shelf Software). The comparison section on /services/software-development/custom-software-development stays as the commercial summary."
  },
  {
    "id": "B18",
    "cluster": "custom-software",
    "brief": "Software Integration Planning Guide",
    "decision": "Approved",
    "title": "System Integration Guide: Connecting Business Software",
    "slug": "system-integration-guide",
    "type": "guide",
    "seoTitle": "System Integration Guide for Business Software",
    "description": "How to plan integrations between business systems: patterns, APIs, data ownership, error handling and monitoring.",
    "mainLink": "/services/enterprise-cloud/erp-crm-development",
    "status": "planned"
  },
  {
    "id": "B19",
    "cluster": "custom-software",
    "brief": "How to Choose a Software Development Company",
    "decision": "Approved",
    "title": "How to Choose a Software Development Company",
    "slug": "how-to-choose-a-software-development-company",
    "type": "checklist",
    "seoTitle": "How to Choose a Software Development Company",
    "description": "Questions to ask, warning signs and how to compare proposals when choosing a software development partner, whoever you choose.",
    "mainLink": "/services/software-development/custom-software-development",
    "status": "planned"
  },
  {
    "id": "B20",
    "cluster": "custom-software",
    "brief": "Software Project Cost Planning Guide",
    "decision": "Approved",
    "title": "How to Budget for a Software Project",
    "slug": "how-to-budget-a-software-project",
    "type": "guide",
    "seoTitle": "How to Budget for a Software Project",
    "description": "How to set and manage a software budget: what drives cost, estimates versus quotes, contingency, running costs and phasing.",
    "mainLink": "/services/software-development/custom-software-development",
    "status": "planned"
  },
  {
    "id": "C21",
    "cluster": "web",
    "brief": "Complete Guide to Web Application Development",
    "decision": "Approved",
    "title": "Web Application Development: A Complete Guide",
    "slug": "web-application-development-guide",
    "type": "guide",
    "seoTitle": "Web Application Development: A Complete Guide",
    "description": "How web applications are planned, designed, built, secured and hosted, with the architecture and technology choices explained.",
    "mainLink": "/services/software-development/web-application-development",
    "status": "planned"
  },
  {
    "id": "C22",
    "cluster": "web",
    "brief": "How to Plan a Scalable Web Application",
    "decision": "Merged → G68 (scalable architecture guide)"
  },
  {
    "id": "C23",
    "cluster": "web",
    "brief": "Frontend vs Backend Development Explained",
    "decision": "Approved",
    "title": "Frontend vs Backend Development Explained",
    "slug": "frontend-vs-backend",
    "type": "comparison",
    "seoTitle": "Frontend vs Backend Development Explained",
    "description": "What frontend and backend development each involve, how they communicate, and which skills a project needs on each side.",
    "mainLink": "/hire",
    "status": "planned"
  },
  {
    "id": "C24",
    "cluster": "web",
    "brief": "React Application Development Guide",
    "decision": "Not created: /technologies/react and /hire/react-developers already cover this intent; link to them instead"
  },
  {
    "id": "C25",
    "cluster": "web",
    "brief": "Next.js Development Guide",
    "decision": "Not created: /technologies/nextjs covers this intent"
  },
  {
    "id": "C26",
    "cluster": "web",
    "brief": "Node.js Backend Development Guide",
    "decision": "Not created: /technologies/nodejs and /hire/nodejs-developers cover this intent"
  },
  {
    "id": "C27",
    "cluster": "web",
    "brief": "REST API Development and Integration Guide",
    "decision": "Approved",
    "title": "REST API Design Guide: Principles and Best Practices",
    "slug": "rest-api-design-guide",
    "type": "guide",
    "seoTitle": "REST API Design Best Practices: A Practical Guide",
    "description": "How to design REST APIs that are predictable and safe to change: resources, HTTP methods and status codes, errors, pagination, versioning and security.",
    "mainLink": "/services/software-development/web-application-development",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-02"
  },
  {
    "id": "C28",
    "cluster": "web",
    "brief": "Web Application Security Guide",
    "decision": "Approved",
    "title": "Web Application Security: A Practical Guide",
    "slug": "web-application-security-guide",
    "type": "guide",
    "seoTitle": "Web Application Security: A Practical Guide",
    "description": "The most common web application risks and how to address them, mapped to OWASP guidance, with a practical checklist for teams.",
    "mainLink": "/services/software-development/web-application-development",
    "status": "planned"
  },
  {
    "id": "C29",
    "cluster": "web",
    "brief": "Web Application Performance Optimisation Guide",
    "decision": "Approved",
    "title": "Web Performance Optimisation Guide",
    "slug": "web-performance-optimisation-guide",
    "type": "guide",
    "seoTitle": "Web Performance Optimisation: A Practical Guide",
    "description": "How to measure and improve web application performance: Core Web Vitals, rendering, assets, APIs, databases and caching.",
    "mainLink": "/services/software-development/web-application-development",
    "status": "planned"
  },
  {
    "id": "C30",
    "cluster": "web",
    "brief": "Progressive Web Application Development Guide",
    "decision": "Approved",
    "title": "Progressive Web Apps (PWAs): A Practical Guide",
    "slug": "progressive-web-app-guide",
    "type": "guide",
    "seoTitle": "Progressive Web Apps: A Practical Guide",
    "description": "What progressive web apps can and cannot do, how service workers and installability work, and when a PWA is a sensible alternative to an app.",
    "mainLink": "/services/software-development/web-application-development",
    "status": "planned"
  },
  {
    "id": "D31",
    "cluster": "mobile",
    "brief": "Mobile App Development: Complete Business Guide",
    "decision": "Approved",
    "title": "Mobile App Development: A Guide for Businesses",
    "slug": "mobile-app-development-guide",
    "type": "guide",
    "seoTitle": "Mobile App Development: A Guide for Businesses",
    "description": "How business apps are planned, designed, built, tested and released, with the main technology choices explained in plain English.",
    "mainLink": "/services/software-development/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "D32",
    "cluster": "mobile",
    "brief": "Flutter App Development Guide",
    "decision": "Not created: /technologies/flutter and /hire/flutter-developers cover this intent"
  },
  {
    "id": "D33",
    "cluster": "mobile",
    "brief": "React Native vs Flutter: Technical Comparison",
    "decision": "Not created: covered by /technologies/flutter#comparison-heading and /hire/flutter-developers#comparison-heading"
  },
  {
    "id": "D34",
    "cluster": "mobile",
    "brief": "Native vs Cross-Platform App Development",
    "decision": "Not created: covered by /services/software-development/mobile-app-development#native-heading"
  },
  {
    "id": "D35",
    "cluster": "mobile",
    "brief": "Mobile App Backend Architecture Guide",
    "decision": "Approved",
    "title": "Mobile App Backend Architecture Guide",
    "slug": "mobile-app-backend-architecture",
    "type": "guide",
    "seoTitle": "Mobile App Backend Architecture Guide",
    "description": "What a mobile app backend does, how to design APIs for apps, when backend-as-a-service fits, and how to handle sync, notifications and versions.",
    "mainLink": "/services/software-development/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "D36",
    "cluster": "mobile",
    "brief": "Mobile App Authentication and Security Guide",
    "decision": "Approved",
    "title": "Mobile App Security Guide",
    "slug": "mobile-app-security-guide",
    "type": "guide",
    "seoTitle": "Mobile App Security: A Practical Guide",
    "description": "How to secure a mobile app: authentication, token storage, network security, data on the device and the backend controls that matter most.",
    "mainLink": "/services/software-development/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "D37",
    "cluster": "mobile",
    "brief": "Mobile App Testing and Quality Assurance Guide",
    "decision": "Approved",
    "title": "Mobile App Testing Guide",
    "slug": "mobile-app-testing-guide",
    "type": "guide",
    "seoTitle": "Mobile App Testing: Strategy and Checklist",
    "description": "How to test mobile apps: unit, UI and integration tests, device coverage, beta testing and release checks.",
    "mainLink": "/services/software-development/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "D38",
    "cluster": "mobile",
    "brief": "Mobile App Deployment Guide",
    "decision": "Approved",
    "title": "How to Publish an App on the App Store and Google Play",
    "slug": "how-to-publish-an-app",
    "type": "how-to",
    "seoTitle": "Publishing an App on the App Store and Google Play",
    "description": "A practical walkthrough of releasing an app: developer accounts, signing, test tracks, store listings, privacy declarations, review and staged rollout.",
    "mainLink": "/services/software-development/mobile-app-development",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-02"
  },
  {
    "id": "D39",
    "cluster": "mobile",
    "brief": "Mobile App Maintenance and Updates Guide",
    "decision": "Approved",
    "title": "Mobile App Maintenance: What It Involves",
    "slug": "mobile-app-maintenance-guide",
    "type": "guide",
    "seoTitle": "Mobile App Maintenance: What It Involves",
    "description": "Why apps need ongoing maintenance, what yearly OS and store changes require, and how to plan updates, monitoring and support.",
    "mainLink": "/services/software-development/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "D40",
    "cluster": "mobile",
    "brief": "Mobile App Development Cost Planning Guide",
    "decision": "Merged → B20 (budgeting guide). Cost answers remain on /services/software-development/mobile-app-development#cost-heading"
  },
  {
    "id": "E41",
    "cluster": "saas-crm-erp",
    "brief": "SaaS Product Development: Complete Guide",
    "decision": "Approved",
    "title": "SaaS Product Development: A Complete Guide",
    "slug": "saas-product-development-guide",
    "type": "guide",
    "seoTitle": "SaaS Product Development: A Complete Guide",
    "description": "How SaaS products are built and grown: tenancy models, subscription billing, onboarding, security and scaling, explained step by step.",
    "mainLink": "/services/software-development/mvp-saas-development",
    "status": "planned"
  },
  {
    "id": "E42",
    "cluster": "saas-crm-erp",
    "brief": "Multi-Tenant SaaS Architecture Guide",
    "decision": "Merged → E41. The published case study /resources/case-studies/multi-tenant-saas-architecture already targets 'multi tenant saas architecture'"
  },
  {
    "id": "E43",
    "cluster": "saas-crm-erp",
    "brief": "How to Build an MVP for a SaaS Product",
    "decision": "Approved",
    "title": "How to Build a SaaS MVP",
    "slug": "how-to-build-a-saas-mvp",
    "type": "how-to",
    "seoTitle": "How to Build a SaaS MVP Without Wasting Budget",
    "description": "How to define, build and test a SaaS minimum viable product: choosing the core problem, cutting scope, the essential technical foundations and what to measure.",
    "mainLink": "/services/software-development/mvp-saas-development",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-02"
  },
  {
    "id": "E44",
    "cluster": "saas-crm-erp",
    "brief": "SaaS Subscription and Billing Architecture",
    "decision": "Merged → E41 (billing section); case study entry E45 covers the implementation scenario"
  },
  {
    "id": "E45",
    "cluster": "saas-crm-erp",
    "brief": "CRM Software Development Guide",
    "decision": "Approved",
    "title": "How to Build a Custom CRM",
    "slug": "how-to-build-a-crm",
    "type": "how-to",
    "seoTitle": "How to Build a Custom CRM: A Planning Guide",
    "description": "When a custom CRM makes sense, what to include, data model and integration decisions, and how to migrate from spreadsheets or another CRM.",
    "mainLink": "/solutions/crm-software",
    "status": "planned"
  },
  {
    "id": "E46",
    "cluster": "saas-crm-erp",
    "brief": "ERP Software Development Guide",
    "decision": "Approved",
    "title": "ERP Implementation Guide",
    "slug": "erp-implementation-guide",
    "type": "guide",
    "seoTitle": "ERP Implementation Guide: Phases and Pitfalls",
    "description": "How to plan and run an ERP implementation, custom or packaged: phases, data migration, integration, training and the common reasons projects struggle.",
    "mainLink": "/solutions/erp-software",
    "status": "planned"
  },
  {
    "id": "E47",
    "cluster": "saas-crm-erp",
    "brief": "Inventory Management Software Planning Guide",
    "decision": "Not created: /solutions/inventory-management covers this; case study entry E46 is planned"
  },
  {
    "id": "E48",
    "cluster": "saas-crm-erp",
    "brief": "Business Process Automation Guide",
    "decision": "Merged → H75"
  },
  {
    "id": "E49",
    "cluster": "saas-crm-erp",
    "brief": "SaaS Security and Data Management Guide",
    "decision": "Approved",
    "title": "SaaS Security Guide",
    "slug": "saas-security-guide",
    "type": "guide",
    "seoTitle": "SaaS Security: Best Practices for Product Teams",
    "description": "Security for SaaS products: tenant isolation, identity, encryption, logging, data protection obligations and what enterprise customers will ask.",
    "mainLink": "/services/software-development/mvp-saas-development",
    "status": "planned"
  },
  {
    "id": "E50",
    "cluster": "saas-crm-erp",
    "brief": "SaaS Product Scalability Guide",
    "decision": "Merged → G68"
  },
  {
    "id": "F51",
    "cluster": "cloud-devops-data",
    "brief": "AWS Cloud Application Development Guide",
    "decision": "Not created: /technologies/aws-cloud covers this intent"
  },
  {
    "id": "F52",
    "cluster": "cloud-devops-data",
    "brief": "Cloud Migration Planning Guide",
    "decision": "Approved",
    "title": "Cloud Migration Plan: A Step-by-Step Guide",
    "slug": "cloud-migration-plan",
    "type": "how-to",
    "seoTitle": "Cloud Migration Plan: A Step-by-Step Guide",
    "description": "How to plan a cloud migration: assessment, the migration strategies, landing zone, data, cut-over, cost control and what to do afterwards.",
    "mainLink": "/services/enterprise-cloud/cloud-devops",
    "status": "planned"
  },
  {
    "id": "F53",
    "cluster": "cloud-devops-data",
    "brief": "Cloud-Native Application Architecture",
    "decision": "Approved",
    "title": "Cloud-Native Architecture Explained",
    "slug": "cloud-native-architecture",
    "type": "guide",
    "seoTitle": "Cloud-Native Architecture Explained",
    "description": "What cloud-native means in practice: managed services, containers, serverless, resilience and automation, and when it is worth the complexity.",
    "mainLink": "/services/enterprise-cloud",
    "status": "planned"
  },
  {
    "id": "F54",
    "cluster": "cloud-devops-data",
    "brief": "DevOps Implementation Guide",
    "decision": "Approved",
    "title": "DevOps Implementation Guide",
    "slug": "devops-implementation-guide",
    "type": "guide",
    "seoTitle": "DevOps Implementation Guide for Growing Teams",
    "description": "How to introduce DevOps practices step by step: version control, automation, environments, monitoring and the cultural changes that make them stick.",
    "mainLink": "/services/enterprise-cloud/cloud-devops",
    "status": "planned"
  },
  {
    "id": "F55",
    "cluster": "cloud-devops-data",
    "brief": "CI/CD Pipeline Setup and Best Practices",
    "decision": "Approved",
    "title": "CI/CD Best Practices",
    "slug": "ci-cd-best-practices",
    "type": "guide",
    "seoTitle": "CI/CD Best Practices for Web and Mobile Teams",
    "description": "What a good CI/CD pipeline includes, from fast tests and reproducible builds to environments, approvals, secrets and rollback.",
    "mainLink": "/services/enterprise-cloud/cloud-devops",
    "status": "planned"
  },
  {
    "id": "F56",
    "cluster": "cloud-devops-data",
    "brief": "Docker for Application Development",
    "decision": "Approved",
    "title": "Docker for Application Development",
    "slug": "docker-for-application-development",
    "type": "guide",
    "seoTitle": "Docker for Application Development: A Guide",
    "description": "How Docker helps development teams: images, containers, Compose, Dockerfile practices and how containers fit into deployment.",
    "mainLink": "/services/enterprise-cloud/cloud-devops",
    "status": "planned"
  },
  {
    "id": "F57",
    "cluster": "cloud-devops-data",
    "brief": "MongoDB Database Architecture Guide",
    "decision": "Approved",
    "title": "MongoDB vs PostgreSQL: How to Choose",
    "slug": "mongodb-vs-postgresql",
    "type": "comparison",
    "seoTitle": "MongoDB vs PostgreSQL: How to Choose",
    "description": "How MongoDB and PostgreSQL differ in data model, consistency, querying and operations, and how to choose for your application.",
    "mainLink": "/services/enterprise-cloud/database-design",
    "status": "planned"
  },
  {
    "id": "F58",
    "cluster": "cloud-devops-data",
    "brief": "PostgreSQL Database Design Guide",
    "decision": "Approved",
    "title": "PostgreSQL Database Design Guide",
    "slug": "postgresql-database-design",
    "type": "guide",
    "seoTitle": "PostgreSQL Database Design: A Practical Guide",
    "description": "How to design a PostgreSQL database: modelling, keys, constraints, data types, indexes, migrations and planning for growth.",
    "mainLink": "/services/enterprise-cloud/database-design",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-02"
  },
  {
    "id": "F59",
    "cluster": "cloud-devops-data",
    "brief": "Database Performance Optimisation Guide",
    "decision": "Merged → F58 (indexing and query sections); case study entry G65 covers a tuning scenario"
  },
  {
    "id": "F60",
    "cluster": "cloud-devops-data",
    "brief": "Cloud Application Security Guide",
    "decision": "Approved",
    "title": "Cloud Security Best Practices",
    "slug": "cloud-security-best-practices",
    "type": "guide",
    "seoTitle": "Cloud Security Best Practices for Applications",
    "description": "The cloud security controls that matter most for application teams: identity, network, data, secrets, logging and the shared responsibility model.",
    "mainLink": "/services/enterprise-cloud/cloud-devops",
    "status": "planned"
  },
  {
    "id": "G61",
    "cluster": "architecture",
    "brief": "Software Architecture Patterns Explained",
    "decision": "Approved",
    "title": "Software Architecture Patterns Explained",
    "slug": "software-architecture-patterns",
    "type": "guide",
    "seoTitle": "Software Architecture Patterns Explained",
    "description": "Common software architecture patterns, from layered and modular monoliths to event-driven and microservices, with when each fits.",
    "mainLink": "/services/software-development/microservices-architecture",
    "status": "planned"
  },
  {
    "id": "G62",
    "cluster": "architecture",
    "brief": "Monolithic vs Microservices Architecture",
    "decision": "Approved",
    "title": "Monolith vs Microservices: How to Choose",
    "slug": "monolith-vs-microservices",
    "type": "comparison",
    "seoTitle": "Monolith vs Microservices: How to Choose",
    "description": "An honest comparison of monoliths, modular monoliths and microservices: team size, deployment, data, operations and when to switch.",
    "mainLink": "/services/software-development/microservices-architecture",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-02"
  },
  {
    "id": "G63",
    "cluster": "architecture",
    "brief": "Event-Driven Architecture Guide",
    "decision": "Approved",
    "title": "Event-Driven Architecture Explained",
    "slug": "event-driven-architecture",
    "type": "guide",
    "seoTitle": "Event-Driven Architecture Explained",
    "description": "How event-driven systems work, the main patterns (pub/sub, queues, event sourcing), and the trade-offs in consistency and debugging.",
    "mainLink": "/services/software-development/microservices-architecture",
    "status": "planned"
  },
  {
    "id": "G64",
    "cluster": "architecture",
    "brief": "API-First Development Guide",
    "decision": "Merged → C27 (REST API design guide includes contract-first design)"
  },
  {
    "id": "G65",
    "cluster": "architecture",
    "brief": "Secure Software Development Lifecycle",
    "decision": "Approved",
    "title": "Secure Software Development Lifecycle (SSDLC)",
    "slug": "secure-software-development-lifecycle",
    "type": "guide",
    "seoTitle": "Secure Software Development Lifecycle Explained",
    "description": "How to build security into each stage of development: requirements, design reviews, secure coding, testing, dependencies and release.",
    "mainLink": "/services/software-development/custom-software-development",
    "status": "planned"
  },
  {
    "id": "G66",
    "cluster": "architecture",
    "brief": "Software Testing Strategy Guide",
    "decision": "Approved",
    "title": "Software Testing Strategy Guide",
    "slug": "software-testing-strategy",
    "type": "guide",
    "seoTitle": "Software Testing Strategy: A Practical Guide",
    "description": "How to decide what to test and how: the testing pyramid, unit, integration and end-to-end tests, test data and quality gates.",
    "mainLink": "/services/software-development/custom-software-development",
    "status": "planned"
  },
  {
    "id": "G67",
    "cluster": "architecture",
    "brief": "Code Quality and Maintainability Guide",
    "decision": "Approved",
    "title": "Code Quality and Maintainability",
    "slug": "code-quality-guide",
    "type": "guide",
    "seoTitle": "Code Quality and Maintainability: A Guide",
    "description": "What makes code maintainable, how code review and tooling help, and how to manage technical debt without stopping delivery.",
    "mainLink": "/services/software-development/custom-software-development",
    "status": "planned"
  },
  {
    "id": "G68",
    "cluster": "architecture",
    "brief": "Scalable Backend Architecture Guide",
    "decision": "Approved",
    "title": "How to Design Scalable Systems",
    "slug": "scalable-system-design",
    "type": "guide",
    "seoTitle": "How to Design Scalable Systems",
    "description": "Practical scalability: measuring first, caching, queues, horizontal scaling, database growth and avoiding premature complexity.",
    "mainLink": "/services/enterprise-cloud/cloud-devops",
    "status": "planned"
  },
  {
    "id": "G69",
    "cluster": "architecture",
    "brief": "Software Integration and API Design",
    "decision": "Merged → B18 (integration) and C27 (API design)"
  },
  {
    "id": "G70",
    "cluster": "architecture",
    "brief": "Application Monitoring and Observability Guide",
    "decision": "Approved",
    "title": "Observability Guide: Logs, Metrics and Traces",
    "slug": "observability-guide",
    "type": "guide",
    "seoTitle": "Observability: Logs, Metrics and Traces Explained",
    "description": "What observability means, how logs, metrics and traces work together, how OpenTelemetry fits, and how to set alerts people trust.",
    "mainLink": "/services/enterprise-cloud/cloud-devops",
    "status": "planned"
  },
  {
    "id": "H71",
    "cluster": "business-technology",
    "brief": "Digital Transformation Planning Guide",
    "decision": "Approved",
    "title": "Digital Transformation Strategy for Growing Businesses",
    "slug": "digital-transformation-strategy",
    "type": "guide",
    "seoTitle": "Digital Transformation Strategy for SMEs",
    "description": "A practical approach to digital transformation for growing businesses: priorities, processes, data, people and phased delivery.",
    "mainLink": "/services/ai-services/ai-consulting-strategy",
    "status": "planned"
  },
  {
    "id": "H72",
    "cluster": "business-technology",
    "brief": "How to Assess Business Software Requirements",
    "decision": "Merged → B13 (SRS guide includes requirements gathering)"
  },
  {
    "id": "H73",
    "cluster": "custom-software",
    "brief": "Build vs Buy: Choosing the Right Software (retargeted 3 Dec 2026 to the owner's article brief: Custom Software vs Off-the-Shelf Software; B17 is merged into it)",
    "decision": "Approved",
    "title": "Custom Software vs Off-the-Shelf Software: Which Is Right for Your Business?",
    "slug": "custom-software-vs-off-the-shelf-software",
    "type": "comparison",
    "seoTitle": "Custom Software vs Off-the-Shelf Software: 2026 UK Guide",
    "description": "Custom software vs off-the-shelf software compared: costs, total cost of ownership, integration, security and scalability, with a checklist for UK businesses.",
    "mainLink": "/services/software-development/custom-software-development",
    "primaryKeyword": "custom software vs off-the-shelf software",
    "searchIntent": "Commercial investigation / buying decision",
    "status": "published",
    "published": "2026-12-03",
    "updated": "2026-12-03"
  },
  {
    "id": "H74",
    "cluster": "business-technology",
    "brief": "How to Prepare for AI Adoption",
    "decision": "Approved",
    "title": "How to Prepare Your Business for AI Adoption",
    "slug": "how-to-prepare-for-ai-adoption",
    "type": "how-to",
    "seoTitle": "How to Prepare Your Business for AI Adoption",
    "description": "A practical AI readiness guide: choosing use cases, checking data, governance, skills, risk and how to run a first pilot that proves value.",
    "mainLink": "/services/ai-services/ai-consulting-strategy",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-02"
  },
  {
    "id": "H75",
    "cluster": "business-technology",
    "brief": "Business Process Automation Planning",
    "decision": "Approved",
    "title": "Business Process Automation: A Planning Guide",
    "slug": "business-process-automation-guide",
    "type": "guide",
    "seoTitle": "Business Process Automation: A Planning Guide",
    "description": "How to find, prioritise and automate business processes, from mapping and quick wins to integration, exceptions and measuring results.",
    "mainLink": "/services/ai-services/ai-automation",
    "status": "planned"
  },
  {
    "id": "H76",
    "cluster": "business-technology",
    "brief": "Technology Stack Selection Guide",
    "decision": "Approved",
    "title": "How to Choose a Technology Stack",
    "slug": "how-to-choose-a-tech-stack",
    "type": "how-to",
    "seoTitle": "How to Choose a Technology Stack",
    "description": "A practical framework for choosing a tech stack: requirements, team skills, ecosystem, hosting, longevity and hiring.",
    "mainLink": "/services/software-development",
    "status": "planned"
  },
  {
    "id": "H77",
    "cluster": "business-technology",
    "brief": "Digital Product Development Roadmap",
    "decision": "Approved",
    "title": "Digital Product Roadmap: From Idea to Launch",
    "slug": "digital-product-roadmap",
    "type": "guide",
    "seoTitle": "Digital Product Roadmap: From Idea to Launch",
    "description": "How to plan a digital product from idea to launch and beyond: discovery, validation, MVP, releases and outcome-based roadmaps.",
    "mainLink": "/services/software-development/mvp-saas-development",
    "status": "planned"
  },
  {
    "id": "H78",
    "cluster": "business-technology",
    "brief": "Software Project Risk Management Guide",
    "decision": "Approved",
    "title": "Software Project Risk Management",
    "slug": "software-project-risk-management",
    "type": "guide",
    "seoTitle": "Software Project Risk Management: A Guide",
    "description": "The risks that most often derail software projects and practical ways to spot and reduce them, with a simple risk register approach.",
    "mainLink": "/services/software-development/custom-software-development",
    "status": "planned"
  },
  {
    "id": "H81",
    "cluster": "business-technology",
    "brief": "AI Governance Framework for UK Businesses: A Practical Implementation Guide (owner's brief, 14 Dec 2026; implementation toolkit, distinct from the blog article /resources/blog/ai-governance-for-uk-businesses)",
    "decision": "Approved",
    "title": "AI Governance Framework for UK Businesses: A Practical Implementation Guide",
    "slug": "ai-governance-framework-for-businesses",
    "type": "how-to",
    "seoTitle": "AI Governance Framework: A Practical UK Guide",
    "description": "Build an AI governance framework: roles, AI inventory, risk tiers, risk assessment, UK GDPR checks, usage policy, vendor review, roadmap and checklist.",
    "mainLink": "/services/ai-services/ai-consulting-strategy",
    "primaryKeyword": "AI governance framework",
    "searchIntent": "Informational / practical implementation",
    "status": "published",
    "published": "2026-12-14",
    "updated": "2026-12-14"
  },
  {
    "id": "H82",
    "cluster": "ai",
    "brief": "AI Integration Planning Guide (owner's brief, 14 Dec 2026; planning workbook, distinct from the blog article /resources/blog/ai-integration-for-businesses-erp-crm; A10 merged into it)",
    "decision": "Approved",
    "title": "AI Integration Planning Guide: Connecting AI with ERP, CRM and Business Systems",
    "slug": "ai-integration-planning-guide",
    "type": "how-to",
    "seoTitle": "AI Integration Planning Guide for ERP & CRM",
    "description": "Plan an AI integration with ERP, CRM and business systems: system and data readiness, six-layer architecture, APIs, RAG, security, roadmap and checklist.",
    "mainLink": "/services/enterprise-cloud/erp-crm-development",
    "primaryKeyword": "AI integration",
    "searchIntent": "Informational / commercial investigation",
    "status": "published",
    "published": "2026-12-14",
    "updated": "2026-12-14"
  },
  {
    "id": "H83",
    "cluster": "ai",
    "brief": "Custom AI Development Planning Guide (owner's brief, 14 Dec 2026; project planning playbook, distinct from the custom vs off-the-shelf, AI model choice and pilot-to-production articles; A01 merged into it)",
    "decision": "Approved",
    "title": "Custom AI Development Planning Guide: From Business Problem to MVP and Beyond",
    "slug": "custom-ai-development-planning-guide",
    "type": "how-to",
    "seoTitle": "Custom AI Development: A UK Planning Guide",
    "description": "Plan custom AI development step by step: objectives, requirements, data readiness, choosing the AI approach, architecture, total cost, MVP and checklist.",
    "mainLink": "/services/ai-services/custom-ai-development",
    "primaryKeyword": "custom AI development",
    "searchIntent": "Informational / commercial investigation",
    "status": "published",
    "published": "2026-12-14",
    "updated": "2026-12-14"
  },
  {
    "id": "H86",
    "cluster": "ai",
    "brief": "AI Agent Development Guide (owner's brief, 16 Dec 2026; vendor-neutral development playbook, distinct from the service page and the agent blogs ai-agents-for-business-operations and agentic-ai-for-enterprise-workflows; A06 merged into it)",
    "decision": "Approved",
    "title": "AI Agent Development Guide for Businesses: Planning, Building and Governance",
    "slug": "ai-agent-development-guide",
    "type": "guide",
    "seoTitle": "AI Agent Development Guide for Businesses",
    "description": "A practical AI agent development guide: use cases, architecture, single vs multi-agent design, a 12-step build process, permissions, security and testing.",
    "mainLink": "/services/ai-services/ai-agent-development",
    "primaryKeyword": "AI agent development guide",
    "searchIntent": "Informational / commercial",
    "status": "published",
    "published": "2026-12-16",
    "updated": "2026-12-16"
  },
  {
    "id": "H85",
    "cluster": "ai",
    "brief": "Enterprise RAG Implementation Guide (owner's brief, 16 Dec 2026; enterprise implementation programme for decision-makers and technical teams, distinct from the A05 developer how-to how-to-build-a-rag-application and the blog rag-vs-fine-tuning-business-guide)",
    "decision": "Approved",
    "title": "Enterprise RAG Implementation Guide: How to Build an AI Knowledge Assistant",
    "slug": "enterprise-rag-implementation-guide",
    "type": "guide",
    "seoTitle": "Enterprise RAG Implementation Guide for UK Businesses",
    "description": "Enterprise RAG implementation guide: architecture, data sources, retrieval, permissions, evaluation and a 12-step plan to build a secure AI knowledge assistant.",
    "mainLink": "/services/ai-services/rag-development",
    "primaryKeyword": "RAG implementation guide",
    "searchIntent": "Informational / commercial",
    "status": "published",
    "published": "2026-12-16",
    "updated": "2026-12-16"
  },
  {
    "id": "H84",
    "cluster": "ai",
    "brief": "AI Automation Implementation Guide (owner's brief, 16 Dec 2026; delivery playbook, distinct from the blog articles ai-workflow-automation-uk-businesses and intelligent-business-process-automation and from the AI integration planning guide; A09 merged into it)",
    "decision": "Approved",
    "title": "The Complete AI Automation Implementation Guide for UK Businesses",
    "slug": "ai-automation-implementation-guide-uk-businesses",
    "type": "guide",
    "seoTitle": "AI Automation Implementation Guide for UK Businesses",
    "description": "Step-by-step AI automation implementation for UK businesses: choosing processes, mapping workflows, architecture, testing, UK GDPR, costs and a checklist.",
    "mainLink": "/services/ai-services/ai-automation",
    "primaryKeyword": "AI automation implementation",
    "searchIntent": "Informational / commercial",
    "status": "published",
    "published": "2026-12-16",
    "updated": "2026-12-16"
  },
  {
    "id": "H79",
    "cluster": "business-technology",
    "brief": "Technology Budget Planning for Businesses",
    "decision": "Merged → B20"
  },
  {
    "id": "H80",
    "cluster": "business-technology",
    "brief": "How to Plan an Enterprise Software Implementation",
    "decision": "Merged → E46 (implementation guide)"
  }
];

/**
 * Whitepapers proposed in the pack. None is written yet, so the hub lists none;
 * "Not recommended" and merged items are kept here only as a record of the decision.
 */
export const WHITEPAPER_PLAN = 
[
  {
    "id": "W1",
    "title": "Enterprise AI Adoption and Implementation Strategy",
    "priority": "Priority 1",
    "note": "Original analysis of how organisations move from AI pilots to production, using public guidance (e.g. UK government AI playbook, ICO AI guidance) and ClickMasters' delivery approach; no invented surveys"
  },
  {
    "id": "W2",
    "title": "Building Secure and Scalable AI Applications",
    "priority": "Priority 2",
    "note": "Reference architecture and controls mapped to OWASP Top 10 for LLM Applications and NCSC secure AI guidelines"
  },
  {
    "id": "W3",
    "title": "RAG Architecture for Enterprise Knowledge Systems",
    "priority": "Priority 1",
    "note": "Deep reference architecture: ingestion, permissions, evaluation and operations; goes beyond the A05 how-to"
  },
  {
    "id": "W4",
    "title": "AI Agents and Business Process Automation",
    "priority": "Priority 2",
    "note": "Governance and control patterns for agentic automation"
  },
  {
    "id": "W5",
    "title": "SaaS Platform Architecture and Scalability",
    "priority": "Priority 3",
    "note": "Architecture decisions across tenancy, billing, security and scale"
  },
  {
    "id": "W6",
    "title": "Enterprise Application Modernisation",
    "priority": "Priority 3",
    "note": "Modernisation strategy and decision framework"
  },
  {
    "id": "W7",
    "title": "Modern Enterprise Software Architecture",
    "priority": "Merge with W6",
    "note": "Overlaps W6"
  },
  {
    "id": "W8",
    "title": "Cloud-Native Software Development",
    "priority": "Priority 3",
    "note": "Overlaps F53 guide; only if it adds substantial depth"
  },
  {
    "id": "W9",
    "title": "Digital Transformation Strategy for Growing Businesses",
    "priority": "Not recommended",
    "note": "Same intent as guide H71"
  },
  {
    "id": "W10",
    "title": "The Future of Custom Software and AI Integration",
    "priority": "Not recommended",
    "note": "Speculative; difficult to support with evidence"
  }
];

export const GUIDES = TOPICS.filter((t): t is Guide => t.decision === "Approved");
export const PUBLISHED_GUIDES = GUIDES.filter((g) => g.status === "published");

export const guidePath = (g: Pick<Guide, "slug">) => `${GUIDES_BASE}/${g.slug}`;

export function findPublishedGuide(slug: string): Guide | undefined {
  return PUBLISHED_GUIDES.find((g) => g.slug === slug);
}

/** Drafts: structure under review. Never listed; only rendered under `next dev` (see [slug]/page.jsx). */
export const DRAFT_GUIDES = GUIDES.filter((g) => g.status === "draft");

export function findDraftGuide(slug: string): Guide | undefined {
  return DRAFT_GUIDES.find((g) => g.slug === slug);
}

/** True unless the href is a guide URL whose guide is not published yet. */
export function isLiveGuideHref(href: string): boolean {
  if (!href.startsWith(`${GUIDES_BASE}/`)) return true;
  return Boolean(findPublishedGuide(href.slice(GUIDES_BASE.length + 1).split("#")[0]));
}

export function guideClusterOf(key: GuideClusterKey) {
  return GUIDE_CLUSTERS.find((c) => c.key === key)!;
}
