/*
 * /resources/blog: the editorial insights hub (blog hub SEO implementation, 3 Dec 2026;
 * see blog-hub-seo-implementation-2026/).
 *
 * Positioning: broad editorial discovery for software development, AI and business
 * technology. It must not compete with service pages (commercial intent) or with
 * /resources/guides, which is the reference library ("Software Development & AI Guides").
 *
 * Content source: there are no blog-only posts yet. Every article listed here is a
 * PUBLISHED guide from app/resources/guides/_data/entries.ts, read at build time, so
 * nothing is duplicated or hard-coded. Planned guides are never listed as articles.
 * Reading time is calculated from the published text in ./_data/articles.ts.
 * No authors are shown because none are recorded (REVIEWER is null).
 */
import { GUIDE_ARTICLES } from "../guides/_data/articles";
import {
  GUIDE_TYPE_LABEL, PUBLISHED_GUIDES, guideClusterOf, guidePath, type Guide, type GuideClusterKey,
} from "../guides/_data/entries";

export const PATH = "/resources/blog";

/**
 * Editorial categories. Each groups existing guide clusters, so a category only shows
 * when it holds at least one published article. No category routes exist: categories
 * are in-page sections (#id) and client-side filters.
 */
export const CATEGORIES: {
  id: string;
  title: string;
  description: string;
  clusters: GuideClusterKey[];
  /** Service pages a reader of this category usually moves on to. */
  services: { label: string; href: string }[];
}[] = [
  {
    id: "software-development",
    title: "Software Development",
    description:
      "Planning and building business software: requirements, web and mobile delivery, APIs and getting a product into users' hands.",
    clusters: ["custom-software", "web", "mobile"],
    services: [
      { label: "Software development services", href: "/services/softwaredevelopment" },
      { label: "Custom software development", href: "/services/custom-software-development" },
      { label: "Web application development", href: "/services/web-application-development" },
      { label: "Mobile app development", href: "/services/mobile-app-development" },
    ],
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    description:
      "How AI applications are built in practice, from retrieval-augmented generation (RAG) to evaluation, with the trade-offs explained.",
    clusters: ["ai"],
    services: [
      { label: "AI development services", href: "/services/ai-development" },
      { label: "RAG development", href: "/services/rag-development" },
    ],
  },
  {
    id: "business-technology",
    title: "Business Technology",
    description:
      "Decisions for founders and operations leaders: launching a SaaS product, preparing for AI adoption and choosing where technology should change the business.",
    clusters: ["saas-crm-erp", "business-technology"],
    services: [
      { label: "MVP and SaaS development", href: "/services/mvp-saas-development" },
      { label: "AI consulting and strategy", href: "/services/ai-consulting-strategy" },
      { label: "ERP and CRM development", href: "/services/erp-crm-development" },
    ],
  },
  {
    id: "engineering-architecture",
    title: "Engineering & Architecture",
    description:
      "Technical foundations that decide how well software ages: architecture choices, data modelling and the systems underneath.",
    clusters: ["architecture", "cloud-devops-data"],
    services: [
      { label: "Microservices architecture", href: "/services/microservices-architecture" },
      { label: "Database design and development", href: "/services/database-design" },
      { label: "Cloud and DevOps", href: "/services/cloud-devops" },
    ],
  },
];

/** Featured articles, in order (slugs of published guides; unknown slugs are ignored). */
const FEATURED_SLUGS = ["how-to-prepare-for-ai-adoption", "how-to-build-a-saas-mvp", "monolith-vs-microservices"];

/* ---------- derived article list (published guides only) ---------- */

const WORDS_PER_MINUTE = 200;

/** Words in a guide's published text (intro + sections), Markdown syntax removed. */
function wordCount(slug: string): number | null {
  const a = GUIDE_ARTICLES[slug];
  if (!a) return null;
  const text = [a.intro, ...a.sections.map((s) => `${s.title} ${s.md}`)].join(" ")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/[|*`#>[\]-]/g, " ");
  return text.split(/\s+/).filter(Boolean).length;
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const categoryOf = (g: Guide) => CATEGORIES.find((c) => c.clusters.includes(g.cluster));

export type BlogArticle = {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  typeLabel: string;
  topic: string;
  categoryId: string;
  categoryTitle: string;
  published: string | null;
  publishedLabel: string | null;
  readingMinutes: number | null;
};

export const ARTICLES: BlogArticle[] = PUBLISHED_GUIDES.map((g) => {
  const words = wordCount(g.slug);
  const cat = categoryOf(g);
  return {
    slug: g.slug,
    href: guidePath(g),
    title: g.title,
    excerpt: g.description,
    typeLabel: GUIDE_TYPE_LABEL[g.type],
    topic: guideClusterOf(g.cluster)?.title ?? "",
    categoryId: cat?.id ?? "",
    categoryTitle: cat?.title ?? "",
    published: g.published ?? null,
    publishedLabel: g.published ? formatDate(g.published) : null,
    readingMinutes: words ? Math.max(1, Math.round(words / WORDS_PER_MINUTE)) : null,
  };
})
  // Newest first; same-day articles keep the library's order.
  .sort((a, b) => (b.published ?? "").localeCompare(a.published ?? ""));

export const FEATURED = FEATURED_SLUGS.map((s) => ARTICLES.find((a) => a.slug === s)).filter(
  (a): a is BlogArticle => Boolean(a),
);

/** Categories with their published articles; empty categories are dropped. */
export const CATEGORY_SECTIONS = CATEGORIES.map((c) => ({
  ...c,
  articles: ARTICLES.filter((a) => a.categoryId === c.id),
})).filter((c) => c.articles.length > 0);

/* ---------- page copy ---------- */

export const HERO = {
  eyebrow: "ClickMasters Insights",
  title: "Software Development, AI and",
  titleAccent: "Business Technology Insights",
  lead:
    "Practical, plain-English articles for the people who commission, build and run business software in the UK. Each one explains a real decision, such as how to scope a SaaS MVP, when microservices are worth it or how to get a business ready for AI, and sets out the trade-offs rather than a sales pitch.",
  support:
    "Everything listed here is published and free to read. Topics still being written are shown separately and clearly marked as in preparation.",
};

export const SERVICE_BRIDGE = {
  title: "From Research to a Project",
  intro:
    "If an article has helped you frame a decision, these pages explain how we approach the same work for clients. They are there when you need them; the articles stand on their own.",
};
