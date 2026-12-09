/*
 * Full text of the published case study pages (Case Studies Library SEO pack, section 12).
 * Body text is a small Markdown subset rendered by app/Components/LibraryMarkdown.jsx:
 * paragraphs, "- " and "1. " lists, pipe tables, **bold**, `code` and [links](/path).
 * Links to case studies that are not published yet render as plain text.
 */

export type Article = {
  /** Last breadcrumb item. */
  crumb: string;
  industryLabel: string;
  /** Classification banner text (after the bold label). */
  banner: string;
  title: string;
  intro: string;
  sections: { title: string; md: string }[];
  related: { label: string; links: { label: string; href: string }[] }[];
  cta: { text: string; href: string };
};

export const ARTICLES: Record<string, Article> = {
  "rag-internal-knowledge-assistant": {
    "crumb": "RAG Knowledge Assistant",
    "industryLabel": "Professional services (applies widely)",
    "banner": "This page describes how ClickMasters would approach this type of project. It is not a completed client engagement, and no results are claimed.",
    "title": "RAG Knowledge Assistant for Internal Policies and Procedures",
    "intro": "Staff in a growing organisation spend a surprising amount of time looking for answers that already exist: how many days of compassionate leave are allowed, which form a new supplier needs, what the expenses limit is for client entertainment. The answers are in policies, handbooks and procedure documents, but those are spread across file shares and intranet pages, and keyword search rarely finds the right paragraph.\n\nThis scenario explains how a retrieval-augmented generation (RAG) knowledge base could give staff accurate, cited answers from those documents, and what has to be true for it to be trusted.",
    "sections": [
      {
        "title": "The situation",
        "md": "Consider a professional services firm of a few hundred people with:\n\n- HR, finance, IT and compliance policies held as Word documents and PDFs on a shared drive and an intranet;\n- several versions of some documents, with no reliable way to tell which is current;\n- some documents (for example, disciplinary procedures for managers, or partner remuneration policies) that only certain groups should see;\n- HR and IT teams answering the same questions by email many times a week.\n\nAn off-the-shelf chatbot connected to \"all documents\" would be risky here: it could answer from an out-of-date policy, or quote a document the person asking is not allowed to see."
      },
      {
        "title": "Objectives and requirements",
        "md": "- Answer common policy questions in plain English, with a link to the exact source section.\n- Never use documents the user is not permitted to open.\n- Prefer current, approved versions; say clearly when no answer can be found.\n- Work inside the tools staff already use (single sign-on, and a chat interface on the intranet).\n- Give HR, IT and compliance owners a way to see which questions go unanswered, so they can improve the documents."
      },
      {
        "title": "Proposed solution",
        "md": "A RAG system has two pipelines that share an index.\n\n**1. Ingestion pipeline.** Documents are collected from the approved locations only. Each one is parsed (including headings and tables), split into sections that keep their heading context, and labelled with metadata: document owner, version, effective date and, critically, the access groups that may read it. Each section is converted into an embedding (a numerical representation of its meaning) and stored with its metadata. Superseded versions are excluded at this stage rather than relying on the model to spot them.\n\n**2. Question pipeline.** When someone asks a question, the system identifies the user through single sign-on, then searches only the sections their groups can access. It combines semantic search with keyword search (hybrid retrieval), re-ranks the best candidates, and passes a small number of passages to a language model with instructions to answer only from them and to cite each source. If the retrieved passages do not contain the answer, the assistant says so and suggests who to contact."
      },
      {
        "title": "Technical architecture",
        "md": "| Layer | Approach in this scenario | Why |\n|---|---|---|\n| Identity | Single sign-on; group membership read from the directory | Permissions must match the user's real access |\n| Ingestion | Scheduled sync from approved sources, parsing, heading-aware chunking | Keeps the index current without manual uploads |\n| Storage | PostgreSQL with a vector extension, holding text, embeddings and access metadata | One database for content and permissions; simpler to operate than a separate vector store at this scale |\n| Retrieval | Hybrid search filtered by access groups, then re-ranking | Catches exact policy terms and paraphrased questions |\n| Generation | A hosted LLM API with instructions to cite sources and refuse when evidence is missing | Answers stay grounded; data terms of the provider reviewed |\n| Interface | Chat panel on the intranet with clickable citations | Staff check the source in one click |\n| Analytics | Logged questions, retrieved sources, feedback ratings | Shows gaps in documentation and answer quality |"
      },
      {
        "title": "Technology choices",
        "md": "Python is a natural fit for the ingestion and retrieval services, with a web interface built in React. Embedding and language models are selected per project, considering quality, cost, latency and where data is processed. Frameworks such as LangChain or LlamaIndex can speed up early work, although a small amount of direct code is often easier to maintain. The specific stack is agreed after assessing the client's environment and data-handling requirements."
      },
      {
        "title": "Implementation approach",
        "md": "1. **Discovery:** list the document sources, owners and access rules; gather 50–100 real questions from HR and IT inboxes to use as an evaluation set.\n2. **Content clean-up:** remove duplicates and mark superseded versions. This step usually improves answers more than any model choice.\n3. **Prototype:** index one department's documents and test against the question set.\n4. **Permissions and security review:** prove with test accounts that restricted content never appears in answers.\n5. **Pilot:** release to a small group, collect feedback ratings and review unanswered questions weekly.\n6. **Rollout:** add departments one at a time, each with a named document owner."
      },
      {
        "title": "Key challenges and decisions",
        "md": "- **Permissions at retrieval time, not answer time.** Filtering after the model has seen restricted text is too late. Access filters are applied in the search query itself.\n- **Chunking.** Splitting documents purely by length breaks policies mid-rule. Heading-aware chunks with the section title attached produce far more useful citations.\n- **\"I don't know\" is a feature.** The assistant is evaluated as much on refusing correctly as on answering correctly.\n- **Fine-tuning is not needed here.** The problem is access to current knowledge, which retrieval solves; fine-tuning would bake in policies that change. See [prompt engineering vs RAG vs fine-tuning](/services/llm-development-fine-tuning#compare-heading)."
      },
      {
        "title": "Security, privacy and reliability",
        "md": "- Data processing terms of the model provider are reviewed, and personal data in documents is minimised.\n- Logs of questions are retained for a defined period and access to them is restricted.\n- Answers include a reminder that the cited policy is the authority, not the assistant.\n- Monitoring covers retrieval failures, response time and cost per question.\n- An evaluation run against the question set is repeated whenever prompts, models or chunking change, so quality does not silently regress."
      },
      {
        "title": "Expected benefits (not measured results)",
        "md": "If implemented well, staff should find answers faster and with a source they can check, HR and IT should receive fewer repetitive questions, and document owners gain a clear view of which policies are confusing or missing. Actual impact depends on document quality, adoption and the questions people ask, and should be measured during the pilot against a baseline."
      },
      {
        "title": "Practical considerations",
        "md": "- Start with the department that receives the most repetitive questions and has the cleanest documents.\n- Name an owner for each document set; the assistant is only as current as its sources.\n- Budget for ongoing evaluation and content maintenance, not just the build."
      }
    ],
    "related": [
      {
        "label": "Related case studies",
        "links": [
          {
            "label": "AI Customer Service Chatbot with Human Hand-off",
            "href": "/resources/case-studies/ai-customer-service-chatbot"
          },
          {
            "label": "Document Management System with Search and Retention",
            "href": "/resources/case-studies/document-management-system"
          },
          {
            "label": "Generative AI for Drafting Bid and Proposal Documents",
            "href": "/resources/case-studies/generative-ai-proposal-writing"
          }
        ]
      },
      {
        "label": "Guides",
        "links": [
          {
            "label": "How a RAG system works",
            "href": "/services/rag-development#how-heading"
          },
          {
            "label": "RAG vs fine-tuning vs a standard LLM integration",
            "href": "/services/rag-development#compare-heading"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "RAG development",
            "href": "/services/rag-development"
          },
          {
            "label": "hire AI developers",
            "href": "/hire/ai-developers"
          },
          {
            "label": "Python and AI development",
            "href": "/technologies/python-ai"
          }
        ]
      }
    ],
    "cta": {
      "text": "Planning an internal knowledge assistant? Discuss your documents and access rules with us",
      "href": "/contact"
    }
  },
  "replace-spreadsheets-with-software": {
    "crumb": "Replacing Spreadsheets",
    "industryLabel": "Any",
    "banner": "This page describes how ClickMasters would approach this type of project. It is not a completed client engagement, and no results are claimed.",
    "title": "Replacing Spreadsheets with a Custom Web Application",
    "intro": "Spreadsheets are one of the best tools a business ever adopts, until they become the system the business runs on. This scenario walks through how a company could move a set of critical, shared spreadsheets into a web application without disrupting daily work, and how to tell whether that move is worth making at all.",
    "sections": [
      {
        "title": "The situation",
        "md": "Imagine a distribution business of around 60 people. Orders, customer pricing, delivery schedules and stock adjustments live in a handful of Excel workbooks on a shared drive:\n\n- several people edit the same files, so changes are overwritten or saved as \"final_v3_JS.xlsx\";\n- formulas have been extended by different people over years, and nobody is sure which ones are still correct;\n- managers rebuild the same weekly report by hand from three workbooks;\n- there is no record of who changed a price, or when;\n- new staff take weeks to learn which tab to trust.\n\nNone of this is unusual. It is often a sign that the business has grown, not that anyone did anything wrong."
      },
      {
        "title": "Is a custom application the right answer?",
        "md": "Before building anything, the options are compared:\n\n| Option | Suits this business if… |\n|---|---|\n| Tidy up the spreadsheets and add controls | Only one or two people edit them and processes rarely change |\n| Move to an off-the-shelf system (e.g. an ERP, inventory or CRM product) | The processes are close to standard and the product fits without heavy customisation |\n| Build a custom web application | The workflow is specific to how the business competes, integrates several data sets, or off-the-shelf products need so much customisation they become custom anyway |\n\nIn this scenario, pricing rules are unusual (customer-specific agreements with volume bands), and the delivery scheduling logic is part of how the company wins work, so a focused custom application is justified. For many businesses, an off-the-shelf product is the better first step; see [custom vs off-the-shelf software](/services/custom-software-development#compare-heading)."
      },
      {
        "title": "Objectives",
        "md": "- One source of truth for customers, prices, orders and deliveries.\n- Rules that currently live in formulas made explicit, tested and visible.\n- Role-based access: sales can quote, managers can approve price changes, warehouse staff see what they need.\n- A full history of changes.\n- Reports generated automatically rather than rebuilt weekly.\n- A migration that does not stop the business."
      },
      {
        "title": "Proposed solution",
        "md": "**Start with the data, not the screens.** The first deliverable is a data model: the real entities hiding in the workbooks (customers, price agreements, products, orders, deliveries) and the relationships between them. Many spreadsheet problems are actually data-model problems, such as the same customer appearing under three spellings.\n\n**Turn formulas into rules.** Each important formula is documented with the person who relies on it, rewritten as tested business logic, and checked against historical spreadsheet results. Where two versions of a formula disagree, the business decides which is right before it is coded.\n\n**Build the smallest useful application first.** The first release covers customers, products and pricing, which every other process depends on, then orders, then delivery scheduling, then reporting."
      },
      {
        "title": "Technical architecture",
        "md": "- **Database:** PostgreSQL, chosen because the data is relational and integrity matters (constraints stop an order existing without a customer).\n- **Backend:** a Node.js or Laravel API holding business rules, permissions and an audit log of every change.\n- **Frontend:** a React web application with fast, keyboard-friendly tables, because staff are used to the speed of spreadsheets and will reject anything slower.\n- **Import/export:** CSV and Excel export remain available, so people can still analyse data in a spreadsheet; it just stops being the master copy.\n- **Hosting:** a managed cloud environment with automated backups.\n\nSee [database design and development](/services/database-design) for more on data modelling."
      },
      {
        "title": "Migration approach",
        "md": "1. **Profile the data:** find duplicates, blanks, inconsistent formats and orphaned rows.\n2. **Clean with the business:** agree merges and corrections; keep a record of decisions.\n3. **Scripted, repeatable imports:** run the migration many times in a test environment until it is clean.\n4. **Parallel running:** for a short agreed period, key figures are compared between the spreadsheet and the application.\n5. **Cut-over per module:** once pricing is trusted, the pricing workbook becomes read-only, then archived."
      },
      {
        "title": "Key challenges and decisions",
        "md": "- **Speed of data entry.** Grid-style editing, keyboard shortcuts and bulk actions are built in deliberately.\n- **Hidden processes.** Some workarounds only exist in one person's habits. Short observation sessions uncover them before they become missed requirements.\n- **Flexibility versus control.** Spreadsheets let anyone change anything. The application asks which changes should need approval and which should not, so it does not become a bottleneck.\n- **Scope creep.** Every workbook seems to need migrating. A prioritised list, agreed up front, keeps the first release small."
      },
      {
        "title": "Security, scalability and maintainability",
        "md": "Role-based permissions are enforced on the server; every change is logged with user and time; backups and restore tests are scheduled; and the codebase is documented and tested so it can be maintained by another team if needed. The application is sized for the business's growth, not for hypothetical scale."
      },
      {
        "title": "Expected benefits (not measured results)",
        "md": "The business could expect fewer conflicting versions, a clear audit trail, faster onboarding and reports that no longer need manual assembly. Actual time savings depend on how much manual work the spreadsheets currently involve, and should be measured before and after each module goes live."
      },
      {
        "title": "Practical considerations",
        "md": "- Involve the heaviest spreadsheet users early; they know where the edge cases are.\n- Keep exports so people can still analyse data their own way.\n- Retire spreadsheets formally (read-only, then archived) so two systems do not drift apart."
      }
    ],
    "related": [
      {
        "label": "Related case studies",
        "links": [
          {
            "label": "Migrating a Microsoft Access Database to a Web Application",
            "href": "/resources/case-studies/access-database-to-web-app"
          },
          {
            "label": "Job Management System for a Trades Business",
            "href": "/resources/case-studies/job-management-system"
          },
          {
            "label": "Digitising Paper Forms into Online Workflows",
            "href": "/resources/case-studies/digitise-paper-forms"
          }
        ]
      },
      {
        "label": "Guides",
        "links": [
          {
            "label": "Custom software vs off-the-shelf software",
            "href": "/services/custom-software-development#compare-heading"
          },
          {
            "label": "What custom software costs",
            "href": "/services/custom-software-development#cost-heading"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "custom software development",
            "href": "/services/custom-software-development"
          },
          {
            "label": "web application development",
            "href": "/services/web-application-development"
          },
          {
            "label": "database design",
            "href": "/services/database-design"
          }
        ]
      }
    ],
    "cta": {
      "text": "Running your business on spreadsheets? Talk to us about whether an application makes sense",
      "href": "/contact"
    }
  },
  "customer-portal-development": {
    "crumb": "Customer Portal",
    "industryLabel": "B2B / distribution",
    "banner": "This page describes how ClickMasters would approach this type of project. It is not a completed client engagement, and no results are claimed.",
    "title": "Customer Self-Service Portal for a B2B Supplier",
    "intro": "Business customers increasingly expect to check orders, download invoices and reorder without phoning an account manager. This scenario explains how a B2B supplier could build a customer portal on top of its existing ERP and CRM, and the design decisions that make portals genuinely used rather than ignored.",
    "sections": [
      {
        "title": "The situation",
        "md": "A supplier of industrial consumables sells to a few thousand trade accounts. Its ERP holds orders, stock, prices and invoices; its CRM holds contacts and support cases. Customers currently:\n\n- phone or email to ask \"where is my order?\";\n- request copies of invoices and delivery notes;\n- ask for safety data sheets and certificates for products they have bought;\n- send reorders by email, which staff re-key into the ERP.\n\nEach request is small, but together they occupy the customer service team and delay answers at busy times."
      },
      {
        "title": "Objectives and requirements",
        "md": "- Customers can see orders, deliveries, invoices and statements for their own account only.\n- Customer-specific prices are shown correctly; nothing is quoted that the ERP would not honour.\n- Reordering from order history and quick ordering by product code.\n- Product documents (data sheets, certificates) available where they apply.\n- Multiple users per customer company, with the customer's own admin controlling who can order and who can only view.\n- Support requests raised from the portal arrive in the CRM with the context attached.\n- The ERP remains the system of record."
      },
      {
        "title": "Proposed solution",
        "md": "The portal is a web application that **reads from and writes to the existing systems through an integration layer**, rather than holding its own copy of everything.\n\n- **Account structure:** customer company → users → roles (admin, buyer, viewer), linked to the ERP account number.\n- **Order and invoice views:** pulled from the ERP, cached briefly for speed, always showing when data was last updated.\n- **Ordering:** a basket validated against live prices and stock through the ERP API before submission; orders are created in the ERP, not in the portal.\n- **Documents:** invoices and delivery notes generated by the ERP; product documents served from controlled storage.\n- **Support:** a simple form that creates a CRM case, including the order number when raised from an order page."
      },
      {
        "title": "Technical architecture",
        "md": "| Component | Approach |\n|---|---|\n| Frontend | Next.js with React, server-rendered account pages for fast first load; responsive for site and warehouse use on phones |\n| Backend API | Node.js service enforcing account scoping on every request |\n| Integration layer | Connectors to the ERP and CRM APIs, with a queue for order submission so a slow ERP does not lose orders |\n| Data | PostgreSQL for portal users, roles, sessions and cached views; ERP remains authoritative |\n| Identity | Email and password with multi-factor authentication, plus single sign-on for larger customers where needed |\n| Hosting | Managed cloud environment with monitoring and alerting on integration failures |\n\nRelated: [hire React developers](/hire/react-developers) · [ERP and CRM development](/services/erp-crm-development)"
      },
      {
        "title": "Implementation approach",
        "md": "1. **Discovery with customer service:** rank requests by volume to decide what the first release covers.\n2. **Integration spike:** confirm the ERP's API can provide prices, stock, orders and documents reliably and quickly; this is the biggest technical risk.\n3. **Release 1:** sign-in, account users, order tracking, invoices and statements.\n4. **Release 2:** reordering and quick order.\n5. **Release 3:** product documents and support requests.\n6. **Pilot:** a group of willing customers uses each release before general rollout."
      },
      {
        "title": "Key challenges and decisions",
        "md": "- **Account scoping is the critical security control.** Every query is filtered by the customer account on the server; tests specifically try to access another customer's data.\n- **Real-time or cached?** Order status can be cached for minutes; prices and stock are checked live at checkout.\n- **ERP limitations.** Older ERPs may not offer suitable APIs. Options include vendor connectors, a database-level integration with read replicas, or file-based exchange, each with different reliability trade-offs.\n- **Adoption.** Portals fail when customers are not told about them or when they are slower than phoning. Account managers introduce the portal, and customer service links to it in every response."
      },
      {
        "title": "Security, performance and accessibility",
        "md": "Multi-factor authentication, server-side authorisation on every request, rate limiting on sign-in, encrypted connections and logging of sensitive actions (for example, user invitations). Pages are designed to load quickly on mobile networks and follow accessibility guidance, because trade customers often use the portal on site."
      },
      {
        "title": "Expected benefits (not measured results)",
        "md": "Customers could get answers without waiting, and customer service could spend more time on issues that need a person. The scale of any reduction in calls and emails depends on adoption and should be tracked from launch against the current request volumes."
      },
      {
        "title": "Practical considerations",
        "md": "- Start with the highest-volume request, usually order tracking or invoice copies.\n- Show \"last updated\" times on anything cached to build trust.\n- Agree who at the customer manages their users; it is rarely the supplier's job."
      }
    ],
    "related": [
      {
        "label": "Related case studies",
        "links": [
          {
            "label": "API-First B2B Platform for Partner Integrations",
            "href": "/resources/case-studies/api-first-platform"
          },
          {
            "label": "Integrating Finance, CRM and Warehouse Systems",
            "href": "/resources/case-studies/enterprise-system-integration"
          },
          {
            "label": "Integrating an ERP with an E-commerce Store",
            "href": "/resources/case-studies/erp-ecommerce-integration"
          }
        ]
      },
      {
        "label": "Guides",
        "links": [
          {
            "label": "Why businesses choose React",
            "href": "/technologies/react#why-react-heading"
          },
          {
            "label": "Next.js and SEO",
            "href": "/technologies/nextjs#seo-heading"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "web application development",
            "href": "/services/web-application-development"
          },
          {
            "label": "ERP and CRM development",
            "href": "/services/erp-crm-development"
          }
        ]
      }
    ],
    "cta": {
      "text": "Considering a customer portal? Discuss your ERP and customer needs with us",
      "href": "/contact"
    }
  },
  "offline-inspection-app": {
    "crumb": "Offline Inspection App",
    "industryLabel": "Facilities, housing, construction",
    "banner": "This page describes how ClickMasters would approach this type of project. It is not a completed client engagement, and no results are claimed.",
    "title": "Offline-First Field Inspection App",
    "intro": "Inspections happen in basements, plant rooms, rural sites and new-build shells, exactly the places where mobile signal disappears. This scenario shows how a field inspection app could be designed to work fully offline, sync reliably when signal returns, and produce evidence that stands up to scrutiny.",
    "sections": [
      {
        "title": "The situation",
        "md": "A property maintenance company carries out safety and condition inspections across hundreds of buildings. Today inspectors:\n\n- fill in paper or PDF checklists, then type them up later;\n- take photos on their own phones and email them to the office;\n- lose time when forms are incomplete and they have to revisit a site;\n- cannot see the previous inspection's findings while on site.\n\nThe office then compiles reports manually and chases actions by email."
      },
      {
        "title": "Objectives and requirements",
        "md": "- Inspectors complete checklists, take photos, add notes and capture signatures **with no signal**.\n- Previous findings and outstanding actions are visible on site, also offline.\n- Each record is time-stamped and attributed to an inspector; photos are tied to the checklist item they evidence.\n- Checklists can be changed by the office without releasing a new app version.\n- Data syncs automatically and safely when a connection returns; nothing is lost if the app closes or the battery runs out.\n- Works on company-issued Android and iOS phones and tablets."
      },
      {
        "title": "Proposed solution",
        "md": "An **offline-first** Flutter app where the device's local database, not the server, is the primary source of data while the inspector works.\n\n- **Before going out:** the app downloads the day's assigned sites, the checklist templates, previous findings and open actions.\n- **On site:** every answer, photo and signature is written immediately to an encrypted local database. The interface never waits for the network.\n- **Sync:** a background process sends changes to the server whenever a connection is available, in small, resumable batches. Photos upload separately, with retries.\n- **In the office:** a web dashboard shows completed inspections, generates reports and assigns follow-up actions."
      },
      {
        "title": "Technical architecture",
        "md": "| Layer | Approach | Reasoning |\n|---|---|---|\n| App | Flutter for Android and iOS from one codebase | Same features on both platforms; good support for camera, signatures and local storage |\n| Local data | SQLite through a type-safe library such as drift, with encryption | Structured, queryable data that survives restarts |\n| Sync | Outbox pattern: each change is queued locally with a unique ID and sent idempotently | Repeated sends never create duplicates |\n| Media | Photos compressed on device, uploaded to object storage with resumable uploads | Large files do not block form data |\n| Checklists | Templates defined as versioned JSON from the server | The office changes questions without an app release |\n| Backend | Node.js API with PostgreSQL | Validates, stores and reconciles submissions |\n| Office app | React web dashboard | Reporting, scheduling and actions |\n\nRelated: [hire Flutter developers](/hire/flutter-developers) · [Flutter app development](/technologies/flutter)"
      },
      {
        "title": "Handling conflicts",
        "md": "Offline apps must decide what happens when the same data changes in two places. In this scenario:\n\n- **Inspection records** are owned by one inspector, so conflicts are rare; the server accepts their version.\n- **Shared items** such as an action's status may change in the office while an inspector is offline. The server keeps both changes, applies a clear rule (for example, \"closed in the office wins over updated on site\") and flags the conflict for review rather than silently discarding data.\n- **Checklist versions** are recorded with each inspection, so an old form submitted after a template change is still interpreted correctly."
      },
      {
        "title": "Implementation approach",
        "md": "1. **Ride-along sessions** with inspectors to see real conditions, gloves and lighting included.\n2. **Prototype the hardest flow** (a long checklist with photos, offline) on target devices.\n3. **Build sync early** and test it brutally: aeroplane mode mid-upload, app killed, low storage, clock changes.\n4. **Pilot** with a small team on real sites before wider rollout.\n5. **Device management:** distribute through the client's mobile device management (MDM) or the app stores' business distribution options."
      },
      {
        "title": "Key challenges and decisions",
        "md": "- **Evidence integrity:** timestamps come from the device but are cross-checked with server receipt time; photos keep metadata and cannot be edited in the app.\n- **Storage limits:** compressed photos and automatic clean-up of synced media prevent devices filling up.\n- **Usability in the field:** large touch targets, high-contrast mode, minimal typing and quick photo capture.\n- **Battery:** location is captured once per inspection, not tracked continuously."
      },
      {
        "title": "Security and data protection",
        "md": "Local data is encrypted; sign-in uses the company's identity provider; tokens are kept in secure storage; lost devices can be wiped through MDM. Photos may capture residents or personal information, so retention rules and access controls are agreed under UK data protection requirements for the client."
      },
      {
        "title": "Testing and release",
        "md": "Unit tests cover sync logic and checklist rules; widget tests cover forms; integration tests run full offline-to-online journeys on real devices. Releases go through internal testing tracks and TestFlight before reaching inspectors."
      },
      {
        "title": "Expected benefits (not measured results)",
        "md": "The company could expect complete records on the first visit, reports available as soon as inspections sync, and fewer re-typing errors. The real effect should be measured during the pilot, for example by comparing report turnaround and revisit rates with the paper process."
      }
    ],
    "related": [
      {
        "label": "Related case studies",
        "links": [
          {
            "label": "Flutter Delivery Driver App with Proof of Delivery",
            "href": "/resources/case-studies/delivery-driver-app"
          },
          {
            "label": "Field Service Management Software for a Maintenance Company",
            "href": "/resources/case-studies/field-service-management-software"
          },
          {
            "label": "Digitising Paper Forms into Online Workflows",
            "href": "/resources/case-studies/digitise-paper-forms"
          }
        ]
      },
      {
        "label": "Guides",
        "links": [
          {
            "label": "Native vs cross-platform app development",
            "href": "/services/mobile-app-development#native-heading"
          },
          {
            "label": "Flutter vs React Native vs native",
            "href": "/technologies/flutter#comparison-heading"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "mobile app development",
            "href": "/services/mobile-app-development"
          },
          {
            "label": "hire Flutter developers",
            "href": "/hire/flutter-developers"
          }
        ]
      }
    ],
    "cta": {
      "text": "Need an app that works where signal does not? Tell us about your field teams",
      "href": "/contact"
    }
  },
  "multi-tenant-saas-architecture": {
    "crumb": "Multi-Tenant SaaS Architecture",
    "industryLabel": "SaaS",
    "banner": "This page describes how ClickMasters would approach this type of project. It is not a completed client engagement, and no results are claimed.",
    "title": "Multi-Tenant SaaS Architecture",
    "intro": "Almost every SaaS product serves many customers from one platform. How you separate those customers, their data, configuration and load, is one of the earliest architectural decisions and one of the hardest to change later. This worked example follows a B2B SaaS product through those decisions.",
    "sections": [
      {
        "title": "The situation",
        "md": "A start-up has validated a scheduling and compliance product for care providers with a handful of pilot customers. The MVP stores everything in one database with a `company_id` column on most tables. Growth is expected to bring:\n\n- hundreds of small customers and a few large ones;\n- larger customers asking whether their data is \"kept separate\", and for single sign-on;\n- per-customer settings, branding and feature differences by plan;\n- occasional heavy reporting jobs that slow everyone down."
      },
      {
        "title": "Objectives",
        "md": "- Guarantee that one tenant can never read or change another tenant's data, even if application code has a bug.\n- Support different plans and per-tenant configuration without forking the codebase.\n- Keep operations simple enough for a small team.\n- Leave a path for a large customer that needs stronger isolation.\n- Stop one tenant's heavy usage from degrading the service for others."
      },
      {
        "title": "Choosing a tenancy model",
        "md": "| Model | How it works | Strengths | Weaknesses |\n|---|---|---|---|\n| Shared database, shared schema | All tenants in the same tables, separated by a tenant ID | Cheapest and simplest to operate; easy cross-tenant analytics | Isolation depends on every query being correct, unless enforced by the database |\n| Shared database, schema per tenant | One schema per tenant in one database | Clearer separation; per-tenant backup possible | Migrations across hundreds of schemas become slow and fragile |\n| Database per tenant | Each tenant has its own database | Strongest isolation; per-tenant restore and data residency | Highest cost and operational overhead; harder analytics |\n\n**Decision in this scenario:** a **shared schema with database-enforced row-level security** for most tenants, with a **\"dedicated database\" option** for large customers who need it, using the same codebase. This balances cost, simplicity and isolation."
      },
      {
        "title": "Proposed architecture",
        "md": "- **Tenant resolution:** every request identifies its tenant from the authenticated user's organisation (not from a URL parameter the user could change).\n- **Database isolation:** PostgreSQL row-level security (RLS) policies ensure queries only ever return rows for the current tenant. The application sets the tenant context per transaction; even a forgotten `WHERE` clause cannot leak data.\n- **Per-tenant configuration:** a settings table and feature flags determine plan features, limits and branding.\n- **Identity:** organisations, users and roles within each organisation; SAML or OpenID Connect single sign-on for enterprise tenants.\n- **Billing:** a billing provider manages plans, trials and invoices; webhooks update entitlements idempotently. See [subscription billing for a SaaS platform](/resources/case-studies/saas-subscription-billing).\n- **Background work:** reports and imports run on queues with per-tenant concurrency limits, so one tenant's large export cannot exhaust workers.\n- **Rate limiting:** per-tenant API limits protect shared capacity.\n- **Observability:** logs and metrics tagged with tenant ID, so support can see one customer's experience."
      },
      {
        "title": "Technology choices",
        "md": "PostgreSQL (row-level security), a Node.js API with TypeScript, Redis for queues and rate limits, a Next.js frontend, and a managed cloud platform with infrastructure as code. These are sensible defaults for this scenario rather than requirements; the right choice depends on the existing MVP and the team. Related: [database design and development](/services/database-design)."
      },
      {
        "title": "Migrating the MVP",
        "md": "1. Add a tenant ID to every tenant-owned table that lacks one; backfill and make it non-nullable.\n2. Introduce RLS policies table by table, behind tests that try to read across tenants.\n3. Move tenant resolution into a single middleware.\n4. Add per-tenant limits to background jobs.\n5. Build the dedicated-database option only when a customer actually needs it, but keep code free of assumptions that would block it."
      },
      {
        "title": "Key challenges and decisions",
        "md": "- **Testing isolation.** Automated tests create two tenants and attempt every read and write across them. These tests are treated as release blockers.\n- **Admin and support access.** Staff sometimes need to see a tenant's data. This uses an audited, time-limited \"support access\" mode rather than bypassing RLS globally.\n- **Migrations at scale.** Schema changes are backwards-compatible and deployed in stages so large tables are not locked.\n- **Cross-tenant analytics.** Product analytics run on a separate, anonymised data store rather than querying production across tenants.\n- **Noisy neighbours.** Limits are set by plan and monitored; large tenants can be moved to dedicated resources."
      },
      {
        "title": "Security and compliance considerations",
        "md": "Encryption in transit and at rest, least-privilege database roles, audit logs of administrative actions, per-tenant data export and deletion to support data subject requests, and documented data processing terms for customers. Specific certifications or regulatory obligations depend on the customers served and are assessed separately."
      },
      {
        "title": "Expected benefits (not measured results)",
        "md": "The product gains a defensible answer to \"is our data separate?\", the ability to onboard enterprise customers, and protection against one tenant's load affecting others, without the cost of a database per customer. Operational impact should be monitored as tenants grow."
      }
    ],
    "related": [
      {
        "label": "Related case studies",
        "links": [
          {
            "label": "Taking a SaaS Platform from MVP to Scale",
            "href": "/resources/case-studies/saas-platform-development"
          },
          {
            "label": "Subscription Billing for a SaaS Platform",
            "href": "/resources/case-studies/saas-subscription-billing"
          },
          {
            "label": "Designing Role-Based Access Control for a Business Application",
            "href": "/resources/case-studies/role-based-access-control"
          }
        ]
      },
      {
        "label": "Guides",
        "links": [
          {
            "label": "Dedicated developer, team or project-based delivery?",
            "href": "/hire#models-heading"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "MVP and SaaS development",
            "href": "/services/mvp-saas-development"
          },
          {
            "label": "enterprise SaaS",
            "href": "/industries/enterprise-saas"
          },
          {
            "label": "hire Node.js developers",
            "href": "/hire/nodejs-developers"
          }
        ]
      }
    ],
    "cta": {
      "text": "Planning or scaling a SaaS platform? Talk to us about your architecture",
      "href": "/contact"
    }
  },
  "clinic-management-software": {
    "crumb": "Clinic Management Software",
    "industryLabel": "Healthcare (private practice)",
    "banner": "This page describes how ClickMasters would approach this type of project. It is not a completed client engagement, and no results are claimed. It is not legal or clinical advice.",
    "title": "Clinic Management Software for a Private Practice",
    "intro": "Private clinics juggle bookings, clinical notes, consent, invoicing and patient communication, usually across several tools that do not talk to each other. This scenario explores how clinic management software could bring those together for a multi-practitioner private practice, and why many clinics should start by evaluating existing products before commissioning their own.",
    "sections": [
      {
        "title": "The situation",
        "md": "A private physiotherapy and sports medicine clinic with several practitioners across two sites uses:\n\n- an online booking tool that does not know about practitioner specialisms or room availability;\n- clinical notes in a separate system, plus paper consent forms;\n- invoices raised in accounting software, with insurer billing handled manually;\n- appointment reminders sent by hand when staff have time.\n\nInformation is entered more than once, and nobody has a single view of a patient's journey."
      },
      {
        "title": "Build or buy?",
        "md": "There are established clinic management products in the UK market, and for many practices they are the right answer. A custom system makes sense only when the clinic's model differs significantly, for example combining clinical treatment with memberships and classes, specialist outcome measures, or integration with a wider group's systems. In this scenario, the clinic's combination of treatment, rehabilitation programmes and corporate contracts is the reason to consider custom software. The first step would be a short assessment comparing the shortlisted products against the requirements below."
      },
      {
        "title": "Objectives and requirements",
        "md": "- Online booking that respects practitioner skills, room and equipment availability, and appointment types.\n- A patient record holding demographics, consent, clinical notes, outcome measures and documents.\n- Structured clinical note templates per treatment type, with the ability to amend but never silently overwrite.\n- Invoicing for self-pay patients, insurers and corporate contracts.\n- Automated reminders by email and SMS, with patient preferences respected.\n- Role-based access: reception sees bookings and contact details, not clinical notes.\n- An audit trail of who viewed or changed patient information."
      },
      {
        "title": "Proposed solution",
        "md": "| Module | What it does |\n|---|---|\n| Scheduling | Practitioner calendars, rooms and equipment, appointment rules, online booking widget |\n| Patient record | Demographics, consent records, clinical notes with versioning, outcome measures, attachments |\n| Billing | Invoices by payer type, payment links, insurer authorisation tracking, export to accounting software |\n| Communications | Reminders, follow-ups and secure document requests, using templates and patient preferences |\n| Reporting | Utilisation, waiting times and outstanding invoices |"
      },
      {
        "title": "Technical architecture",
        "md": "- **Frontend:** a Next.js web application for staff, plus a patient-facing booking and forms interface designed for mobile.\n- **Backend:** a Node.js API with TypeScript enforcing permissions and recording an audit trail on every access to clinical data.\n- **Database:** PostgreSQL with encryption at rest; clinical documents in encrypted object storage with short-lived access links.\n- **Integrations:** accounting software, SMS and email providers, and payment provider, each through server-side connectors so credentials never reach the browser.\n- **Identity:** staff single sign-on with multi-factor authentication; patients verify through email links or one-time codes.\n- **Hosting:** UK or EEA data centres chosen to meet the clinic's data residency position, with backups and tested restores.\n\nRelated: [web application development](/services/web-application-development) · [database design](/services/database-design)"
      },
      {
        "title": "Data protection and clinical safety considerations",
        "md": "Health data is special category data under UK GDPR, so the design is shaped by data protection from the start:\n\n- a Data Protection Impact Assessment (DPIA) before go-live;\n- clear roles: the clinic as controller, software suppliers as processors under written agreements;\n- least-privilege access, audit logging and retention rules for records;\n- a process for subject access requests and corrections;\n- where the clinic works with NHS services or holds NHS data, the relevant NHS requirements, such as the Data Security and Protection Toolkit, need to be considered.\n\nAny feature that influences clinical decisions (for example, automated alerts) would need clinical safety review. These points are listed so they can be scoped properly; the specific obligations depend on the clinic and should be confirmed with its data protection adviser."
      },
      {
        "title": "Implementation approach",
        "md": "1. **Assessment:** compare existing products with the requirements; proceed with a custom build only if the gap is significant.\n2. **Discovery and DPIA:** map data flows, roles and retention.\n3. **Release 1:** scheduling and online booking (lowest clinical risk, highest daily impact).\n4. **Release 2:** patient records and clinical notes, with data migration from the existing system.\n5. **Release 3:** billing and insurer workflows.\n6. **Release 4:** communications and reporting.\n7. **Training and parallel running** at one site before the second."
      },
      {
        "title": "Key challenges and decisions",
        "md": "- **Migration of clinical records** must preserve history and authorship; migrated notes are marked as imported.\n- **Note amendments** are versioned, never overwritten, so the record shows what was known when.\n- **Reception versus clinical access** is enforced by role, with audited \"break-glass\" access for exceptional situations.\n- **Patient communications** respect consent and preferences; reminders never include clinical detail."
      },
      {
        "title": "Expected benefits (not measured results)",
        "md": "The clinic could reduce duplicate data entry, give practitioners a single view of each patient and make reminders consistent. Effects on missed appointments or administration time should be measured against the clinic's current figures after each release."
      }
    ],
    "related": [
      {
        "label": "Related case studies",
        "links": [
          {
            "label": "Patient Appointment and Messaging App",
            "href": "/resources/case-studies/patient-app-development"
          },
          {
            "label": "Online Booking System for Appointment-Based Services",
            "href": "/resources/case-studies/online-booking-system"
          },
          {
            "label": "Compliance and Audit Management Software",
            "href": "/resources/case-studies/audit-management-software"
          }
        ]
      },
      {
        "label": "Guides",
        "links": [
          {
            "label": "Custom software vs off-the-shelf software",
            "href": "/services/custom-software-development#compare-heading"
          }
        ]
      },
      {
        "label": "Industry and services",
        "links": [
          {
            "label": "healthcare software development",
            "href": "/industries/healthcare"
          },
          {
            "label": "custom software development",
            "href": "/services/custom-software-development"
          }
        ]
      }
    ],
    "cta": {
      "text": "Weighing up clinic software? We can help you compare options before you build",
      "href": "/contact"
    }
  },
  "on-premise-to-aws-migration": {
    "crumb": "On-Premises to AWS Migration",
    "industryLabel": "Any",
    "banner": "This page describes how ClickMasters would approach this type of project. It is not a completed client engagement, and no results are claimed.",
    "title": "Migrating an On-Premises Application to AWS",
    "intro": "Many businesses still run important applications on servers in an office comms room or a co-located rack. Hardware ages, the person who set it up has moved on, and backups are trusted more than they are tested. This scenario walks through a staged migration of such an application to AWS, including the decision between \"lift and shift\" and re-architecting.",
    "sections": [
      {
        "title": "The situation",
        "md": "A wholesale business runs its order management web application on two ageing physical servers:\n\n- a Windows server hosting the .NET web application and scheduled jobs;\n- a SQL Server database on a second machine;\n- nightly backups to a NAS in the same building;\n- a VPN that remote staff use to reach the application;\n- no documented recovery procedure, and hardware support ending soon.\n\nThe application works and the business depends on it, so the priority is a safe move with minimal downtime, not a rewrite."
      },
      {
        "title": "Objectives",
        "md": "- Move the application and data to AWS with a short, planned cut-over window.\n- Improve resilience: backups stored off-site and tested, and recovery from an instance failure.\n- Remove the need for staff to use the VPN to reach the application, without exposing it insecurely.\n- Make infrastructure reproducible and documented.\n- Understand and control running costs from the start."
      },
      {
        "title": "Lift and shift, replatform or re-architect?",
        "md": "| Approach | What it means here | When it fits |\n|---|---|---|\n| Rehost (\"lift and shift\") | Move the servers to EC2 virtual machines largely unchanged | Fastest; least change; keeps existing licensing and quirks |\n| Replatform | Keep the application, but move the database to Amazon RDS and the app to managed hosting | Removes database administration and adds managed backups with modest change |\n| Re-architect | Redesign into cloud-native services | Only when the application needs significant change anyway |\n\n**Decision in this scenario:** **replatform.** The application runs on EC2 initially (with minimal code changes), while the database moves to Amazon RDS for SQL Server for managed backups, patching and multi-AZ resilience. Re-architecture can be considered later, once the business is safely in the cloud."
      },
      {
        "title": "Proposed architecture",
        "md": "- **Landing zone:** separate AWS accounts for production and non-production, central logging, and guardrails defined as code.\n- **Networking:** a VPC with private subnets for the application and database; only a load balancer is public.\n- **Access:** staff reach the application over HTTPS through the load balancer, with single sign-on and multi-factor authentication replacing the VPN for this application.\n- **Compute:** the web application on EC2 in an Auto Scaling group across two Availability Zones; scheduled jobs on a separate instance or converted to scheduled tasks.\n- **Database:** RDS for SQL Server, Multi-AZ, automated backups and point-in-time recovery.\n- **Storage:** file uploads moved to Amazon S3.\n- **Infrastructure as code:** everything defined in Terraform, reviewed through pull requests.\n- **Monitoring:** CloudWatch metrics, logs and alarms, plus budget alerts.\n\nRelated: [AWS cloud development](/technologies/aws-cloud) · [cloud and DevOps](/services/cloud-devops)"
      },
      {
        "title": "Migration plan",
        "md": "1. **Assess:** inventory servers, dependencies, scheduled jobs, integrations, licences and data volumes; agree recovery point and recovery time objectives with the business.\n2. **Build the landing zone** and non-production environment from code.\n3. **Rehearse data migration** using native backup and restore or AWS Database Migration Service for ongoing replication, and validate row counts and key reports.\n4. **Test** the application in AWS with real workflows, integrations and scheduled jobs.\n5. **Plan the cut-over:** a short maintenance window, final data sync, DNS switch with low TTL, and a written rollback plan to the old servers.\n6. **Cut over and monitor** closely for the first days.\n7. **Decommission** the old servers only after an agreed stable period and a successful restore test in AWS."
      },
      {
        "title": "Key challenges and decisions",
        "md": "- **Hidden dependencies:** scheduled jobs, file shares and hard-coded IP addresses are found during assessment rather than on cut-over night.\n- **Licensing:** Windows and SQL Server licensing options on AWS (licence-included or bring-your-own) affect cost and are compared up front.\n- **Cost control:** instances are right-sized using real utilisation; non-production environments are scheduled to stop outside working hours; budgets and alerts are set from day one.\n- **Security:** least-privilege IAM roles, encrypted storage, patching through managed services, and no database exposed to the internet."
      },
      {
        "title": "Expected benefits (not measured results)",
        "md": "The business could expect tested off-site backups, recovery from hardware failure without emergency purchases, documented and reproducible infrastructure, and secure remote access without a VPN for this application. Running costs depend on the chosen services and usage; they should be estimated before migration and reviewed monthly after it."
      },
      {
        "title": "Practical considerations",
        "md": "- Migrate first, modernise second; combining both increases risk.\n- Rehearse the cut-over at least once, end to end.\n- Keep the old environment available, read-only, until the new one has proved itself."
      }
    ],
    "related": [
      {
        "label": "Related case studies",
        "links": [
          {
            "label": "Infrastructure as Code for a Growing Platform",
            "href": "/resources/case-studies/infrastructure-as-code"
          },
          {
            "label": "Containerising a Legacy Application",
            "href": "/resources/case-studies/containerise-legacy-application"
          },
          {
            "label": "Application Monitoring and Alerting",
            "href": "/resources/case-studies/application-monitoring"
          }
        ]
      },
      {
        "label": "Free tools",
        "links": [
          {
            "label": "Cloud Hosting Cost Planner",
            "href": "/resources/free-tools/cloud-hosting-cost-planner"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "cloud solutions and DevOps",
            "href": "/services/cloud-devops"
          },
          {
            "label": "enterprise cloud",
            "href": "/services/enterprise-cloud"
          },
          {
            "label": "AWS cloud development",
            "href": "/technologies/aws-cloud"
          }
        ]
      }
    ],
    "cta": {
      "text": "Still running on ageing servers? Talk to us about a safe migration plan",
      "href": "/contact"
    }
  },
  "document-management-system": {
    "crumb": "Document Management System",
    "industryLabel": "Professional services (applies widely)",
    "banner": "This page describes how ClickMasters would approach this type of project. It is not a completed client engagement, and no results are claimed.",
    "title": "Document Management System with Search and Retention",
    "intro": "Documents are where much of a business's knowledge and risk lives: contracts, client files, policies, correspondence. When they sit in personal folders, email attachments and shared drives, people cannot find what they need, and nobody can say with confidence what should have been deleted. This scenario looks at how a document management system (DMS) could fix that, and when an existing platform is the better choice.",
    "sections": [
      {
        "title": "The situation",
        "md": "An engineering consultancy stores project files on a network drive, with:\n\n- inconsistent folder structures by project and by person;\n- multiple copies of drawings and reports, with unclear \"final\" versions;\n- client documents that should be restricted to the project team, but are open to everyone;\n- no retention policy in practice, so old personal data is kept indefinitely;\n- search that only finds file names, not content."
      },
      {
        "title": "Build, configure or buy?",
        "md": "| Option | Suits the consultancy if… |\n|---|---|\n| Configure an existing platform (for example SharePoint or a specialist DMS) | Requirements are mostly standard: permissions, versions, search and retention |\n| Custom DMS | Documents must be tied closely to the firm's own project and client data, or workflows (reviews, transmittals, approvals) are specific |\n| Hybrid | Store documents in an existing platform and build a custom layer for project metadata, workflow and search |\n\n**In this scenario,** the firm's transmittal and review workflow is specific, and documents must link to project records in its own system, so a **hybrid** is assessed alongside a fully custom DMS. The architecture below describes the custom option; the same metadata, permissions and retention design applies to the hybrid."
      },
      {
        "title": "Objectives and requirements",
        "md": "- One place for project documents, organised by project, discipline and document type rather than personal folder habits.\n- Permissions by project team, with restricted folders for commercially sensitive material.\n- Version history with clear status (draft, for review, issued), and the ability to see what was issued to whom and when.\n- Retention rules by document type, with review before deletion and legal holds when needed.\n- Full-text and meaning-based search across documents the user is allowed to see.\n- Migration of existing files without losing dates or authorship."
      },
      {
        "title": "Proposed solution",
        "md": "- **Metadata model:** every document has a project, type, discipline, status, owner, retention category and access group. Folders become views over metadata rather than the source of truth.\n- **Versioning:** each upload creates a new version; issued versions are locked; superseded versions remain accessible but clearly marked.\n- **Workflow:** review and approval steps with comments; transmittals record what was sent to which external party.\n- **Retention:** a retention schedule maps document types to periods; when a period ends, the owner is asked to confirm deletion or extend; legal holds suspend deletion.\n- **Search:** full-text search with filters, plus optional semantic search using embeddings so users can find documents by meaning, always restricted to their permissions. The same index could later support a [RAG knowledge assistant](/resources/case-studies/rag-internal-knowledge-assistant)."
      },
      {
        "title": "Technical architecture",
        "md": "| Layer | Approach |\n|---|---|\n| Storage | Encrypted object storage (for example Amazon S3) with versioning; files never served directly, only through short-lived signed links |\n| Metadata and permissions | PostgreSQL holding document records, versions, access groups and audit events |\n| Search | A search index (for example OpenSearch or PostgreSQL full-text) updated on upload; text extracted from PDFs and Office files; OCR for scans |\n| Application | Node.js API enforcing permissions on every request; React web interface |\n| Identity | Single sign-on with the firm's identity provider; groups synced from the directory |\n| Background jobs | Text extraction, thumbnail generation, retention reminders and virus scanning on a queue |\n\nRelated: [custom software development](/services/custom-software-development) · [RAG development](/services/rag-development)"
      },
      {
        "title": "Migration approach",
        "md": "1. **Inventory** the network drive: volumes, file types, duplicates and folders with sensitive content.\n2. **Agree the metadata and retention schedule** with project leads and whoever is responsible for data protection.\n3. **Map folders to metadata** with rules, and review exceptions manually.\n4. **Migrate project by project,** starting with active projects; archived projects follow with retention categories applied.\n5. **Make the old drive read-only** for migrated projects to prevent drift."
      },
      {
        "title": "Key challenges and decisions",
        "md": "- **Permissions everywhere:** search results, previews, thumbnails and download links all check permissions; this is tested explicitly.\n- **Deleting is harder than storing.** Retention needs owners, reviews and an audit record of what was deleted, when and why.\n- **Adoption:** if uploading is slower than saving to a drive, people will not use it. Drag-and-drop upload, sensible defaults for metadata and desktop or Office integration matter.\n- **Scanned documents:** OCR quality varies; search treats OCR text as best-effort."
      },
      {
        "title": "Security and compliance considerations",
        "md": "Encryption at rest and in transit, least-privilege access, audit trails of views and downloads for restricted material, virus scanning on upload, and support for subject access requests and deletions under UK GDPR. Retention periods are a business and legal decision; the system enforces whatever schedule the firm adopts."
      },
      {
        "title": "Expected benefits (not measured results)",
        "md": "The consultancy could find documents faster, know which version was issued, restrict sensitive material properly and apply retention consistently. The size of these improvements should be judged against current pain points identified in discovery, such as time spent searching or document control errors."
      }
    ],
    "related": [
      {
        "label": "Related case studies",
        "links": [
          {
            "label": "RAG Knowledge Assistant for Internal Policies and Procedures",
            "href": "/resources/case-studies/rag-internal-knowledge-assistant"
          },
          {
            "label": "Digitising Paper Forms into Online Workflows",
            "href": "/resources/case-studies/digitise-paper-forms"
          },
          {
            "label": "Compliance and Audit Management Software",
            "href": "/resources/case-studies/audit-management-software"
          }
        ]
      },
      {
        "label": "Guides",
        "links": [
          {
            "label": "Custom software vs off-the-shelf software",
            "href": "/services/custom-software-development#compare-heading"
          }
        ]
      },
      {
        "label": "Services",
        "links": [
          {
            "label": "custom software development",
            "href": "/services/custom-software-development"
          },
          {
            "label": "AI automation services",
            "href": "/services/ai-automation"
          }
        ]
      }
    ],
    "cta": {
      "text": "Struggling to control your documents? Talk to us about the right approach",
      "href": "/contact"
    }
  }
};
