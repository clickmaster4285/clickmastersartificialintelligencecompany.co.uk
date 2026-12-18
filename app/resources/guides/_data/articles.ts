/*
 * Full text of the published guides (Guides Library SEO pack, pages/*.md).
 * Body text is the Markdown subset rendered by app/Components/LibraryMarkdown.jsx:
 * paragraphs, "- " / "1. " / "- [ ] " lists, pipe tables, **bold**, `code` and links.
 * Links to guides or case studies that are not published yet render as plain text.
 */

import { CUSTOM_VS_OFF_THE_SHELF_ARTICLE } from "./custom-software-vs-off-the-shelf";
import { AI_GOVERNANCE_FRAMEWORK_ARTICLE } from "./ai-governance-framework";
import { AI_INTEGRATION_PLANNING_ARTICLE } from "./ai-integration-planning";
import { CUSTOM_AI_DEVELOPMENT_PLANNING_ARTICLE } from "./custom-ai-development-planning";
import { AI_AUTOMATION_IMPLEMENTATION_ARTICLE } from "./ai-automation-implementation";
import { ENTERPRISE_RAG_IMPLEMENTATION_ARTICLE } from "./enterprise-rag-implementation";
import { AI_AGENT_DEVELOPMENT_ARTICLE } from "./ai-agent-development";

export type GuideArticle = {
  /** Last breadcrumb item. */
  crumb: string;
  typeLabel: string;
  audience: string;
  /** Notes shown above the H1 (e.g. when store rules were last checked). */
  notes: string[];
  title: string;
  intro: string;
  sections: {
    title: string;
    md: string;
    /** Drafts only: what this section must cover. Shown in a dashed placeholder box while `md` is empty. */
    placeholder?: string;
    /** Optional anchor override (defaults to a slug of the title). */
    id?: string;
    /** Optional shorter label for the "On this page" navigation (defaults to the title). */
    toc?: string;
    /**
     * Optional illustration shown after this section (1200x675 WebP in public/). Topic
     * photos only (e.g. Unsplash License), never presented as client work; keep the credit.
     */
    image?: { src: string; alt: string; caption?: string; credit: string };
  }[];
  /** Show the guide's blog card image (public/assets/Blogs/<slug>.webp) in the header. */
  heroImage?: boolean;
  /** Also show a collapsible "On this page" list on small screens (long guides). */
  mobileToc?: boolean;
  /** Optional downloadable version of the guide; the file must exist in public/ (checked at build). */
  download?: { href: string; fileName: string; label: string; text: string };
  /** Drafts only: brief for the introduction while `intro` is empty. */
  introPlaceholder?: string;
  /** Optional FAQ block (FAQPage JSON-LD is emitted only for published guides with answers). */
  faqs?: { q: string; a: string[] }[];
  /** Drafts only: brief for the FAQ block while `faqs` is empty. */
  faqPlaceholder?: string;
  /**
   * Reading time to show while the text is still being written (minutes). Ignored once the
   * article is complete: the hub then calculates reading time from the real text.
   */
  estimatedReadingMinutes?: number;
  /** Optional service links shown as cards under the article. Routes must exist. */
  relatedServices?: { label: string; href: string; text: string }[];
  related: { label: string; links: { label: string; href: string }[] }[];
  /** "**References:** [..](https://..) · …" line, rendered under related resources. */
  references: string;
  footnotes: string[];
  /** Optional `link` is appended to the CTA body as an inline link. */
  cta: { text: string; href: string; link?: { anchor: string; href: string } };
};

export const GUIDE_ARTICLES: Record<string, GuideArticle> = {
  "how-to-build-a-rag-application": {
    "crumb": "How to Build a RAG Application",
    "typeLabel": "How-to guide",
    "audience": "developers and technical leads; product owners will find sections 1, 2 and 8 useful",
    "notes": [],
    "title": "How to Build a RAG Application: A Step-by-Step Guide",
    "intro": "Retrieval-augmented generation (RAG) lets a language model answer questions using your own documents and data instead of relying only on what it learned in training. Getting a prototype working takes an afternoon. Getting answers people can trust takes careful work on ingestion, retrieval, permissions and evaluation. This guide walks through each stage and the decisions that matter.\n\n**In this guide:** 1. When RAG is the right approach · 2. The architecture · 3. Preparing and ingesting documents · 4. Chunking · 5. Embeddings and the index · 6. Retrieval · 7. Generation · 8. Evaluation · 9. Security and permissions · 10. Running it in production · Checklist",
    "sections": [
      {
        "title": "1. When RAG is the right approach",
        "md": "RAG suits problems where the answer exists in a body of content and changes over time: policies, product documentation, contracts, support articles, technical manuals. It is usually the wrong first choice when:\n\n- the task is about **behaviour or format** (always answer in a fixed structure, use a house style), where prompting or fine-tuning fits better;\n- the data is **structured** and needs calculation (sales by region last quarter), where querying a database, perhaps with an LLM writing the query, is more reliable;\n- the content is small enough to **fit in the prompt** reliably, in which case retrieval adds complexity without benefit.\n\nFor a comparison of the options, see [prompt engineering vs RAG vs fine-tuning](/services/ai-services/llm-development-fine-tuning#compare-heading)."
      },
      {
        "title": "2. The architecture",
        "md": "A RAG application is two pipelines sharing an index:\n\n| Pipeline | Steps | Runs |\n|---|---|---|\n| **Ingestion** | Collect → parse → clean → chunk → add metadata → embed → store | On a schedule or when documents change |\n| **Query** | Authenticate user → rewrite query (optional) → retrieve → filter by permissions → re-rank → build prompt → generate → cite | Every question |\n\nMost quality problems originate in ingestion and retrieval, not in the language model. Budget your time accordingly."
      },
      {
        "title": "3. Preparing and ingesting documents",
        "md": "- **Choose sources deliberately.** Index approved, current content only. A RAG system faithfully repeats outdated documents.\n- **Parse structure, not just text.** Keep headings, lists and tables. PDFs are the hardest; test your parser on your worst documents early. Scanned documents need OCR, and its errors carry through to answers.\n- **Capture metadata:** source URL or path, title, section heading, owner, version, effective date and **access permissions**. Metadata drives filtering, citations and freshness.\n- **Handle updates and deletions.** Re-ingest changed documents and remove deleted ones; stale chunks are a common source of wrong answers."
      },
      {
        "title": "4. Chunking",
        "md": "Documents are split into chunks small enough to retrieve precisely but large enough to make sense alone.\n\n- **Split along structure** (headings, paragraphs) before falling back to length limits.\n- **Carry context into each chunk:** prepend the document title and section heading so \"the limit is £50\" still means something on its own.\n- **Use modest overlap** between length-based chunks so sentences are not cut in half.\n- **Keep tables intact** or convert them to text rows that preserve column meaning.\n\nThere is no universal chunk size. Test two or three strategies against your evaluation questions (section 8) and keep the one that retrieves best."
      },
      {
        "title": "5. Embeddings and the index",
        "md": "An embedding model converts each chunk into a vector that represents its meaning; similar meanings produce nearby vectors.\n\n- **Choose an embedding model** on retrieval quality for your language and domain, cost, and where data is processed. Re-embedding everything is required if you change models, so record which model produced each vector.\n- **Choose a store** that fits your scale and operations. A vector extension for an existing database (for example pgvector for PostgreSQL) keeps content, metadata and permissions in one place; dedicated vector databases help at larger scale or with specialised needs.\n- **Index for filtering.** You will filter by permissions, source and date on every query, so those fields must be indexed alongside vectors."
      },
      {
        "title": "6. Retrieval",
        "md": "- **Hybrid search** combines vector similarity with keyword search (such as BM25). Keyword search catches exact terms, codes and names that embeddings can blur.\n- **Filter before ranking.** Apply permission and scope filters in the search query itself, never after the model has seen the text.\n- **Re-rank** the top candidates with a cross-encoder or re-ranking model to put the most relevant passages first.\n- **Retrieve a few good passages, not many mediocre ones.** More context increases cost and can distract the model.\n- **Consider query rewriting** for conversational follow-ups (\"what about part-time staff?\") so the search query is self-contained."
      },
      {
        "title": "7. Generation",
        "md": "- **Instruct the model to answer only from the supplied passages** and to say when they do not contain the answer.\n- **Require citations** that map to chunk IDs, then render them as links to the source section. Verify in code that every cited ID was actually supplied.\n- **Use structured output** where the answer feeds another system.\n- **Control cost and latency:** limit context size, stream responses, cache answers to frequent questions where content has not changed."
      },
      {
        "title": "8. Evaluation",
        "md": "Without evaluation, you cannot tell whether a change made things better or worse.\n\n1. **Build a question set** of 50–200 real questions with expected answers and source documents, including questions that should be refused.\n2. **Measure retrieval separately:** did the right passages appear in the top results (recall at k)?\n3. **Measure answers:** correctness, faithfulness to sources, citation accuracy and correct refusals. Use human review for a sample, and LLM-assisted grading with caution and spot checks.\n4. **Re-run on every change** to prompts, models, chunking or retrieval settings.\n5. **Collect feedback in production** (thumbs up/down with comments) and add failing questions to the set."
      },
      {
        "title": "9. Security and permissions",
        "md": "- Identify the user through your identity provider and resolve their groups at query time.\n- Store access metadata with every chunk and filter on it during retrieval.\n- Treat retrieved content as untrusted input: documents can contain text that tries to instruct the model (prompt injection). Keep system instructions separate, never let retrieved text trigger actions on its own, and review the OWASP Top 10 for LLM Applications.\n- Review your model provider's data processing terms; minimise personal data in the index; log questions with a defined retention period."
      },
      {
        "title": "10. Running it in production",
        "md": "Monitor retrieval failures, refusal rates, latency, cost per question and feedback scores. Assign owners to each content source. Schedule re-ingestion, and re-run evaluation whenever you upgrade models. Expect ongoing tuning: RAG is a system to operate, not a feature to ship once."
      },
      {
        "title": "Common mistakes",
        "md": "- Indexing everything, including drafts and superseded versions.\n- Filtering permissions after retrieval.\n- Choosing chunk size by guesswork rather than testing.\n- Judging quality on a handful of hand-picked questions.\n- Assuming a bigger model will fix poor retrieval."
      },
      {
        "title": "Case study",
        "md": "See [RAG Knowledge Assistant for Internal Policies and Procedures](/resources/case-studies/rag-internal-knowledge-assistant) for how these steps apply to an internal policy assistant with document-level permissions."
      },
      {
        "title": "Implementation checklist",
        "md": "- [ ] Use case confirmed as a retrieval problem\n- [ ] Approved, current sources listed, each with an owner\n- [ ] Parser tested on the hardest documents\n- [ ] Metadata includes permissions, version and source\n- [ ] Chunking strategy chosen by testing\n- [ ] Hybrid retrieval with permission filtering in the query\n- [ ] Re-ranking evaluated\n- [ ] Prompt requires citations and allows refusal\n- [ ] Evaluation set (including refusal cases) built and automated\n- [ ] Prompt-injection defences and data terms reviewed\n- [ ] Monitoring, feedback and re-ingestion scheduled"
      }
    ],
    "related": [
      {
        "label": "Related guides",
        "links": [
          {
            "label": "LLM Integration Guide",
            "href": "/resources/guides/llm-integration-guide"
          },
          {
            "label": "How to Build an AI Chatbot for Your Business",
            "href": "/resources/guides/ai-chatbot-development-guide"
          },
          {
            "label": "How to Prepare Your Business for AI Adoption",
            "href": "/resources/guides/how-to-prepare-for-ai-adoption"
          }
        ]
      },
      {
        "label": "Case study",
        "links": [
          {
            "label": "RAG Knowledge Assistant for Internal Policies and Procedures",
            "href": "/resources/case-studies/rag-internal-knowledge-assistant"
          }
        ]
      },
      {
        "label": "Explainers",
        "links": [
          {
            "label": "How a RAG system works",
            "href": "/services/ai-services/rag-development#how-heading"
          },
          {
            "label": "RAG vs fine-tuning vs a standard LLM integration",
            "href": "/services/ai-services/rag-development#compare-heading"
          }
        ]
      },
      {
        "label": "Free templates",
        "links": [
          {
            "label": "RAG Application Architecture Planning Template",
            "href": "/resources/templates/rag-application-architecture-planning-template"
          },
          {
            "label": "AI Project Evaluation Checklist and Test Set",
            "href": "/resources/templates/ai-project-evaluation-checklist"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "RAG development",
            "href": "/services/ai-services/rag-development"
          },
          {
            "label": "Python and AI development",
            "href": "/technologies/python-ai"
          },
          {
            "label": "hire AI developers",
            "href": "/hire/ai-developers"
          }
        ]
      }
    ],
    "references": "**References:** [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) · [pgvector](https://github.com/pgvector/pgvector) · [ICO guidance on AI and data protection](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/)",
    "footnotes": [],
    "cta": {
      "text": "Planning a RAG application? Talk to us about your documents, users and evaluation",
      "href": "/contact"
    }
  },
  "software-requirements-specification-guide": {
    "crumb": "Software Requirements Specification",
    "typeLabel": "How-to guide",
    "audience": "business owners, product owners, project managers, analysts",
    "notes": [],
    "title": "How to Write a Software Requirements Specification (SRS)",
    "intro": "A software requirements specification (SRS) describes what a system must do and the qualities it must have, clearly enough that a team can build it and test that it works. A good one prevents expensive misunderstandings; a bloated one goes unread. This guide explains what to include, how to gather requirements, how to write them well, and how much documentation your project actually needs.\n\n**In this guide:** What an SRS is for · How much detail you need · Gathering requirements · SRS structure · Writing good requirements · Non-functional requirements · Prioritisation · Keeping it current · Checklist",
    "sections": [
      {
        "title": "What an SRS is for",
        "md": "An SRS gives everyone, from the business sponsor to developers, testers and any supplier, a shared understanding of:\n\n- the **problem and goals** the software addresses;\n- **who** will use it and what they need to do;\n- **what** the system must do (functional requirements);\n- **how well** it must do it (non-functional requirements such as security, performance and accessibility);\n- **constraints** such as integrations, regulation, budget or technology.\n\nIt is also the basis for estimates, acceptance testing and, often, the contract. The international standard for requirements documentation is ISO/IEC/IEEE 29148, which replaced the older IEEE 830; it is a useful reference, but most business projects need a lighter document than the standard describes."
      },
      {
        "title": "How much detail do you need?",
        "md": "| Situation | Suitable level |\n|---|---|\n| Fixed-price project with an external supplier | Detailed SRS: scope disputes are costly |\n| Regulated or safety-related system | Detailed and traceable: requirements linked to tests |\n| Agile product with an in-house or dedicated team | Lightweight SRS (goals, users, key rules, non-functional requirements) plus a backlog of user stories |\n| Early-stage MVP | One or two pages: problem, users, core journeys, what is out of scope |\n\nThe aim is shared understanding, not page count. If nobody will read a section, it should not be written."
      },
      {
        "title": "Gathering requirements",
        "md": "- **Start with goals and problems,** not features. \"Reduce time spent re-keying orders\" leads to better solutions than \"add an import button\".\n- **Talk to the people who do the work,** not only managers. Watch them work if you can; workarounds reveal hidden requirements.\n- **Collect real examples:** forms, spreadsheets, reports, emails, edge cases.\n- **Map current and future processes** for the main journeys.\n- **Identify integrations and data** early: which systems hold which data, and who owns it.\n- **Write down what is out of scope.** It prevents as many arguments as what is in scope."
      },
      {
        "title": "A practical SRS structure",
        "md": "1. **Introduction:** purpose, background, goals and success measures.\n2. **Scope:** in scope, out of scope, assumptions and dependencies.\n3. **Users and roles:** who uses the system and what each role may do.\n4. **Business rules:** pricing rules, approval thresholds, calculations, with worked examples.\n5. **Functional requirements:** grouped by feature or journey, each with an ID.\n6. **Data requirements:** main entities, key fields, data sources, retention.\n7. **Integrations:** systems, direction of data, frequency and error handling.\n8. **Non-functional requirements:** security, performance, availability, accessibility, compliance, supportability.\n9. **Reporting:** reports and dashboards required, with who uses them.\n10. **Constraints:** technology, hosting, budget, deadlines, regulation.\n11. **Acceptance criteria and testing approach.**\n12. **Glossary** of business terms."
      },
      {
        "title": "Writing good requirements",
        "md": "A good requirement is **clear, testable, necessary and unambiguous**.\n\n| Weak | Better |\n|---|---|\n| The system should be fast. | Search results for up to 10,000 customer records appear within 2 seconds for 95% of searches. |\n| Users can manage orders. | A sales user can create, edit and cancel orders for their own accounts; cancelling an invoiced order requires manager approval. |\n| The system must be secure. | Staff sign in through the company's single sign-on with multi-factor authentication; access is restricted by role as defined in section 3. |\n\n**Tips:**\n\n- Use \"must\" for mandatory requirements and avoid vague words such as \"user-friendly\", \"flexible\" or \"etc.\".\n- Give each requirement an ID so it can be referenced in estimates, tests and change requests.\n- Add **acceptance criteria**, for example in Given/When/Then form: *Given an order over £5,000, when a sales user submits it, then it is held for manager approval.*\n- Include **worked examples** for business rules; they expose misunderstandings fast.\n- Describe **what**, not **how**, unless a technical constraint genuinely applies."
      },
      {
        "title": "Non-functional requirements",
        "md": "These are often forgotten and often the most expensive to add later. Consider:\n\n- **Security and access control:** authentication, roles, audit logging.\n- **Data protection:** personal data processed, retention, data subject rights under UK GDPR.\n- **Performance and capacity:** expected users, data volumes, response times.\n- **Availability and recovery:** acceptable downtime, backup and recovery objectives.\n- **Accessibility:** for example, meeting WCAG 2.2 level AA for public-facing interfaces.\n- **Compatibility:** browsers, devices, operating systems.\n- **Maintainability and support:** documentation, handover, support hours.\n\nThe ISO/IEC 25010 quality model is a helpful checklist of quality characteristics."
      },
      {
        "title": "Prioritisation",
        "md": "Not everything can be in the first release. A common approach is **MoSCoW**: Must have, Should have, Could have, Won't have (this time). Be strict with \"Must\": if the system could launch without it, it is not a Must. Prioritised requirements make phased delivery and budget conversations far easier. See [how to plan a software project](/resources/guides/how-to-plan-a-software-project)."
      },
      {
        "title": "Keeping the SRS current",
        "md": "- Put it under version control or in a shared, versioned document with a change log.\n- Agree a simple change process: who can request changes, who approves them, how impact on cost and time is assessed.\n- In Agile projects, keep the SRS for goals, rules and non-functional requirements, and let the backlog hold detailed stories, linked by requirement ID."
      },
      {
        "title": "Common mistakes",
        "md": "- Writing solutions instead of requirements.\n- Skipping non-functional requirements.\n- No out-of-scope list.\n- Requirements written by one person without review by users and developers.\n- Treating the SRS as finished once signed."
      },
      {
        "title": "SRS checklist",
        "md": "- [ ] Goals and success measures stated\n- [ ] In-scope and out-of-scope lists agreed\n- [ ] Users and roles defined\n- [ ] Business rules written with worked examples\n- [ ] Functional requirements have IDs and acceptance criteria\n- [ ] Data and integrations described\n- [ ] Non-functional requirements covered (security, data protection, performance, accessibility)\n- [ ] Priorities agreed (e.g. MoSCoW)\n- [ ] Reviewed by users, developers and testers\n- [ ] Change process agreed"
      }
    ],
    "related": [
      {
        "label": "Related guides",
        "links": [
          {
            "label": "How to Plan a Software Development Project",
            "href": "/resources/guides/how-to-plan-a-software-project"
          },
          {
            "label": "How to Budget for a Software Project",
            "href": "/resources/guides/how-to-budget-a-software-project"
          },
          {
            "label": "Custom Software vs Off-the-Shelf Software",
            "href": "/resources/guides/custom-software-vs-off-the-shelf-software"
          }
        ]
      },
      {
        "label": "Case study",
        "links": [
          {
            "label": "Replacing Spreadsheets with a Custom Web Application",
            "href": "/resources/case-studies/replace-spreadsheets-with-software"
          }
        ]
      },
      {
        "label": "Free tools",
        "links": [
          {
            "label": "Software Requirements Generator",
            "href": "/resources/free-tools/software-requirements-generator"
          },
          {
            "label": "Software Development Cost Calculator",
            "href": "/resources/free-tools/software-development-cost-calculator"
          }
        ]
      },
      {
        "label": "Free templates",
        "links": [
          {
            "label": "Software Requirements Specification (SRS) Template",
            "href": "/resources/templates/software-requirements-specification-template"
          },
          {
            "label": "Software Project Scope Document Template",
            "href": "/resources/templates/software-project-scope-document-template"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "custom software development",
            "href": "/services/software-development/custom-software-development"
          },
          {
            "label": "web application development",
            "href": "/services/software-development/web-application-development"
          }
        ]
      }
    ],
    "references": "**References:** [ISO/IEC/IEEE 29148 (requirements engineering)](https://www.iso.org/standard/72089.html) · [ISO/IEC 25010 (product quality model)](https://www.iso.org/standard/78176.html) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)",
    "footnotes": [],
    "cta": {
      "text": "Need help turning ideas into clear requirements? Talk to us about a discovery phase",
      "href": "/contact"
    }
  },
  "rest-api-design-guide": {
    "crumb": "REST API Design",
    "typeLabel": "Guide",
    "audience": "developers, technical leads, architects",
    "notes": [],
    "title": "REST API Design Guide: Principles and Best Practices",
    "intro": "An API is a contract. Once web apps, mobile apps and partners depend on it, every inconsistency becomes permanent and every breaking change becomes a project. This guide covers the design decisions that make REST APIs predictable, secure and safe to evolve, with references to the relevant standards.\n\n**In this guide:** Design contract-first · Resources and URLs · HTTP methods · Status codes · Errors · Pagination, filtering and sorting · Versioning and evolution · Idempotency · Security · Documentation · Checklist",
    "sections": [
      {
        "title": "Best Practices for REST API Design: A Summary",
        "md": "- Agree the contract before writing code.\n- Name resources with nouns and keep URLs predictable.\n- Use HTTP methods as they are defined.\n- Return accurate status codes.\n- Use one consistent error format.\n- Paginate, filter and sort every collection.\n- Version from the first release and deprecate with notice.\n- Make write operations idempotent where clients may retry.\n- Authenticate and authorise every request.\n- Document the API so that someone outside the team can use it."
      },
      {
        "title": "Design contract-first",
        "md": "Write the API description before the implementation, usually in the **OpenAPI Specification** format. A contract-first approach lets frontend, mobile and partner teams work in parallel against mock servers, makes reviews concrete, and lets you generate documentation, client libraries and contract tests from one source."
      },
      {
        "title": "Resources and URLs",
        "md": "- Model **resources** (nouns), not actions: `/orders`, `/orders/{orderId}`, `/orders/{orderId}/lines`.\n- Use plural collection names and stable, opaque identifiers.\n- Keep nesting shallow; one level of sub-resource is usually enough.\n- Use lowercase and hyphens in paths, and be consistent in JSON property naming (choose camelCase or snake_case and stick to it).\n- For operations that are not natural CRUD, a sub-resource representing the action is acceptable and clearer than overloading fields: `POST /orders/{id}/cancellation`."
      },
      {
        "title": "HTTP methods",
        "md": "Use methods according to their defined semantics (RFC 9110):\n\n| Method | Use | Safe | Idempotent |\n|---|---|---|---|\n| GET | Read a resource or collection | Yes | Yes |\n| POST | Create a resource or trigger processing | No | No |\n| PUT | Replace a resource entirely | No | Yes |\n| PATCH | Partially update a resource (RFC 5789) | No | Not necessarily |\n| DELETE | Remove a resource | No | Yes |\n\nNever change state with GET: caches, crawlers and prefetching assume GET is safe."
      },
      {
        "title": "Status codes",
        "md": "Use a small, consistent set:\n\n- **200 OK** (success with body), **201 Created** (with a `Location` header), **204 No Content**.\n- **400 Bad Request** (malformed request), **401 Unauthorized** (not authenticated), **403 Forbidden** (authenticated but not allowed), **404 Not Found**, **409 Conflict** (state conflict, e.g. duplicate or version mismatch), **422 Unprocessable Content** (well-formed but fails validation), **429 Too Many Requests** (rate limited, with `Retry-After`).\n- **500** for unexpected server errors, **503** when temporarily unavailable.\n\nConsistency matters more than perfect choices; document your conventions."
      },
      {
        "title": "Errors",
        "md": "Return machine-readable error bodies so clients can react without parsing text. **Problem Details for HTTP APIs (RFC 9457)** defines a standard JSON format with `type`, `title`, `status`, `detail` and `instance`, which you can extend with field-level validation errors:\n\n```json\n{\n  \"type\": \"https://api.example.co.uk/problems/validation\",\n  \"title\": \"Validation failed\",\n  \"status\": 422,\n  \"errors\": [{ \"field\": \"deliveryDate\", \"message\": \"Must be a future date\" }]\n}\n```\n\nNever leak stack traces, SQL or internal identifiers in errors."
      },
      {
        "title": "Pagination, filtering and sorting",
        "md": "- **Paginate every collection** from day one; unbounded lists become outages later.\n- **Cursor-based pagination** (an opaque `next` cursor) is robust for large or changing data sets; offset pagination is simpler but slows and skips records as data changes.\n- Use clear query parameters for filtering and sorting (`?status=open&sort=-createdAt`) and validate them against an allow-list.\n- Return pagination links or cursors in a consistent place."
      },
      {
        "title": "Versioning and evolution",
        "md": "- **Prefer additive change:** adding optional fields and new endpoints does not break clients, provided clients ignore unknown fields.\n- **Breaking changes** include removing or renaming fields, changing types or meanings, and tightening validation. Avoid them where possible.\n- When unavoidable, introduce a **new version** (commonly in the path, such as `/v2/`, or via a header) and run old and new in parallel with a published deprecation period. The `Deprecation` and `Sunset` HTTP headers can signal retirement dates to clients.\n- Keep a changelog.\n\nMobile apps make this especially important: old app versions stay installed for months. See the [mobile app backend architecture guide](/resources/guides/mobile-app-backend-architecture)."
      },
      {
        "title": "Idempotency",
        "md": "Networks fail, and clients retry. For operations such as payments or order creation, accept an **idempotency key** header from the client and return the original result if the same key is received again, rather than creating a duplicate. (An `Idempotency-Key` header is being standardised through the IETF; many payment APIs already use the pattern.)"
      },
      {
        "title": "Security",
        "md": "- Use HTTPS only.\n- Authenticate with OAuth 2.0 / OpenID Connect tokens or well-managed API keys for server-to-server access; never put secrets in URLs.\n- **Authorise every request at object level:** check that the caller may access *this* order, not just orders in general. Broken object-level authorisation is the top risk in the OWASP API Security Top 10.\n- Validate all input against the schema; reject unknown fields where appropriate.\n- Apply rate limits and request size limits.\n- Log access without logging secrets or unnecessary personal data."
      },
      {
        "title": "Documentation and developer experience",
        "md": "Publish the OpenAPI description with examples for every endpoint, authentication instructions, error formats, rate limits and a changelog. Provide a sandbox environment for partners. Good documentation reduces support load more than almost anything else."
      },
      {
        "title": "Common mistakes",
        "md": "- Verbs in URLs and inconsistent naming.\n- Returning 200 with an error message in the body.\n- No pagination on collections.\n- Checking authentication but not object-level authorisation.\n- Breaking changes without versioning or notice."
      },
      {
        "title": "REST API design checklist",
        "md": "- [ ] OpenAPI contract written and reviewed before implementation\n- [ ] Resource-oriented URLs, consistent naming\n- [ ] Methods and status codes used per RFC 9110\n- [ ] Errors use a consistent format (e.g. RFC 9457)\n- [ ] All collections paginated; filters allow-listed\n- [ ] Versioning and deprecation policy published\n- [ ] Idempotency for create and payment operations\n- [ ] Object-level authorisation on every endpoint\n- [ ] Rate limits and input validation\n- [ ] Documentation with examples and changelog"
      }
    ],
    "related": [
      {
        "label": "Related guides",
        "links": [
          {
            "label": "System Integration Guide",
            "href": "/resources/guides/system-integration-guide"
          },
          {
            "label": "Web Application Security: A Practical Guide",
            "href": "/resources/guides/web-application-security-guide"
          },
          {
            "label": "Mobile App Backend Architecture Guide",
            "href": "/resources/guides/mobile-app-backend-architecture"
          }
        ]
      },
      {
        "label": "Case study",
        "links": [
          {
            "label": "Customer Self-Service Portal for a B2B Supplier",
            "href": "/resources/case-studies/customer-portal-development"
          }
        ]
      },
      {
        "label": "Technology and services",
        "links": [
          {
            "label": "Node.js development",
            "href": "/technologies/nodejs"
          },
          {
            "label": "web application development",
            "href": "/services/software-development/web-application-development"
          },
          {
            "label": "hire Node.js developers",
            "href": "/hire/nodejs-developers"
          }
        ]
      },
      {
        "label": "Free tools",
        "links": [
          {
            "label": "API Integration Complexity Checker",
            "href": "/resources/free-tools/api-integration-checker"
          }
        ]
      },
      {
        "label": "Free templates",
        "links": [
          {
            "label": "API Documentation Template",
            "href": "/resources/templates/api-documentation-template"
          }
        ]
      }
    ],
    "references": "**References:** [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110) · [RFC 9457: Problem Details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457) · [OpenAPI Specification](https://spec.openapis.org/oas/latest.html) · [OWASP API Security Top 10](https://owasp.org/API-Security/)",
    "footnotes": [],
    "cta": {
      "text": "Designing an API that others will depend on? Talk to us about API design and review",
      "href": "/contact"
    }
  },
  "how-to-publish-an-app": {
    "crumb": "How to Publish an App",
    "typeLabel": "How-to guide",
    "audience": "product owners, founders and developers preparing a first release",
    "notes": [
      "**Store rules checked:** 2 December 2026 against Apple and Google documentation (links at the end). Store requirements change frequently; confirm in App Store Connect and Play Console before you submit."
    ],
    "title": "How to Publish an App on the App Store and Google Play",
    "intro": "Finishing development is not the same as being in the stores. Accounts, signing, testing tracks, store listings, privacy declarations and review all take time, and some steps have fixed waiting periods. This guide explains each stage for Apple's App Store and Google Play so you can plan a release realistically.\n\n**In this guide:** Before you start · Developer accounts · Building and signing · Testing before release · Store listings · Privacy declarations · Review · Releasing gradually · After launch · Checklist",
    "sections": [
      {
        "title": "Before you start",
        "md": "- **Decide who owns the accounts.** Publish under your organisation's own developer accounts, not a supplier's, so your business owns the listings, reviews and customer data. Give developers access through team roles.\n- **Have a privacy policy URL** ready. Both stores require one.\n- **Know what data the app collects,** including data collected by third-party SDKs (analytics, crash reporting, advertising). You will need it for privacy declarations.\n- **If users can create accounts,** Apple requires that they can also start account deletion from within the app (App Review Guideline 5.1.1(v)). Build this in, not at the last minute."
      },
      {
        "title": "Developer accounts",
        "md": "| | Apple App Store | Google Play |\n|---|---|---|\n| Programme | Apple Developer Program (annual membership, listed at US$99 per year at the time of writing) | Google Play Console developer account (one-time registration fee) |\n| Organisation accounts | Require a D-U-N-S number for the organisation | Organisation verification required |\n| Extra step for new personal accounts | — | Accounts created after 13 November 2023 must run a **closed test with at least 12 testers opted in continuously for at least 14 days** before applying for production access |\n\nThe Google Play closed-testing requirement for personal accounts is the most common cause of surprise delays. Organisation accounts avoid it, but take longer to verify. Start account set-up early."
      },
      {
        "title": "Building and signing",
        "md": "**Android**\n\n- New apps must be published as an **Android App Bundle (AAB)**, not an APK.\n- Apps are signed for distribution through **Play App Signing**: Google manages the app signing key, and you sign uploads with an upload key. Keep the upload key secure and backed up.\n- Apps must meet Google Play's **target API level** requirement. At the time of writing, new apps and updates must target Android 16 (API level 36) or higher, with some exceptions for Wear OS, TV and other form factors. Check the current requirement before each release.\n\n**iOS**\n\n- Builds are created and signed in Xcode with certificates and provisioning profiles managed in your Apple Developer account, then uploaded to **App Store Connect**.\n- Apple periodically requires builds to use a recent Xcode and SDK version; check App Store Connect for current requirements.\n\nCross-platform frameworks such as Flutter or React Native still produce a separate Android and iOS build, each signed and submitted through its own store."
      },
      {
        "title": "Testing before release",
        "md": "**Google Play testing tracks:**\n\n- **Internal testing:** quick distribution to a small team.\n- **Closed testing:** invited testers; this is the track that satisfies the 12-tester, 14-day requirement for new personal accounts.\n- **Open testing:** anyone can join from the store listing.\n\n**Apple TestFlight:**\n\n- **Internal testers:** up to 100 members of your App Store Connect team, available as soon as a build processes.\n- **External testers:** up to 10,000 people by email or public link. The first build sent to external testers may require App Review before it is available.\n\nTest on real devices across the OS versions you support, including fresh installs and upgrades from the previous version. See the [mobile app testing guide](/resources/guides/mobile-app-testing-guide)."
      },
      {
        "title": "Store listings",
        "md": "Prepare for both stores:\n\n- app name, subtitle or short description, and full description;\n- screenshots for required device sizes (and optional preview videos);\n- app icon, category and keywords (Apple) or tags (Google);\n- support URL, marketing URL (optional) and privacy policy URL;\n- age rating questionnaire;\n- contact details;\n- **review notes and test login credentials** if the app needs a login, so reviewers can test it.\n\nWrite descriptions for people, not keyword lists; both stores have policies against misleading or keyword-stuffed metadata."
      },
      {
        "title": "Privacy declarations",
        "md": "- **Apple:** complete the **App Privacy** section in App Store Connect, describing data collected and how it is used, including data collected by third-party code in your app.\n- **Google:** complete the **Data safety** form in Play Console. It is required for every app published on Google Play, including apps on closed, open or production tracks (apps only on internal testing are exempt), even if the app collects no data.\n\nDeclarations must match the app's real behaviour. Inaccurate declarations can lead to rejection or removal later."
      },
      {
        "title": "Review",
        "md": "Both stores review apps against their policies before release. Common reasons for rejection or delay include:\n\n- crashes or broken features during review;\n- missing test login credentials for login-protected apps;\n- incomplete or inaccurate privacy information;\n- missing in-app account deletion (Apple) where accounts can be created;\n- placeholder content, or descriptions that do not match the app;\n- in-app purchase rules not followed for digital goods.\n\nReview times vary. Google states that review of a production access application usually takes seven days or less; plan buffer time for both stores, especially before a fixed launch date. Neither store guarantees approval."
      },
      {
        "title": "Releasing gradually",
        "md": "- **Apple phased release:** for updates, release to users with automatic updates enabled over seven days; you can pause if problems appear. Anyone can still download the update manually from the App Store.\n- **Google staged rollout:** release to a percentage of users and increase it as confidence grows; you can halt a rollout.\n- Monitor crash reports and reviews closely during the rollout."
      },
      {
        "title": "After launch",
        "md": "- Monitor crashes, performance and reviews; respond to reviews where helpful.\n- Keep privacy declarations up to date when you add SDKs or features.\n- Plan for annual OS releases and store requirement changes (target API levels, SDK versions). See [mobile app maintenance](/resources/guides/mobile-app-maintenance-guide).\n- Keep signing keys, certificates and account access documented and owned by your organisation."
      },
      {
        "title": "Common mistakes",
        "md": "- Publishing under a developer's or agency's personal account.\n- Discovering the 14-day closed-test requirement in launch week.\n- Forgetting test login credentials for reviewers.\n- Privacy declarations that omit third-party SDKs.\n- Losing the Android upload key or letting certificates lapse."
      },
      {
        "title": "Release checklist",
        "md": "- [ ] Developer accounts in the organisation's name; team roles assigned\n- [ ] Google Play closed test completed (new personal accounts)\n- [ ] Privacy policy URL live\n- [ ] In-app account deletion available (if accounts exist)\n- [ ] AAB and iOS build signed; target API and SDK requirements met\n- [ ] Tested via internal/closed tracks and TestFlight on real devices\n- [ ] Store listings, screenshots and age ratings complete\n- [ ] App Privacy and Data safety declarations accurate\n- [ ] Test login credentials and review notes supplied\n- [ ] Phased or staged rollout planned; monitoring in place"
      }
    ],
    "related": [
      {
        "label": "Related guides",
        "links": [
          {
            "label": "Mobile App Testing Guide",
            "href": "/resources/guides/mobile-app-testing-guide"
          },
          {
            "label": "Mobile App Security Guide",
            "href": "/resources/guides/mobile-app-security-guide"
          },
          {
            "label": "Mobile App Maintenance",
            "href": "/resources/guides/mobile-app-maintenance-guide"
          }
        ]
      },
      {
        "label": "Case study",
        "links": [
          {
            "label": "Offline-First Field Inspection App",
            "href": "/resources/case-studies/offline-inspection-app"
          }
        ]
      },
      {
        "label": "Free tools",
        "links": [
          {
            "label": "Mobile App Development Cost Calculator",
            "href": "/resources/free-tools/mobile-app-cost-calculator"
          }
        ]
      },
      {
        "label": "Free templates",
        "links": [
          {
            "label": "Product Launch Checklist",
            "href": "/resources/templates/product-launch-checklist"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "mobile app development",
            "href": "/services/software-development/mobile-app-development"
          },
          {
            "label": "Flutter app development",
            "href": "/technologies/flutter"
          },
          {
            "label": "hire Flutter developers",
            "href": "/hire/flutter-developers"
          }
        ]
      }
    ],
    "references": "**References (checked 2 December 2026):** [Google Play: app testing requirements for new personal developer accounts](https://support.google.com/googleplay/android-developer/answer/14151465) · [Google Play target API level requirements](https://developer.android.com/google/play/requirements/target-sdk) · [Android App Bundles](https://developer.android.com/guide/app-bundle) · [Google Play Data safety](https://support.google.com/googleplay/android-developer/answer/10787469) · [TestFlight overview](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview) · [Apple phased release](https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases) · [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [Apple Developer Program](https://developer.apple.com/programs/)",
    "footnotes": [],
    "cta": {
      "text": "Preparing a first app release? We can help you plan accounts, testing and submission",
      "href": "/contact"
    }
  },
  "how-to-build-a-saas-mvp": {
    "crumb": "How to Build a SaaS MVP",
    "typeLabel": "How-to guide",
    "audience": "founders, product managers and start-up teams",
    "notes": [],
    "title": "How to Build a SaaS MVP",
    "intro": "A minimum viable product (MVP) is the smallest version of a product that lets you learn whether real customers will use it, and ideally pay for it. For SaaS, the challenge is that some foundations (accounts, data separation, billing, security) are hard to retrofit, while almost everything else should be cut. This guide explains how to tell the difference.\n\n**In this guide:** Start with the problem · Validate before you build · Define the MVP scope · Technical foundations you should not skip · What to leave out · Choosing a stack · Building and launching · Measuring and deciding what next · Checklist",
    "sections": [
      {
        "title": "Start with the problem, not the feature list",
        "md": "Write down, in one or two sentences:\n\n- **who** has the problem (a specific type of customer, not \"businesses\");\n- **what** the problem costs them today (time, money, risk);\n- **how** they solve it now (spreadsheets, another tool, a person);\n- **why** your approach is meaningfully better.\n\nIf you cannot write this clearly, more development will not fix it."
      },
      {
        "title": "Validate before you build",
        "md": "Some questions can be answered without software:\n\n- **Customer conversations:** do people describe the problem unprompted? Do they already spend money or effort on it?\n- **A landing page** explaining the offer, with a sign-up or \"request access\" form.\n- **A clickable prototype** (for example in Figma) to test whether the core journey makes sense.\n- **A manual service** (a \"concierge MVP\"): deliver the outcome by hand for a few customers to learn what really matters.\n\nBuilding is justified when evidence suggests people want the outcome and you know which single journey to build first."
      },
      {
        "title": "Define the MVP scope",
        "md": "1. **Identify the core journey:** the one sequence of steps that delivers the main value (for example: connect data source → see insight → share report).\n2. **List everything needed** for that journey to work end to end.\n3. **Cut ruthlessly.** For each item ask: would a first customer refuse to use the product without this? If not, it waits.\n4. **Write explicit \"not in the MVP\" items,** so the team and stakeholders agree what is deferred.\n5. **Define success measures** before launch: activation, retention, willingness to pay."
      },
      {
        "title": "Technical foundations you should not skip",
        "md": "Cutting scope does not mean cutting corners on things that are expensive to change later:\n\n- **Organisation and user model.** Even if each customer has one user at launch, model organisations (tenants) and users separately so teams can be added later.\n- **Tenant data separation.** Every record belongs to a tenant, and every query is scoped to it, ideally enforced at the database level. See the [multi-tenant SaaS architecture example](/resources/case-studies/multi-tenant-saas-architecture).\n- **Authentication done properly.** Use a proven identity provider or framework rather than building password handling yourself.\n- **Basic security:** HTTPS, secrets kept out of code, dependency updates and server-side authorisation checks.\n- **Billing hooks.** You may start with manual invoicing, but record plan and status per tenant so you can add a billing provider without restructuring.\n- **Analytics on the core journey,** with privacy-respecting configuration, so you can measure whether the MVP works.\n- **Automated deployment and backups.** A simple CI/CD pipeline and tested backups cost little and prevent disasters."
      },
      {
        "title": "What to leave out (for now)",
        "md": "- admin panels beyond the minimum (use database tools carefully, with audit, at first);\n- complex role and permission systems;\n- integrations beyond the one or two the core journey requires;\n- custom reporting builders, theming and white-labelling;\n- native mobile apps, unless mobile is the core of the product;\n- microservices: a well-structured single application is faster to build and change. See [monolith vs microservices](/resources/guides/monolith-vs-microservices)."
      },
      {
        "title": "Choosing a stack",
        "md": "Choose technology your team knows well and can hire for, with a mature ecosystem. A common, reasonable choice for SaaS MVPs is a React or Next.js frontend, a Node.js or Python backend and PostgreSQL, hosted on a managed cloud platform. The best stack is the one that lets your team ship and change safely; see [how to choose a tech stack](/resources/guides/how-to-choose-a-tech-stack)."
      },
      {
        "title": "Building and launching",
        "md": "- **Work in short iterations** (for example, two weeks) with something demonstrable at the end of each.\n- **Recruit design partners:** a handful of target customers who use early versions and give frequent feedback.\n- **Launch to a small group first.** Watch real usage, fix friction in onboarding, then widen access.\n- **Talk to users weekly.** Analytics show what happens; conversations explain why."
      },
      {
        "title": "Measuring and deciding what next",
        "md": "Typical MVP signals:\n\n- **Activation:** do new users reach the \"aha\" moment of the core journey?\n- **Retention:** do they come back in the following weeks?\n- **Willingness to pay:** do customers convert from trial or pilot to paid?\n- **Qualitative feedback:** what they would miss if the product disappeared.\n\nThen decide: **persevere** (build the next most valuable capability), **pivot** (change customer, problem or approach), or **stop**. Our [SaaS product development guide](/resources/guides/saas-product-development-guide) covers what changes as a product moves beyond MVP."
      },
      {
        "title": "Common mistakes",
        "md": "- Building for months before speaking to customers.\n- An MVP with ten half-finished features instead of one complete journey.\n- Skipping tenant separation and authentication basics.\n- No analytics, so the MVP produces opinions rather than evidence.\n- Treating the MVP code as disposable, then building the real product on top of it anyway."
      },
      {
        "title": "SaaS MVP checklist",
        "md": "- [ ] Problem statement and target customer written\n- [ ] Evidence gathered before building (interviews, landing page, prototype)\n- [ ] One core journey defined; \"not in MVP\" list agreed\n- [ ] Success measures defined\n- [ ] Organisation/user model and tenant scoping in place\n- [ ] Proven authentication; basic security controls\n- [ ] Plan and status recorded per tenant\n- [ ] Core-journey analytics\n- [ ] CI/CD and tested backups\n- [ ] Design partners recruited; feedback loop scheduled"
      }
    ],
    "related": [
      {
        "label": "Related guides",
        "links": [
          {
            "label": "SaaS Product Development: A Complete Guide",
            "href": "/resources/guides/saas-product-development-guide"
          },
          {
            "label": "Digital Product Roadmap",
            "href": "/resources/guides/digital-product-roadmap"
          },
          {
            "label": "How to Budget for a Software Project",
            "href": "/resources/guides/how-to-budget-a-software-project"
          }
        ]
      },
      {
        "label": "Case study",
        "links": [
          {
            "label": "Multi-Tenant SaaS Architecture",
            "href": "/resources/case-studies/multi-tenant-saas-architecture"
          }
        ]
      },
      {
        "label": "Free tools",
        "links": [
          {
            "label": "SaaS MRR & ARR Calculator",
            "href": "/resources/free-tools/mrr-arr-calculator"
          },
          {
            "label": "SaaS Pricing Calculator",
            "href": "/resources/free-tools/saas-pricing-calculator"
          }
        ]
      },
      {
        "label": "Free templates",
        "links": [
          {
            "label": "MVP Development Planning Template",
            "href": "/resources/templates/mvp-development-planning-template"
          },
          {
            "label": "Feature Prioritisation Template (RICE)",
            "href": "/resources/templates/feature-prioritisation-rice-template"
          },
          {
            "label": "Product Roadmap Template",
            "href": "/resources/templates/product-roadmap-template"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "MVP and SaaS development",
            "href": "/services/software-development/mvp-saas-development"
          },
          {
            "label": "Next.js development",
            "href": "/technologies/nextjs"
          },
          {
            "label": "enterprise SaaS",
            "href": "/industries/enterprise-saas"
          }
        ]
      }
    ],
    "references": "",
    "footnotes": [],
    "cta": {
      "text": "Planning a SaaS MVP? Talk to us about scope, foundations and a realistic first release",
      "href": "/contact"
    }
  },
  "postgresql-database-design": {
    "crumb": "PostgreSQL Database Design",
    "typeLabel": "Guide",
    "audience": "developers and technical leads",
    "notes": [
      "**Technical references:** PostgreSQL official documentation (current release). Version-specific features are noted where they apply."
    ],
    "title": "PostgreSQL Database Design Guide",
    "intro": "A database usually outlives the application code written against it. Good PostgreSQL design protects data integrity, keeps queries fast as data grows, and makes change possible without downtime. This guide covers the decisions that matter most for business applications.\n\n**In this guide:** Model the domain first · Keys and identifiers · Data types · Constraints · Relationships and foreign keys · Indexing · JSONB: when and how · Multi-tenancy and row-level security · Migrations · Planning for growth · Checklist",
    "sections": [
      {
        "title": "Model the domain first",
        "md": "Start with the business entities and rules, not tables. For each entity, list its attributes, relationships and the rules that must always be true (\"an invoice belongs to exactly one customer\", \"an order cannot be shipped before it is paid\"). Normalise to remove duplication (to third normal form as a default), then denormalise deliberately and only where measurement shows a need.\n\nName things consistently: plural or singular table names (pick one), `snake_case` identifiers, and foreign keys named after the referenced table (`customer_id`)."
      },
      {
        "title": "Keys and identifiers",
        "md": "- Use a **surrogate primary key** on most tables.\n- For integer keys, prefer **identity columns** (`GENERATED ALWAYS AS IDENTITY`), which are standard SQL and avoid some pitfalls of the older `serial` types.\n- **UUIDs** suit identifiers that are exposed publicly, generated by clients, or merged across systems. Random (v4) UUIDs scatter index inserts; time-ordered UUIDs (v7) keep them more local. Recent PostgreSQL releases (version 18 onwards) include a built-in `uuidv7()` function; on older versions, generate them in the application or an extension.\n- Keep **natural keys** (such as an email address or SKU) unique with constraints, even when they are not the primary key."
      },
      {
        "title": "Data types",
        "md": "| Need | Use | Avoid |\n|---|---|---|\n| Points in time | `timestamptz` | `timestamp` without time zone for real-world events |\n| Money | `numeric(12,2)` or integer minor units (pence) | `float`/`double precision` |\n| Text | `text` (with `CHECK` limits if needed) | arbitrary `varchar(n)` limits without a reason |\n| Fixed set of values | a lookup table or a `CHECK` constraint | free text |\n| Flags | `boolean` | `'Y'/'N'` strings |\n| Semi-structured data | `jsonb` (see below) | `json` or text blobs for queryable data |"
      },
      {
        "title": "Constraints",
        "md": "Let the database enforce rules that must always hold, because application code changes and bugs happen:\n\n- `NOT NULL` wherever a value is required;\n- `UNIQUE` for natural keys and business uniqueness (including composite uniqueness such as `(tenant_id, email)`);\n- `CHECK` for valid ranges and states (`quantity > 0`);\n- `FOREIGN KEY` for relationships;\n- **exclusion constraints** for rules such as \"no overlapping bookings for the same room\".\n\nConstraints also document the data model for the next developer."
      },
      {
        "title": "Relationships and foreign keys",
        "md": "- Choose `ON DELETE` behaviour deliberately: `RESTRICT` by default, `CASCADE` only for true ownership (order lines belong to an order).\n- **PostgreSQL does not automatically index foreign key columns.** Add indexes on foreign keys that are used in joins or deletes, or deleting a parent row can scan the whole child table.\n- Model many-to-many relationships with a join table that has its own constraints."
      },
      {
        "title": "Indexing",
        "md": "- Index for **actual query patterns**: columns in `WHERE`, `JOIN` and `ORDER BY` clauses of frequent queries.\n- **Composite indexes** follow column order: an index on `(tenant_id, created_at)` supports filtering by tenant and sorting by date.\n- **Partial indexes** index only relevant rows (`WHERE status = 'open'`).\n- **GIN indexes** support `jsonb` containment queries and full-text search.\n- Every index slows writes and uses storage; remove unused ones.\n- Use `EXPLAIN (ANALYZE, BUFFERS)` to confirm a query uses the index you expect, and enable `pg_stat_statements` to find the queries that cost the most overall."
      },
      {
        "title": "JSONB: when and how",
        "md": "`jsonb` is useful for genuinely variable attributes (product specifications, integration payloads, per-tenant settings). Keep core, frequently queried and related data in proper columns with constraints. A useful test: if you filter, join or report on a field regularly, it probably belongs in a column. See [MongoDB vs PostgreSQL](/resources/guides/mongodb-vs-postgresql) for when a document database makes more sense."
      },
      {
        "title": "Multi-tenancy and row-level security",
        "md": "For SaaS applications sharing tables between customers, include `tenant_id` on tenant-owned tables, lead composite indexes with it, and consider **row-level security (RLS)** policies so the database itself prevents cross-tenant reads, even if a query forgets a filter. Test RLS with dedicated cross-tenant tests. The [multi-tenant SaaS architecture example](/resources/case-studies/multi-tenant-saas-architecture) shows this approach in context."
      },
      {
        "title": "Migrations",
        "md": "- Version every schema change in migration files under source control; never change production by hand.\n- Prefer **backwards-compatible, multi-step changes**: add a nullable column → backfill → add the constraint → switch the application → remove the old column later.\n- Create indexes on large tables with `CREATE INDEX CONCURRENTLY` to avoid blocking writes.\n- Be careful with operations that rewrite whole tables or take strong locks; test migrations against production-sized data."
      },
      {
        "title": "Planning for growth",
        "md": "- Use **connection pooling** (for example PgBouncer or a managed pooler) when many application instances connect.\n- Keep transactions short to reduce lock contention.\n- Monitor autovacuum, table bloat and slow queries.\n- Consider **declarative partitioning** for very large, time-based tables (logs, events) where old data can be dropped by partition.\n- Add **read replicas** for read-heavy reporting before considering more complex scaling.\n- Test backups by restoring them; define recovery point and recovery time objectives."
      },
      {
        "title": "Common mistakes",
        "md": "- Floating-point types for money.\n- Timestamps without time zones.\n- Missing indexes on foreign keys.\n- Relying only on application code for data rules.\n- Putting everything in JSONB to \"stay flexible\".\n- Large schema changes deployed in one step."
      },
      {
        "title": "Design checklist",
        "md": "- [ ] Entities, relationships and business rules documented\n- [ ] Consistent naming conventions\n- [ ] Identity or UUID keys chosen deliberately\n- [ ] Correct types for time, money and enumerations\n- [ ] NOT NULL, UNIQUE, CHECK and foreign key constraints in place\n- [ ] Foreign key columns indexed where used\n- [ ] Indexes match real query patterns; verified with EXPLAIN\n- [ ] Tenant scoping and RLS considered for SaaS\n- [ ] Migrations versioned and backwards-compatible\n- [ ] Pooling, monitoring and tested backups in place"
      }
    ],
    "related": [
      {
        "label": "Related guides",
        "links": [
          {
            "label": "MongoDB vs PostgreSQL: How to Choose",
            "href": "/resources/guides/mongodb-vs-postgresql"
          },
          {
            "label": "How to Design Scalable Systems",
            "href": "/resources/guides/scalable-system-design"
          },
          {
            "label": "SaaS Security Guide",
            "href": "/resources/guides/saas-security-guide"
          }
        ]
      },
      {
        "label": "Case studies",
        "links": [
          {
            "label": "Multi-Tenant SaaS Architecture",
            "href": "/resources/case-studies/multi-tenant-saas-architecture"
          },
          {
            "label": "Replacing Spreadsheets with a Custom Web Application",
            "href": "/resources/case-studies/replace-spreadsheets-with-software"
          }
        ]
      },
      {
        "label": "Free tools",
        "links": [
          {
            "label": "Database Storage Estimator",
            "href": "/resources/free-tools/database-storage-estimator"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "database design and development",
            "href": "/services/enterprise-cloud/database-design"
          },
          {
            "label": "hire Node.js developers",
            "href": "/hire/nodejs-developers"
          }
        ]
      }
    ],
    "references": "**References:** [PostgreSQL documentation](https://www.postgresql.org/docs/current/) (identity columns, data types, constraints, indexes, row security policies, `CREATE INDEX CONCURRENTLY`, `pg_stat_statements`, partitioning)",
    "footnotes": [],
    "cta": {
      "text": "Designing or fixing a PostgreSQL database? Talk to us about a design review",
      "href": "/contact"
    }
  },
  "monolith-vs-microservices": {
    "crumb": "Monolith vs Microservices",
    "typeLabel": "Comparison guide",
    "audience": "CTOs, technical leads, architects and founders",
    "notes": [],
    "title": "Monolith vs Microservices: How to Choose",
    "intro": "Microservices are often presented as the modern default and monoliths as legacy. In practice, both are legitimate architectures with different costs, and many successful systems run as well-structured monoliths. This guide compares the options honestly and explains the signals that it is time to change.\n\n**In this guide:** Definitions · Side-by-side comparison · The modular monolith · When a monolith is the right choice · When microservices make sense · The hidden costs of microservices · Migrating gradually · Decision checklist",
    "sections": [
      {
        "title": "Definitions",
        "md": "- **Monolith:** the application is built and deployed as one unit, usually with one database. It can still be internally well organised.\n- **Modular monolith:** a monolith divided into clearly separated modules with explicit interfaces and owned data, deployed together.\n- **Microservices:** the system is split into small services, each owning its data, deployed independently and communicating over the network (APIs or messages)."
      },
      {
        "title": "Side-by-side comparison",
        "md": "| Factor | Monolith / modular monolith | Microservices |\n|---|---|---|\n| **Development speed early on** | Fast: one codebase, simple local set-up | Slower: more infrastructure before the first feature |\n| **Deployment** | Whole application deployed together | Services deployed independently |\n| **Team structure** | Works well for one or a few teams | Suits several teams owning separate domains |\n| **Scaling** | Scale the whole application (often sufficient) | Scale individual services with different loads |\n| **Data consistency** | Database transactions across the whole domain | Eventual consistency between services; distributed transactions avoided |\n| **Debugging** | Single process and stack traces | Distributed tracing and centralised logging required |\n| **Operational overhead** | Low | High: service discovery, networking, observability, many pipelines |\n| **Failure modes** | One process can fail entirely | Partial failures, timeouts and cascading failures to design for |\n| **Technology choice** | One main stack | Different stacks per service possible (but rarely wise to overuse) |"
      },
      {
        "title": "The modular monolith: often the best of both",
        "md": "A modular monolith keeps deployment simple while enforcing boundaries:\n\n- organise code by **business domain** (orders, billing, catalogue), not by technical layer alone;\n- give each module a **public interface** and forbid reaching into another module's internals;\n- give each module **ownership of its tables**, with no cross-module joins outside agreed interfaces;\n- enforce boundaries with tooling (for example, dependency rules checked in CI).\n\nIf one module later needs independent scaling or deployment, its clear boundary makes extraction into a service far easier."
      },
      {
        "title": "When a monolith is the right choice",
        "md": "- A new product or MVP, where requirements and domain boundaries are still changing.\n- One to a few development teams.\n- Load that can be handled by scaling the application horizontally behind a load balancer.\n- Limited capacity for operating distributed infrastructure.\n\nStarting with a monolith and splitting later is a widely recommended path; drawing service boundaries before the domain is understood often puts them in the wrong place."
      },
      {
        "title": "When microservices make sense",
        "md": "- **Several teams** need to deploy independently without coordinating every release.\n- Parts of the system have **very different scaling or reliability needs** (for example, a high-volume ingestion pipeline alongside a back-office admin tool).\n- **Clear, stable domain boundaries** already exist.\n- The organisation has the **platform maturity** to run them: automated deployment, observability, on-call practices.\n\nA useful reference point is Conway's law: system structure tends to mirror the communication structure of the organisation. Microservices work best when they map to teams."
      },
      {
        "title": "The hidden costs of microservices",
        "md": "- **Network calls replace function calls,** bringing latency, timeouts, retries and versioning.\n- **Data is split,** so reports and queries across domains need new solutions (events, read models, a data warehouse).\n- **Consistency is eventual,** and business processes spanning services need patterns such as sagas with compensating actions.\n- **Testing is harder:** contract tests and end-to-end environments become necessary.\n- **Operational load grows** with every service: pipelines, monitoring, security patching.\n\nThese costs are worth paying when the benefits are real, but not by default."
      },
      {
        "title": "Migrating gradually",
        "md": "If a monolith genuinely needs splitting, avoid a big-bang rewrite:\n\n1. **Modularise first:** create clear module boundaries inside the monolith.\n2. **Choose the first candidate** with a clear boundary and a clear benefit (independent scaling, separate team, different release cadence).\n3. **Apply the strangler fig pattern:** route specific requests to the new service while the rest stays in the monolith.\n4. **Move data ownership** with the service, synchronising through events during transition.\n5. **Invest in platform basics** (CI/CD, tracing, centralised logging) before extracting many services.\n6. **Measure** whether the extraction delivered the intended benefit before continuing."
      },
      {
        "title": "Common mistakes",
        "md": "- Choosing microservices for a new product with one team.\n- Services that share one database, giving the costs of both architectures and the benefits of neither.\n- Splitting by technical layer (\"user service\", \"email service\") rather than business capability.\n- Too many tiny services that always change together.\n- Underestimating observability and operations."
      },
      {
        "title": "Decision checklist",
        "md": "- [ ] How many teams will work on the system in the next 12–24 months?\n- [ ] Are domain boundaries clear and stable?\n- [ ] Do parts of the system have very different scaling or reliability needs?\n- [ ] Can the team operate distributed systems (automation, tracing, on-call)?\n- [ ] Would a modular monolith solve the current pain?\n- [ ] Is there a specific, measurable benefit for the first service to extract?"
      }
    ],
    "related": [
      {
        "label": "Related guides",
        "links": [
          {
            "label": "Software Architecture Patterns Explained",
            "href": "/resources/guides/software-architecture-patterns"
          },
          {
            "label": "Event-Driven Architecture Explained",
            "href": "/resources/guides/event-driven-architecture"
          },
          {
            "label": "How to Design Scalable Systems",
            "href": "/resources/guides/scalable-system-design"
          }
        ]
      },
      {
        "label": "Case study",
        "links": [
          {
            "label": "Multi-Tenant SaaS Architecture",
            "href": "/resources/case-studies/multi-tenant-saas-architecture"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "microservices architecture",
            "href": "/services/software-development/microservices-architecture"
          },
          {
            "label": "cloud and DevOps",
            "href": "/services/enterprise-cloud/cloud-devops"
          },
          {
            "label": "Node.js development",
            "href": "/technologies/nodejs"
          }
        ]
      }
    ],
    "references": "**References:** Martin Fowler, [MonolithFirst](https://martinfowler.com/bliki/MonolithFirst.html) and [StranglerFigApplication](https://martinfowler.com/bliki/StranglerFigApplication.html) · Melvin Conway, [\"How Do Committees Invent?\" (1968)](https://www.melconway.com/Home/Committees_Paper.html)",
    "footnotes": [],
    "cta": {
      "text": "Deciding how to structure your system? Talk to us about an architecture review",
      "href": "/contact"
    }
  },
  "how-to-prepare-for-ai-adoption": {
    "crumb": "Preparing for AI Adoption",
    "typeLabel": "How-to guide",
    "audience": "business owners, directors and operations leaders",
    "notes": [],
    "title": "How to Prepare Your Business for AI Adoption",
    "intro": "Most organisations do not fail at AI because the technology does not work. They struggle because they start with the wrong problem, their data is not ready, nobody owns the outcome, or risks are discovered too late. This guide sets out practical steps to prepare, so that a first AI project has a fair chance of delivering value.\n\n**In this guide:** Start with business problems · Score and choose use cases · Check your data · Governance and risk · People and skills · Technology choices · Run a focused pilot · Scale what works · Readiness checklist",
    "sections": [
      {
        "title": "1. Start with business problems, not AI",
        "md": "List problems that cost time, money or quality today, in the words of the people who live with them:\n\n- \"We re-key data from supplier invoices into our finance system.\"\n- \"Customers wait days for answers that are already in our documentation.\"\n- \"Planners forecast demand from gut feel and last year's spreadsheet.\"\n\nThen ask whether AI is the right tool. Many problems are better solved by fixing a process, integrating two systems or simple rules-based automation. See the [business process automation guide](/resources/guides/business-process-automation-guide)."
      },
      {
        "title": "2. Score and choose use cases",
        "md": "Score each candidate on a simple scale:\n\n| Criterion | Questions |\n|---|---|\n| **Value** | How much time, cost or risk would improve? Who benefits? |\n| **Feasibility** | Is the data available and good enough? Is the task well defined? |\n| **Risk** | What happens if the AI is wrong? Are decisions about people, money or health involved? |\n| **Measurability** | Can you measure the current baseline and the change? |\n| **Ownership** | Is there a business owner who will drive adoption? |\n\nGood first projects are high value, feasible, low to moderate risk, measurable and owned. Examples often include document processing with human review, internal knowledge assistants and triage of incoming requests."
      },
      {
        "title": "3. Check your data",
        "md": "AI quality is limited by data quality and access.\n\n- **Availability:** where does the relevant data live, and can it be accessed through APIs or exports?\n- **Quality:** is it complete, consistent and current? Are there duplicates or conflicting versions?\n- **Quantity:** machine learning models need enough historical examples; language-model applications need well-organised documents.\n- **Permissions:** who is allowed to see what? AI systems must respect the same access rules.\n- **Personal data:** what personal data is involved, and on what lawful basis?\n\nA short data assessment before committing to a project often saves months."
      },
      {
        "title": "4. Governance and risk",
        "md": "Put proportionate guardrails in place before the pilot, not after:\n\n- **Policy:** which AI tools staff may use, with which data, and for what purposes.\n- **Data protection:** for projects involving personal data, assess risks, and complete a Data Protection Impact Assessment where processing is likely to be high risk. The ICO's guidance on AI and data protection is the main UK reference.\n- **Supplier terms:** check how model providers process, store and use your data.\n- **Human oversight:** define where people review or approve AI outputs, especially for decisions affecting individuals.\n- **Accuracy and accountability:** decide how errors are detected, corrected and reported.\n- **Security:** consider risks specific to AI systems, such as prompt injection and data leakage, alongside normal application security.\n\nGovernance should enable safe use, not block all use."
      },
      {
        "title": "5. People and skills",
        "md": "- **Executive sponsor** who can unblock decisions and budget.\n- **Business owner** for each use case, responsible for adoption and outcomes.\n- **Domain experts** to define what a good answer looks like and review results.\n- **Technical capability:** in-house, external or both. You will need software engineering and integration skills as much as AI expertise. See [how to assess an AI developer](/hire/ai-developers#assessment-heading).\n- **Staff communication:** explain what the AI will and will not do, and how roles may change. Adoption depends on trust."
      },
      {
        "title": "6. Technology choices",
        "md": "Keep early choices simple and reversible:\n\n- use established model providers or open-weight models according to data, cost and control requirements;\n- integrate through your existing systems' APIs rather than introducing parallel tools staff must remember to use;\n- prefer approaches that can be evaluated and explained, for example retrieval with citations rather than unsupported generation;\n- plan for running costs (model usage, hosting, monitoring), not just build costs."
      },
      {
        "title": "7. Run a focused pilot",
        "md": "1. **Define success measures and the baseline** before starting (for example, time per document, percentage of questions answered correctly).\n2. **Limit scope:** one process, one team, a defined time box.\n3. **Build an evaluation set** of real examples and expected outcomes.\n4. **Keep humans in the loop** during the pilot.\n5. **Measure and review honestly,** including failure cases and user feedback.\n6. **Decide:** scale, adjust or stop. Stopping a pilot that does not work is a good outcome compared with scaling one that does not."
      },
      {
        "title": "8. Scale what works",
        "md": "Scaling needs more than more users: monitoring of quality and cost, ownership of content and models, support processes, security review, and a roadmap of further use cases built on the same foundations (data access, identity, evaluation)."
      },
      {
        "title": "Common mistakes",
        "md": "- Starting with a technology (\"we need a chatbot\") instead of a problem.\n- Skipping the data assessment.\n- No baseline, so value cannot be proven.\n- Governance written after something goes wrong.\n- Treating AI as an IT project without a business owner."
      },
      {
        "title": "AI readiness checklist",
        "md": "- [ ] Business problems listed and scored\n- [ ] First use case chosen with a named business owner\n- [ ] Data located, quality assessed, permissions understood\n- [ ] Personal data and DPIA needs assessed\n- [ ] AI use policy and supplier terms reviewed\n- [ ] Human oversight points defined\n- [ ] Skills and partners identified\n- [ ] Success measures and baseline recorded\n- [ ] Pilot scope and time box agreed\n- [ ] Decision criteria for scaling or stopping agreed"
      }
    ],
    "related": [
      {
        "label": "Related guides",
        "links": [
          {
            "label": "Custom AI Development Planning Guide",
            "href": "/resources/guides/custom-ai-development-planning-guide"
          },
          {
            "label": "AI Automation Implementation Guide",
            "href": "/resources/guides/ai-automation-implementation-guide-uk-businesses"
          },
          {
            "label": "How to Build a RAG Application",
            "href": "/resources/guides/how-to-build-a-rag-application"
          }
        ]
      },
      {
        "label": "Case study",
        "links": [
          {
            "label": "RAG Knowledge Assistant for Internal Policies and Procedures",
            "href": "/resources/case-studies/rag-internal-knowledge-assistant"
          }
        ]
      },
      {
        "label": "Explainer",
        "links": [
          {
            "label": "What AI consulting involves",
            "href": "/services/ai-services/ai-consulting-strategy#overview-heading"
          }
        ]
      },
      {
        "label": "Free tools",
        "links": [
          {
            "label": "AI Readiness Assessment",
            "href": "/resources/free-tools/ai-readiness-assessment"
          },
          {
            "label": "AI ROI Calculator",
            "href": "/resources/free-tools/ai-roi-calculator"
          }
        ]
      },
      {
        "label": "Free templates",
        "links": [
          {
            "label": "AI Project Requirements Template",
            "href": "/resources/templates/ai-project-requirements-template"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "AI consultancy and strategy",
            "href": "/services/ai-services/ai-consulting-strategy"
          },
          {
            "label": "AI development services",
            "href": "/services/ai-services"
          }
        ]
      }
    ],
    "references": "**References:** [ICO: Guidance on AI and data protection](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/) · [ICO: Data protection impact assessments](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/) · [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)",
    "footnotes": [],
    "cta": {
      "text": "Not sure where AI fits in your business? Talk to us about an AI readiness review",
      "href": "/contact"
    }
  },
  /*
   * Written 3 Dec 2026 (owner brief: custom-software-vs-off-the-shelf-content-report/).
   * Text lives in ./custom-software-vs-off-the-shelf.ts because of its length.
   */
  "custom-software-vs-off-the-shelf-software": CUSTOM_VS_OFF_THE_SHELF_ARTICLE,
  "ai-governance-framework-for-businesses": AI_GOVERNANCE_FRAMEWORK_ARTICLE,
  "ai-integration-planning-guide": AI_INTEGRATION_PLANNING_ARTICLE,
  "custom-ai-development-planning-guide": CUSTOM_AI_DEVELOPMENT_PLANNING_ARTICLE,
  "ai-automation-implementation-guide-uk-businesses": AI_AUTOMATION_IMPLEMENTATION_ARTICLE,
  "enterprise-rag-implementation-guide": ENTERPRISE_RAG_IMPLEMENTATION_ARTICLE,
  "ai-agent-development-guide": AI_AGENT_DEVELOPMENT_ARTICLE,
};

/**
 * True when a guide's text is written: an intro and every section filled in.
 * Incomplete guides may be listed (status "published") but are noindex, left out of
 * the sitemap and given no Article schema.
 */
export function isGuideArticleComplete(slug: string): boolean {
  const a = GUIDE_ARTICLES[slug];
  return Boolean(a && a.intro.trim() && a.sections.every((s) => s.md.trim()));
}
