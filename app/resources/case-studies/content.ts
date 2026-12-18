// Copy for the /resources/case-studies hub (Case Studies Library SEO pack, section 5).
// Entries, categories and labels live in ./_data/entries.ts; counts and lists on the
// hub are calculated from that data, never hard-coded.

export const PATH = "/resources/case-studies";

export const SEO = {
  title: "Software Development & AI Case Studies",
  description:
    "Explore software development and AI case studies: AI automation, SaaS, web and mobile apps, enterprise systems and cloud.",
};

export const HERO = {
  eyebrow: "Case studies and use cases",
  title: "Software Development & AI",
  titleAccent: "Case Studies and Use Cases",
  lead:
    "See how software and AI projects come together in practice: the business problem, the architecture, the technology choices and the trade-offs. This library covers projects across AI, custom software and cloud, from AI document processing and customer portals to SaaS platforms and cloud migrations. The published case studies are illustrative: they show how we would approach each type of project, without client names or measured results.",
  audience:
    "It is written for business owners and founders weighing up a project, technology leaders comparing approaches, product managers planning a roadmap and engineering teams looking for practical implementation detail.",
};

/** "How to read the labels", shown in the hero figure. */
export const LABELS = [
  { classification: "client", text: "Work ClickMasters delivered." },
  {
    classification: "study",
    text: "Illustrative: how we would design and build this type of system, covering the problem, architecture, delivery approach and expected benefits. Not a specific client project, and no measured results.",
  },
] as const;

/** Featured entries (pack: no "most popular" or "most successful" labels). */
export const FEATURED_SLUGS = [
  "rag-internal-knowledge-assistant",
  "replace-spreadsheets-with-software",
  "multi-tenant-saas-architecture",
  "offline-inspection-app",
];

/**
 * The six example project types the page showed before the library existed
 * (entries A09, A10, F52, F55, F56, H80). Each needs a full page before it gets
 * its own URL, so they are listed without links. Not named client results.
 */
export const EXAMPLE_TYPES = [
  { id: "A10", tag: "Healthcare", title: "Radiology Diagnostics Support with Computer Vision", text: "Vision models that help clinicians review medical imagery and prioritise cases for triage, built with privacy and compliance in mind.", image: "/assets/Studies/Case6.webp", alt: "Clinicians reviewing an MRI scanner display in a modern hospital room" },
  { id: "A09", tag: "Finance", title: "Automated Financial Fraud Detection & Compliance", text: "Anomaly detection models that flag unusual transactions in real time, deployable on private, isolated infrastructure.", image: "/assets/Studies/Case1.webp", alt: "Digital vault surrounded by streams of encrypted data" },
  { id: "F55", tag: "Retail", title: "Demand Prediction & Inventory Sync", text: "Forecasting that combines sales history and market signals so supply-chain planners can reduce stock-outs and over-production.", image: "/assets/Studies/Case2.webp", alt: "Automated retail warehouse with robotic arms and clothing racks" },
  { id: "F56", tag: "Logistics", title: "Real-Time Fleet Routing Automation", text: "Fleet monitoring, routing engines and automated dispatch maps driven by historical and live traffic data.", image: "/assets/Studies/Case3.webp", alt: "World map dashboard showing global logistics routes" },
  { id: "F52", tag: "Education", title: "Custom LLM Learning Copilots", text: "Interactive learner dashboards, adaptive practice content and progress analytics powered by large language models.", image: "/assets/Studies/Case4.webp", alt: "Student using a VR headset and tablet at a study desk" },
  { id: "H80", tag: "Agriculture", title: "Multispectral Crop Health Monitoring", text: "Computer vision that classifies crop stress and disease from drone and satellite imagery.", image: "/assets/Studies/Case5.webp", alt: "Drones flying over green crop fields with highlighted analysis overlays" },
];

/** Kept from the previous page (pack: "keep the existing three-stage section"). */
export const APPROACH = {
  title: "How We Approach Projects",
  steps: [
    { title: "Discovery", text: "We map your data, systems and goals, and agree what success looks like before any code is written." },
    { title: "Proof of Concept", text: "A focused prototype lets you validate accuracy and value on your own data before committing to a full build." },
    { title: "Build & Integrate", text: "Sprint-based delivery with regular progress reviews, integrated with the tools and platforms your team already uses." },
  ],
};

/** /portfolio is left out while it is noindex (pack section 5). */
export const RELATED = [
  { label: "Resources hub", href: "/resources" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
];
