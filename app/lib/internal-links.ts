/*
 * Internal link targets shared by the AI service pages. Every path here
 * exists (a live page or a nav placeholder page); add a path only once the
 * page is created.
 */

/** Technology names (as written in stack lists) that have a /technologies page. */
export const TECH_LINKS: Record<string, string> = {
  Python: "/technologies/python-ai",
  React: "/technologies/react",
  "Next.js": "/technologies/nextjs",
  "Node.js": "/technologies/nodejs",
  AWS: "/technologies/aws-cloud",
};

/** Industry pages that exist (see app/config/navigation.ts). */
export const INDUSTRY_PAGES = {
  healthcare: "/industries/healthcare",
  finance: "/industries/finance",
  ecommerce: "/industries/ecommerce",
  edtech: "/industries/edtech",
  realEstate: "/industries/real-estate",
  logistics: "/industries/logistics",
  enterpriseSaas: "/industries/enterprise-saas",
  manufacturing: "/industries/manufacturing",
} as const;

export const HIRE_AI_DEVELOPERS = "/hire/ai-developers";
export const FREE_TOOLS = "/resources/free-tools";
export const AI_ROI_CALCULATOR = "/resources/free-tools/ai-roi-calculator";
export const AI_READINESS_ASSESSMENT = "/resources/free-tools/ai-readiness-assessment";

/**
 * Software & AI Glossary (live since 3 Dec 2026). Term anchors are the `id`s in
 * app/resources/glossary/content.ts, e.g. `${GLOSSARY}#rag`, `#embeddings`, `#model-drift`.
 */
export const GLOSSARY = "/resources/glossary";

// ---------------------------------------------------------------------------
// Related pages (SEO topical map implementation, 3 Dec 2026)
// ---------------------------------------------------------------------------

export type RelatedLink = { label: string; href: string };

/**
 * Related-page links shown as a row under the final call to action of each page
 * (FinalCta `links` prop). They connect each page to its parent pillar, its closest
 * sibling pages and the published guides, case studies, tools and templates that
 * support it, following seo-topical-map-audit-2026/internal-linking-map.csv after
 * every source and target was checked against the repository.
 *
 * Overlap pair cloud-devops vs enterprise-cloud: no new links are added between the two
 * pages while consolidation is pending owner approval (audit action "Hold").
 *
 * /services/ai-services/ai-development vs /services/ai-services: resolved on 9 Dec 2026
 * (ai-development-page-seo-2026/). Both pages stay: /services/ai-services is the parent pillar
 * ("AI services"), ai-development is its child ("AI development services"), and they link
 * to each other contextually.
 *
 * custom-software-development vs software-development: resolved by the owner on 3 Dec 2026
 * (software-development-pillar-improvement-2026/). Both pages stay; software-development is
 * the parent pillar ("software development services UK") and every child in the Software
 * Development menu column links back to it.
 *
 * Rules: only live, indexable targets; descriptive anchors that vary from the
 * target's exact keyword; no page links to itself; 3 to 8 links per page. Every link
 * added here is recorded in seo-topical-map-implementation-2026/INTERNAL_LINKING_CHANGES.csv.
 */
export const RELATED_LINKS: Record<string, RelatedLink[]> = {
  // ── Software development pillar and cluster ──
  "/services/software-development/custom-software-development": [
    { label: "All our software development services", href: "/services/software-development" },
    { label: "Microservices architecture", href: "/services/software-development/microservices-architecture" },
    { label: "Database design and development", href: "/services/enterprise-cloud/database-design" },
    { label: "How to write a software requirements specification", href: "/resources/guides/software-requirements-specification-guide" },
    { label: "Monolith vs microservices: how to choose", href: "/resources/guides/monolith-vs-microservices" },
    { label: "PostgreSQL database design guide", href: "/resources/guides/postgresql-database-design" },
    { label: "Case study: replacing spreadsheets with a web application", href: "/resources/case-studies/replace-spreadsheets-with-software" },
    { label: "Case study: document management system", href: "/resources/case-studies/document-management-system" },
  ],
  "/services/software-development": [
    { label: "Technologies we build with", href: "/technologies" },
    { label: "Software development by industry", href: "/industries" },
    { label: "Software development cost calculator", href: "/resources/free-tools/software-development-cost-calculator" },
    { label: "How to write a software requirements specification", href: "/resources/guides/software-requirements-specification-guide" },
    // Added 3 Dec 2026 (custom-software-vs-off-the-shelf-content-report/): supporting guide for this pillar.
    { label: "Build or buy? Custom vs off-the-shelf software guide", href: "/resources/guides/custom-software-vs-off-the-shelf-software" },
    { label: "Software development case studies", href: "/resources/case-studies" },
    { label: "Hire a dedicated software team", href: "/hire/dedicated-team" },
  ],
  "/services/software-development/web-application-development": [
    { label: "Software development services for UK businesses", href: "/services/software-development" },
    { label: "SaaS product development", href: "/services/software-development/mvp-saas-development" },
    { label: "REST API design guide", href: "/resources/guides/rest-api-design-guide" },
    { label: "Case study: customer self-service portal", href: "/resources/case-studies/customer-portal-development" },
    { label: "Case study: replacing spreadsheets with a web application", href: "/resources/case-studies/replace-spreadsheets-with-software" },
    { label: "Next.js development", href: "/technologies/nextjs" },
  ],
  "/services/software-development/mobile-app-development": [
    { label: "Our wider software development services", href: "/services/software-development" },
    { label: "Node.js back-end development", href: "/technologies/nodejs" },
    { label: "How to publish an app on the App Store and Google Play", href: "/resources/guides/how-to-publish-an-app" },
    { label: "Case study: offline-first field inspection app", href: "/resources/case-studies/offline-inspection-app" },
    { label: "Flutter app development", href: "/technologies/flutter" },
    { label: "Mobile app cost calculator", href: "/resources/free-tools/mobile-app-cost-calculator" },
  ],
  "/services/software-development/mvp-saas-development": [
    { label: "Full range of software development services", href: "/services/software-development" },
    { label: "Web application development", href: "/services/software-development/web-application-development" },
    { label: "Cloud architecture and DevOps", href: "/services/enterprise-cloud/cloud-devops" },
    { label: "Enterprise SaaS development", href: "/industries/enterprise-saas" },
    { label: "How to build a SaaS MVP", href: "/resources/guides/how-to-build-a-saas-mvp" },
    { label: "Case study: multi-tenant SaaS architecture", href: "/resources/case-studies/multi-tenant-saas-architecture" },
    { label: "MVP development planning template", href: "/resources/templates/mvp-development-planning-template" },
    { label: "SaaS pricing calculator", href: "/resources/free-tools/saas-pricing-calculator" },
  ],
  "/services/software-development/microservices-architecture": [
    { label: "Software development services overview", href: "/services/software-development" },
    { label: "Bespoke software development", href: "/services/software-development/custom-software-development" },
    { label: "Monolith vs microservices: how to choose", href: "/resources/guides/monolith-vs-microservices" },
    { label: "Database design services", href: "/services/enterprise-cloud/database-design" },
    { label: "Cloud and DevOps engineering", href: "/services/enterprise-cloud/cloud-devops" },
  ],
  "/services/enterprise-cloud/database-design": [
    { label: "PostgreSQL database design guide", href: "/resources/guides/postgresql-database-design" },
    { label: "Microservices architecture", href: "/services/software-development/microservices-architecture" },
    { label: "Database storage estimator", href: "/resources/free-tools/database-storage-estimator" },
  ],

  // ── Cloud, DevOps and enterprise ──
  "/services/enterprise-cloud/cloud-devops": [
    { label: "Database design and development", href: "/services/enterprise-cloud/database-design" },
    { label: "Microservices development", href: "/services/software-development/microservices-architecture" },
    { label: "Monolith or microservices? A guide to choosing", href: "/resources/guides/monolith-vs-microservices" },
    { label: "PostgreSQL database design guide", href: "/resources/guides/postgresql-database-design" },
    { label: "Case study: migrating an on-premises application to AWS", href: "/resources/case-studies/on-premise-to-aws-migration" },
    { label: "Cloud hosting cost planner", href: "/resources/free-tools/cloud-hosting-cost-planner" },
  ],
  "/services/enterprise-cloud": [
    { label: "Technologies we build with", href: "/technologies" },
    { label: "Case study: migrating an on-premises application to AWS", href: "/resources/case-studies/on-premise-to-aws-migration" },
    { label: "Cloud hosting cost planner", href: "/resources/free-tools/cloud-hosting-cost-planner" },
  ],
  "/services/enterprise-cloud/erp-crm-development": [
    { label: "ERP software", href: "/solutions/erp-software" },
    { label: "Custom CRM software", href: "/solutions/crm-software" },
    { label: "Custom inventory management software", href: "/solutions/inventory-management" },
    { label: "Case study: customer self-service portal", href: "/resources/case-studies/customer-portal-development" },
    { label: "Case study: replacing spreadsheets with software", href: "/resources/case-studies/replace-spreadsheets-with-software" },
    { label: "Logistics software development", href: "/industries/logistics" },
    { label: "Manufacturing software development", href: "/industries/manufacturing" },
  ],

  // ── AI pillar and cluster ──
  "/services/ai-services/ai-development": [
    { label: "Generative AI development", href: "/services/ai-services/generative-ai-development" },
    { label: "How to build a RAG application", href: "/resources/guides/how-to-build-a-rag-application" },
    { label: "How to prepare your business for AI adoption", href: "/resources/guides/how-to-prepare-for-ai-adoption" },
    { label: "Case study: RAG knowledge assistant for internal policies", href: "/resources/case-studies/rag-internal-knowledge-assistant" },
    { label: "AI project requirements template", href: "/resources/templates/ai-project-requirements-template" },
    { label: "Software & AI glossary", href: "/resources/glossary" },
  ],
  "/services/ai-services": [
    { label: "Python AI development", href: "/technologies/python-ai" },
    { label: "AI readiness assessment", href: "/resources/free-tools/ai-readiness-assessment" },
    { label: "Software & AI glossary", href: "/resources/glossary" },
  ],
  "/services/ai-services/ai-agent-development": [
    { label: "AI development services", href: "/services/ai-services/ai-development" },
    { label: "AI automation services", href: "/services/ai-services/ai-automation" },
    { label: "Generative AI solutions", href: "/services/ai-services/generative-ai-development" },
    { label: "AI agent specification template", href: "/resources/templates/ai-agent-specification-template" },
    { label: "Planning and governing AI agents: a development guide", href: "/resources/guides/ai-agent-development-guide" },
    { label: "What is an AI agent?", href: "/resources/glossary#ai-agent" },
  ],
  "/services/ai-services/generative-ai-development": [
    { label: "AI development company services", href: "/services/ai-services/ai-development" },
    { label: "Business process automation with AI", href: "/services/ai-services/ai-automation" },
    { label: "Machine learning development", href: "/services/ai-services/machine-learning" },
  ],
  "/services/ai-services/ai-automation": [
    { label: "Enterprise AI development", href: "/services/ai-services/ai-development" },
    { label: "AI agent development", href: "/services/ai-services/ai-agent-development" },
    { label: "Case study: chatbots and agents in support", href: "/resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows" },
    { label: "AI chatbots for customer support", href: "/resources/blog/ai-chatbots-for-customer-support" },
    { label: "Intelligent business process automation", href: "/resources/blog/intelligent-business-process-automation" },
    { label: "Step-by-step guide to implementing AI automation", href: "/resources/guides/ai-automation-implementation-guide-uk-businesses" },
    { label: "AI ROI calculator", href: "/resources/free-tools/ai-roi-calculator" },
  ],
  "/services/ai-services/machine-learning": [
    { label: "AI development services", href: "/services/ai-services/ai-development" },
    { label: "Predictive analytics", href: "/services/ai-services/predictive-analytics" },
    { label: "Python AI development", href: "/technologies/python-ai" },
  ],
  "/services/ai-services/llm-development-fine-tuning": [
    { label: "AI development services", href: "/services/ai-services/ai-development" },
    { label: "Custom AI agents", href: "/services/ai-services/ai-agent-development" },
    { label: "Generative AI development company", href: "/services/ai-services/generative-ai-development" },
    { label: "What is fine-tuning?", href: "/resources/glossary#fine-tuning" },
  ],
  "/services/ai-services/rag-development": [
    { label: "AI development services", href: "/services/ai-services/ai-development" },
    { label: "How to build a RAG application", href: "/resources/guides/how-to-build-a-rag-application" },
    { label: "Enterprise RAG implementation: permissions, evaluation and rollout", href: "/resources/guides/enterprise-rag-implementation-guide" },
    { label: "Case study: RAG knowledge assistant", href: "/resources/case-studies/rag-internal-knowledge-assistant" },
    { label: "RAG architecture planning template", href: "/resources/templates/rag-application-architecture-planning-template" },
  ],

  // ── Solutions ──
  "/solutions/erp-software": [
    { label: "ERP and CRM development services", href: "/services/enterprise-cloud/erp-crm-development" },
    { label: "Inventory and warehouse management", href: "/solutions/inventory-management" },
    { label: "Manufacturing software development", href: "/industries/manufacturing" },
  ],
  "/solutions/crm-software": [
    { label: "Bespoke ERP and CRM development", href: "/services/enterprise-cloud/erp-crm-development" },
    { label: "Real estate software development", href: "/industries/real-estate" },
    { label: "Financial software development", href: "/industries/finance" },
  ],
  "/solutions/inventory-management": [
    { label: "ERP and CRM integration", href: "/services/enterprise-cloud/erp-crm-development" },
    { label: "E-commerce software development", href: "/industries/ecommerce" },
    { label: "Logistics software development", href: "/industries/logistics" },
  ],
  "/solutions/lms-development": [
    { label: "Industry software development", href: "/industries" },
    { label: "EdTech software development", href: "/industries/edtech" },
    { label: "MVP and SaaS development", href: "/services/software-development/mvp-saas-development" },
  ],
  "/solutions/fleet-management": [
    { label: "Software development by industry", href: "/industries" },
    { label: "Supply chain and logistics software", href: "/industries/logistics" },
    { label: "Inventory and warehouse management", href: "/solutions/inventory-management" },
  ],

  // ── Industries: back to the pillar, plus two related sectors ──
  "/industries/healthcare": [
    { label: "All industries we serve", href: "/industries" },
    { label: "Financial services software", href: "/industries/finance" },
    { label: "EdTech software development", href: "/industries/edtech" },
    { label: "Case study: clinic management software", href: "/resources/case-studies/clinic-management-software" },
  ],
  "/industries/finance": [
    { label: "All industries we serve", href: "/industries" },
    { label: "Enterprise SaaS development", href: "/industries/enterprise-saas" },
    { label: "Real estate and PropTech software", href: "/industries/real-estate" },
  ],
  "/industries/ecommerce": [
    { label: "All industries we serve", href: "/industries" },
    { label: "Supply chain and logistics software", href: "/industries/logistics" },
    { label: "Manufacturing software development", href: "/industries/manufacturing" },
  ],
  "/industries/edtech": [
    { label: "All industries we serve", href: "/industries" },
    { label: "Enterprise SaaS development", href: "/industries/enterprise-saas" },
    { label: "Healthcare software development", href: "/industries/healthcare" },
  ],
  "/industries/real-estate": [
    { label: "All industries we serve", href: "/industries" },
    { label: "Financial software development", href: "/industries/finance" },
    { label: "B2B SaaS development", href: "/industries/enterprise-saas" },
  ],
  "/industries/logistics": [
    { label: "All industries we serve", href: "/industries" },
    { label: "AI in manufacturing", href: "/industries/manufacturing" },
    { label: "E-commerce software development", href: "/industries/ecommerce" },
  ],
  "/industries/enterprise-saas": [
    { label: "All industries we serve", href: "/industries" },
    { label: "Fintech software development", href: "/industries/finance" },
    { label: "EdTech platforms", href: "/industries/edtech" },
    { label: "Case study: multi-tenant SaaS architecture", href: "/resources/case-studies/multi-tenant-saas-architecture" },
  ],
  "/industries/manufacturing": [
    { label: "All industries we serve", href: "/industries" },
    { label: "Logistics software development", href: "/industries/logistics" },
    { label: "E-commerce and retail software", href: "/industries/ecommerce" },
    { label: "Case study: offline-first field inspection app", href: "/resources/case-studies/offline-inspection-app" },
  ],

  // ── Hire: back to the hub, plus related roles and technologies ──
  "/hire/ai-developers": [
    { label: "All hiring options", href: "/hire" },
    { label: "React developers for hire", href: "/hire/react-developers" },
    { label: "Python AI development", href: "/technologies/python-ai" },
  ],
  "/hire/react-developers": [
    { label: "All hiring options", href: "/hire" },
    { label: "Flutter developers for hire", href: "/hire/flutter-developers" },
    { label: "React development services", href: "/technologies/react" },
  ],
  "/hire/nodejs-developers": [
    { label: "All hiring options", href: "/hire" },
    { label: "React developers for hire", href: "/hire/react-developers" },
    { label: "Node.js development services", href: "/technologies/nodejs" },
  ],
  "/hire/flutter-developers": [
    { label: "All hiring options", href: "/hire" },
    { label: "Node.js developers for hire", href: "/hire/nodejs-developers" },
    { label: "Flutter app development services", href: "/technologies/flutter" },
  ],
  "/hire/dedicated-team": [
    { label: "All hiring options", href: "/hire" },
    { label: "IT staff augmentation", href: "/hire/staff-augmentation" },
    { label: "Technologies our teams use", href: "/technologies" },
  ],
  "/hire/staff-augmentation": [
    { label: "All hiring options", href: "/hire" },
    { label: "A dedicated software team", href: "/hire/dedicated-team" },
    { label: "Technologies our developers use", href: "/technologies" },
  ],

  // ── Resources hubs ──
  "/resources/case-studies": [
    { label: "Software development guides", href: "/resources/guides" },
    { label: "Software & AI glossary", href: "/resources/glossary" },
    { label: "About ClickMasters", href: "/about" },
  ],
  "/resources/guides": [
    { label: "Free software development templates", href: "/resources/templates" },
    { label: "Free software development tools", href: "/resources/free-tools" },
    { label: "Software & AI glossary", href: "/resources/glossary" },
  ],
  "/resources/free-tools": [
    { label: "Software and AI guides", href: "/resources/guides" },
    { label: "AI use cases and case studies", href: "/resources/case-studies" },
    { label: "Free templates", href: "/resources/templates" },
  ],
};

/** Links shared by every page built on the AiServicePage template (NLP, computer vision, etc.). */
export const AI_TEMPLATE_LINKS: RelatedLink[] = [
  { label: "AI development services", href: "/services/ai-services/ai-development" },
  { label: "How to prepare your business for AI adoption", href: "/resources/guides/how-to-prepare-for-ai-adoption" },
  { label: "AI readiness assessment", href: "/resources/free-tools/ai-readiness-assessment" },
  { label: "Software & AI glossary", href: "/resources/glossary" },
];

/** Related links for a page path (empty when none are defined). */
export function relatedLinks(path: string): RelatedLink[] {
  return (RELATED_LINKS[path] ?? []).filter((l) => l.href.split("#")[0] !== path);
}
