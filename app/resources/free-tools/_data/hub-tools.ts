/*
 * The eight Free Tools Hub tools. Each has its own page at /resources/free-tools/<slug>
 * (route folders such as ../ai-automation-roi-calculator/page.tsx, rendered by
 * ../_components/hub/ToolPage.tsx); the directory page (../page.jsx) lists them as cards.
 * Logic: ../_lib/hub-logic.ts. Interactive UI: ../_components/hub/*Tool.tsx.
 *
 * Every statement in `detail` and `page` was checked against the tool's code (inputs,
 * outputs, export options, limits) on 17 Dec 2026. Update both together.
 *
 * Internal links were checked against the running site (HTTP 200, "index, follow") and
 * app/config/navigation.ts on 17 Dec 2026. Keep them contextual: only tools with a genuinely
 * related service, article or template carry links.
 *
 * `seo` documents the keyword mapping (not rendered). Search metrics are not available for
 * this project (see seo-topical-map-audit-2026/research-sources-and-limitations.md), so the
 * mapping is based on intent and on each page having its own primary keyword.
 */

export type HubCategoryKey = "ai" | "seo" | "marketing";

export const HUB_CATEGORIES: { key: HubCategoryKey; title: string; heading: string; text: string }[] = [
  {
    key: "ai",
    title: "AI & Automation",
    heading: "AI and Automation Tools for Businesses",
    text: "AI automation tools for the planning stage: check how prepared your organisation is, estimate what automating a task could be worth and outline the scope of an AI project before you talk to suppliers.",
  },
  {
    key: "seo",
    title: "SEO & Content",
    heading: "Free SEO and Content Tools",
    text: "Free SEO tools for everyday content work: preview how a page might appear in search results, generate structured data, analyse a draft and plan a new article or page around a keyword.",
  },
  {
    key: "marketing",
    title: "Marketing",
    heading: "Campaign Link Tracking",
    text: "A campaign link builder that tags web addresses consistently, so visits from emails, social posts and adverts are attributed correctly in your analytics.",
  },
];

export type HubToolId =
  | "ai-readiness" | "ai-roi" | "ai-complexity" | "serp-preview" | "schema-generator" | "word-counter" | "content-brief" | "utm-builder";

export type ToolFaq = { q: string; a: string[] };

export type HubTool = {
  id: HubToolId;
  /** URL segment: the page is /resources/free-tools/<slug>. */
  slug: string;
  title: string;
  category: HubCategoryKey;
  /** Keyword mapping (documentation only). */
  seo: { primary: string; supporting: string[]; note?: string };
  /** Card photo (an existing site image in public/assets). */
  image: { src: string; alt: string };
  /** Key into the client icon map (../_components/hub/hub-icons.ts). */
  icon: string;
  /** One-sentence card summary (directory page). */
  summary: string;
  /** What the user gets: shown on the card. */
  outputs: string[];
  /** Extra search terms for the directory filter. */
  keywords: string[];
  /** Tool page body copy. */
  detail: { intro: string; audience: string; inputs: string[]; results: string[]; use: string; limits: string };
  /** How the tool works (formulas, scoring, rules). */
  method: string[];
  /** Tool page metadata and sections. */
  page: {
    /** Completed by the layout template ("%s | ClickMasters") unless absoluteTitle is set. */
    seoTitle: string;
    /** Use seoTitle exactly as written, without the brand suffix. */
    absoluteTitle?: boolean;
    description: string;
    h1: string;
    /** Extra intro paragraphs under detail.intro. */
    lead?: string[];
    /** Heading above the interactive tool. */
    toolHeading: string;
    steps: string[];
    assumptions: string[];
    faqs: ToolFaq[];
    /** Two or three related tools, by id. */
    related: HubToolId[];
  };
  /** Contextual internal links. */
  links?: { before: string; anchor: string; href: string; after?: string }[];
};

export const TOOLS_BASE = "/resources/free-tools";

export const HUB_TOOLS: HubTool[] = [
  {
    id: "ai-readiness",
    slug: "ai-readiness-assessment",
    image: { src: "/assets/Services/ai-services/ai-services-use-case-workshop.webp", alt: "Whiteboard covered in colourful sticky notes from a planning workshop" },
    title: "AI Readiness Assessment",
    category: "ai",
    seo: { primary: "AI readiness assessment", supporting: ["AI readiness assessment tool", "business AI readiness check", "AI readiness score", "is my business ready for AI"] },
    icon: "readiness",
    summary: "Answer 20 questions in five short steps to get a readiness score out of 100, area scores, tailored recommendations and three next steps.",
    outputs: ["Score out of 100 and readiness level", "Scores for five readiness areas", "Recommendations based on your answers", "Three next steps; print or download"],
    keywords: ["ai readiness", "assessment", "score", "data", "governance", "maturity", "check", "audit"],
    detail: {
      intro:
        "AI readiness is how prepared your business is to use artificial intelligence well: whether you have the digital processes, data, systems, skills and rules that AI depends on, and a clear reason to use it. Checking it before you buy software or commission a project helps you start where AI can realistically help, and spot gaps before they become expensive.",
      audience: "Owners, directors and operations, finance or IT leads in UK businesses deciding whether to start with AI, and where.",
      inputs: [
        "About five minutes",
        "A broad view of your data, systems, team and policies: no documents needed",
        "Ideally, input from colleagues in operations and IT",
      ],
      results: [
        "A score out of 100 and a readiness level",
        "A score for each of the five areas",
        "Strong areas and improvement opportunities",
        "A recommendation for each low-scoring answer",
        "Three practical next steps",
        "Results you can print, download or copy",
      ],
      use: "Use the improvement opportunities as the agenda for a discussion with colleagues before choosing a first AI project, then take the assessment again once you have closed a gap.",
      limits:
        "This is an indicative self-assessment, not a certified technical, security or compliance audit. The score reflects your own answers, so two people in the same business may score it differently, and the tool does not inspect your data, systems or policies. It does not guarantee any business outcome.",
    },
    method: [
      "20 questions in five steps. Business size, industry and main objective tailor the advice and are not scored; the other 17 questions are.",
      "Each scored answer is worth 0, 1, 2 or 3 points. Options are listed from least to most ready.",
      "Five areas are weighted: Digital foundations 10, Data 25, Technology 20, People & processes 20, and Strategy & governance 25, a total of 100.",
      "Area points = weight × (your points ÷ the most the area could score). The overall score is the total, rounded to a whole number.",
      "Areas at 67% or more are strong, 34–66% developing, and 33% or less a priority gap. Improvement opportunities are listed by points missing, so heavier areas come first.",
      "Levels: 0–39 Getting Started, 40–69 Developing, 70–100 Ready to Scale.",
      "Every answer worth 0 or 1 adds a specific recommendation. The three next steps tackle your biggest gap, suggest a pilot matched to your objective and level, then cover governance, people or measurement.",
    ],
    page: {
      seoTitle: "AI Readiness Assessment Tool | Free Business AI Check",
      absoluteTitle: true,
      description: "Assess your business's AI readiness with our free tool. Identify opportunities, evaluate capabilities and discover practical next steps for AI adoption.",
      h1: "Free AI Readiness Assessment for Businesses",
      lead: [
        "The assessment takes about five minutes: 20 multiple-choice questions in five short steps covering your business profile, data, technology, people and processes, and AI strategy and governance. You get an overall score, a score for each area, your strong areas and gaps, recommendations based on your answers and three practical next steps.",
      ],
      toolHeading: "Take the AI Readiness Assessment",
      steps: [
        "Set aside about five minutes, and answer for the business as it is today, not as you plan it to be.",
        "Work through the five steps. Each has four questions, and “Next” checks that the step is complete and lists anything you missed.",
        "If you are torn between two answers, choose the lower one: an optimistic score hides the gaps you most need to see.",
        "Select “See my results” for your score, area breakdown, recommendations and three next steps.",
        "Print, download or copy your results to share, or use “Change my answers” to see how closing a gap would change your score.",
      ],
      assumptions: [
        "The weights reflect how much each area tends to affect AI projects: data and governance carry the most because problems there are hardest to fix once an AI tool is in use. They are our judgement, not an industry standard.",
        "Each option is one step further along than the one before, so the gaps between options are treated as equal.",
        "The industry ideas are common starting points for that sector, not recommendations for your business.",
        "Results reflect the answers given; the tool does not inspect your data, systems or policies.",
      ],
      faqs: [
        { q: "How long does the AI readiness assessment take?", a: ["About five minutes. There are 20 multiple-choice questions in five short steps, and nothing to type."] },
        {
          q: "How is my AI readiness score calculated?",
          a: [
            "Seventeen answers are scored from 0 to 3. Each of the five areas has a weight: Digital foundations 10, Data 25, Technology 20, People & processes 20, and Strategy & governance 25. An area earns its weight multiplied by the share of its possible points you scored, and the five area scores add up to your score out of 100. Business size, industry and objective are not scored.",
          ],
        },
        {
          q: "What do the readiness levels mean?",
          a: [
            "Getting Started (0–39) means the groundwork comes first: digital processes, organised data and simple rules for AI. Developing (40–69) means useful foundations with some gaps, where a focused pilot on one process is a sensible next step. Ready to Scale (70–100) means most foundations are in place, so the focus moves to measurable use cases, monitoring and scaling what works.",
          ],
        },
        { q: "Is this a certified AI audit?", a: ["No. It is an indicative self-assessment based on your answers. It is not a certified technical, security or compliance audit, it does not inspect your data, systems or policies, and it does not guarantee any business outcome."] },
        { q: "What happens to my answers?", a: ["Your answers are processed in your browser and held only while the page is open. They are not sent to ClickMasters or saved, so they are cleared if you refresh or close the page. Use Print, Download or Copy to keep your results."] },
        { q: "Should more than one person take the assessment?", a: ["It helps. Asking a manager, someone close to the day-to-day work and someone responsible for IT to answer separately, then comparing results, gives a fairer picture than one person's view."] },
        { q: "How often should we reassess?", a: ["Take it again after you have worked on a gap, or every three to six months while you prepare for AI. Comparing scores shows whether your preparation is working."] },
      ],
      related: ["ai-roi", "ai-complexity"],
    },
    links: [
      { before: "For an overview of how we help businesses adopt AI, see our ", anchor: "AI services for UK businesses", href: "/services/ai-services", after: "." },
      { before: "If you scored well and want to build, read about our ", anchor: "AI development services", href: "/services/ai-services/ai-development", after: "." },
      { before: "If your first opportunity is a repetitive workflow, see ", anchor: "AI automation services", href: "/services/ai-services/ai-automation", after: "." },
      { before: "For requirements that off-the-shelf tools cannot meet, explore ", anchor: "custom AI development", href: "/services/ai-services/custom-ai-development", after: "." },
      { before: "For a longer checklist, read the ", anchor: "AI readiness checklist for UK businesses", href: "/resources/blog/ai-readiness-checklist-uk-businesses", after: "." },
    ],
  },
  {
    id: "ai-roi",
    slug: "ai-automation-roi-calculator",
    image: { src: "/assets/Services/ai-automation/automation-desk-calculator-notebook.webp", alt: "Calculator, notebook and pencil on an office desk" },
    title: "AI Automation ROI Calculator",
    category: "ai",
    seo: {
      primary: "AI automation ROI calculator",
      supporting: ["automation savings calculator", "automation ROI", "time saved by automation", "labour cost savings"],
      note: "/resources/free-tools/ai-roi-calculator targets \"AI ROI calculator\" (a multi-year project model with payback); this page targets the savings from automating one task.",
    },
    icon: "roi",
    summary: "Estimate the hours, labour value, net savings and first-year ROI of automating a repetitive task, with every formula shown.",
    outputs: ["Weekly, monthly and annual hours saved", "Gross value, operating costs and net savings", "First-year net benefit and ROI", "Copy, CSV download or print"],
    keywords: ["roi", "return on investment", "savings", "automation", "calculator", "hours", "labour cost", "payback", "business case"],
    detail: {
      intro:
        "AI automation ROI compares what automating a task could save with what the automation costs. This calculator values the staff time a repetitive task takes today, estimates how much of it automation could remove, and subtracts running and implementation costs to show net savings and a first-year return.",
      audience: "Owners, operations and finance managers building an early business case for automating a task such as data entry, invoice handling, enquiry handling or report preparation.",
      inputs: [
        "How many people do the task, and for how many hours a week",
        "Their average hourly cost and the weeks they work a year",
        "A cautious estimate of the share of the task automation could remove",
        "Optionally, the monthly running cost and one-time implementation cost",
      ],
      results: [
        "Weekly, monthly and annual hours saved",
        "Monthly gross labour value, operating costs and net saving",
        "Annual net saving and first-year net benefit",
        "First-year ROI when an implementation cost is entered",
        "Every formula with your figures",
        "Copy, download as CSV, or print the report",
      ],
      use: "Compare tasks to see which is worth automating first, and test how robust the case is by trying a cautious and an optimistic automation percentage.",
      limits:
        "The results are estimates based on your inputs, not guaranteed savings or actual project costs. Real savings depend on how complex the workflow is, the quality of your data and how well the automation is implemented. Freed-up time becomes a cash saving only if it is redeployed or costs fall.",
    },
    method: [
      "Total weekly hours = employees × hours per employee per week.",
      "Weekly hours saved = total weekly hours × automation % ÷ 100.",
      "Annual hours saved = weekly hours saved × working weeks per year; monthly hours saved = annual hours ÷ 12.",
      "Annual gross labour value = annual hours saved × hourly cost; monthly gross value = annual value ÷ 12.",
      "Monthly net saving = monthly gross value − monthly operating cost. Annual net saving = annual gross value − (monthly operating cost × 12).",
      "First-year net benefit = annual gross value − annual operating cost − one-time implementation cost.",
      "First-year ROI = first-year net benefit ÷ implementation cost × 100. It is not shown when the implementation cost is £0 or blank, rather than dividing by zero.",
      "Each saving is counted once: monthly figures are annual figures divided by 12, never added to them.",
    ],
    page: {
      seoTitle: "AI Automation ROI Calculator | Free Business Tool",
      absoluteTitle: true,
      description: "Calculate potential AI automation savings with our free ROI calculator. Estimate time saved, labour costs and potential return on automation investment.",
      h1: "Free AI Automation ROI Calculator",
      lead: [
        "Estimating costs and benefits before you commit helps you choose which task to automate first, set a realistic budget and agree how success will be measured. Enter figures for one task: the calculator shows hours saved, the gross value of that time, running costs, net savings and, if you enter an implementation cost, first-year ROI, with every formula shown.",
        "Treat the result as a starting point. Actual savings depend on how complex the workflow is, how many exceptions it has, the quality of your data and how well the automation is implemented and adopted.",
      ],
      toolHeading: "Calculate Your Automation Savings",
      steps: [
        "Pick one repetitive task, such as keying in invoices or compiling a weekly report, rather than a whole department.",
        "Under “Current process”, enter how many people do it, the hours each spends on it per week, their average hourly cost and the weeks they work a year.",
        "Under “Automation assumptions”, enter a cautious automation percentage. Exceptions and checks usually stay with people.",
        "Add the monthly running cost and one-time implementation cost if you know them. Blank costs are treated as £0, and first-year ROI needs an implementation cost.",
        "Select “Calculate savings”. Results then update as you change any figure; copy them, download a CSV or print a report.",
      ],
      assumptions: [
        "Monthly figures are a twelfth of the annual figures, which use the working weeks you enter. With 52 weeks, monthly hours are exactly weekly hours × 52 ÷ 12.",
        "Saved hours are valued at the full hourly cost you enter, as if every saved hour has that value to the business.",
        "Operating costs are a flat monthly amount; usage-based costs that grow with volume are not modelled.",
        "First-year ROI divides the first-year net benefit by the one-time implementation cost only. Running costs are already subtracted in the net benefit, so they are not counted twice.",
        "The time staff spend reviewing automated work, and any drop in output during the changeover, are not included unless you reduce the automation percentage to allow for them.",
      ],
      faqs: [
        {
          q: "How is AI automation ROI calculated?",
          a: ["This calculator works out the hours automation could save, values them at your hourly cost, subtracts the monthly running cost for the net saving, then subtracts the one-time implementation cost for the first-year net benefit. First-year ROI is that net benefit divided by the implementation cost, as a percentage."],
        },
        {
          q: "Why is first-year ROI not shown?",
          a: ["ROI needs an implementation cost above £0. Without one, a return cannot be expressed as a percentage of the money invested, so the calculator shows it as not available rather than dividing by zero. The hours, gross value and net savings are still shown."],
        },
        {
          q: "What automation percentage should I use?",
          a: ["Use a figure you can justify, from a pilot, tested results on similar work, or a cautious estimate of the steps that are truly repetitive. Try a cautious and an optimistic figure to see how much the case depends on it. The calculator warns you above 80%."],
        },
        {
          q: "What should I include in the hourly labour cost?",
          a: ["At least the gross hourly pay. For a fuller picture, add employer National Insurance, pension contributions and other employment costs. Use the same basis when comparing different tasks."],
        },
        {
          q: "Are the savings guaranteed?",
          a: ["No. They are estimates based on your inputs, not guaranteed savings or actual project costs. Time saved becomes a cash saving only if it is redeployed to other work, absorbs growth or reduces costs such as overtime."],
        },
        {
          q: "How is this different from the AI ROI & payback calculator?",
          a: ["This calculator values the time that automating one task could free up, with a first-year view. The [AI ROI & payback calculator](/resources/free-tools/ai-roi-calculator) models a whole AI project over several years, including a payback period."],
        },
        {
          q: "Is my data saved?",
          a: ["No. The figures you enter are processed in your browser and are not sent to ClickMasters or stored. Copy, download or print your results if you want to keep them."],
        },
      ],
      related: ["ai-readiness", "ai-complexity"],
    },
    links: [
      { before: "If the numbers look promising, see how we approach ", anchor: "AI automation for repetitive business processes", href: "/services/ai-services/ai-automation", after: "." },
      { before: "Not sure your data and systems are ready? Take the ", anchor: "free AI readiness assessment", href: "/resources/free-tools/ai-readiness-assessment", after: "." },
      { before: "For a multi-year model with payback, use the ", anchor: "AI ROI & payback calculator", href: "/resources/free-tools/ai-roi-calculator", after: "." },
      { before: "For an overview of how we help, see our ", anchor: "AI services for UK businesses", href: "/services/ai-services", after: "." },
    ],
  },
  {
    id: "ai-complexity",
    slug: "ai-project-complexity-estimator",
    image: { src: "/assets/industries/enterprise-saas/enterprise-saas-architecture-whiteboard.webp", alt: "Hand sketching a system plan on a glass whiteboard" },
    title: "AI Project Complexity Estimator",
    category: "ai",
    seo: { primary: "AI project complexity estimator", supporting: ["AI project scoping", "AI project planning", "AI requirements checklist", "AI development complexity"] },
    icon: "complexity",
    summary: "Answer six short sections about your AI project to get a complexity score out of 100, a category breakdown, likely components, phases and the questions to settle first.",
    outputs: ["Score out of 100 and complexity level", "Breakdown across six weighted categories", "Challenges, components and phases", "Copy, download or print the report"],
    keywords: ["ai project", "complexity", "scope", "estimate", "planning", "phases", "requirements", "rag", "agent", "integrations"],
    detail: {
      intro:
        "AI project complexity is how much has to be designed, built, connected, tested and governed for a project to work reliably. It depends less on the idea itself than on what sits around it: the features people need, the AI approach, the data, the systems it must connect to and the security and hosting requirements.",
      audience: "Founders, product owners, operations and IT leads preparing to brief a development partner or an internal team on an AI project.",
      inputs: [
        "About five minutes and a broad idea of the project: no documents needed",
        "The project type, objective, target users and number of user roles",
        "The features, AI capabilities, data, integrations, and security and hosting needs, from checklists",
      ],
      results: [
        "A complexity score out of 100 and a level (Low, Moderate, High or Very High)",
        "Scores for six weighted categories, with the answers that counted in each",
        "A plain explanation of why the project scored as it did",
        "Main technical challenges and likely components",
        "Suggested development phases, questions to clarify and next steps",
        "A report you can copy, download or print",
      ],
      use: "Use the report as the starting point for a project brief: the challenges and questions show what to settle first, and every supplier can then estimate against the same scope.",
      limits:
        "The estimate comes from fixed rules applied to your answers, not from a review of your systems, data or code. It gives no prices or timelines and is not a quotation, and the levels are indicative planning categories rather than industry-certified benchmarks.",
    },
    method: [
      "Every answer adds a fixed number of points to one of six categories: features and users (weight 20), AI architecture (25), data (20), integrations (15), security and compliance (10), and deployment and infrastructure (10).",
      "Each category's score is min(points, cap) ÷ cap × weight, rounded to one decimal place. The caps are 20, 26, 16, 16, 14 and 14 points, so a category reaches its full weight once it is demanding, without every option being ticked.",
      "The overall score is the six category scores added together and rounded: 0–29 Low, 30–59 Moderate, 60–79 High and 80–100 Very High Complexity.",
      "More demanding answers carry more points: for example, an existing AI model adds 2 to AI architecture and a custom model 8; public data adds 1 to data and sensitive or regulated data 7; a legacy system adds 6 to integrations.",
      "Expected user roles add 0 points for 1 role, 2 for 2–3, 4 for 4–6 and 6 for 7 or more. Project name, objective and target users are not scored.",
      "Adding an answer can never lower the score. The complete table of points is shown under the estimator.",
      "Challenges, components, phases, questions and next steps are selected from fixed lists according to your answers, including some combinations (for example, agents without human approval steps).",
      "Everything runs in your browser. Nothing you enter is sent to ClickMasters or stored.",
    ],
    page: {
      seoTitle: "AI Project Complexity Estimator | Free Planning Tool",
      absoluteTitle: true,
      description: "Estimate your AI project's complexity with this free planning tool. Review technical requirements, integrations, development considerations and phases.",
      h1: "Free AI Project Complexity Estimator",
      lead: [
        "Assessing requirements before development starts is the most reliable way to avoid surprises. A short structured look at features, data, integrations and security shows where the effort and the risk are likely to sit, which helps you decide what to build first, what to test early and what to ask a development partner.",
        "Each of those areas pulls complexity in its own way. More features and user roles mean more to design and test; retrieval, agents and custom models need more engineering than calling an existing model; large, real-time or sensitive data needs careful handling; every integration adds a dependency; and audit, compliance and private hosting add design and review work.",
        "This estimator is for founders, product owners and operations or IT leads planning an AI project. Answer six short sections and you will get a score out of 100, a breakdown across six categories with the reasons behind it, the main technical challenges, likely components, suggested phases, questions to clarify and recommended next steps. It does not give prices or timelines.",
      ],
      toolHeading: "Assess Your AI Project",
      steps: [
        "Section A: name the project if you like, then choose its type and describe its objective, target users and number of user roles.",
        "Sections B to F: tick the core features, AI requirements, data, integrations, and security and infrastructure needs that apply. Use the step bar to move back and forth.",
        "Select “See my results” to get your score, level and category breakdown.",
        "Open each category to see exactly which answers counted, and read the challenges, components, phases and questions.",
        "Copy the summary, download or print the full report, or change your answers to compare scenarios.",
      ],
      assumptions: [
        "The weights and points reflect typical relative effort and risk in business AI projects. They are a transparent planning model, not a measured benchmark.",
        "Each answer counts once, in one category. Mobile apps and multi-tenant architecture count under deployment and infrastructure; custom integrations count under integrations.",
        "Category caps mean that adding requirements to an area that is already demanding does not raise the score further.",
        "The score describes technical and organisational complexity, not effort, cost or duration.",
      ],
      faqs: [
        { q: "Does the estimator give a price or a timeline?", a: ["No. It gives an indicative planning view: a complexity score and level, a category breakdown, challenges, components, phases and questions. Prices and timelines depend on detailed requirements and design decisions, so it is not a quotation."] },
        { q: "How is the score calculated?", a: ["Each answer adds fixed points to one of six weighted categories. Each category is scored as min(points, cap) ÷ cap × weight, and the six scores are added together. The full table of points is shown under the estimator, and your results list exactly which answers counted in each category."] },
        { q: "What makes an AI project more complex?", a: ["In this estimator, the largest contributions come from custom AI model development, AI agents, fine-tuning, sensitive or regulated data, real-time data, legacy systems, multiple internal systems, private cloud or on-premise deployment, and high availability, because each adds significant data, engineering, testing or compliance work."] },
        { q: "Are the complexity levels an industry standard?", a: ["No. Low, Moderate, High and Very High are indicative planning categories defined by this tool, not industry-certified benchmarks. Use them to compare options and prioritise questions, not as a formal assessment."] },
        { q: "What if I have not decided on the AI functionality yet?", a: ["Choose “No AI functionality selected yet”. The estimate will flag the open decision, suggest defining the AI use case before building, and point you to the [AI readiness assessment](/resources/free-tools/ai-readiness-assessment)."] },
        { q: "How should I use the results with a development partner?", a: ["Share the report as part of your brief. The challenges and questions show what needs settling first, and giving every supplier the same scope makes their estimates easier to compare."] },
        { q: "Can I compare different versions of the project?", a: ["Yes. Select “Change my answers”, adjust the scope (for example, remove the mobile app or an integration) and see how the score and categories change. Download each report to compare them."] },
        { q: "Is my information saved?", a: ["No. Your answers are processed in your browser and are not sent to ClickMasters or stored. Copy, download or print your report before leaving the page."] },
      ],
      related: ["ai-readiness", "ai-roi"],
    },
    links: [
      { before: "To build the project, see our ", anchor: "AI development services", href: "/services/ai-services/ai-development", after: "." },
      { before: "For a bespoke system, our ", anchor: "custom AI development team", href: "/services/ai-services/custom-ai-development", after: " can work through the open questions with you." },
      { before: "If the project automates a business process, see our ", anchor: "AI automation services", href: "/services/ai-services/ai-automation", after: "." },
      { before: "Not sure your data and processes are ready? Take the ", anchor: "free AI readiness assessment", href: "/resources/free-tools/ai-readiness-assessment", after: "." },
      { before: "To write the scope down, start from the ", anchor: "AI project requirements template", href: "/resources/templates/ai-project-requirements-template", after: "." },
    ],
  },
  {
    id: "serp-preview",
    slug: "seo-meta-tag-generator",
    image: { src: "/assets/Services/ai-automation/automation-analytics-dashboard-laptop.webp", alt: "Website analytics dashboard on a laptop screen" },
    title: "SEO Meta Tag Generator & SERP Preview",
    category: "seo",
    seo: { primary: "SEO meta tag generator", supporting: ["SERP preview tool", "meta description generator", "title tag generator", "meta description length checker"] },
    icon: "serp",
    summary: "Write or generate a page title and meta description, check them against length guidance and keyword checks, and preview them as desktop and mobile search results.",
    outputs: ["Live desktop and mobile preview", "Character counts and SEO checks", "Template-based title and description ideas", "Copy, or download as TXT or JSON"],
    keywords: ["meta title", "meta description", "serp", "snippet", "google preview", "title tag", "seo", "generator", "keyword"],
    detail: {
      intro:
        "SEO meta tags are short pieces of HTML that describe a page to search engines and browsers. The two that matter most for search results are the title tag, which usually becomes the clickable headline, and the meta description, a short summary that may appear underneath it. Together they form much of the search snippet: the few lines someone reads before deciding which result to open.",
      audience: "Website owners, marketers, content editors and developers writing or reviewing page titles and descriptions.",
      inputs: [
        "The page URL, title and meta description",
        "Optionally, a primary keyword, the target audience and the page type",
        "For suggestions, a page topic and your brand name (both optional)",
      ],
      results: [
        "An illustrative desktop or mobile search preview that updates as you type",
        "Character counts, characters remaining and a length status against guidance you can change",
        "Checks for empty fields, repeated words, keyword presence, and readability and clarity",
        "Editable title and description ideas built from fixed templates",
        "Copy the title, the description, both together or the HTML tags; download as TXT or JSON",
      ],
      use: "Fix anything flagged for review, make sure the key words appear before the likely cut-off on mobile, then copy the final text into your content management system.",
      limits:
        "The preview is an illustration, not Google's own rendering, and Google may show a different title or description from the one you write. The checks are editorial guidance rather than ranking rules, and the suggestions come from templates, so they need editing to describe your page accurately. Good metadata can help people choose your result, but it does not guarantee rankings or clicks.",
    },
    method: [
      "Characters are counted as people count them: an accented letter or emoji counts once, and extra spaces are ignored.",
      "Default guidance is 50–60 characters for titles and 140–160 for descriptions. You can change both ranges; they are editorial guidelines, not limits published by Google.",
      "The preview shortens text by its estimated pixel width (about 600 pixels for desktop titles), measured in your browser with a font similar to search results. That is why width and device matter more than a fixed character count.",
      "Repeated words are flagged when a word of three or more letters appears twice in the title, or a word of four or more letters appears three times in the description, ignoring common words such as “and” and “the”.",
      "Keyword checks look for the whole phrase you enter, ignoring capitals and punctuation, in the title, the description and the URL path, and flag it if it appears three or more times in total.",
      "Clarity checks look for text written in capitals, repeated punctuation, a description that repeats the title, generic or placeholder text, sentences over 25 words and a missing final full stop.",
      "Suggestions are built from fixed templates for each page type using only the words you enter. The same input always gives the same suggestions; no AI service or keyword data is used.",
      "Everything runs in your browser. Nothing you type is sent to ClickMasters or stored.",
    ],
    page: {
      seoTitle: "Free SEO Meta Tag Generator & SERP Preview | ClickMasters",
      absoluteTitle: true,
      description: "Create SEO titles and meta descriptions with our free generator. Preview Google-style search snippets and improve your page metadata.",
      h1: "Free SEO Meta Tag Generator and SERP Preview Tool",
      lead: [
        "Titles and descriptions matter because they are often the first thing people see of your page. A clear, accurate title helps search engines understand the page and helps people recognise that it answers their question; a useful description gives them a reason to choose it. Neither guarantees a ranking or a click, but vague, duplicated or missing metadata makes a page easier to overlook.",
        "Google builds each search snippet itself. It usually bases the title on your title tag, but may use other text, such as the main heading, if it judges that a better description of the page, if the title is very long, generic or repeated across pages, or to match a particular search. Descriptions are rewritten even more often: Google may show a passage from the page instead of your meta description.",
        "This generator helps you write metadata that gives Google good material to work with. Type or paste a title and description to see an illustrative desktop or mobile preview as you type, check the length and wording, and generate editable alternatives from templates when you need a starting point.",
      ],
      toolHeading: "Write, Check and Preview Your Meta Tags",
      steps: [
        "Enter the page URL, title and meta description in section A. The preview and analysis update as you type.",
        "Optionally add a primary keyword, target audience and page type in section B to check keyword presence and tailor the suggestions.",
        "Switch between the desktop and mobile previews to see where text may be shortened.",
        "Work through the SEO analysis, fixing anything marked for review. Change the length guidance if your style guide uses different ranges.",
        "Need a starting point? Add a page topic and brand, select “Generate suggestions”, edit the alternatives, and use or copy the ones you like.",
        "Copy the title, the description, both together or the HTML tags, or download everything as a TXT or JSON file.",
      ],
      assumptions: [
        "The default ranges (titles 50–60 characters, descriptions 140–160) are common editorial guidance, not limits published by Google.",
        "Preview widths of about 600 pixels for desktop titles and 920 pixels for descriptions approximate current desktop layouts; mobile widths are narrower.",
        "Text is measured with Arial in your browser, which is close to, but not the same as, the fonts Google uses.",
        "The preview does not show extras such as dates, ratings, site links or images, which Google adds in some results.",
        "Suggestions are generic templates and cannot know what your page actually offers; check every one before using it.",
      ],
      faqs: [
        { q: "How long should a title tag be?", a: ["There is no fixed limit. Around 50–60 characters is common guidance because titles of that length usually fit on desktop, but Google shortens titles by pixel width and device, so wide letters and capitals use up the space faster. Put the most important words first and keep the title specific to the page."] },
        { q: "How long should a meta description be?", a: ["Around 140–160 characters is common guidance. Google shortens descriptions by width, and often sooner on mobile, so make the first sentence work on its own. A shorter description is fine if it says what the page offers."] },
        { q: "Why does Google show a different title or description from mine?", a: ["Google creates snippets automatically. It may use other text, such as the page's main heading or a passage from the page, if it judges that more helpful for a particular search, or if your title is missing, very long, generic or repeated across pages. Accurate, specific metadata makes rewrites less likely, but cannot prevent them."] },
        { q: "Does this tool use AI to write suggestions?", a: ["No. Suggestions are built from fixed templates for each page type, using only the keyword, topic, audience and brand you enter. The same input always gives the same suggestions. The tool does not call an AI service or look up keyword data, so always edit the suggestions to describe your page accurately."] },
        { q: "Will better meta tags improve my rankings?", a: ["Not on their own. Google does not use the meta description as a ranking signal, and the title is one signal among many. Clear, accurate metadata can help people understand and choose your result, but rankings and clicks depend on many other factors."] },
        { q: "Should every page have a unique title and description?", a: ["Yes, for pages you want people to find in search. Unique, specific metadata helps people tell your pages apart. If you have thousands of similar pages, such as product pages, build titles and descriptions from each page's own details."] },
        { q: "How do I add the tags to my website?", a: ["Most content management systems have SEO title and description fields for each page, often provided by an SEO plugin or setting. Paste the copied title and description into those fields. If you edit HTML directly, use “Copy HTML tags” and place the tags inside the page's head element."] },
        { q: "Is anything I type saved or sent anywhere?", a: ["No. The preview, checks and suggestions run in your browser. Nothing you enter is sent to ClickMasters or stored, so copy or download your metadata before leaving the page."] },
      ],
      related: ["schema-generator", "content-brief", "word-counter"],
    },
    links: [
      { before: "Add structured data to the same page with the ", anchor: "free schema markup generator", href: "/resources/free-tools/schema-markup-generator", after: "." },
      { before: "Plan the page content before writing its metadata with the ", anchor: "SEO content brief generator", href: "/resources/free-tools/seo-content-brief-generator", after: "." },
      { before: "Track visits from campaigns that link to the page with the ", anchor: "UTM link builder", href: "/resources/free-tools/utm-link-builder", after: "." },
      { before: "If you are planning a new site or web application, see our ", anchor: "web application development services", href: "/services/software-development/web-application-development", after: "." },
    ],
  },
  {
    id: "schema-generator",
    slug: "schema-markup-generator",
    image: { src: "/assets/industries/enterprise-saas/enterprise-saas-code-on-monitors.webp", alt: "Code on two monitors behind a backlit keyboard" },
    title: "Schema Markup Generator",
    category: "seo",
    seo: { primary: "schema markup generator", supporting: ["JSON-LD generator", "structured data generator", "FAQ schema generator", "LocalBusiness schema", "breadcrumb schema"] },
    icon: "schema",
    summary: "Generate valid JSON-LD for Organisation, LocalBusiness, Service, Article, FAQPage and BreadcrumbList from your own details, with a live preview.",
    outputs: ["Six schema types with dynamic fields", "Live, highlighted JSON-LD preview", "Copy as JSON or a script tag", "Download a .json file"],
    keywords: ["schema", "structured data", "json-ld", "rich results", "faq schema", "local business", "breadcrumb", "organisation", "organization"],
    detail: {
      intro:
        "Structured data is information about a page written in a standard, machine-readable format, so search engines do not have to infer it from the text. It states plainly that a page is an article by a named author, that a business has a particular address and opening hours, or that a section contains questions and answers.",
      audience: "Site owners, developers, marketers and SEO practitioners who want to add structured data without writing JSON by hand.",
      inputs: [
        "The schema type that matches the page",
        "The details for that type, as they appear on the page: for example name and website, address and opening hours, author and dates, questions and answers, or the pages in a breadcrumb trail",
      ],
      results: [
        "Formatted, highlighted JSON-LD that updates as you type",
        "A check that the output is valid JSON with a schema.org @context and @type",
        "Validation messages for missing required fields, URLs, email addresses, dates and opening hours",
        "Copy as JSON or as a ready-to-paste script tag, or download a .json file",
      ],
      use: "Add the markup to the page it describes, check that the same details are visible on that page, then test the live URL before moving on to the next page.",
      limits:
        "The generator covers common properties for six types, not every property Schema.org or Google supports. It checks formats and required fields, but not whether the details are true or whether a page meets Google's guidelines for a feature. Valid markup makes a page eligible for some search features but never guarantees them, and FAQ rich results are shown only for a limited set of sites.",
    },
    method: [
      "Only the fields you fill in are included. Empty optional fields are left out, and nothing is added, guessed or looked up: no coordinates, ratings, reviews, authors or dates are invented.",
      "Required fields are checked, URLs must be full http:// or https:// addresses, email addresses and telephone numbers must look valid, and dates must be real dates in the YYYY-MM-DD format. A modified date cannot be earlier than the published date.",
      "LocalBusiness uses the business type you choose as its @type (for example Plumber, a schema.org subtype of LocalBusiness). Country codes must be two-letter ISO codes, such as GB, and opening hours must follow the schema.org format, such as Mo-Fr 09:00-17:30.",
      "FAQ pairs need both a question and an answer, and the same question cannot appear twice. Breadcrumb items need a name and a full URL; positions are numbered from 1 in the order shown, and the same URL cannot appear twice.",
      "The output is built as a JavaScript object and converted with JSON.stringify, so quotes, backslashes and HTML in your text are escaped correctly. The script-tag version also escapes <, > and &, so text such as </script> cannot break out of the tag.",
      "The finished JSON is parsed again to confirm it is valid JSON with a https://schema.org @context and an @type.",
      "Everything runs in your browser. Nothing you type is sent to ClickMasters or stored, and the preview is never added to this page as structured data.",
    ],
    page: {
      seoTitle: "Free Schema Markup Generator | JSON-LD Structured Data Tool",
      absoluteTitle: true,
      description: "Generate JSON-LD structured data with our free schema markup generator. Create Organisation, Article, Service and other schema types for your website.",
      h1: "Free Schema Markup Generator – Create JSON-LD Structured Data",
      lead: [
        "The vocabulary most structured data uses is Schema.org, a shared set of types (such as Organization, Article and LocalBusiness) and properties (such as name, address and datePublished) supported by the major search engines. JSON-LD is the format Google recommends for writing it: a block of JSON in a script tag, kept separate from the visible content of the page.",
        "Clear structured data helps search engines understand what a page is about and how its details relate to each other. For some types, it also makes a page eligible for enhanced search features, such as breadcrumb trails or article details. Eligibility is not a promise, though: valid markup does not guarantee a rich result, and it is not a shortcut to higher rankings.",
        "This generator builds JSON-LD for six common types from the details you enter, checks them as you go, and gives you markup ready to copy, download and add to your site.",
      ],
      toolHeading: "Choose a Type and Enter Your Details",
      steps: [
        "Choose the schema type that matches the page: your organisation, a local business, a service, an article, an FAQ section or a breadcrumb trail.",
        "Fill in the fields using details exactly as they appear on the page. Required fields are marked with an asterisk; blank optional fields are left out.",
        "For FAQs and breadcrumbs, add, remove and reorder rows as needed.",
        "Watch the JSON-LD preview update as you type, then select “Validate and generate” to check every field and see any problems to fix.",
        "Copy the JSON-LD or the ready-made script tag, or download a .json file.",
        "Add it to the page it describes, then test the live page with Google's Rich Results Test or the Schema Markup Validator.",
      ],
      assumptions: [
        "Only the fields you complete are used; the generator does not add, guess or look up any details.",
        "URLs must be full addresses starting with http:// or https://, dates use the YYYY-MM-DD format, country codes use two-letter ISO codes such as GB, and opening hours use the schema.org format, such as Mo-Fr 09:00-17:30.",
        "Required fields follow the details most useful for each type; Google's own required and recommended properties vary by feature and change over time.",
        "The built-in check confirms valid JSON with a schema.org @context and @type; it does not test every property against Schema.org or Google's requirements.",
      ],
      faqs: [
        { q: "Which schema type should I use?", a: ["Use Organisation (Organization) for your business as a whole, LocalBusiness for a place customers visit, Service for a specific service page, Article for a blog post or guide, FAQPage for questions and answers shown on the page, and BreadcrumbList for the trail from your home page to the current page."] },
        { q: "Will schema markup give me rich results or better rankings?", a: ["Not necessarily. Valid structured data makes a page eligible for some search features, but Google decides whether to show them, and FAQ rich results are shown only for a limited set of sites. Structured data helps search engines understand a page; it is not a ranking shortcut."] },
        { q: "Where do I put the JSON-LD?", a: ["Inside a script tag of type application/ld+json in the HTML of the page it describes, in the head or the body. The “Copy as script tag” button gives you the complete tag. Many content management systems have a header code setting, a custom HTML block or an SEO plugin field for it."] },
        { q: "Why does the generator use “Organization” with a z?", a: ["Schema.org type and property names are fixed identifiers written in American English. The form uses British spelling, but the markup must use Organization exactly, or search engines will not recognise the type."] },
        { q: "Can a page have more than one schema type?", a: ["Yes. A page can have, for example, both Organization and BreadcrumbList markup. Generate each type separately and add each as its own script tag. Check first that your theme or plugins are not already adding the same type."] },
        { q: "Why doesn't the generator add ratings, reviews or coordinates?", a: ["Because it cannot know them. Structured data must reflect real information visible on the page, so the generator only uses what you enter. If you have genuine review data or exact coordinates, add them following Schema.org and Google's documentation."] },
        { q: "How do I check the markup is correct?", a: ["Test the live page with Google's Rich Results Test, which shows eligibility for Google features, and the Schema Markup Validator, which checks against the full Schema.org vocabulary. Then compare every value with what the page shows."] },
        { q: "Is anything I enter saved or sent anywhere?", a: ["No. The markup is generated in your browser and nothing you enter is sent to ClickMasters or stored. Copy or download it before leaving the page."] },
      ],
      related: ["serp-preview", "content-brief", "word-counter"],
    },
    links: [
      { before: "Write the page's title and meta description with the ", anchor: "SEO meta tag generator", href: "/resources/free-tools/seo-meta-tag-generator", after: "." },
      { before: "Plan the content the markup describes with the ", anchor: "SEO content brief generator", href: "/resources/free-tools/seo-content-brief-generator", after: "." },
      { before: "To generate structured data from your page templates on a new site, see our ", anchor: "web application development services", href: "/services/software-development/web-application-development", after: "." },
      { before: "Browse all our ", anchor: "free AI, SEO and business tools", href: "/resources/free-tools", after: "." },
    ],
  },
  {
    id: "word-counter",
    slug: "word-counter",
    image: { src: "/assets/Services/generative-ai/generative-ai-tabbed-documents.webp", alt: "Stack of documents marked with colourful sticky tabs" },
    title: "Word Counter & Content Analyser",
    category: "seo",
    seo: { primary: "word counter", supporting: ["character counter", "text analyser", "reading time calculator", "sentence counter"] },
    icon: "words",
    summary: "Paste your text to count words, characters, sentences, paragraphs and lines, estimate reading time and see headings and repeated words.",
    outputs: ["Words, characters, sentences, paragraphs, lines", "Reading time at a speed you choose", "Markdown headings and repeated words", "Copy the analysis or the text"],
    keywords: ["word count", "character count", "reading time", "sentences", "paragraphs", "lines", "headings", "readability", "word frequency"],
    detail: {
      intro:
        "A word counter measures the length of a piece of text: words, characters with and without spaces, sentences, paragraphs and lines. This one also estimates reading and speaking time, flags long sentences, lists Markdown headings and shows the words and two-word phrases you repeat most.",
      audience: "Writers, editors, students and marketers working to a word or character limit, or checking a draft before it is published.",
      inputs: ["Up to 200,000 characters of plain text or Markdown, pasted or typed"],
      results: [
        "Words, characters with and without spaces, sentences, paragraphs and lines",
        "Reading time at a speed you choose (200 words per minute by default) and speaking time at 130",
        "A content-length indicator and sentence statistics",
        "Markdown headings, and the most repeated words and two-word phrases",
        "An analysis summary and your text, each with a copy button",
      ],
      use: "Check a draft against a brief's target length or a platform's character limit, trim overlong sentences and repeated words, or time a talk before you give it.",
      limits:
        "Counts follow fixed, documented rules, so unusual abbreviations or formatting can affect the sentence count. It does not check grammar, spelling, plagiarism or whether text was written by AI, and word count alone says nothing about quality.",
    },
    method: [
      "Words: text is split at spaces (including non-breaking spaces), line breaks, em and en dashes and double hyphens. A piece counts if it contains a letter or digit in any language, so emoji and punctuation on their own are not words. Contractions (don't), possessives (businesses'), hyphenated words (well-known), decimals (3.5) and abbreviations (e.g.) each count as one word.",
      "Characters: counted as you see them, so an emoji or an accented letter counts once. Line breaks count as characters with spaces; every kind of space is left out of characters without spaces.",
      "Lines: every line, including blank lines between paragraphs; blank lines at the very end are ignored. Paragraphs: blocks of text separated by blank lines. Markdown headings are not paragraphs, and a list without blank lines is one paragraph.",
      "Sentences: a sentence ends at . ! ? or …, unless the next word starts with a lower-case letter or the word is a common abbreviation (Mr., Dr., St., e.g., U.K.) or an initial (J.). Each list item and any text without an end mark also counts. This is approximate: no rule-based counter detects every sentence perfectly.",
      "Reading time: words ÷ reading speed, rounded up to a whole minute, with a minimum of 1 minute when there is text. The default is 200 words per minute; speaking time uses 130.",
      "Headings: Markdown only. Lines starting with # to ###### and a space, or a single line underlined with === or ---. Lines inside ``` code blocks are ignored.",
      "Frequency: words are lower-cased and stripped of punctuation and a final 's. Common words (such as the, and, don't), single letters and numbers are ignored. Only words and two-word phrases used at least twice are listed; phrases never cross punctuation.",
      "Your text is analysed in your browser as you type. It is not sent to ClickMasters or anyone else, and it is not saved.",
    ],
    page: {
      seoTitle: "Free Word Counter & Text Analyser | ClickMasters",
      absoluteTitle: true,
      description: "Count words, characters and sentences with our free online word counter. Analyse paragraphs, headings and estimated reading time instantly.",
      h1: "Free Word Counter & Content Analyser",
      lead: [
        "Paste or type your text to count words, characters, sentences, paragraphs and lines as you write. The analyser also estimates reading time, shows how long your sentences are, lists any Markdown headings and highlights the words and phrases you repeat most.",
        "It is useful whenever length matters: a university essay with a word limit, a meta description or social post with a character limit, a blog post written to a brief, or a talk that has to fit a time slot. Every count follows rules set out on this page, and your text never leaves your browser.",
      ],
      toolHeading: "Paste or Type Your Text",
      steps: [
        "Paste your text into the box or type directly. Every count updates as you go.",
        "Separate paragraphs with a blank line. To have headings recognised, use Markdown, such as “## Heading”.",
        "Check the counts against your limit, and choose a reading speed if your readers are likely to be faster or slower than 200 words per minute.",
        "Look at the sentences over 25 words and the most repeated words and phrases to decide what to tighten.",
        "Copy the full analysis or your text. “Clear text” empties the box (you can undo it); “Reset analysis” also restores the default reading speed.",
      ],
      assumptions: [
        "Reading speeds vary with the reader, the subject and the screen. 200 words per minute is a common planning figure for on-screen reading; use the speed setting if your audience differs.",
        "Sentence detection uses punctuation rules, so unusual abbreviations or lower-case sentence starts can change the count slightly.",
        "Languages written without spaces between words, such as Chinese or Japanese, are counted per run of text rather than per word.",
        "Frequency figures show repetition only. They are not a keyword or ranking score.",
      ],
      faqs: [
        { q: "How does the word counter count words?", a: ["Text is split at spaces, line breaks and dashes, and each piece containing at least one letter or digit counts as a word. Contractions such as “don't”, hyphenated words such as “well-known” and numbers such as “3.5” each count once; emoji and punctuation on their own are not counted."] },
        { q: "How is reading time calculated?", a: ["The word count is divided by the reading speed (200 words per minute unless you choose another) and rounded up to the next whole minute, so any text with words takes at least 1 minute. Speaking time uses 130 words per minute."] },
        { q: "Does it count characters with or without spaces?", a: ["Both. Characters with spaces include spaces and line breaks; characters without spaces leave out every kind of space. Emoji and accented letters count as one character each, as you see them."] },
        { q: "Why might the sentence count differ from my word processor?", a: ["Sentences are detected with punctuation rules: a full stop, question mark, exclamation mark or ellipsis ends a sentence unless the next word starts in lower case or the word is a common abbreviation such as “Dr.” or “e.g.”. Word processors use their own rules, so small differences are normal."] },
        { q: "How many words should a blog post be?", a: ["There is no single right length. It depends on the search intent, how much the subject needs explaining and what readers expect: a focused answer might need a few hundred words, a thorough guide a few thousand. No word count guarantees rankings. The [SEO content brief generator](/resources/free-tools/seo-content-brief-generator) helps you plan length around the topic."] },
        { q: "What does the most frequent words list show?", a: ["How often each word and two-word phrase appears, after removing common words such as “the”, and its share of all words. Use it to spot accidental repetition. It is not a keyword-density target: search engines do not rank pages by keyword density."] },
        { q: "Is my text stored or sent anywhere?", a: ["No. The analysis runs in your browser as you type. Your text is not sent to ClickMasters or anyone else and is not saved, so copy anything you need before you leave the page."] },
        { q: "Can it check grammar, plagiarism or AI-written text?", a: ["No. It counts and measures text. It is not a grammar, plagiarism or AI-detection service."] },
      ],
      related: ["content-brief", "serp-preview", "utm-builder"],
    },
  },
  {
    id: "content-brief",
    slug: "seo-content-brief-generator",
    image: { src: "/assets/Services/generative-ai/generative-ai-stylus-drafting.webp", alt: "Hand drafting on a tablet with a stylus" },
    title: "SEO Content Brief Generator",
    category: "seo",
    seo: { primary: "SEO content brief generator", supporting: ["content brief template", "SEO article outline", "blog brief for writers"] },
    icon: "brief",
    summary: "Turn a topic and keywords into an editable content brief with a title, outline, questions, keyword placement and checklist.",
    outputs: ["SEO title, H1 and objective", "H2/H3 outline and questions", "Keyword placement and link ideas", "Copy or download the brief"],
    keywords: ["content brief", "seo brief", "outline", "keywords", "article plan", "content plan", "writer brief"],
    detail: {
      intro:
        "Enter a topic, keywords, audience, search intent, content type and target length, and get a structured brief in Markdown that you can edit on the page before sharing it with a writer or using it yourself.",
      audience: "Content managers, SEO specialists and business owners briefing a writer or agency, or planning their own article or service page.",
      inputs: [
        "The topic, primary keyword and any supporting keywords you have researched",
        "The target audience and country",
        "The search intent and content type: guide, how-to, blog post, comparison, list article, service page or landing page",
        "A minimum and maximum word count",
      ],
      results: [
        "A proposed SEO title, H1 and a prompt for the meta description",
        "The article objective and an H2/H3 outline for the content type",
        "Questions to answer and where to use each keyword",
        "Internal-link ideas, a quality checklist and a call-to-action recommendation",
        "Copy, or download as Markdown or text, including your edits",
      ],
      use: "Give writers a consistent starting point, so that drafts match the search intent and answer the questions readers are likely to ask.",
      limits: "It fills fixed templates with your inputs. It does not use live search results, keyword volumes or AI, so research your keywords separately and compare the outline with pages that currently rank.",
    },
    method: [
      "Built from fixed templates for each content type and search intent, filled in with your topic, keywords, audience and country.",
      "It does not use live Google results, keyword volume data or an AI model.",
      "The brief opens in an editable box: change anything before copying or downloading it.",
    ],
    page: {
      seoTitle: "SEO Content Brief Generator: Free Template",
      description: "Turn a topic and keywords into an editable SEO content brief with a title, H2/H3 outline, questions, keyword placement and checklist. No AI or sign-up.",
      h1: "SEO Content Brief Generator",
      toolHeading: "Enter Your Topic and Keywords",
      steps: [
        "Research your primary and supporting keywords first with your own keyword tool or Search Console data: the generator has no keyword data.",
        "Enter the topic, keywords, audience and country, then choose the search intent and content type.",
        "Set a word range that suits the topic and the pages that currently rank for it.",
        "Select “Generate brief”, then edit the brief in the box: add your own angle, examples and sources.",
        "Copy the brief, or download it as Markdown or text, for your writer.",
      ],
      assumptions: [
        "Each content type has a fixed outline template that your topic and keywords fill in.",
        "The country shapes spelling, currency and examples. The UK and its nations get UK wording; any other country is named in the brief.",
        "Up to 15 supporting keywords are used, after removing duplicates and the primary keyword.",
        "The suggested length is the midpoint of your range, rounded to the nearest 100 words.",
      ],
      faqs: [
        { q: "Does the generator use AI or live search results?", a: ["No. It fills fixed templates with your topic, keywords, audience and chosen intent. It does not use live Google results, keyword volumes or an AI model, so research your keywords separately and edit the brief before use."] },
        {
          q: "Which search intent should I choose?",
          a: ["Informational when readers want to learn or understand something, commercial investigation when they are comparing options, transactional when they are ready to buy, book or enquire, and navigational when they are looking for a specific brand or page. Searching for your keyword and looking at the results that appear is the best guide."],
        },
        { q: "Can I edit the brief?", a: ["Yes. The brief opens in an editable box, and the copy and download buttons use your edited version. Generating again replaces your edits, so you are asked to confirm first."] },
        { q: "What content types are supported?", a: ["Guides and long-form articles, how-to tutorials, blog posts, comparison articles, list articles, service pages and landing pages. Each has its own outline template."] },
      ],
      related: ["word-counter", "serp-preview", "schema-generator"],
    },
    links: [
      { before: "For examples of how we structure long-form content, browse our ", anchor: "software and AI guides", href: "/resources/guides", after: "." },
    ],
  },
  {
    id: "utm-builder",
    slug: "utm-link-builder",
    image: { src: "/assets/Services/ai-services/ai-services-analytics-laptop.webp", alt: "Laptop showing campaign charts on a sunlit desk" },
    title: "UTM Link Builder",
    category: "marketing",
    seo: { primary: "UTM link builder", supporting: ["UTM generator", "campaign URL builder", "UTM parameters", "campaign tracking URL"] },
    icon: "utm",
    summary: "Add correctly encoded UTM tags to any URL, keeping existing parameters and #sections, so campaign traffic is reported consistently in your analytics.",
    outputs: ["Validated, correctly encoded campaign URL", "Parameter breakdown with copy buttons", "Replace-or-keep handling of existing UTM tags", "Download as TXT or CSV"],
    keywords: ["utm", "campaign url", "tracking link", "google analytics", "ga4", "utm builder", "utm generator", "link tagging", "naming convention"],
    detail: {
      intro:
        "UTM parameters are short tags added to the end of a link (utm_source, utm_medium, utm_campaign, and optionally utm_term and utm_content) that tell your analytics where a visit came from. The page people land on does not change; the tags only label the visit in your reports.",
      audience: "Marketers, business owners and agencies sharing links in emails, social posts, adverts, partner content or printed QR codes who want campaign visits reported consistently.",
      inputs: [
        "The landing page URL, including https://",
        "Campaign source, medium and name, with suggestions you can click",
        "Optionally, a campaign term and content label",
        "If the URL already has UTM tags, whether to replace or keep them",
      ],
      results: [
        "The tagged URL, updating as you edit",
        "A breakdown of each UTM parameter, with a copy button for each",
        "Warnings about capitals, spaces, special characters, http:// and replaced tags",
        "Downloads as a TXT file (URL) or CSV file (parameters)",
      ],
      use: "Agree a naming convention, such as lower case with hyphens, build every campaign link the same way, and keep a record of the links you create so reports group traffic correctly.",
      limits: "The builder checks the URL's format, not whether the page loads or has analytics installed. UTM tags organise reporting but cannot guarantee accurate attribution. Test each link before you share it.",
    },
    method: [
      "The URL is trimmed and parsed with the browser's built-in URL API. Only full http:// and https:// addresses with a real domain are accepted; addresses containing a username or password are refused.",
      "Existing query parameters are kept exactly as written and in their original order, and any #section stays at the end of the URL.",
      "Existing UTM parameters are detected with URLSearchParams (in any capitalisation). If there are any, you choose: replace them all with your new values, or keep them and add only the ones that are missing. The finished URL never contains the same UTM parameter twice.",
      "Values are trimmed and repeated spaces collapsed, then encoded with URLSearchParams, using %20 for spaces. Empty optional values are left out.",
      "Everything runs in your browser. Nothing you enter is sent to ClickMasters or stored.",
    ],
    page: {
      seoTitle: "Free UTM Link Builder | Campaign URL Generator",
      absoluteTitle: true,
      description: "Create trackable campaign URLs with our free UTM link builder. Add source, medium and campaign parameters to organise your marketing analytics.",
      h1: "Free UTM Link Builder – Create Campaign Tracking URLs",
      lead: [
        "UTM parameters are tags added to the end of a link that tell analytics tools such as Google Analytics where a visitor came from. Marketers use these campaign tracking URLs so that visits from a newsletter, a LinkedIn post or a partner's website are reported under clear, consistent labels instead of being grouped as “direct” or “referral” traffic.",
        "Each parameter answers a different question. The source (utm_source) is where the link appeared, such as newsletter or linkedin; the medium (utm_medium) is the type of channel, such as email or social; and the campaign (utm_campaign) names the promotion. The optional term (utm_term) usually holds a paid search keyword, and content (utm_content) tells apart links in the same campaign, such as two buttons in one email.",
        "Because reports group visits by exact value, consistent naming matters: “Email” and “email” appear as separate rows. To use the tool, paste your landing page URL, fill in the source, medium and campaign, add a term or content value if you need one, and copy or download the finished link. UTM tags organise your reporting; they do not affect search rankings or guarantee perfect attribution.",
      ],
      toolHeading: "Build Your Campaign URL",
      steps: [
        "Paste the full landing page URL, including https://. Existing parameters and any #section are kept.",
        "Enter the source, medium and campaign name, or click a suggestion. Use the naming helper to build a consistent campaign name.",
        "Add a term or content value if you need one; empty optional fields are left out.",
        "If the URL already has UTM tags, choose whether to replace or keep them, then select “Build campaign URL”.",
        "Copy the URL or a single parameter, or download the URL (TXT) or parameters (CSV). Open the link once to check it, and confirm the visit appears in your analytics.",
      ],
      assumptions: [
        "Values are encoded exactly as typed after trimming. The builder warns about capitals, spaces and special characters but changes them only if you select “Tidy values”.",
        "UTM parameter names are matched in any capitalisation, so utm_source and UTM_SOURCE count as the same tag.",
        "Only the five standard UTM parameters are managed. Other parameters, including other tracking tags, are kept as they are.",
        "Spreadsheet formulas are neutralised in the CSV download: a value starting with =, +, - or @ is prefixed with an apostrophe.",
      ],
      faqs: [
        { q: "What do utm_source, utm_medium and utm_campaign mean?", a: ["utm_source is where the link appears, such as newsletter, linkedin or a partner site. utm_medium is the type of channel, such as email, social or cpc. utm_campaign names the promotion, such as spring-offer-2027. utm_term and utm_content are optional: usually the paid keyword, and a label to tell apart links in the same campaign."] },
        { q: "Which UTM parameters are required?", a: ["This builder requires source, medium and campaign, the three most analytics tools need to report a campaign clearly. Term and content are optional and are left out of the link when empty."] },
        { q: "Should UTM values be lower case?", a: ["Usually, yes. Most analytics tools treat values as case-sensitive, so “Email” and “email” are reported separately. Agree a convention, such as lower case with hyphens, and use it every time. “Tidy values” applies that convention for you."] },
        { q: "What happens if my URL already has parameters or a #section?", a: ["Existing parameters are kept exactly as they are and the UTM tags are added after them, with any #section left at the end. If the URL already contains UTM tags, you choose whether to replace them or keep them; the finished link never contains the same UTM tag twice."] },
        { q: "Should I add UTM tags to links within my own website?", a: ["No. Use them on links placed elsewhere, such as emails, adverts, social posts and partner sites. Tagging links between pages of your own site can start a new session or overwrite the original source of the visit in many analytics tools."] },
        { q: "Do UTM parameters affect SEO?", a: ["UTM tags do not improve rankings. If tagged links are shared publicly, a canonical tag on the page that points to the clean address helps search engines treat them as the same page. The [SEO meta tag generator](/resources/free-tools/seo-meta-tag-generator) can create one."] },
        { q: "Can I use UTM links with QR codes?", a: ["Yes. Build the tagged URL here, then use it in your QR code generator, with a medium such as qr or print, so visits from printed material are reported separately. This tool does not create QR codes itself."] },
        { q: "Is anything I enter saved?", a: ["No. The link is built in your browser and nothing is sent to ClickMasters or stored. Copy or download your links before you leave the page."] },
      ],
      related: ["serp-preview", "content-brief", "word-counter"],
    },
  },
];

export const HUB_TOOL_IDS = HUB_TOOLS.map((t) => t.id);
export const findHubTool = (id: string) => HUB_TOOLS.find((t) => t.id === id);
export const hubToolPath = (t: { slug: string }) => `${TOOLS_BASE}/${t.slug}`;
