# Blog Hub Information Architecture and SEO Positioning

## Positioning
| Item | Value |
|---|---|
| Search intent | Broad informational / editorial discovery: readers researching software, AI and business technology decisions. Not commercial. |
| Topic | Software development, artificial intelligence and business technology insights |
| SEO title | "Software, AI & Business Technology Blog \| ClickMasters" (unique; the guides hub is "Software Development & AI Guides") |
| Meta description | "Practical articles on software development, AI, SaaS, architecture and business technology for UK organisations, searchable and grouped by topic." |
| H1 | "Software Development, AI and Business Technology Insights" |
| Keyword ownership | The blog owns broad editorial terms (for example "software development insights", "AI and software blog"). It does **not** target service keywords ("software development services UK" belongs to `/services/softwaredevelopment`, "custom software development UK" to its child) or the guides-library term. No volumes, CPC, KD or rankings were used or invented. |
| Semantic coverage on page | software development, requirements, web and mobile apps, APIs, AI and RAG, SaaS and MVPs, AI adoption, architecture, microservices, databases, cloud |

## Structure as implemented (only where published content exists)
```
/resources/blog
├─ Hero: H1, intro, breadcrumb, "Browse by topic" panel (anchors with real counts)
├─ Featured Insights (3 real articles, chosen in content.ts FEATURED_SLUGS)
├─ Explore Insights by Topic
│   ├─ #software-development      (custom-software, web, mobile clusters)   3 articles
│   ├─ #artificial-intelligence   (ai)                                     1 article
│   ├─ #business-technology       (saas-crm-erp, business-technology)      2 articles
│   └─ #engineering-architecture  (architecture, cloud-devops-data)        2 articles
├─ #latest  Latest Articles: search + topic filter (client), newest first
├─ From Research to a Project: service links per topic
├─ Articles In Preparation (existing unlinked list + email notify)
└─ CTA
```
Articles live at `/resources/guides/<slug>`. No category routes or article routes were created.

## Proposed structure vs reality
| Proposed branch | Implemented as | Reason |
|---|---|---|
| Software Development › comparison, cost, process, custom | One category | Sub-topics have 0–1 articles; the 4 roadmap articles will populate them (`SOFTWARE_DEVELOPMENT_EDITORIAL_ROADMAP.csv`) |
| AI › development, generative AI, agents, RAG & LLM | One category (RAG guide) | Only 1 published AI article |
| Business Technology › ERP & CRM, SaaS, enterprise | One category | 2 articles; ERP/CRM has none yet |
| Engineering › APIs, cloud & DevOps, architecture | One category | 2 articles; the API guide sits in Software Development (its cluster) |

**When to split:** give a sub-topic its own section once it has at least 3 published articles. Add a category route only when a topic has enough articles to justify an indexable page with unique copy.

## Data flow
`guides/_data/entries.ts` (status `published`) + `guides/_data/articles.ts` (text) → `blog/content.ts` (`ARTICLES`, `CATEGORY_SECTIONS`, `FEATURED`) → `page.jsx` (server) → `BlogExplorer.jsx` (client filter). Publishing a guide adds it to the blog automatically.
