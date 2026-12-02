// Copy for the /resources/free-tools hub (Free Tools pack, section 3). Tool data:
// ./_data/tools.js. Counts and lists on the hub are calculated from that data.

export const PATH = "/resources/free-tools";

export const SEO = {
  title: "Free Software Development Tools & Calculators",
  description:
    "Free software development and AI calculators: AI ROI, AI readiness, software and app effort estimates, SaaS MRR and pricing, cloud and database planners.",
};

export const HERO = {
  eyebrow: "Free Tools & Calculators",
  title: "Free Software Development",
  titleAccent: "Tools & Calculators",
  lead:
    "Practical, free tools to help you think through software and AI decisions: estimate project effort, model AI returns, check your AI readiness, plan SaaS revenue and size cloud and database costs. Every tool shows how it calculates its results, and every assumption can be checked.",
  audience:
    "All tools are free to use, need no sign-up, and run entirely in your browser. Nothing you enter is sent to ClickMasters or stored. Results are planning estimates based on what you enter, not quotes or guaranteed outcomes.",
};

export const HOW_TO_USE = {
  title: "How to Use These Tools",
  steps: [
    { title: "Start with your own numbers.", text: "The default values are examples. Replace them with figures from your business." },
    { title: "Read “How it is calculated”.", text: "Every tool shows its formula or scoring method." },
    { title: "Check the assumptions.", text: "The cost estimators let you edit every assumption, and the cloud planner uses only prices you enter." },
    { title: "Use ranges, not single figures.", text: "Treat results as a starting point for planning and conversations." },
    { title: "Take the next step.", text: "Each tool links to a relevant guide, example project and service." },
  ],
};

export const UNDERSTANDING = {
  title: "Understanding Estimates and Results",
  points: [
    ["Estimates are not quotes.", "Effort and cost depend on detailed requirements, design decisions and risks that no calculator can see."],
    ["“Value of time saved” is not cash saved.", "It becomes a saving only if the time is redeployed or costs fall."],
    ["Revenue is not profit.", "The SaaS pricing calculator deducts only the costs you enter."],
    ["Run-rate is not revenue.", "ARR here is MRR × 12, an annualised run rate."],
    ["Scores are self-assessments.", "Readiness and complexity scores reflect your answers, not an audit."],
  ],
};

export const RELATED_GUIDES = [
  { label: "How to Prepare Your Business for AI Adoption", href: "/resources/guides/how-to-prepare-for-ai-adoption" },
  { label: "How to Write a Software Requirements Specification", href: "/resources/guides/software-requirements-specification-guide" },
  { label: "How to Build a SaaS MVP", href: "/resources/guides/how-to-build-a-saas-mvp" },
  { label: "PostgreSQL Database Design Guide", href: "/resources/guides/postgresql-database-design" },
  { label: "REST API Design Guide", href: "/resources/guides/rest-api-design-guide" },
];

/** Plain text: used verbatim in the FAQPage JSON-LD. */
export const FAQS = [
  { q: "Are these tools really free?", a: ["Yes. There is no charge, no sign-up and no email required."] },
  { q: "Do you store or see what I enter?", a: ["No. The calculations run in your browser and nothing you enter is sent to us or saved."] },
  { q: "Is the cost calculator's result a quote?", a: ["No. It gives an indicative effort range from assumptions you can see and change. A real estimate needs a discussion of your requirements."] },
  { q: "Why does the cost calculator ask for my own day rate?", a: ["Rates vary widely by supplier, location, seniority and engagement model. Using your own rate keeps the result transparent. The tool shows effort in person-days if you leave it blank."] },
  { q: "How accurate is the AI ROI calculator?", a: ["It is exactly as accurate as the figures you enter. It uses simple, documented formulas and does not predict the outcome of a specific project. A pilot is the best way to replace assumptions with measured results."] },
  { q: "How is the AI readiness score calculated?", a: ["Each of eight answers scores 0 to 3. The total is converted to a score out of 100 and mapped to one of four bands. Areas scored 0 or 1 are shown as gaps, with suggested next steps."] },
  { q: "Where do the cloud hosting prices come from?", a: ["From you. The planner has no built-in provider prices because they change and vary by region. An \"illustrative example\" button fills in made-up sample numbers to show how it works."] },
  { q: "Can I discuss my results with someone?", a: ["Yes. Contact us with your results and a short description of your project, and we will suggest a sensible next step."] },
];
