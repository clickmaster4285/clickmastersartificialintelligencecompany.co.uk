/*
 * Case studies library: the 80-entry inventory from the Case Studies Library SEO pack
 * (2 Dec 2026). One row per planned page.
 *
 * Publishing rules (pack sections 1.3 and 3):
 *   • Only entries with status "published" get a page (/resources/case-studies/<slug>),
 *     appear on the hub, in the sitemap, in JSON-LD and as related links. To publish,
 *     write the page in ./articles.ts, then set status "published" and the dates here.
 *   • "illustrative" and "illustrative-existing" entries are worked scenarios, never
 *     client results: no client names, quotes, budgets, timelines or measured outcomes.
 *   • "client" entries (C28, F53, F57) need written client approval, stack and
 *     implementation detail before they are written. Outcomes only with approved figures.
 */

export type ClusterKey =
  | "ai" | "custom-software" | "web" | "mobile" | "saas-crm-erp" | "industry" | "cloud-devops" | "digital-transformation";
export type Classification = "client" | "illustrative-existing" | "illustrative";

export type Entry = {
  id: string;
  cluster: ClusterKey;
  /** H1, and the anchor text on the hub. */
  title: string;
  slug: string;
  classification: Classification;
  industry: string;
  /** <title> without the " | ClickMasters" suffix the layout template adds. */
  seoTitle: string;
  /** Use seoTitle as the whole <title>, without the " | ClickMasters" suffix. */
  absoluteTitle?: boolean;
  description: string;
  mainLink: string;
  status: "published" | "planned";
  published?: string;
  updated?: string;
};

export const BASE = "/resources/case-studies";

/** Hub categories, in display order. `anchor` is the archive section id on the hub. */
export const CLUSTERS: { key: ClusterKey; title: string; text: string; icon: string }[] = [
  { key: "ai", icon: "ai", title: "AI Development & Automation", text: "Document processing, RAG assistants, chatbots, AI agents and machine learning applied to real business processes." },
  { key: "custom-software", icon: "code", title: "Custom Software & Enterprise Applications", text: "Replacing spreadsheets and legacy databases, approval workflows, integrations and role-based business systems." },
  { key: "web", icon: "web", title: "Web Application Development", text: "Customer portals, admin dashboards, real-time apps, API-first platforms and front-end modernisation." },
  { key: "mobile", icon: "mobile", title: "Mobile Application Development", text: "Offline-first field apps, driver apps, loyalty and employee apps, authentication and app upgrades." },
  { key: "saas-crm-erp", icon: "saas", title: "SaaS, CRM & ERP Solutions", text: "Multi-tenant architecture, subscription billing, CRM automation, inventory and ERP integration." },
  { key: "industry", icon: "industry", title: "Industry-Specific Software", text: "Healthcare, education, real estate, logistics, retail, finance, hospitality and recruitment examples." },
  { key: "cloud-devops", icon: "cloud", title: "Cloud, DevOps & Data Engineering", text: "AWS migration, serverless APIs, CI/CD, infrastructure as code, database tuning and monitoring." },
  { key: "digital-transformation", icon: "transform", title: "Digital Transformation & Advanced Solutions", text: "Digitising paper processes, document management, BI and analytics, integrations, security and performance." },
];

export const CLASSIFICATION_LABEL: Record<Classification, string> = {
  client: "Client project",
  "illustrative-existing": "Illustrative example",
  illustrative: "Illustrative scenario",
};

export const ENTRIES: Entry[] = 
[
  {
    "id": "A01",
    "cluster": "ai",
    "title": "AI Invoice Processing: Extracting Supplier Invoice Data Automatically",
    "slug": "ai-invoice-processing",
    "classification": "illustrative",
    "industry": "Finance / any",
    "seoTitle": "AI Invoice Processing: An Implementation Scenario",
    "description": "How an AI pipeline could extract supplier invoice data, validate it against purchase orders and route exceptions to staff, with the trade-offs explained.",
    "mainLink": "/services/aiservices/ai-automation",
    "status": "planned"
  },
  {
    "id": "A02",
    "cluster": "ai",
    "title": "Building an AI-Powered Internal Knowledge Assistant with RAG: Turning Company Documents into Actionable Insights",
    "slug": "rag-internal-knowledge-assistant",
    "classification": "illustrative",
    "industry": "Professional services / any",
    "seoTitle": "RAG Internal Knowledge Assistant | Enterprise AI Solutions",
    "absoluteTitle": true,
    "description": "Explore how a RAG-powered internal knowledge assistant can help businesses search company documents, retrieve relevant information and generate source-backed answers.",
    "mainLink": "/services/aiservices/rag-development",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-05"
  },
  {
    "id": "A81",
    "cluster": "ai",
    "title": "How AI Chatbots and Intelligent Agents Transform Customer Support and Business Workflows",
    "slug": "ai-chatbots-and-intelligent-agents-support-workflows",
    "classification": "illustrative",
    "industry": "B2B and B2C service businesses",
    "seoTitle": "AI Chatbots & Intelligent Agents for Business Workflows",
    "absoluteTitle": true,
    "description": "Discover how AI chatbots and intelligent agents can streamline customer support, automate business workflows and connect customer enquiries with business systems.",
    "mainLink": "/services/aiservices/ai-automation",
    "status": "published",
    "published": "2026-12-05",
    "updated": "2026-12-05"
  },
  {
    "id": "A03",
    "cluster": "ai",
    "title": "AI Customer Service Chatbot with Human Hand-off",
    "slug": "ai-customer-service-chatbot",
    "classification": "illustrative",
    "industry": "Retail / services",
    "seoTitle": "AI Customer Service Chatbot with Human Hand-off",
    "description": "An illustrative support chatbot grounded in help-centre content, with clear hand-off to agents, guardrails and measurable evaluation.",
    "mainLink": "/services/aiservices/generative-ai-development",
    "status": "planned"
  },
  {
    "id": "A04",
    "cluster": "ai",
    "title": "LLM Email Triage: Classifying and Routing Customer Emails",
    "slug": "llm-email-classification",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "LLM Email Classification and Routing: Scenario",
    "description": "How a shared inbox could be triaged by an LLM: categories, structured output, confidence thresholds and when a smaller model is the better choice.",
    "mainLink": "/services/aiservices/nlp-development",
    "status": "planned"
  },
  {
    "id": "A05",
    "cluster": "ai",
    "title": "AI Agent for Order Exception Handling",
    "slug": "ai-agent-order-exceptions",
    "classification": "illustrative",
    "industry": "E-commerce / logistics",
    "seoTitle": "AI Agent for Order Exceptions: A Workflow Example",
    "description": "An AI agent scenario that investigates failed orders across systems, proposes fixes and waits for approval, with tool permissions and audit logs.",
    "mainLink": "/services/aiservices/ai-agent-development",
    "status": "planned"
  },
  {
    "id": "A06",
    "cluster": "ai",
    "title": "Generative AI for Drafting Bid and Proposal Documents",
    "slug": "generative-ai-proposal-writing",
    "classification": "illustrative",
    "industry": "Professional services",
    "seoTitle": "Generative AI for Bid and Proposal Drafting",
    "description": "A scenario for drafting bid responses from approved past answers with generative AI, keeping humans responsible for every submitted word.",
    "mainLink": "/services/aiservices/generative-ai-development",
    "status": "planned"
  },
  {
    "id": "A07",
    "cluster": "ai",
    "title": "Adding AI Lead Summaries to an Existing CRM",
    "slug": "ai-crm-integration",
    "classification": "illustrative",
    "industry": "B2B",
    "seoTitle": "Adding AI to an Existing CRM: Integration Scenario",
    "description": "How AI summaries and next-step suggestions could be added to an existing CRM through its API, without replacing the system staff already use.",
    "mainLink": "/services/aiservices/custom-ai-development",
    "status": "planned"
  },
  {
    "id": "A08",
    "cluster": "ai",
    "title": "Machine Learning Churn Prediction for a Subscription Business",
    "slug": "customer-churn-prediction",
    "classification": "illustrative",
    "industry": "SaaS / subscriptions",
    "seoTitle": "Customer Churn Prediction with Machine Learning",
    "description": "An illustrative churn model for a subscription business: data preparation, model choice, evaluation and turning scores into retention actions.",
    "mainLink": "/services/aiservices/machine-learning",
    "status": "planned"
  },
  {
    "id": "A09",
    "cluster": "ai",
    "title": "Automated Financial Fraud Detection and Compliance",
    "slug": "ai-fraud-detection",
    "classification": "illustrative-existing",
    "industry": "Financial services",
    "seoTitle": "AI Fraud Detection for Financial Transactions",
    "description": "An example of anomaly detection and rule scoring working together to flag suspicious transactions for investigators, with explainability in mind.",
    "mainLink": "/services/aiservices/machine-learning",
    "status": "planned"
  },
  {
    "id": "A10",
    "cluster": "ai",
    "title": "Computer Vision Support for Radiology Triage",
    "slug": "computer-vision-radiology",
    "classification": "illustrative-existing",
    "industry": "Healthcare",
    "seoTitle": "Computer Vision in Radiology: Triage Example",
    "description": "An example of computer vision prioritising imaging worklists for clinician review, with regulatory, validation and human-oversight considerations.",
    "mainLink": "/services/aiservices/computer-vision-development",
    "status": "planned"
  },
  {
    "id": "B11",
    "cluster": "custom-software",
    "title": "Field Service Management Software for a Maintenance Company",
    "slug": "field-service-management-software",
    "classification": "illustrative",
    "industry": "Facilities / trades",
    "seoTitle": "Custom Field Service Management Software: Scenario",
    "description": "A scenario for scheduling engineers, capturing jobs on site and invoicing from one system, including when an off-the-shelf tool would be enough.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "planned"
  },
  {
    "id": "B12",
    "cluster": "custom-software",
    "title": "Job Management System for a Trades Business",
    "slug": "job-management-system",
    "classification": "illustrative",
    "industry": "Construction / trades",
    "seoTitle": "Job Management System for Trades: Use Case",
    "description": "How a trades business could track enquiries, quotes, jobs and payments in one place, with the data model and integrations explained.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "planned"
  },
  {
    "id": "B13",
    "cluster": "custom-software",
    "title": "Approval Workflow Automation for Purchase Requests",
    "slug": "approval-workflow-automation",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "Approval Workflow Automation for Purchase Requests",
    "description": "An illustrative approval workflow with configurable rules, delegation, audit trail and finance-system integration.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "planned"
  },
  {
    "id": "B14",
    "cluster": "custom-software",
    "title": "Migrating a Microsoft Access Database to a Web Application",
    "slug": "access-database-to-web-app",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "Access Database to Web App Migration: Scenario",
    "description": "A step-by-step scenario for replacing a business-critical Access database with a secure web application, migrating data in stages.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "planned"
  },
  {
    "id": "B15",
    "cluster": "custom-software",
    "title": "Integrating Finance, CRM and Warehouse Systems",
    "slug": "enterprise-system-integration",
    "classification": "illustrative",
    "industry": "Distribution",
    "seoTitle": "Enterprise System Integration Architecture",
    "description": "How finance, CRM and warehouse systems could be connected through an integration layer with queues, retries and reconciliation.",
    "mainLink": "/services/enterprise-cloud/erp-crm-development",
    "status": "planned"
  },
  {
    "id": "B16",
    "cluster": "custom-software",
    "title": "Multi-Site Operations Management Platform",
    "slug": "multi-site-operations-platform",
    "classification": "illustrative",
    "industry": "Retail / hospitality / care",
    "seoTitle": "Multi-Site Operations Management Platform",
    "description": "An illustrative platform giving head office and site managers shared checklists, incidents and reporting across many locations.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "planned"
  },
  {
    "id": "B17",
    "cluster": "custom-software",
    "title": "Designing Role-Based Access Control for a Business Application",
    "slug": "role-based-access-control",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "Role-Based Access Control in a Business App",
    "description": "A practical RBAC design for a growing business application: roles, permissions, data scoping, audit and admin tooling.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "planned"
  },
  {
    "id": "B18",
    "cluster": "custom-software",
    "title": "Compliance and Audit Management Software",
    "slug": "audit-management-software",
    "classification": "illustrative",
    "industry": "Regulated industries",
    "seoTitle": "Compliance and Audit Management Software: Use Case",
    "description": "A scenario for scheduling audits, capturing evidence and tracking actions, with immutable history and reporting for inspectors.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "planned"
  },
  {
    "id": "B19",
    "cluster": "custom-software",
    "title": "From Spreadsheets to Custom Software: Transforming Business Operations with a Purpose-Built Solution",
    "slug": "replace-spreadsheets-with-software",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "From Spreadsheets to Custom Software | Business Transformation",
    "absoluteTitle": true,
    "description": "Discover how custom software can replace spreadsheet-dependent business processes with centralised data, automated workflows and tailored business applications.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-05"
  },
  {
    "id": "B20",
    "cluster": "custom-software",
    "title": "Custom Quoting and Estimating Software",
    "slug": "quoting-software",
    "classification": "illustrative",
    "industry": "Manufacturing / construction",
    "seoTitle": "Custom Quoting and Estimating Software: Scenario",
    "description": "An illustrative quoting tool that turns complex pricing rules into consistent quotes, PDFs and CRM records.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "planned"
  },
  {
    "id": "C21",
    "cluster": "web",
    "title": "Building a Custom Customer Portal: Creating a Secure and Connected Digital Experience",
    "slug": "customer-portal-development",
    "classification": "illustrative",
    "industry": "B2B and service businesses",
    "seoTitle": "Customer Portal Development | Custom Business Portals",
    "absoluteTitle": true,
    "description": "Explore custom customer portal development for secure account access, customer self-service, document management, request tracking and business system integration.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-05"
  },
  {
    "id": "C22",
    "cluster": "web",
    "title": "Admin Dashboard for SaaS Operations",
    "slug": "admin-dashboard-development",
    "classification": "illustrative",
    "industry": "SaaS",
    "seoTitle": "Admin Dashboard for SaaS Operations: Use Case",
    "description": "An illustrative internal admin dashboard for support and operations teams, with safe impersonation, audit logs and permission checks.",
    "mainLink": "/services/softwaredevelopment/web-application-development",
    "status": "planned"
  },
  {
    "id": "C23",
    "cluster": "web",
    "title": "Real-Time Order Tracking Web Application",
    "slug": "real-time-order-tracking",
    "classification": "illustrative",
    "industry": "Logistics / food delivery",
    "seoTitle": "Real-Time Order Tracking Web App: Architecture",
    "description": "How a real-time order tracking app could push live status to customers and staff, with WebSockets, scaling and failure handling explained.",
    "mainLink": "/services/softwaredevelopment/web-application-development",
    "status": "planned"
  },
  {
    "id": "C24",
    "cluster": "web",
    "title": "API-First B2B Platform for Partner Integrations",
    "slug": "api-first-platform",
    "classification": "illustrative",
    "industry": "B2B",
    "seoTitle": "API-First B2B Platform: An Implementation Example",
    "description": "An API-first platform scenario: contract-first design, versioning, partner keys, rate limits and documentation that partners can rely on.",
    "mainLink": "/services/softwaredevelopment/web-application-development",
    "status": "planned"
  },
  {
    "id": "C25",
    "cluster": "web",
    "title": "Modernising a jQuery Dashboard with React",
    "slug": "jquery-to-react-migration",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "jQuery to React Migration: A Practical Scenario",
    "description": "A screen-by-screen plan for moving a legacy jQuery dashboard to React and TypeScript without a risky rewrite.",
    "mainLink": "/services/softwaredevelopment/web-application-development",
    "status": "planned"
  },
  {
    "id": "C26",
    "cluster": "web",
    "title": "Next.js Storefront for a Product Catalogue",
    "slug": "nextjs-ecommerce-storefront",
    "classification": "illustrative",
    "industry": "E-commerce",
    "seoTitle": "Next.js E-commerce Storefront: Use Case",
    "description": "An illustrative headless storefront on Next.js: rendering choices per page, search, performance budgets and SEO considerations.",
    "mainLink": "/services/softwaredevelopment/web-application-development",
    "status": "planned"
  },
  {
    "id": "C27",
    "cluster": "web",
    "title": "Node.js API Backend for an Online Booking System",
    "slug": "nodejs-booking-api",
    "classification": "illustrative",
    "industry": "Services",
    "seoTitle": "Node.js Booking System API: Design Scenario",
    "description": "A Node.js booking API scenario covering availability, double-booking prevention with transactions, payments and reminders.",
    "mainLink": "/services/softwaredevelopment/web-application-development",
    "status": "planned"
  },
  {
    "id": "C28",
    "cluster": "web",
    "title": "Property Search Portal with Owner Listings",
    "slug": "property-portal-development",
    "classification": "client",
    "industry": "Real estate",
    "seoTitle": "Property Portal Development: Top Sarzameen Project",
    "description": "A two-sided property portal where visitors filter homes by city, type and price and owners publish their own listings. Delivered by ClickMasters.",
    "mainLink": "/services/softwaredevelopment/web-application-development",
    "status": "planned"
  },
  {
    "id": "C29",
    "cluster": "web",
    "title": "Online Booking System for Appointment-Based Services",
    "slug": "online-booking-system",
    "classification": "illustrative",
    "industry": "Health, beauty, services",
    "seoTitle": "Custom Online Booking System: Scenario",
    "description": "An illustrative booking system with staff calendars, deposits, reminders and cancellations, and when an off-the-shelf tool is enough.",
    "mainLink": "/services/softwaredevelopment/web-application-development",
    "status": "planned"
  },
  {
    "id": "C30",
    "cluster": "web",
    "title": "Scaling a Web Platform for Seasonal Traffic Peaks",
    "slug": "scalable-web-application-architecture",
    "classification": "illustrative",
    "industry": "Retail / ticketing",
    "seoTitle": "Scalable Web Application Architecture for Peaks",
    "description": "How a web platform could be prepared for seasonal peaks: load testing, caching, queues, autoscaling and graceful degradation.",
    "mainLink": "/services/enterprise-cloud/cloud-devops",
    "status": "planned"
  },
  {
    "id": "D31",
    "cluster": "mobile",
    "title": "Flutter Delivery Driver App with Proof of Delivery",
    "slug": "delivery-driver-app",
    "classification": "illustrative",
    "industry": "Logistics",
    "seoTitle": "Flutter Delivery Driver App with Offline Sync",
    "description": "An illustrative Flutter driver app with job lists, navigation hand-off, photo and signature proof of delivery, and offline sync.",
    "mainLink": "/services/softwaredevelopment/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "D32",
    "cluster": "mobile",
    "title": "Cross-Platform Loyalty App for a Retailer",
    "slug": "loyalty-app-development",
    "classification": "illustrative",
    "industry": "Retail",
    "seoTitle": "Cross-Platform Loyalty App for Retail: Use Case",
    "description": "A loyalty app scenario: digital card, points, offers and push notifications, integrated with the till and e-commerce systems.",
    "mainLink": "/services/softwaredevelopment/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "D33",
    "cluster": "mobile",
    "title": "Developing an Offline Inspection App for Reliable Field Operations",
    "slug": "offline-inspection-app",
    "classification": "illustrative",
    "industry": "Facilities / housing / construction",
    "seoTitle": "Offline Inspection App Development | Field Inspection Software",
    "absoluteTitle": true,
    "description": "How an offline-first inspection app lets field teams complete digital checklists, notes and photos without signal, then synchronise records safely when back online.",
    "mainLink": "/services/softwaredevelopment/mobile-app-development",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-05"
  },
  {
    "id": "D34",
    "cluster": "mobile",
    "title": "Mobile Companion App for a SaaS Product",
    "slug": "saas-mobile-app",
    "classification": "illustrative",
    "industry": "SaaS",
    "seoTitle": "Mobile Companion App for a SaaS Platform",
    "description": "An illustrative companion app sharing the SaaS API: feature selection, tenant-aware authentication and release coordination.",
    "mainLink": "/services/softwaredevelopment/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "D35",
    "cluster": "mobile",
    "title": "Single Sign-On and User Management in a Mobile App",
    "slug": "mobile-app-authentication",
    "classification": "illustrative",
    "industry": "Enterprise",
    "seoTitle": "Mobile App Authentication and SSO: Scenario",
    "description": "How a mobile app could support SSO, biometrics and secure token storage, with user management handled by the backend.",
    "mainLink": "/services/softwaredevelopment/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "D36",
    "cluster": "mobile",
    "title": "Appointment Reminder App with Push Notifications",
    "slug": "push-notification-app",
    "classification": "illustrative",
    "industry": "Healthcare / services",
    "seoTitle": "Appointment Reminders with Push Notifications",
    "description": "An illustrative reminder app showing how push notifications are triggered, scheduled, personalised and measured responsibly.",
    "mainLink": "/services/softwaredevelopment/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "D37",
    "cluster": "mobile",
    "title": "Employee App for Rotas and Internal Communications",
    "slug": "employee-app",
    "classification": "illustrative",
    "industry": "Retail / hospitality / care",
    "seoTitle": "Employee App for Rotas and Communications",
    "description": "A frontline employee app scenario covering rotas, shift swaps, news and training, with device and data-protection considerations.",
    "mainLink": "/services/softwaredevelopment/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "D38",
    "cluster": "mobile",
    "title": "Upgrading an Ageing Flutter App to Current Standards",
    "slug": "flutter-app-upgrade",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "Modernising an Old Flutter App, Step by Step",
    "description": "How an older Flutter app could be upgraded to current Flutter and Dart, replacing abandoned plugins and adding tests along the way.",
    "mainLink": "/services/softwaredevelopment/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "D39",
    "cluster": "mobile",
    "title": "Patient Appointment and Messaging App",
    "slug": "patient-app-development",
    "classification": "illustrative",
    "industry": "Healthcare",
    "seoTitle": "Patient Appointment App: Implementation Scenario",
    "description": "An illustrative patient app for appointments, reminders and secure messaging, with health-data protection and accessibility considered.",
    "mainLink": "/services/softwaredevelopment/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "D40",
    "cluster": "mobile",
    "title": "Barcode Scanning App for Warehouse Stock Checks",
    "slug": "barcode-scanning-app",
    "classification": "illustrative",
    "industry": "Warehousing",
    "seoTitle": "Warehouse Barcode Scanning App: Use Case",
    "description": "A scenario for stock checks and transfers with barcode scanning on phones or rugged devices, synced with inventory software.",
    "mainLink": "/services/softwaredevelopment/mobile-app-development",
    "status": "planned"
  },
  {
    "id": "E41",
    "cluster": "saas-crm-erp",
    "title": "Custom CRM for a Professional Services Firm",
    "slug": "custom-crm-development",
    "classification": "illustrative",
    "industry": "Professional services",
    "seoTitle": "Custom CRM Development for Professional Services",
    "description": "An illustrative custom CRM built around matters, contacts and referrals, and an honest comparison with configuring an existing CRM.",
    "mainLink": "/solutions/crm-software",
    "status": "planned"
  },
  {
    "id": "E42",
    "cluster": "saas-crm-erp",
    "title": "CRM Automation for Lead Follow-Up",
    "slug": "crm-automation",
    "classification": "illustrative",
    "industry": "B2B",
    "seoTitle": "CRM Automation for Lead Follow-Up: Scenario",
    "description": "How lead assignment, follow-up tasks and reminders could be automated in a CRM, with rules staff can understand and override.",
    "mainLink": "/services/enterprise-cloud/erp-crm-development",
    "status": "planned"
  },
  {
    "id": "E43",
    "cluster": "saas-crm-erp",
    "title": "ERP for a Small Manufacturer",
    "slug": "erp-for-small-manufacturers",
    "classification": "illustrative",
    "industry": "Manufacturing",
    "seoTitle": "ERP for Small Manufacturers: Phased Build",
    "description": "An illustrative ERP for a small manufacturer covering orders, bills of materials, stock and production scheduling, delivered in phases.",
    "mainLink": "/solutions/erp-software",
    "status": "planned"
  },
  {
    "id": "E44",
    "cluster": "saas-crm-erp",
    "title": "Designing a Scalable Multi-Tenant SaaS Architecture",
    "slug": "multi-tenant-saas-architecture",
    "classification": "illustrative",
    "industry": "SaaS",
    "seoTitle": "Multi-Tenant SaaS Architecture | Scalable SaaS Development",
    "absoluteTitle": true,
    "description": "How to design a scalable multi-tenant SaaS architecture: pool, bridge and silo models, tenant data isolation, subscriptions, security and scaling. Illustrative case study.",
    "mainLink": "/services/softwaredevelopment/mvp-saas-development",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-05"
  },
  {
    "id": "E45",
    "cluster": "saas-crm-erp",
    "title": "Subscription Billing for a SaaS Platform",
    "slug": "saas-subscription-billing",
    "classification": "illustrative",
    "industry": "SaaS",
    "seoTitle": "SaaS Subscription Billing: Integration Scenario",
    "description": "How plans, trials, upgrades and failed payments could be handled with a billing provider, with webhooks processed idempotently.",
    "mainLink": "/services/softwaredevelopment/mvp-saas-development",
    "status": "planned"
  },
  {
    "id": "E46",
    "cluster": "saas-crm-erp",
    "title": "Multi-Warehouse Inventory Management Software",
    "slug": "inventory-management-software",
    "classification": "illustrative",
    "industry": "Distribution / retail",
    "seoTitle": "Multi-Warehouse Inventory Management Software",
    "description": "An illustrative inventory system for several warehouses and sales channels: reservations, transfers, reorder points and integrations.",
    "mainLink": "/solutions/inventory-management",
    "status": "planned"
  },
  {
    "id": "E47",
    "cluster": "saas-crm-erp",
    "title": "Sales Pipeline Management Platform",
    "slug": "sales-pipeline-software",
    "classification": "illustrative",
    "industry": "B2B",
    "seoTitle": "Sales Pipeline Management Platform: Use Case",
    "description": "A scenario for a sales platform with pipeline stages, forecasting and commission tracking built around a specific sales process.",
    "mainLink": "/solutions/crm-software",
    "status": "planned"
  },
  {
    "id": "E48",
    "cluster": "saas-crm-erp",
    "title": "Project Management Software for an Agency",
    "slug": "project-management-software",
    "classification": "illustrative",
    "industry": "Agencies",
    "seoTitle": "Custom Project Management Software for Agencies",
    "description": "An illustrative agency tool linking projects, time, budgets and resourcing, and the point at which off-the-shelf tools stop fitting.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "planned"
  },
  {
    "id": "E49",
    "cluster": "saas-crm-erp",
    "title": "Integrating an ERP with an E-commerce Store",
    "slug": "erp-ecommerce-integration",
    "classification": "illustrative",
    "industry": "Retail",
    "seoTitle": "ERP and E-commerce Integration: Scenario",
    "description": "How orders, stock and prices could sync between an online store and an ERP, with conflict rules, retries and reconciliation.",
    "mainLink": "/services/enterprise-cloud/erp-crm-development",
    "status": "planned"
  },
  {
    "id": "E50",
    "cluster": "saas-crm-erp",
    "title": "Taking a SaaS Platform from MVP to Scale",
    "slug": "saas-platform-development",
    "classification": "illustrative",
    "industry": "SaaS",
    "seoTitle": "SaaS Platform Development from MVP to Scale",
    "description": "An illustrative journey from MVP to a scalable SaaS platform: what to keep, what to refactor and how to release safely.",
    "mainLink": "/services/softwaredevelopment/mvp-saas-development",
    "status": "planned"
  },
  {
    "id": "F51",
    "cluster": "industry",
    "title": "Developing Custom Clinic Management Software for Connected Healthcare Operations",
    "slug": "clinic-management-software",
    "classification": "illustrative",
    "industry": "Healthcare",
    "seoTitle": "Clinic Management Software Development | Case Study",
    "description": "Illustrative case study on clinic management software development: patient records, appointment scheduling, billing, inventory, security and UK patient privacy.",
    "mainLink": "/industries/healthcare",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-05"
  },
  {
    "id": "F52",
    "cluster": "industry",
    "title": "Custom LLM Learning Copilots",
    "slug": "ai-learning-copilot",
    "classification": "illustrative-existing",
    "industry": "Education",
    "seoTitle": "AI Learning Copilot for Education: Example",
    "description": "An example of an LLM learning copilot grounded in course material, with safeguarding, teacher oversight and evaluation.",
    "mainLink": "/industries/edtech",
    "status": "planned"
  },
  {
    "id": "F53",
    "cluster": "industry",
    "title": "Online Learning Website with Trial Class Booking",
    "slug": "online-tutoring-website",
    "classification": "client",
    "industry": "Education",
    "seoTitle": "Online Tutoring Website: Practice Quran Project",
    "description": "An online learning website for one-to-one classes with course packages and a free-trial form on the home page. Delivered by ClickMasters.",
    "mainLink": "/solutions/lms-development",
    "status": "planned"
  },
  {
    "id": "F54",
    "cluster": "industry",
    "title": "Lettings and Property Management Software",
    "slug": "property-management-software",
    "classification": "illustrative",
    "industry": "Real estate",
    "seoTitle": "Lettings and Property Management Software",
    "description": "An illustrative lettings system for tenancies, maintenance requests, compliance dates and landlord statements.",
    "mainLink": "/industries/real-estate",
    "status": "planned"
  },
  {
    "id": "F55",
    "cluster": "industry",
    "title": "Demand Prediction and Inventory Sync",
    "slug": "demand-forecasting-software",
    "classification": "illustrative-existing",
    "industry": "Retail / distribution",
    "seoTitle": "Demand Forecasting and Inventory Sync: Example",
    "description": "An example of demand forecasting feeding stock decisions, with model evaluation, seasonality and how planners stay in control.",
    "mainLink": "/services/aiservices/predictive-analytics",
    "status": "planned"
  },
  {
    "id": "F56",
    "cluster": "industry",
    "title": "Real-Time Fleet Routing Automation",
    "slug": "route-optimisation-software",
    "classification": "illustrative-existing",
    "industry": "Logistics",
    "seoTitle": "Fleet Route Optimisation: Example Project Type",
    "description": "An example of automated route planning for a delivery fleet with live updates, constraints and dispatcher control.",
    "mainLink": "/solutions/fleet-management",
    "status": "planned"
  },
  {
    "id": "F57",
    "cluster": "industry",
    "title": "Online Electronics Shop with Mobile-First Checkout",
    "slug": "electronics-ecommerce-store",
    "classification": "client",
    "industry": "Retail / e-commerce",
    "seoTitle": "E-commerce Store Development: ACSS Online Shop",
    "description": "An online shop for security cameras and smart-home devices with categories, search, sale badges and a mobile-first checkout. Delivered by ClickMasters.",
    "mainLink": "/industries/ecommerce",
    "status": "planned"
  },
  {
    "id": "F58",
    "cluster": "industry",
    "title": "Expense Management Software for a Mid-Sized Business",
    "slug": "expense-management-software",
    "classification": "illustrative",
    "industry": "Finance",
    "seoTitle": "Expense Management Software: Use Case",
    "description": "An illustrative expense system with receipt capture, policy checks, approvals and accounting export.",
    "mainLink": "/industries/finance",
    "status": "planned"
  },
  {
    "id": "F59",
    "cluster": "industry",
    "title": "Hotel Booking and Operations System",
    "slug": "hotel-management-software",
    "classification": "illustrative",
    "industry": "Hospitality",
    "seoTitle": "Hotel Booking and Operations System: Scenario",
    "description": "An illustrative hotel system linking bookings, channel managers, housekeeping and guest messaging.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "planned"
  },
  {
    "id": "F60",
    "cluster": "industry",
    "title": "Applicant Tracking System for a Recruitment Team",
    "slug": "applicant-tracking-system",
    "classification": "illustrative",
    "industry": "Recruitment / HR",
    "seoTitle": "Applicant Tracking System: Implementation Scenario",
    "description": "An illustrative ATS covering job posting, CV parsing, pipelines and candidate data retention.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "planned"
  },
  {
    "id": "G61",
    "cluster": "cloud-devops",
    "title": "Serverless API on AWS",
    "slug": "aws-serverless-api",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "AWS Serverless API Architecture: Use Case",
    "description": "An illustrative serverless API on AWS: Lambda, API Gateway and managed data, with cold starts, costs and limits explained.",
    "mainLink": "/technologies/aws-cloud",
    "status": "planned"
  },
  {
    "id": "G62",
    "cluster": "cloud-devops",
    "title": "Modernising On-Premises Infrastructure Through AWS Cloud Migration",
    "slug": "on-premise-to-aws-migration",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "On-Premises to AWS Migration | Case Study",
    "description": "Illustrative on-premises to AWS migration case study: readiness assessment, the 7 Rs, landing zone, database migration, cutover, rollback and optimisation.",
    "mainLink": "/technologies/aws-cloud",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-05"
  },
  {
    "id": "G63",
    "cluster": "cloud-devops",
    "title": "Building a CI/CD Pipeline for a Web Application",
    "slug": "ci-cd-pipeline",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "CI/CD Pipeline for a Web Application: Example",
    "description": "An illustrative CI/CD pipeline from commit to production: tests, builds, environments, approvals and rollback.",
    "mainLink": "/services/enterprise-cloud/cloud-devops",
    "status": "planned"
  },
  {
    "id": "G64",
    "cluster": "cloud-devops",
    "title": "Infrastructure as Code for a Growing Platform",
    "slug": "infrastructure-as-code",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "Infrastructure as Code Implementation Scenario",
    "description": "How hand-built cloud infrastructure could be brought under Terraform, with environments, reviews and drift detection.",
    "mainLink": "/services/enterprise-cloud/cloud-devops",
    "status": "planned"
  },
  {
    "id": "G65",
    "cluster": "cloud-devops",
    "title": "PostgreSQL Query Performance Tuning",
    "slug": "postgresql-performance-tuning",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "PostgreSQL Performance Tuning: A Worked Example",
    "description": "A worked example of diagnosing slow PostgreSQL queries with query plans, indexes, pooling and schema changes.",
    "mainLink": "/services/enterprise-cloud/database-design",
    "status": "planned"
  },
  {
    "id": "G66",
    "cluster": "cloud-devops",
    "title": "MongoDB Schema Design for a Content Platform",
    "slug": "mongodb-schema-design",
    "classification": "illustrative",
    "industry": "Media / SaaS",
    "seoTitle": "MongoDB Schema Design: An Implementation Example",
    "description": "An illustrative MongoDB data model for a content platform: embedding versus referencing, indexes and growth patterns.",
    "mainLink": "/services/enterprise-cloud/database-design",
    "status": "planned"
  },
  {
    "id": "G67",
    "cluster": "cloud-devops",
    "title": "Breaking a Monolith into Services",
    "slug": "monolith-to-microservices",
    "classification": "illustrative",
    "industry": "SaaS / enterprise",
    "seoTitle": "Monolith to Microservices Migration: Scenario",
    "description": "How a monolith could be split gradually using the strangler fig pattern, and why a modular monolith is sometimes the better answer.",
    "mainLink": "/services/softwaredevelopment/microservices-architecture",
    "status": "planned"
  },
  {
    "id": "G68",
    "cluster": "cloud-devops",
    "title": "Containerising a Legacy Application",
    "slug": "containerise-legacy-application",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "Containerising a Legacy Application: Example",
    "description": "An illustrative plan for containerising a legacy application with Docker, and deciding whether orchestration is needed.",
    "mainLink": "/services/enterprise-cloud/cloud-devops",
    "status": "planned"
  },
  {
    "id": "G69",
    "cluster": "cloud-devops",
    "title": "Application Monitoring and Alerting",
    "slug": "application-monitoring",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "Application Monitoring and Alerting Scenario",
    "description": "How logs, metrics, traces and alerts could be set up so a team finds problems before customers do, without alert fatigue.",
    "mainLink": "/services/enterprise-cloud/cloud-devops",
    "status": "planned"
  },
  {
    "id": "G70",
    "cluster": "cloud-devops",
    "title": "Migrating from MySQL to PostgreSQL",
    "slug": "mysql-to-postgresql-migration",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "MySQL to PostgreSQL Migration: Scenario",
    "description": "An illustrative database migration with schema conversion, data validation, dual running and a rehearsed cut-over.",
    "mainLink": "/services/enterprise-cloud/database-design",
    "status": "planned"
  },
  {
    "id": "H71",
    "cluster": "digital-transformation",
    "title": "Digitising Paper Forms into Online Workflows",
    "slug": "digitise-paper-forms",
    "classification": "illustrative",
    "industry": "Public-facing services / any",
    "seoTitle": "Digitising Paper Forms into Workflows",
    "description": "A scenario for replacing paper forms with digital forms and workflows, from mapping the process to adoption and data quality.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "planned"
  },
  {
    "id": "H72",
    "cluster": "digital-transformation",
    "title": "AI-Powered Business Process Automation",
    "slug": "ai-business-process-automation",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "AI Business Process Automation: A Worked Example",
    "description": "A worked example of automating a back-office process with rules and AI together, including exception handling and measurement.",
    "mainLink": "/services/aiservices/ai-automation",
    "status": "planned"
  },
  {
    "id": "H73",
    "cluster": "digital-transformation",
    "title": "Building a Custom Document Management System for Secure Business Workflows",
    "slug": "document-management-system",
    "classification": "illustrative",
    "industry": "Professional services / any",
    "seoTitle": "Document Management System Development | Case Study",
    "description": "Illustrative case study on document management system development: lifecycle, approval workflows, version control, permissions, search, retention and integrations.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "published",
    "published": "2026-12-02",
    "updated": "2026-12-05"
  },
  {
    "id": "H74",
    "cluster": "digital-transformation",
    "title": "Business Intelligence Dashboard for Operations",
    "slug": "business-intelligence-dashboard",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "Business Intelligence Dashboard: Use Case",
    "description": "An illustrative BI dashboard: agreeing metric definitions, building a reliable data pipeline and choosing between custom and BI tools.",
    "mainLink": "/services/aiservices/predictive-analytics",
    "status": "planned"
  },
  {
    "id": "H75",
    "cluster": "digital-transformation",
    "title": "Data Analytics Platform for a Growing Business",
    "slug": "data-analytics-platform",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "Data Analytics Platform: Implementation Scenario",
    "description": "How a growing business could centralise data from several systems into a warehouse with tested pipelines and governed access.",
    "mainLink": "/services/aiservices/predictive-analytics",
    "status": "planned"
  },
  {
    "id": "H76",
    "cluster": "digital-transformation",
    "title": "Third-Party API Integration for Payments and Shipping",
    "slug": "third-party-api-integration",
    "classification": "illustrative",
    "industry": "E-commerce",
    "seoTitle": "Third-Party API Integration: Payments and Shipping",
    "description": "An illustrative integration of payment and shipping APIs with webhooks, retries, idempotency and monitoring.",
    "mainLink": "/services/softwaredevelopment/web-application-development",
    "status": "planned"
  },
  {
    "id": "H77",
    "cluster": "digital-transformation",
    "title": "Security Hardening for a Business Web Application",
    "slug": "web-application-security",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "Web Application Security Hardening: Scenario",
    "description": "An illustrative security review and hardening plan for a business web app, prioritised by risk and mapped to OWASP guidance.",
    "mainLink": "/services/softwaredevelopment/custom-software-development",
    "status": "planned"
  },
  {
    "id": "H78",
    "cluster": "digital-transformation",
    "title": "Improving the Performance of a Slow Web Application",
    "slug": "web-application-performance",
    "classification": "illustrative",
    "industry": "Any",
    "seoTitle": "Web Application Performance Optimisation",
    "description": "A worked scenario for diagnosing and fixing a slow web app, from Core Web Vitals and profiling to database and caching fixes.",
    "mainLink": "/services/softwaredevelopment/web-application-development",
    "status": "planned"
  },
  {
    "id": "H79",
    "cluster": "digital-transformation",
    "title": "Two-Sided Marketplace MVP",
    "slug": "marketplace-mvp",
    "classification": "illustrative",
    "industry": "Startups",
    "seoTitle": "Two-Sided Marketplace MVP: Scenario",
    "description": "An illustrative marketplace MVP: the minimum features for buyers and sellers, payments, trust and what to defer.",
    "mainLink": "/services/softwaredevelopment/mvp-saas-development",
    "status": "planned"
  },
  {
    "id": "H80",
    "cluster": "digital-transformation",
    "title": "Multispectral Crop Health Monitoring",
    "slug": "crop-health-monitoring",
    "classification": "illustrative-existing",
    "industry": "Agriculture",
    "seoTitle": "AI Crop Health Monitoring: Example Project Type",
    "description": "An example of computer vision on multispectral imagery to flag crop stress for agronomists, with data and validation considerations.",
    "mainLink": "/services/aiservices/computer-vision-development",
    "status": "planned"
  }
];

export const PUBLISHED = ENTRIES.filter((e) => e.status === "published");

export const entryPath = (e: Pick<Entry, "slug">) => `${BASE}/${e.slug}`;

export function findPublished(slug: string): Entry | undefined {
  return PUBLISHED.find((e) => e.slug === slug);
}

/** True for a case study URL whose entry is published (other case study links render as plain text). */
export function isLiveCaseStudyHref(href: string): boolean {
  if (!href.startsWith(`${BASE}/`)) return true;
  return Boolean(findPublished(href.slice(BASE.length + 1).split("#")[0]));
}

export function clusterOf(key: ClusterKey) {
  return CLUSTERS.find((c) => c.key === key)!;
}
