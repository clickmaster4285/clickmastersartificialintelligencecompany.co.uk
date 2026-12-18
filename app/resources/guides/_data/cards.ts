/*
 * Guide cards for /resources/guides (search, filters, featured), the homepage guides
 * section and "more guides" on guide pages. Content type: "guide" (app/lib/content-cards.ts).
 *
 * Moved here from app/resources/blog/content.ts on 3 Dec 2026 when the blog and guides
 * hubs were separated: every item in this library is a guide, so it belongs to the
 * guides hub only. Derived at build time from the registry (./entries.ts, published
 * guides only) and the text (./articles.ts); nothing is duplicated.
 */
import { formatLongDate, type ContentCard, type ContentCategory } from "../../../lib/content-cards";
import { GUIDE_ARTICLES, isGuideArticleComplete } from "./articles";
import {
  GUIDE_TYPE_LABEL, PUBLISHED_GUIDES, guideClusterOf, guidePath, type Guide, type GuideClusterKey,
} from "./entries";

/**
 * Guide categories: each groups existing guide clusters, so a category only shows when it
 * holds at least one published guide. No category routes exist (in-page filters only).
 */
export const GUIDE_CATEGORIES: (ContentCategory & { clusters: GuideClusterKey[] })[] = [
  {
    id: "software-development",
    title: "Software Development",
    description:
      "Planning and building business software: requirements, build-or-buy decisions, web and mobile delivery, and APIs.",
    clusters: ["custom-software", "web", "mobile"],
    services: [
      { label: "Software development services", href: "/services/software-development" },
      { label: "Custom software development", href: "/services/software-development/custom-software-development" },
      { label: "Web application development", href: "/services/software-development/web-application-development" },
      { label: "Mobile app development", href: "/services/software-development/mobile-app-development" },
    ],
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    description:
      "How AI applications are built in practice, from retrieval-augmented generation (RAG) to evaluation, with the trade-offs explained.",
    clusters: ["ai"],
    services: [
      { label: "AI development services", href: "/services/ai-services/ai-development" },
      { label: "RAG development", href: "/services/ai-services/rag-development" },
    ],
  },
  {
    id: "business-technology",
    title: "Business Technology",
    description:
      "Practical guides for founders and operations leaders: launching a SaaS product and preparing a business for AI adoption.",
    clusters: ["saas-crm-erp", "business-technology"],
    services: [
      { label: "MVP and SaaS development", href: "/services/software-development/mvp-saas-development" },
      { label: "AI consultancy and strategy", href: "/services/ai-services/ai-consulting-strategy" },
      { label: "ERP and CRM development", href: "/services/enterprise-cloud/erp-crm-development" },
    ],
  },
  {
    id: "engineering-architecture",
    title: "Engineering & Architecture",
    description:
      "Technical foundations that decide how well software ages: architecture choices, data modelling and the systems underneath.",
    clusters: ["architecture", "cloud-devops-data"],
    services: [
      { label: "Microservices architecture", href: "/services/software-development/microservices-architecture" },
      { label: "Database design and development", href: "/services/enterprise-cloud/database-design" },
      { label: "Cloud and DevOps", href: "/services/enterprise-cloud/cloud-devops" },
    ],
  },
];

/**
 * Card images (1200x750 WebP; the files live in /public/assets/Blogs/ for historical
 * reasons, named after the guide slug). Photos from Unsplash, free to use under the
 * Unsplash License (not Unsplash+). Topic illustrations.
 */
const IMAGES: Record<string, { alt: string; credit: string }> = {
  "how-to-build-a-rag-application": { alt: "Iridescent pink and turquoise geometric facets, an abstract image of how AI models connect information", credit: "Google DeepMind (unsplash.com/photos/_wG-sQ40_H4)" },
  "how-to-prepare-for-ai-adoption": { alt: "Flowing orange, pink and green abstract artwork representing data patterns used by AI", credit: "Google DeepMind (unsplash.com/photos/pLh_n9pnRhw)" },
  "software-requirements-specification-guide": { alt: "Person writing requirements on colourful sticky notes on a dark planning wall", credit: "Vitaly Gariev (unsplash.com/photos/PAYitTwkMwQ)" },
  "rest-api-design-guide": { alt: "Laptop screen showing colourful syntax-highlighted code in a dark room", credit: "Vishnu Kalanad (unsplash.com/photos/evzHeMgbKOg)" },
  "how-to-publish-an-app": { alt: "Hand holding a smartphone with a grid of colourful app icons on its home screen", credit: "Georgiy Lyamin (unsplash.com/photos/aV1aWHIWtY0)" },
  "how-to-build-a-saas-mvp": { alt: "Founder working on a laptop in a bright office in front of a chalkboard of product sketches", credit: "Vitaly Gariev (unsplash.com/photos/Q3xWisdE54Q)" },
  "postgresql-database-design": { alt: "Abstract 3D blocks in purple and green linked by translucent panels, suggesting structured data", credit: "Google DeepMind (unsplash.com/photos/D_YZmKGSyic)" },
  "custom-software-vs-off-the-shelf-software": { alt: "Team gathered around a laptop in a bright office, weighing up a software decision together", credit: "Vitaly Gariev (unsplash.com/photos/yd_RKGH_RH4)" },
  "custom-ai-development-planning-guide": { alt: "Custom AI development planning at a glance: from business problem and requirements to data, AI approach, MVP and run and improve, with a decision gate at each stage", credit: "Original diagram by ClickMasters" },
  "ai-agent-development-guide": { alt: "AI agent development at a glance: a request is understood, an approved tool is chosen and checked, the action is validated, and a person approves consequential steps before the result is returned", credit: "Original diagram by ClickMasters" },
  "enterprise-rag-implementation-guide": { alt: "Enterprise RAG implementation at a glance: approved company content is ingested, chunked and indexed with permissions, then retrieved, reranked and passed to a language model to produce an answer with source citations", credit: "Original diagram by ClickMasters" },
  "ai-automation-implementation-guide-uk-businesses": { alt: "AI automation implementation at a glance: choose the process, map the workflow, plan the architecture, test with real cases, add human approval and monitor, with rules, AI and people each handling the steps they suit", credit: "Original diagram by ClickMasters" },
  "ai-integration-planning-guide": { alt: "AI integration planning at a glance: ERP, CRM and other business systems connected to AI through middleware, permissions, business rules and human review", credit: "Original diagram by ClickMasters" },
  "ai-governance-framework-for-businesses": { alt: "AI governance framework at a glance: principles, roles, inventory and risk tiers, risk assessment, usage policy, vendor review and monitoring, built on UK GDPR, ICO guidance and voluntary standards", credit: "Original diagram by ClickMasters" },
  "monolith-vs-microservices": { alt: "Pile of colourful plastic building bricks, a metaphor for software built from separate services", credit: "Declan Sun (unsplash.com/photos/-YFh5WKV6ao)" },
};

/** Featured guides, in order (published slugs; unknown slugs are ignored). */
const FEATURED_SLUGS = ["how-to-prepare-for-ai-adoption", "how-to-build-a-saas-mvp", "monolith-vs-microservices"];

const WORDS_PER_MINUTE = 200;

/** Words in a guide's text (intro + sections), Markdown syntax removed. */
function wordCount(slug: string): number | null {
  const a = GUIDE_ARTICLES[slug];
  if (!a) return null;
  const text = [a.intro, ...a.sections.map((s) => `${s.title} ${s.md}`)].join(" ")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/[|*`#>[\]-]/g, " ");
  return text.split(/\s+/).filter(Boolean).length;
}

export const guideCategoryOf = (g: Pick<Guide, "cluster">) => GUIDE_CATEGORIES.find((c) => c.clusters.includes(g.cluster));

export const GUIDE_CARDS: ContentCard[] = PUBLISHED_GUIDES.map((g): ContentCard => {
  const complete = isGuideArticleComplete(g.slug);
  const words = complete ? wordCount(g.slug) : null;
  const cat = guideCategoryOf(g);
  return {
    contentType: "guide",
    slug: g.slug,
    href: guidePath(g),
    title: g.title,
    excerpt: g.description,
    typeLabel: GUIDE_TYPE_LABEL[g.type],
    topic: guideClusterOf(g.cluster)?.title ?? "",
    categoryId: cat?.id ?? "",
    categoryTitle: cat?.title ?? "",
    published: g.published ?? null,
    publishedLabel: g.published ? formatLongDate(g.published) : null,
    readingMinutes: words
      ? Math.max(1, Math.round(words / WORDS_PER_MINUTE))
      : GUIDE_ARTICLES[g.slug]?.estimatedReadingMinutes ?? null,
    complete,
    image: IMAGES[g.slug]
      ? { src: `/assets/Blogs/${g.slug}.webp`, alt: IMAGES[g.slug].alt, width: 1200, height: 750 }
      : null,
  };
})
  // Newest first; same-day guides keep the library's order.
  .sort((a, b) => (b.published ?? "").localeCompare(a.published ?? ""));

export const FEATURED_GUIDES = FEATURED_SLUGS.map((s) => GUIDE_CARDS.find((a) => a.slug === s)).filter(
  (a): a is ContentCard => Boolean(a),
);

/** Categories with their published guides; empty categories are dropped. */
export const GUIDE_CATEGORY_SECTIONS = GUIDE_CATEGORIES.map((c) => ({
  ...c,
  cards: GUIDE_CARDS.filter((a) => a.categoryId === c.id),
})).filter((c) => c.cards.length > 0);
