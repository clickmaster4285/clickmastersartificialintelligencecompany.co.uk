/*
 * Blog article records: the single source for every published blog post (content type
 * "blog"). Cards for /resources/blog are derived from these in ./posts.ts; detail pages
 * are rendered by app/resources/blog/[slug]/page.jsx. Do not duplicate a record anywhere.
 *
 * Editorial rules (3 Dec 2026): commentary and analysis only (step-by-step material goes
 * in the guides library). No invented statistics, clients, testimonials or authors: no
 * author is recorded, so the publisher (ClickMasters) is shown. British English.
 * Images: /public/assets/blog/, 1200x675 WebP, Unsplash License photos (credits below).
 */

import { AI_AUTOMATION_CLUSTER } from "./ai-automation-cluster";
import { AI_GOVERNANCE_ARTICLE } from "./ai-governance-for-uk-businesses";
import { AI_INTEGRATION_ARTICLE } from "./ai-integration-for-businesses-erp-crm";
import { AI_PILOT_TO_PRODUCTION_ARTICLE } from "./from-ai-pilot-to-production";
import { AI_WORKFLOW_AUTOMATION_ARTICLE } from "./ai-workflow-automation-uk-businesses";
import { RAG_VS_FINE_TUNING_ARTICLE } from "./rag-vs-fine-tuning-business-guide";
import { AI_READINESS_CHECKLIST_ARTICLE } from "./ai-readiness-checklist-uk-businesses";
import { CHOOSE_AI_MODEL_ARTICLE } from "./choose-the-right-ai-model-for-your-business";
import { CUSTOM_VS_OFF_THE_SHELF_AI_ARTICLE } from "./custom-ai-software-vs-off-the-shelf-ai-tools";
import { WHY_UK_BUSINESSES_ARTICLE } from "./why-uk-businesses-invest-in-custom-software-development";

export type BlogImage = { src: string; alt: string; caption?: string; credit: string };

export type BlogArticleRecord = {
  slug: string;
  title: string;
  /** <title> text (the site template adds "| ClickMasters"). */
  seoTitle: string;
  /** Use seoTitle as the whole <title>, without the "| ClickMasters" suffix (long titles). */
  absoluteTitle?: boolean;
  /** Meta description and card excerpt. */
  excerpt: string;
  /** Search snippet text when it should differ from the visible excerpt. */
  metaDescription?: string;
  /** Key into AUTHORS in config/editorial.ts; set only for a verified author (PF-05). */
  author?: string;
  /** Entities the post is about, for BlogPosting JSON-LD (falls back to the category name). */
  about?: { name: string; sameAs?: string }[];
  /** Id from BLOG_CATEGORIES in ./posts.ts. */
  categoryId: string;
  /** Format label shown on cards, e.g. "Analysis", "Opinion". */
  typeLabel: string;
  published: string;
  updated?: string;
  image: BlogImage;
  intro: string;
  /** "In brief" bullet points under the intro. */
  summary: string[];
  sections: {
    id: string;
    title: string;
    md: string;
    image?: BlogImage;
    /** Optional shorter label for the "On this page" navigation. */
    toc?: string;
  }[];
  /**
   * Id of a section whose "### Question" blocks are the post's visible Q&A. FAQPage JSON-LD
   * is built from that section's text (no second visible FAQ block). Ignored when `faqs` is set.
   */
  faqSchemaSection?: string;
  /** Optional FAQ block, shown after the sections (FAQPage JSON-LD is emitted with it). */
  faqs?: { q: string; a: string[] }[];
  /** Also show a collapsible "On this page" list on small screens (long posts). */
  mobileToc?: boolean;
  /** Optional downloadable PDF of the post; the file must exist in public/ (checked at build). */
  download?: { href: string; fileName: string; label: string; text: string };
  /** Optional final call-to-action text, with an optional inline link. */
  cta?: { text: string; link?: { anchor: string; href: string } };
  relatedServices: { label: string; href: string; text: string }[];
  /** Explicitly labelled links into the guides library (never shown as blog posts). */
  relatedGuides: { label: string; href: string }[];
};

const IMG = "/assets/blog";

export const BLOG_ARTICLES: BlogArticleRecord[] = [
  /* ------------------------------------------------------------------------------ */
  // AI readiness checklist (16 Dec 2026): ./ai-readiness-checklist-uk-businesses.ts
  // Listed first: newest of the 16 Dec posts, and the hub sort is stable.
  AI_READINESS_CHECKLIST_ARTICLE,

  /* ------------------------------------------------------------------------------ */
  // RAG vs fine-tuning (16 Dec 2026): ./rag-vs-fine-tuning-business-guide.ts
  // Listed first: same date as the workflow automation post, and the hub sort is stable.
  RAG_VS_FINE_TUNING_ARTICLE,

  /* ------------------------------------------------------------------------------ */
  // AI workflow automation for UK businesses (16 Dec 2026): ./ai-workflow-automation-uk-businesses.ts
  AI_WORKFLOW_AUTOMATION_ARTICLE,

  /* ------------------------------------------------------------------------------ */
  // AI integration with ERP, CRM and existing software (14 Dec 2026): ./ai-integration-for-businesses-erp-crm.ts
  AI_INTEGRATION_ARTICLE,

  /* ------------------------------------------------------------------------------ */
  // AI governance for UK businesses (14 Dec 2026): ./ai-governance-for-uk-businesses.ts
  AI_GOVERNANCE_ARTICLE,

  /* ------------------------------------------------------------------------------ */
  // Choosing an AI model: LLM, RAG or machine learning (10 Dec 2026): ./choose-the-right-ai-model-for-your-business.ts
  CHOOSE_AI_MODEL_ARTICLE,

  /* ------------------------------------------------------------------------------ */
  // Custom AI software vs off-the-shelf AI tools (10 Dec 2026): ./custom-ai-software-vs-off-the-shelf-ai-tools.ts
  CUSTOM_VS_OFF_THE_SHELF_AI_ARTICLE,

  /* ------------------------------------------------------------------------------ */
  // AI implementation, pilot to production (10 Dec 2026): ./from-ai-pilot-to-production.ts
  AI_PILOT_TO_PRODUCTION_ARTICLE,

  /* ------------------------------------------------------------------------------ */
  // AI automation cluster (5 Dec 2026): ./ai-automation-cluster.ts
  ...AI_AUTOMATION_CLUSTER,

  /* ------------------------------------------------------------------------------ */
  // Text in its own module (rewritten 3 Dec 2026): ./why-uk-businesses-invest-in-custom-software-development.ts
  WHY_UK_BUSINESSES_ARTICLE,

  /* ------------------------------------------------------------------------------ */
  {
    slug: "hidden-cost-of-disconnected-business-systems",
    title: "The Hidden Cost of Disconnected Business Systems",
    seoTitle: "Hidden Cost of Disconnected Business Systems",
    excerpt:
      "When sales, finance and operations each run on their own tools, the cost rarely appears on an invoice. It shows up as re-keying, reconciliation, slower service and decisions made on out-of-date numbers.",
    metaDescription:
      "When sales, finance and operations run on separate tools, the hidden cost shows up as re-keying, reconciliation, slower service and out-of-date decisions.",
    categoryId: "business-technology-insights",
    typeLabel: "Analysis",
    published: "2026-12-03",
    image: {
      src: `${IMG}/hidden-cost-of-disconnected-business-systems.webp`,
      alt: "Tangle of blue, black and cream cables, a metaphor for disconnected business systems",
      credit: "Unsplash License (unsplash.com/photos/fMXC9nAWv3w)",
    },
    intro:
      "Few businesses set out to build a tangle of disconnected systems. It happens one sensible decision at a time: a CRM for the sales team, an accounting package for finance, a booking tool for operations, a spreadsheet to bridge the gap. Each tool solves a real problem. Together, they can create a new one that is harder to see because it is spread across every team and never appears as a line on an invoice.",
    summary: [
      "Disconnected systems create costs in staff time, errors, delays and poorer decisions rather than in visible licence fees.",
      "Copies of the same data in several places also make UK GDPR obligations harder to meet.",
      "Integration options range from simple automation tools to a central platform; most businesses should start small.",
      "Mapping how information actually flows between teams is the most useful first step.",
    ],
    sections: [
      {
        id: "how-it-happens",
        title: "How Businesses End Up With Disconnected Systems",
        md: `Growth tends to happen faster than systems planning. A team hits a problem, finds a tool that solves it and starts using it the same week. That speed is valuable. But each new tool usually brings its own customer list, its own product codes and its own idea of what a "job" or an "order" is.

Over time, the business ends up with several partial versions of the truth. The CRM knows what was sold, the accounting system knows what was invoiced and the operations tool knows what was delivered. Nobody's system knows all three, so people fill the gaps.`,
      },
      {
        id: "costs-off-the-invoice",
        title: "The Costs That Do Not Appear on an Invoice",
        md: `### Re-keying and errors
When information has to be typed from one system into another, it takes time and introduces mistakes: a transposed figure, an old address, a missed order line. Each error then takes more time to find and fix, often by someone more senior than the person who made it.

### Reconciliation
Month-end becomes an exercise in making several systems agree. Finance teams export, compare and adjust, and the business waits for numbers it could have had in real time.

### Slower customer service
When a customer calls, staff switch between screens to piece together the order, the invoice and the delivery status. Answers take longer, and the customer can tell.

### Decisions on stale data
Leadership reports are assembled by hand from several exports, so they are out of date by the time they are read. Decisions about stock, staffing or pricing are made on last month's picture.

### Key-person dependency
The knowledge of how everything fits together often lives in one or two people and a few complex spreadsheets. When they are on holiday, or leave, the business discovers how fragile the arrangement was.`,
        image: {
          src: `${IMG}/hidden-cost-of-disconnected-business-systems-servers.webp`,
          alt: "Close-up of a server with a glowing green status light in a dark server room",
          caption: "Connected systems share one version of the truth instead of several partial copies.",
          credit: "Unsplash License (unsplash.com/photos/zMrGQu21qcU)",
        },
      },
      {
        id: "data-protection-risk",
        title: "Risks to Data Protection and Security",
        md: `Disconnected systems are not just inefficient; they can increase risk. When personal data is copied between tools, exported to spreadsheets and emailed between teams, it becomes harder to know where it all lives.

Under UK GDPR, organisations must be able to respond to requests such as a subject access request or a request for erasure, and must keep personal data accurate and secure. That is far simpler when customer records live in one place with clear permissions than when copies sit in several systems and shared drives. The [ICO's guidance](https://ico.org.uk/for-organisations/) is a useful reference for what is expected.`,
      },
      {
        id: "warning-signs",
        title: "Signs Your Systems Are Costing You More Than You Think",
        md: `- [ ] The same customer or order details are typed into more than one system.
- [ ] Month-end reporting depends on exports and a "master" spreadsheet.
- [ ] Staff need several logins to answer a simple customer question.
- [ ] Figures from different teams regularly disagree.
- [ ] One or two people are the only ones who understand how the data fits together.
- [ ] New starters take weeks to learn the workarounds.

If several of these sound familiar, the cost is probably already significant, even if nobody has measured it.`,
      },
      {
        id: "ways-to-connect",
        title: "Ways to Connect Systems, From Lightest to Heaviest",
        md: `There is no single answer, and the right approach depends on how many systems are involved and how critical the data flows are.

| Approach | Suits | Trade-offs |
| --- | --- | --- |
| Automation tools and built-in connectors | Simple, low-volume flows between popular products | Quick to set up; can become fragile and hard to monitor as flows multiply |
| Custom API integrations | Important flows that need validation, error handling and logging | More robust; needs development and ongoing ownership |
| A central database or data warehouse | Reporting across several systems | Gives one view for decisions; does not fix re-keying on its own |
| Consolidating onto an ERP or CRM platform | Businesses whose processes fit a platform well | Fewer systems; configuration and migration effort can be considerable |
| A custom operational platform | Distinctive processes that span several teams | Designed around the business; the largest investment |

Many organisations combine these: a few well-built integrations for the critical flows, and a reporting layer for management information.`,
      },
      {
        id: "where-to-start",
        title: "How to Start Without a Big-Bang Project",
        md: `The most useful first step costs very little: **map how information actually flows** between teams today. Follow a single order or customer from first contact to final invoice and note every point where someone copies, checks or chases data.

From that map, pick the one gap that causes the most time, errors or customer frustration, and fix that first. A single reliable integration often pays for itself quickly and builds confidence for the next. Large "replace everything" programmes carry more risk and take longer to show results.`,
      },
      {
        id: "our-view",
        title: "Our View",
        md: `The hidden cost of disconnected systems is real, but it is rarely solved by buying yet another tool. It is solved by deciding where each piece of information should live, and making sure every system that needs it can get it reliably.

If you would like help mapping your systems and identifying the integrations that matter most, our [software development](/services/software-development) and [ERP and CRM development](/services/enterprise-cloud/erp-crm-development) teams can help, starting with a conversation rather than a proposal.`,
      },
    ],
    relatedServices: [
      { label: "ERP and CRM development", href: "/services/enterprise-cloud/erp-crm-development", text: "Connected operational and customer systems." },
      { label: "Custom software development", href: "/services/software-development/custom-software-development", text: "Integrations and platforms built around your processes." },
      { label: "Cloud and DevOps", href: "/services/enterprise-cloud/cloud-devops", text: "Reliable hosting and monitoring for connected systems." },
    ],
    relatedGuides: [
      { label: "REST API Design Guide: Principles and Best Practices", href: "/resources/guides/rest-api-design-guide" },
      { label: "PostgreSQL Database Design Guide", href: "/resources/guides/postgresql-database-design" },
    ],
  },

  /* ------------------------------------------------------------------------------ */
  {
    slug: "from-spreadsheets-to-smart-business-software",
    title: "From Spreadsheets to Smart Business Software",
    seoTitle: "From Spreadsheets to Smart Business Software",
    excerpt:
      "Spreadsheets are where many good business processes are born. The skill is recognising when one has quietly become a critical system, and moving it on without losing what made it work.",
    metaDescription:
      "How to recognise when a spreadsheet has become a critical business system, and move it to smart business software without losing what made it work.",
    categoryId: "business-technology-insights",
    typeLabel: "Opinion",
    published: "2026-12-03",
    image: {
      src: `${IMG}/from-spreadsheets-to-smart-business-software.webp`,
      alt: "Hands typing on a laptop showing a spreadsheet-style business application",
      credit: "Bluestonex, Unsplash License (unsplash.com/photos/iDqNlr1Y1_w)",
    },
    intro:
      "Almost every business runs something important on a spreadsheet. A pricing calculator, a stock tracker, a job schedule, a commission model. Spreadsheets are fast, flexible and familiar, which is exactly why they become so deeply embedded. The difficulty is that a spreadsheet built for one person on one afternoon can, over a few years, become a system the whole business depends on, without ever being designed as one.",
    summary: [
      "Spreadsheets are an excellent way to discover and prototype a process; they are a poor way to run a critical, multi-user one.",
      "Warning signs include version confusion, fragile formulas, manual copying and reliance on one person.",
      "Business software adds validation, permissions, audit trails, automation and integration.",
      "Moving on works best in stages, keeping the logic the spreadsheet proved and running old and new in parallel.",
    ],
    sections: [
      {
        id: "why-spreadsheets-win",
        title: "Why Spreadsheets Win in the First Place",
        md: `Spreadsheets deserve more credit than they usually get. They let the people who understand a process model it themselves, without waiting for a project, a budget or a developer. They are perfect for working out what a process should be.

That is why so many successful business systems begin life as a spreadsheet. The spreadsheet is, in effect, a prototype: it captures the rules, the calculations and the exceptions that matter. The question is not whether spreadsheets are bad, but whether a particular spreadsheet has outgrown its job.`,
      },
      {
        id: "warning-signs",
        title: "Signs a Spreadsheet Has Become a System",
        md: `- **Version confusion.** Files named "final", "final v2" and "use this one" circulate by email, and nobody is quite sure which is current.
- **Several people editing at once.** Changes overwrite each other, or the file is locked when someone needs it.
- **Fragile formulas.** A single deleted row or pasted value breaks calculations, and errors are only noticed later.
- **Manual copying.** Data is typed in from emails or other systems, then typed out again somewhere else.
- **One person who understands it.** The business depends on the knowledge of its creator.
- **No history.** When a figure changes, there is no record of who changed it, when or why.
- **Sensitive data in the file.** Customer or employee details are stored in a document that can be copied and forwarded without control.

None of these is a crisis on its own. Together, they mean the business is running a critical process on a tool that was never designed to be relied upon in that way.`,
      },
      {
        id: "what-software-adds",
        title: "What Smart Business Software Actually Adds",
        md: `Moving to proper business software is not about making things look more polished. It adds capabilities that a shared file cannot easily provide:

- **Validation** that stops incorrect data being entered in the first place.
- **Permissions** so people see and change only what they should.
- **An audit trail** showing who changed what and when.
- **Automation** of repetitive steps, such as notifications, approvals and document generation.
- **Integration** with accounting, CRM, e-commerce or other systems, so data is entered once.
- **Reporting** that is live rather than assembled by hand.
- **Intelligence where it helps**, such as forecasting demand or flagging unusual entries, once the underlying data is reliable.

That last point matters: AI and analytics are only as good as the data beneath them. Structured, validated data is often the most valuable outcome of leaving spreadsheets behind.`,
        image: {
          src: `${IMG}/from-spreadsheets-to-smart-business-software-stock.webp`,
          alt: "Member of staff checking stock on shelves with a tablet",
          caption: "Business software puts accurate, validated data in the hands of the people doing the work.",
          credit: "Cova Software, Unsplash License (unsplash.com/photos/fz8jz2ZtgLw)",
        },
      },
      {
        id: "your-options",
        title: "Your Options: Low-Code, Off-the-Shelf or Custom",
        md: `There are three broad routes, and the right one depends on how standard the process is.

### Low-code and database tools
Good for straightforward internal processes and small teams. They are quick to adopt, but complex logic, integrations and scale can push them beyond their comfort zone.

### Off-the-shelf software
Ideal when the spreadsheet is doing something common, such as basic stock control, timesheets or simple CRM. A mature product will usually do it better and cheaper than anything built from scratch.

### Custom software
Best when the spreadsheet encodes something distinctive to the business: a pricing model, a scheduling method or a workflow that gives it an edge. Our guide to [custom software vs off-the-shelf software](/resources/guides/custom-software-vs-off-the-shelf-software) explains how to weigh the two.`,
      },
      {
        id: "moving-on",
        title: "Moving Off Spreadsheets Without Disrupting the Business",
        md: `1. **Document what the spreadsheet does.** List its inputs, calculations, outputs and the people who use it, including the unwritten rules.
2. **Clean the data.** Remove duplicates, standardise formats and decide which historical records are worth migrating.
3. **Start with the riskiest or most painful part.** A focused first version delivers value sooner and teaches you more than a big launch.
4. **Run old and new in parallel** for a short period, comparing results to build confidence.
5. **Train people and retire the spreadsheet** deliberately, so it does not live on as a shadow system.

Throughout, involve the people who built and use the spreadsheet. They understand the process better than anyone, and their buy-in decides whether the new system is adopted.`,
      },
      {
        id: "common-mistakes",
        title: "Common Mistakes to Avoid",
        md: `- Copying the spreadsheet's layout screen for screen, instead of redesigning the process around what software can do.
- Trying to replace several spreadsheets at once, rather than starting with the most important one.
- Leaving data migration until the end, when it is often the hardest part.
- Forgetting about ownership after launch: someone needs to be responsible for the system and its improvements.`,
      },
      {
        id: "our-view",
        title: "Our View",
        md: `Spreadsheets are where good ideas get proven. When one has become central to how the business runs, the respectful thing to do is to give it a proper home: software that keeps the logic people worked hard to get right, and adds the controls, automation and integration a critical process deserves.

If you have a spreadsheet that the business cannot afford to break, our [custom software development](/services/software-development/custom-software-development) and [web application development](/services/software-development/web-application-development) teams can help you decide whether to build, buy or simply tidy it up.`,
      },
    ],
    relatedServices: [
      { label: "Custom software development", href: "/services/software-development/custom-software-development", text: "Turn a critical spreadsheet into dependable software." },
      { label: "Web application development", href: "/services/software-development/web-application-development", text: "Browser-based business tools for teams of any size." },
      { label: "AI development services", href: "/services/ai-services/ai-development", text: "Forecasting and automation built on reliable data." },
    ],
    relatedGuides: [
      { label: "Custom Software vs Off-the-Shelf Software: Which Is Right for You?", href: "/resources/guides/custom-software-vs-off-the-shelf-software" },
      { label: "How to Write a Software Requirements Specification (SRS)", href: "/resources/guides/software-requirements-specification-guide" },
    ],
  },
];
