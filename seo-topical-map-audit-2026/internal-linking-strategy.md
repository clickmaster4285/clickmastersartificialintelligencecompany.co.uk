# Internal Linking Strategy

> ClickMasters Artificial Intelligence Company · SEO Topical Map Audit 2026 · Prepared 2 December 2026
> Evidence: crawl of http://localhost:3000 (124 URLs) cross-checked against the live site https://clickmastersartificialintelligencecompany.co.uk; repository source; competitor research dated 2026-12-02.
> Keyword metrics, rankings and Google index status are **NOT VERIFIED** (no keyword tool or Search Console access). Items marked **PROPOSED** do not exist.

## Current state (measured)

- Contextual links were counted from body copy only (header and footer navigation excluded).
- Of 329 recommended links between existing, indexable pages, **135 already exist** and **194 are missing**.
- Navigation is extensive (about 93 header links on every page), so every page is crawlable; the gap is *contextual* linking that explains relationships.
- Body links point to noindex placeholders from `/services` and `/services/ai-development` (to `/services/ai-chatbots`), from every technology page (to `/technologies`) and between all 12 city placeholders.

### Service and solution pages with the fewest contextual outbound links

| URL | Contextual outbound links | Contextual inbound links |
|---|---|---|
| `/services/microservices-architecture` | 6 | 5 |
| `/services/custom-software-development` | 7 | 51 |
| `/services/mvp-saas-development` | 7 | 30 |
| `/services/web-application-development` | 7 | 43 |
| `/solutions/erp-software` | 7 | 12 |
| `/services/ai-agent-development` | 8 | 26 |
| `/services/ai-automation` | 8 | 27 |
| `/services/cloud-devops` | 8 | 21 |
| `/services/database-design` | 8 | 24 |
| `/services/generative-ai-development` | 8 | 19 |
| `/services/llm-development-fine-tuning` | 8 | 16 |
| `/services/mobile-app-development` | 8 | 20 |

## Principles

1. **Pillar ↔ cluster:** every pillar links to each of its cluster pages from a relevant paragraph, and every cluster page links back to its pillar.
2. **Commercial → evidence:** each service links to the matching guide, template, tool and case study near the section they support.
3. **Resources → commercial:** guides, templates, tools and case studies link to one primary service page each (already largely in place).
4. **Siblings sparingly:** two to three sibling links per page where the relationship is real.
5. **Anchors:** descriptive and varied; the map rotates between the primary keyword, a secondary keyword and the page name so no exact-match anchor is repeated everywhere.
6. **No links to placeholders or proposed pages** until they are real (marked accordingly in the CSV).
7. **Hold** links involving `/services/aiservices`, `/services/softwaredevelopment` and `/services/enterprise-cloud` until the consolidation decision is made.

## Linking actions in `internal-linking-map.csv`

| Action | Links |
|---|---|
| Add | 187 |
| Keep | 163 |
| Add when the page is published | 72 |
| Add only after the placeholder becomes a real, indexable page | 20 |
| Add when the source page is built | 8 |
| Hold: pending consolidation decision | 7 |

## Example: AI development cluster

```
/services/ai-development (pillar)
  → /services/ai-agent-development, /services/rag-development, /services/llm-development-fine-tuning,
    /services/ai-automation, /services/generative-ai-development, /services/machine-learning, ...
  → /resources/guides/how-to-build-a-rag-application, /resources/guides/how-to-prepare-for-ai-adoption
  → /resources/case-studies/rag-internal-knowledge-assistant
  → /resources/free-tools/ai-roi-calculator, /resources/free-tools/ai-readiness-assessment
  → /resources/templates/ai-project-requirements-template (and three other AI templates)
  → /resources/glossary (PROPOSED: AI agent, RAG, LLM, fine-tuning ...)
```

## Pillar-level link checklist

### T1 Custom Software Development: `/services/custom-software-development`
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /services/softwaredevelopment | Existing | Pillar to cluster | software development | No | Hold: pending consolidation decision |
| /services/microservices-architecture | Existing | Pillar to cluster | microservices architecture | No | Add |
| /services/database-design | Existing | Pillar to cluster | database design | No | Add |
| /resources/guides/software-requirements-specification-guide | Existing | Pillar to guide | How to Write a Software Requirements Specification (SRS) | No | Add |
| /resources/guides/monolith-vs-microservices | Existing | Pillar to guide | Monolith vs Microservices: How to Choose | No | Add |
| /resources/guides/postgresql-database-design | Existing | Pillar to guide | PostgreSQL Database Design Guide | No | Add |
| /resources/case-studies/replace-spreadsheets-with-software | Existing | Pillar to case studie | Replacing Spreadsheets with a Custom Web Application | No | Add |
| /resources/case-studies/document-management-system | Existing | Pillar to case studie | Document Management System with Search and Retention | No | Add |
| /resources/free-tools/software-development-cost-calculator | Existing | Pillar to tool | Software Development Cost Calculator | No | Add |
| /resources/free-tools/software-requirements-generator | Existing | Pillar to tool | Software Requirements Generator | No | Add |
| /resources/free-tools/database-storage-estimator | Existing | Pillar to tool | Database Storage Estimator | No | Add |
| /resources/templates/software-requirements-specification-template | Existing | Pillar to template | Software Requirements Specification (SRS) Template | No | Add |
| /resources/templates/software-project-scope-document-template | Existing | Pillar to template | Software Project Scope Document Template | No | Add |
| /resources/templates/software-architecture-document-template | Existing | Pillar to template | Software Architecture Document Template | No | Add |
| /resources/templates/test-case-and-defect-log-template | Existing | Pillar to template | Test Case and Defect Log Template | No | Add |
| /technologies/nodejs | Existing | Pillar to related technology | Node.js development | No | Add |
| /technologies/laravel | Existing | Pillar to related technology | Laravel development | No | Add |
| /industries | Existing | Pillar to related industry | industry software development | Yes | Keep |
| /solutions | Existing | Pillar to related solution | business software solutions | Yes | Keep |
| /resources/guides/custom-software-development-guide | PROPOSED | Pillar to proposed supporting content | Custom Software Development | N/A (proposed) | Add when the page is published |
| /resources/guides/legacy-system-modernisation-guide | PROPOSED | Pillar to proposed supporting content | Legacy System Modernisation | N/A (proposed) | Add when the page is published |
| /resources/guides/how-to-choose-a-software-development-company | PROPOSED | Pillar to proposed supporting content | How to Choose a Software Development Company | N/A (proposed) | Add when the page is published |
| /resources/guides/how-to-budget-a-software-project | PROPOSED | Pillar to proposed supporting content | How to Budget for a Software Project | N/A (proposed) | Add when the page is published |
| /resources/guides/build-vs-buy-software | PROPOSED | Pillar to proposed supporting content | Build vs Buy Software | N/A (proposed) | Add when the page is published |
| /resources/guides/software-development-life-cycle | PROPOSED | Pillar to proposed supporting content | The Software Development Life Cycle (SDLC) Explained | N/A (proposed) | Add when the page is published |

### T2 Artificial Intelligence Development: `/services/ai-development`
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /services/aiservices | Existing | Pillar to cluster | AI | No | Hold: pending consolidation decision |
| /services/custom-ai-development | Existing | Pillar to cluster | custom AI development | Yes | Keep |
| /services/rag-development | Existing | Pillar to cluster | RAG development | Yes | Keep |
| /services/llm-development-fine-tuning | Existing | Pillar to cluster | LLM fine-tuning | Yes | Keep |
| /services/ai-agent-development | Existing | Pillar to cluster | AI agent development | Yes | Keep |
| /services/generative-ai-development | Existing | Pillar to cluster | generative AI development | Yes | Keep |
| /services/ai-automation | Existing | Pillar to cluster | AI automation | Yes | Keep |
| /services/machine-learning | Existing | Pillar to cluster | machine learning development | Yes | Keep |
| /services/nlp-development | Existing | Pillar to cluster | NLP development | Yes | Keep |
| /services/computer-vision-development | Existing | Pillar to cluster | computer vision development | Yes | Keep |
| /services/predictive-analytics | Existing | Pillar to cluster | predictive analytics | Yes | Keep |
| /services/ai-consulting-strategy | Existing | Pillar to cluster | AI consulting | Yes | Keep |
| /services/ai-chatbots | Existing (noindex placeholder) | Pillar to cluster | AI Chatbot Development | Yes | Keep |
| /resources/guides/how-to-build-a-rag-application | Existing | Pillar to guide | How to Build a RAG Application: A Step-by-Step Guide | No | Add |
| /resources/guides/how-to-prepare-for-ai-adoption | Existing | Pillar to guide | How to Prepare Your Business for AI Adoption | No | Add |
| /resources/case-studies/rag-internal-knowledge-assistant | Existing | Pillar to case studie | RAG Knowledge Assistant for Internal Policies and Procedures | No | Add |
| /resources/free-tools/ai-roi-calculator | Existing | Pillar to tool | AI ROI Calculator | Yes | Keep |
| /resources/free-tools/ai-readiness-assessment | Existing | Pillar to tool | AI Readiness Assessment | Yes | Keep |
| /resources/templates/ai-project-requirements-template | Existing | Pillar to template | AI Project Requirements Template | No | Add |
| /resources/templates/ai-agent-specification-template | Existing | Pillar to template | AI Agent Specification Template | No | Add |
| /resources/templates/rag-application-architecture-planning-template | Existing | Pillar to template | RAG Application Architecture Planning Template | No | Add |
| /resources/templates/ai-project-evaluation-checklist | Existing | Pillar to template | AI Project Evaluation Checklist and Test Set | No | Add |
| /technologies/python-ai | Existing | Pillar to related technology | Python AI development | Yes | Keep |
| /industries/healthcare | Existing | Pillar to related industry | healthcare software development | Yes | Keep |
| /industries/finance | Existing | Pillar to related industry | fintech software development | Yes | Keep |
| /resources/guides/how-to-build-ai-agents | PROPOSED | Pillar to proposed supporting content | How to Build AI Agents for Business Workflows | N/A (proposed) | Add when the page is published |
| /resources/guides/ai-agent-vs-chatbot-vs-automation | PROPOSED | Pillar to proposed supporting content | AI Agent vs AI Chatbot vs Automation | N/A (proposed) | Add when the page is published |
| /resources/guides/ai-development-cost-uk | PROPOSED | Pillar to proposed supporting content | How Much Does AI Development Cost in the UK? | N/A (proposed) | Add when the page is published |
| /resources/guides/ai-governance-and-uk-gdpr | PROPOSED | Pillar to proposed supporting content | AI Governance and UK GDPR for AI Projects | N/A (proposed) | Add when the page is published |
| /resources/guides/ai-chatbot-development-guide | PROPOSED | Pillar to proposed supporting content | How to Build an AI Chatbot for Your Business | N/A (proposed) | Add when the page is published |
| /resources/guides/llm-integration-guide | PROPOSED | Pillar to proposed supporting content | LLM Integration Guide | N/A (proposed) | Add when the page is published |
| /resources/guides/ai-automation-implementation-guide | PROPOSED | Pillar to proposed supporting content | AI Automation Implementation Guide | N/A (proposed) | Add when the page is published |
| /resources/guides/machine-learning-project-lifecycle | PROPOSED | Pillar to proposed supporting content | The Machine Learning Project Lifecycle, Explained | N/A (proposed) | Add when the page is published |
| /resources/case-studies/ai-invoice-processing | PROPOSED | Pillar to proposed supporting content | AI Invoice Processing (illustrative, planned in site data) | N/A (proposed) | Add when the page is published |
| /resources/case-studies/ai-customer-service-chatbot | PROPOSED | Pillar to proposed supporting content | AI Customer Service Chatbot with Human Hand-off (illustrative, planned in site data) | N/A (proposed) | Add when the page is published |

### T3 Web Application Development: `/services/web-application-development`
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /resources/guides/rest-api-design-guide | Existing | Pillar to guide | REST API Design Guide: Principles and Best Practices | No | Add |
| /resources/case-studies/customer-portal-development | Existing | Pillar to case studie | Customer Self-Service Portal for a B2B Supplier | No | Add |
| /resources/case-studies/replace-spreadsheets-with-software | Existing | Pillar to case studie | Replacing Spreadsheets with a Custom Web Application | No | Add |
| /resources/free-tools/api-integration-checker | Existing | Pillar to tool | API Integration Complexity Checker | No | Add |
| /resources/free-tools/cloud-hosting-cost-planner | Existing | Pillar to tool | Cloud Hosting Cost Planner | No | Add |
| /resources/templates/api-documentation-template | Existing | Pillar to template | API Documentation Template | No | Add |
| /technologies/react | Existing | Pillar to related technology | React development | No | Add |
| /technologies/nextjs | Existing | Pillar to related technology | Next.js development | No | Add |
| /technologies/nodejs | Existing | Pillar to related technology | Node.js development services | No | Add |
| /technologies/laravel | Existing | Pillar to related technology | Laravel development services | No | Add |
| /industries/ecommerce | Existing | Pillar to related industry | ecommerce development | No | Add |
| /resources/guides/web-application-development-guide | PROPOSED | Pillar to proposed supporting content | Web Application Development | N/A (proposed) | Add when the page is published |
| /resources/guides/web-application-security-guide | PROPOSED | Pillar to proposed supporting content | Web Application Security | N/A (proposed) | Add when the page is published |
| /resources/guides/progressive-web-app-guide | PROPOSED | Pillar to proposed supporting content | Progressive Web Apps (PWAs) | N/A (proposed) | Add when the page is published |
| /resources/guides/frontend-vs-backend | PROPOSED | Pillar to proposed supporting content | Frontend vs Backend Development Explained | N/A (proposed) | Add when the page is published |

### T4 Mobile Application Development: `/services/mobile-app-development`
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /resources/guides/how-to-publish-an-app | Existing | Pillar to guide | How to Publish an App on the App Store and Google Play | No | Add |
| /resources/case-studies/offline-inspection-app | Existing | Pillar to case studie | Offline-First Field Inspection App | No | Add |
| /resources/free-tools/mobile-app-cost-calculator | Existing | Pillar to tool | Mobile App Development Cost Calculator | No | Add |
| /resources/templates/product-launch-checklist | Existing | Pillar to template | Product Launch Checklist | No | Add |
| /technologies/flutter | Existing | Pillar to related technology | Flutter app development | No | Add |
| /resources/guides/mobile-app-development-guide | PROPOSED | Pillar to proposed supporting content | Mobile App Development | N/A (proposed) | Add when the page is published |
| /resources/guides/mobile-app-testing-guide | PROPOSED | Pillar to proposed supporting content | Mobile App Testing Guide | N/A (proposed) | Add when the page is published |
| /resources/guides/mobile-app-security-guide | PROPOSED | Pillar to proposed supporting content | Mobile App Security Guide | N/A (proposed) | Add when the page is published |

### T5 SaaS and MVP Development: `/services/mvp-saas-development`
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /industries/enterprise-saas | Existing | Pillar to cluster | enterprise SaaS development | No | Add |
| /resources/guides/how-to-build-a-saas-mvp | Existing | Pillar to guide | How to Build a SaaS MVP | No | Add |
| /resources/case-studies/multi-tenant-saas-architecture | Existing | Pillar to case studie | Multi-Tenant SaaS Architecture | No | Add |
| /resources/free-tools/mrr-arr-calculator | Existing | Pillar to tool | SaaS MRR & ARR Calculator | No | Add |
| /resources/free-tools/saas-pricing-calculator | Existing | Pillar to tool | SaaS Pricing Calculator | No | Add |
| /resources/templates/mvp-development-planning-template | Existing | Pillar to template | MVP Development Planning Template | No | Add |
| /resources/templates/feature-prioritisation-rice-template | Existing | Pillar to template | Feature Prioritisation Template (RICE) | No | Add |
| /resources/templates/product-roadmap-template | Existing | Pillar to template | Product Roadmap Template (Now / Next / Later) | No | Add |
| /resources/templates/user-persona-template | Existing | Pillar to template | User Persona Template | No | Add |
| /technologies/nextjs | Existing | Pillar to related technology | Next.js development services | No | Add |
| /resources/guides/saas-product-development-guide | PROPOSED | Pillar to proposed supporting content | SaaS Product Development | N/A (proposed) | Add when the page is published |
| /resources/guides/saas-security-guide | PROPOSED | Pillar to proposed supporting content | SaaS Security Guide | N/A (proposed) | Add when the page is published |

### T6 Enterprise Cloud, DevOps and Architecture: `/services/cloud-devops`
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /services/enterprise-cloud | Existing | Pillar to cluster | enterprise cloud | No | Hold: pending consolidation decision |
| /services/database-design | Existing | Pillar to cluster | database design | No | Add |
| /services/microservices-architecture | Existing | Pillar to cluster | microservices development | No | Add |
| /resources/guides/monolith-vs-microservices | Existing | Pillar to guide | Monolith vs Microservices: How to Choose | No | Add |
| /resources/guides/postgresql-database-design | Existing | Pillar to guide | PostgreSQL Database Design Guide | No | Add |
| /resources/case-studies/on-premise-to-aws-migration | Existing | Pillar to case studie | Migrating an On-Premises Application to AWS | No | Add |
| /resources/free-tools/cloud-hosting-cost-planner | Existing | Pillar to tool | Cloud Hosting Cost Planner | No | Add |
| /resources/free-tools/database-storage-estimator | Existing | Pillar to tool | Database Storage Estimator | No | Add |
| /resources/templates/software-architecture-document-template | Existing | Pillar to template | Software Architecture Document Template | No | Add |
| /technologies/aws-cloud | Existing | Pillar to related technology | AWS cloud development | No | Add |
| /resources/guides/cloud-migration-plan | PROPOSED | Pillar to proposed supporting content | Cloud Migration Plan | N/A (proposed) | Add when the page is published |
| /resources/guides/devops-implementation-guide | PROPOSED | Pillar to proposed supporting content | DevOps Implementation Guide | N/A (proposed) | Add when the page is published |
| /resources/guides/mongodb-vs-postgresql | PROPOSED | Pillar to proposed supporting content | MongoDB vs PostgreSQL | N/A (proposed) | Add when the page is published |

### T7 ERP, CRM and Business Systems: `/services/erp-crm-development`
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /solutions/erp-software | Existing | Pillar to cluster | ERP software | Yes | Keep |
| /solutions/crm-software | Existing | Pillar to cluster | custom CRM software | Yes | Keep |
| /solutions/inventory-management | Existing | Pillar to cluster | custom inventory management software | No | Add |
| /resources/case-studies/replace-spreadsheets-with-software | Existing | Pillar to case studie | Replacing Spreadsheets with a Custom Web Application | No | Add |
| /resources/case-studies/customer-portal-development | Existing | Pillar to case studie | Customer Self-Service Portal for a B2B Supplier | No | Add |
| /resources/free-tools/software-development-cost-calculator | Existing | Pillar to tool | Software Development Cost Calculator | No | Add |
| /resources/templates/software-requirements-specification-template | Existing | Pillar to template | Software Requirements Specification (SRS) Template | No | Add |
| /industries/manufacturing | Existing | Pillar to related industry | manufacturing software development | No | Add |
| /industries/logistics | Existing | Pillar to related industry | logistics software development | No | Add |
| /solutions | Existing | Pillar to related solution | custom business software solutions | Yes | Keep |
| /resources/guides/how-to-build-a-crm | PROPOSED | Pillar to proposed supporting content | How to Build a Custom CRM | N/A (proposed) | Add when the page is published |
| /resources/guides/erp-implementation-guide | PROPOSED | Pillar to proposed supporting content | ERP Implementation Guide | N/A (proposed) | Add when the page is published |
| /resources/guides/system-integration-guide | PROPOSED | Pillar to proposed supporting content | System Integration Guide | N/A (proposed) | Add when the page is published |

### T8 Industry-Specific Software: `/industries`
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /industries/healthcare | Existing | Pillar to cluster | healthcare AI solutions | No | Add |
| /industries/finance | Existing | Pillar to cluster | financial software development | No | Add |
| /industries/ecommerce | Existing | Pillar to cluster | custom ecommerce software development | No | Add |
| /industries/edtech | Existing | Pillar to cluster | edtech software development | No | Add |
| /industries/real-estate | Existing | Pillar to cluster | real estate software development | No | Add |
| /industries/logistics | Existing | Pillar to cluster | supply chain software development | No | Add |
| /industries/enterprise-saas | Existing | Pillar to cluster | enterprise software development | No | Add |
| /industries/manufacturing | Existing | Pillar to cluster | industrial software development | No | Add |
| /solutions/lms-development | Existing | Pillar to cluster | LMS development | No | Add |
| /solutions/fleet-management | Existing | Pillar to cluster | custom fleet management software | No | Add |
| /resources/case-studies/clinic-management-software | Existing | Pillar to case studie | Clinic Management Software for a Private Practice | No | Add |
| /resources/case-studies/offline-inspection-app | Existing | Pillar to case studie | Offline-First Field Inspection App | No | Add |

### T9 Software Development Technologies: `/technologies` *(existing, noindex placeholder)*
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /technologies/react | Existing | Pillar to cluster | React development services | Yes | Keep |
| /technologies/nextjs | Existing | Pillar to cluster | Next.js Development Services for Fast, Scalable and Search-Ready Web Applications | Yes | Keep |
| /technologies/nodejs | Existing | Pillar to cluster | Node.js Development Services for Reliable Backends, APIs and Business Systems | Yes | Keep |
| /technologies/python-ai | Existing | Pillar to cluster | Python development services | Yes | Keep |
| /technologies/laravel | Existing | Pillar to cluster | Laravel Development Services for Secure, Scalable Business Applications | Yes | Keep |
| /technologies/flutter | Existing | Pillar to cluster | Flutter development company | Yes | Keep |
| /technologies/aws-cloud | Existing | Pillar to cluster | AWS development company | Yes | Keep |
| /resources/guides/postgresql-database-design | Existing | Pillar to guide | PostgreSQL Database Design Guide | No | Add when the source page is built |
| /resources/guides/how-to-choose-a-tech-stack | PROPOSED | Pillar to proposed supporting content | How to Choose a Technology Stack | N/A (proposed) | Add when the page is published |

### T10 Developer Hiring: `/hire`
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /hire/ai-developers | Existing | Pillar to cluster | hire AI developers | Yes | Keep |
| /hire/dedicated-team | Existing | Pillar to cluster | dedicated software development team | Yes | Keep |
| /hire/react-developers | Existing | Pillar to cluster | hire React developers | Yes | Keep |
| /hire/nodejs-developers | Existing | Pillar to cluster | hire Node.js developers | Yes | Keep |
| /hire/flutter-developers | Existing | Pillar to cluster | hire Flutter developers | Yes | Keep |
| /hire/staff-augmentation | Existing | Pillar to cluster | IT staff augmentation | Yes | Keep |
| /technologies/react | Existing | Pillar to related technology | React Development Services for Scalable, Maintainable Web Applications | Yes | Keep |
| /technologies/nodejs | Existing | Pillar to related technology | Node.js Development Services for Reliable Backends, APIs and Business Systems | Yes | Keep |
| /technologies/flutter | Existing | Pillar to related technology | Flutter development company | Yes | Keep |

### T11 Software Development Education: `/resources/guides`
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /resources | Existing | Pillar to cluster | software development and AI resources | Yes | Keep |
| /resources/templates | Existing | Pillar to cluster | free software development templates | No | Add |
| /resources/free-tools | Existing | Pillar to cluster | free software development tools | No | Add |
| /resources/case-studies | Existing | Pillar to cluster | software development case studies | Yes | Keep |
| /resources/blog | Existing | Pillar to cluster | AI and software development blog | Yes | Keep |
| /resources/guides/software-requirements-specification-guide | Existing | Pillar to guide | How to Write a Software Requirements Specification (SRS) | Yes | Keep |
| /resources/guides/rest-api-design-guide | Existing | Pillar to guide | REST API Design Guide: Principles and Best Practices | Yes | Keep |
| /resources/guides/monolith-vs-microservices | Existing | Pillar to guide | Monolith vs Microservices: How to Choose | Yes | Keep |
| /resources/guides/postgresql-database-design | Existing | Pillar to guide | PostgreSQL Database Design Guide | Yes | Keep |
| /resources/guides/how-to-build-a-saas-mvp | Existing | Pillar to guide | How to Build a SaaS MVP | Yes | Keep |
| /resources/guides/how-to-publish-an-app | Existing | Pillar to guide | How to Publish an App on the App Store and Google Play | Yes | Keep |
| /resources/guides/software-architecture-patterns | PROPOSED | Pillar to proposed supporting content | Software Architecture Patterns Explained | N/A (proposed) | Add when the page is published |
| /resources/guides/software-testing-strategy | PROPOSED | Pillar to proposed supporting content | Software Testing Strategy Guide | N/A (proposed) | Add when the page is published |

### T12 AI Education and Resources: `/resources/glossary` *(existing, noindex placeholder)*
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /resources/guides/how-to-build-a-rag-application | Existing | Pillar to cluster | How to Build a RAG Application: A Step-by-Step Guide | No | Add when the source page is built |
| /resources/guides/how-to-prepare-for-ai-adoption | Existing | Pillar to cluster | How to Prepare Your Business for AI Adoption | No | Add when the source page is built |
| /resources/case-studies/rag-internal-knowledge-assistant | Existing | Pillar to case studie | RAG Knowledge Assistant for Internal Policies and Procedures | No | Add when the source page is built |
| /resources/free-tools/ai-readiness-assessment | Existing | Pillar to tool | AI Readiness Assessment | No | Add when the source page is built |
| /resources/free-tools/ai-roi-calculator | Existing | Pillar to tool | AI ROI Calculator | No | Add when the source page is built |
| /resources/templates/ai-project-evaluation-checklist | Existing | Pillar to template | AI Project Evaluation Checklist and Test Set | No | Add when the source page is built |
| /resources/guides/ai-application-development-guide | PROPOSED | Pillar to proposed supporting content | AI Application Development | N/A (proposed) | Add when the page is published |
| /resources/guides/integrate-ai-into-existing-software | PROPOSED | Pillar to proposed supporting content | How to Add AI to Your Existing Business Software | N/A (proposed) | Add when the page is published |

### T13 UK Location Coverage: `/locations`
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /locations/london | Existing (noindex placeholder) | Pillar to cluster | London | No | Add only after the placeholder becomes a real, indexable page |
| /locations/manchester | Existing (noindex placeholder) | Pillar to cluster | Manchester | No | Add only after the placeholder becomes a real, indexable page |
| /locations/birmingham | Existing (noindex placeholder) | Pillar to cluster | Birmingham | No | Add only after the placeholder becomes a real, indexable page |
| /locations/leeds | Existing (noindex placeholder) | Pillar to cluster | Leeds | No | Add only after the placeholder becomes a real, indexable page |
| /locations/glasgow | Existing (noindex placeholder) | Pillar to cluster | Glasgow | No | Add only after the placeholder becomes a real, indexable page |
| /locations/edinburgh | Existing (noindex placeholder) | Pillar to cluster | Edinburgh | No | Add only after the placeholder becomes a real, indexable page |
| /locations/bristol | Existing (noindex placeholder) | Pillar to cluster | Bristol | No | Add only after the placeholder becomes a real, indexable page |
| /locations/liverpool | Existing (noindex placeholder) | Pillar to cluster | Liverpool | No | Add only after the placeholder becomes a real, indexable page |
| /locations/sheffield | Existing (noindex placeholder) | Pillar to cluster | Sheffield | No | Add only after the placeholder becomes a real, indexable page |
| /locations/newcastle | Existing (noindex placeholder) | Pillar to cluster | Newcastle | No | Add only after the placeholder becomes a real, indexable page |
| /locations/nottingham | Existing (noindex placeholder) | Pillar to cluster | Nottingham | No | Add only after the placeholder becomes a real, indexable page |
| /locations/cardiff | Existing (noindex placeholder) | Pillar to cluster | Cardiff | No | Add only after the placeholder becomes a real, indexable page |

### T14 Company Expertise and Trust: `/about`
| Target URL | Target status | Relationship | Suggested anchor text | Contextual link present today | Action |
|---|---|---|---|---|---|
| /about/who-we-are | Existing | Pillar to cluster | ClickMasters AI and software engineering team | Yes | Keep |
| /about/mission-vision | Existing | Pillar to cluster | ClickMasters mission and vision | Yes | Keep |
| /contact | Existing | Pillar to cluster | contact ClickMasters | Yes | Keep |
| /portfolio | Existing (noindex placeholder) | Pillar to cluster | Our Portfolio | No | Add only after the placeholder becomes a real, indexable page |
| /resources/case-studies | Existing | Pillar to cluster | Software Development & AI Case Studies and Use Cases | No | Add |
| /privacy-policy | Existing | Pillar to cluster | Privacy and Cookie Policy | Yes | Keep |
| /terms-and-conditions | Existing | Pillar to cluster | Terms and Conditions | No | Add |
