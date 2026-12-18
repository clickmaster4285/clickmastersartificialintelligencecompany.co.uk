// Copy for the /resources/free-tools directory page (dedicated tool pages, 17 Dec 2026).
// The eight tools, their own pages' copy and keyword mapping: ./_data/hub-tools.ts.
// The ten tools with their own pages (/resources/free-tools/<slug>): ./_data/tools.js.
// Counts on the page are calculated. Every claim here was checked against the tools' code.
//
// Keyword focus for this URL (see the `seo` notes in hub-tools.ts for each tool):
//   primary   "free AI and business tools" (as assigned in app/config/navigation.ts)
//   supporting free AI tools, free business tools, AI tools for businesses, free SEO tools,
//              AI automation tools, online business calculators
// Each tool's own keyword belongs to its page under /resources/free-tools/<slug>; this page
// links to them rather than competing for them.

import type { HubToolId } from "./_data/hub-tools";

export const PATH = "/resources/free-tools";

/** Title is completed by the layout template ("%s | ClickMasters"). */
export const SEO = {
  title: "Free AI, SEO & Business Tools UK",
  description:
    "Free AI, SEO and business tools: check AI readiness, estimate automation savings, preview meta tags, generate schema, build UTM links and plan content.",
};

export const HERO = {
  eyebrow: "Free tools · No account needed",
  title: "Free AI, SEO & Business Tools",
  titleAccent: "That Show Their Working",
  lead:
    "Practical free AI tools for businesses, plus free SEO and marketing tools. Check how ready you are for AI, estimate what automating a task could be worth, scope an AI project, write search snippets, generate structured data, brief writers and tag campaign links, all in your browser and without creating an account.",
  audience:
    "Every tool explains how it reaches its result. Results are estimates, scores and drafts to support your planning, not quotes, audits or guaranteed outcomes.",
};

/** Hero panel: things every tool listed here does (each one checked against the code). */
export const PROMISES = [
  "No sign-up, email or payment",
  "Runs in your browser: what you type is not sent to us or saved",
  "Formulas, scoring and templates explained",
  "Copy, download or print your results",
];

export const TOOLS_SECTION = {
  eyebrow: "Eight working tools",
  title: "Choose a Free Tool",
  intro:
    "Eight free business tools in three groups: AI and automation planning, SEO and content, and campaign tracking. Search by task or filter by category, then launch a tool. Each tool has its own page, with instructions, its method and answers to common questions.",
};

export const HOW_TO_USE = {
  eyebrow: "Getting started",
  title: "How to Use the Tools",
  intro: "Each tool follows the same pattern, so once you have used one, the others will feel familiar.",
  steps: [
    { title: "Find the right tool", text: "Search by task, such as “schema” or “ROI”, or filter by category. The guide below matches common tasks to tools." },
    { title: "Open its page", text: "Select “Launch tool”. The tool page has the tool itself, step-by-step instructions and an explanation of how it works." },
    { title: "Enter your own details", text: "Required fields are marked with an asterisk. If something is missing or invalid, a summary lists each problem and takes you to the field." },
    { title: "Check the working, then save it", text: "Each result shows how it was produced. Copy it, or download or print it where the tool offers that, before you leave: entries are not saved." },
  ],
};

export const CHOOSE = {
  eyebrow: "Find the right tool",
  title: "Which Tool Should You Use?",
  intro: "Start from the job in front of you. Each link opens the tool on its own page.",
  items: [
    { need: "You are considering AI but are not sure where to start", tool: "ai-readiness" },
    { need: "You want to know whether automating a repetitive task is worth it", tool: "ai-roi" },
    { need: "You have an AI project idea and need to brief a developer", tool: "ai-complexity" },
    { need: "You are writing or rewriting page titles and meta descriptions", tool: "serp-preview" },
    { need: "You need structured data for an organisation, location, service, article, FAQs or breadcrumbs", tool: "schema-generator" },
    { need: "You are checking a draft against a word count or reading time", tool: "word-counter" },
    { need: "You are planning an article or page, or briefing a writer", tool: "content-brief" },
    { need: "You are sharing a link in an email, social post or advert", tool: "utm-builder" },
  ] as { need: string; tool: HubToolId }[],
};

export const AUDIENCES = {
  eyebrow: "Who they help",
  title: "Who These Tools Are For",
  intro: "The tools are built for people who need a quick, explainable answer before spending time or budget.",
  items: [
    {
      title: "Business owners and directors",
      text: "Gauge how ready your organisation is for AI and what automating a task could be worth before you commit budget or speak to suppliers.",
      tools: ["ai-readiness", "ai-roi"],
    },
    {
      title: "Operations, finance and IT leads",
      text: "Put figures behind a proposed automation, and turn an AI idea into a scope with components, risks and open questions.",
      tools: ["ai-roi", "ai-complexity"],
    },
    {
      title: "Marketers and SEO teams",
      text: "Write search snippets, add structured data, brief writers and make sure campaign traffic is reported under consistent names.",
      tools: ["serp-preview", "schema-generator", "content-brief", "utm-builder"],
    },
    {
      title: "Writers and editors",
      text: "Check length, reading time and sentence variety, and work from a clear outline that matches what searchers want.",
      tools: ["word-counter", "content-brief"],
    },
  ] as { title: string; text: string; tools: HubToolId[] }[],
};

export const LIMITATIONS = {
  eyebrow: "Use results wisely",
  title: "What Automated Estimates and Generators Cannot Do",
  intro:
    "The tools are designed to make early decisions quicker and better informed. They are not a substitute for detailed requirements, professional advice or testing, and they are honest about the following limits.",
  points: [
    { title: "Results depend on your inputs", text: "The ROI calculator and complexity estimator apply fixed formulas and points to what you enter. A cautious and an optimistic version will give different answers, and both are worth looking at." },
    { title: "A score is not an audit", text: "The readiness score reflects self-reported answers. It does not inspect your data, systems or policies." },
    { title: "No prices or timelines", text: "The complexity estimator outlines scope, risks and questions. Cost and delivery time depend on detailed requirements and can only be estimated once those are known." },
    { title: "Search engines decide what they show", text: "Snippet previews are approximate, valid schema makes a page eligible for some features without guaranteeing them, and well-written metadata cannot guarantee rankings." },
    { title: "Templates are a starting point", text: "The content brief and the meta tag suggestions use fixed templates and no keyword data. Edit them using your own research and knowledge of your audience." },
    { title: "Counting is not judging", text: "The word counter measures text; it cannot assess quality, accuracy, grammar or originality." },
    { title: "Check before you rely on it", text: "Test campaign links and structured data before publishing, and have important decisions reviewed by someone who knows your business." },
  ],
};

export const MORE_TOOLS_SECTION = {
  eyebrow: "Planning calculators",
  title: "More Free Calculators",
  intro:
    "Online business calculators for software budgets, SaaS revenue and technical planning. Each has its own page, with its formulas and assumptions shown alongside.",
};

/** Hub labels for dedicated tool pages whose names overlap with an in-page tool above. */
export const MORE_TOOL_LABELS: Record<string, { title: string; intro?: string }> = {
  "ai-roi-calculator": {
    title: "AI ROI & Payback Calculator",
    intro: "A multi-year model of an AI project, including implementation cost, running costs, ROI and payback period.",
  },
};

/**
 * Plain text (links as [anchor](/path)): used verbatim in the FAQPage JSON-LD, following the
 * site's convention for FAQ sections. FAQ rich results are limited by Google to a small set of
 * sites, so the markup describes the visible FAQ but is not expected to produce a rich result.
 */
export const FAQS = [
  {
    q: "Are these tools really free?",
    a: ["Yes. All eight tools listed here, and the calculators linked below them, are free to use. There is no trial period, payment or usage limit."],
  },
  {
    q: "Do I need an account or an email address?",
    a: ["No. You can use every tool straight away without signing up, logging in or giving an email address."],
  },
  {
    q: "How are the scores and estimates calculated?",
    a: [
      "With fixed, published rules. The readiness score weights five areas (data and strategy & governance 25 points each, technology and people & processes 20 each, digital foundations 10). The ROI calculator multiplies the hours, automation percentage and hourly cost you enter, then subtracts the costs you enter. The complexity estimator adds published points for each answer to six weighted categories and scores the project out of 100. The method for every tool is set out on its own page, beside the tool.",
    ],
  },
  {
    q: "Do the tools use ChatGPT or another external AI service?",
    a: [
      "No. None of the eight tools calls an AI model, a search engine or any other outside service. They apply formulas, scoring rules and templates in your browser, which is why every result can be explained and checked.",
    ],
  },
  {
    q: "What happens to the information I enter?",
    a: [
      "What you type into the tools is processed in your browser. It is not sent to ClickMasters or stored, and it is cleared when you refresh or leave the page. Files you download are saved only to your own device.",
    ],
  },
  {
    q: "How can I save or share my results?",
    a: [
      "Every tool has a copy button. The readiness assessment and complexity estimator also download as text files, the ROI calculator as a CSV file, the meta tag generator as text or JSON, the schema generator as a .json file, the UTM builder as a text file (URL) or CSV file (parameters) and the content brief as Markdown or text, and the readiness, ROI and complexity results can be printed. Copy or download before you leave, because nothing is saved for you.",
    ],
  },
  {
    q: "Can I discuss my results with someone?",
    a: [
      "Yes. [Contact us](/contact) with your results and a short description of your project, and we will suggest a sensible next step.",
    ],
  },
];
