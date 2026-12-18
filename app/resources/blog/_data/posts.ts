/*
 * Blog registry: editorial articles only (content type "blog", see app/lib/content-cards.ts).
 *
 * Belongs here: AI and industry trends, business technology insight, software industry
 * perspectives, commentary and analysis. Does NOT belong here: how-to, technical,
 * comparison or decision guides; those go in app/resources/guides/_data/entries.ts.
 *
 * Records live once, in ./articles.ts (full text). This file derives the hub cards from
 * them. Detail pages: app/resources/blog/[slug]/page.jsx (static, one per record);
 * sitemap: app/sitemap.ts. To publish a post, add its record to BLOG_ARTICLES; the card,
 * route, search, filters and sitemap entry follow automatically.
 * (3 Dec 2026: first three editorial articles published; before that the hub showed an
 * empty state, which still renders if BLOG_ARTICLES is ever empty.)
 */
import { formatLongDate, type ContentCard, type ContentCategory } from "../../../lib/content-cards";
import { BLOG_ARTICLES, type BlogArticleRecord } from "./articles";

export const BLOG_BASE = "/resources/blog";
export const blogPath = (a: Pick<BlogArticleRecord, "slug">) => `${BLOG_BASE}/${a.slug}`;
export const findBlogArticle = (slug: string) => BLOG_ARTICLES.find((a) => a.slug === slug);

/** Editorial categories. Shown as filters only once they contain published posts. */
export const BLOG_CATEGORIES: ContentCategory[] = [
  {
    id: "ai-trends",
    title: "AI Trends & Developments",
    description: "What is changing in AI, from new model capabilities to regulation, and what it means for UK organisations.",
    services: [
      { label: "AI development services", href: "/services/ai-services/ai-development" },
      { label: "AI consultancy and strategy", href: "/services/ai-services/ai-consulting-strategy" },
    ],
  },
  {
    id: "business-technology-insights",
    title: "Business Technology Insights",
    description: "Commentary on how technology is reshaping operations, customer experience and decision-making in growing businesses.",
    services: [
      { label: "Software development services", href: "/services/software-development" },
      { label: "ERP and CRM development", href: "/services/enterprise-cloud/erp-crm-development" },
    ],
  },
  {
    id: "software-industry",
    title: "Software Industry Perspectives",
    description: "Views on how software is built and bought: delivery practices, security expectations and the economics of SaaS.",
    services: [
      { label: "Custom software development", href: "/services/software-development/custom-software-development" },
      { label: "MVP and SaaS development", href: "/services/software-development/mvp-saas-development" },
    ],
  },
  {
    id: "emerging-technology",
    title: "Emerging Technology",
    description: "Edge AI, computer vision and other developing technologies, assessed for practical business use rather than hype.",
    services: [
      { label: "Computer vision development", href: "/services/ai-services/computer-vision-development" },
      { label: "Cloud and DevOps", href: "/services/enterprise-cloud/cloud-devops" },
    ],
  },
];

const WORDS_PER_MINUTE = 200;

/** Words in an article's text (intro + summary + sections), Markdown syntax removed. */
export function blogWordCount(a: BlogArticleRecord): number {
  return [a.intro, ...a.summary, ...a.sections.map((s) => `${s.title} ${s.md}`)].join(" ")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/[|*`#>[\]-]/g, " ")
    .split(/\s+/).filter(Boolean).length;
}

export const blogReadingMinutes = (a: BlogArticleRecord) => Math.max(1, Math.round(blogWordCount(a) / WORDS_PER_MINUTE));

/** Published blog posts as hub cards (content type "blog"), newest first. */
export const BLOG_POSTS: ContentCard[] = BLOG_ARTICLES.map((a): ContentCard => {
  const cat = BLOG_CATEGORIES.find((c) => c.id === a.categoryId);
  return {
    contentType: "blog",
    slug: a.slug,
    href: blogPath(a),
    title: a.title,
    excerpt: a.excerpt,
    typeLabel: a.typeLabel,
    topic: cat?.description ?? "",
    categoryId: a.categoryId,
    categoryTitle: cat?.title ?? "",
    published: a.published,
    publishedLabel: formatLongDate(a.published),
    readingMinutes: blogReadingMinutes(a),
    complete: true,
    image: { src: a.image.src, alt: a.image.alt, width: 1200, height: 675 },
  };
}).sort((a, b) => (b.published ?? "").localeCompare(a.published ?? ""));

/** Featured posts (slugs). Unknown slugs are ignored. Empty: with three posts, the latest grid shows them all. */
const FEATURED_POST_SLUGS: string[] = [];
export const FEATURED_POSTS = FEATURED_POST_SLUGS.map((s) => BLOG_POSTS.find((p) => p.slug === s)).filter(
  (p): p is ContentCard => Boolean(p),
);

/** Categories with their posts; empty categories are dropped from filters. */
export const BLOG_CATEGORY_SECTIONS = BLOG_CATEGORIES.map((c) => ({
  ...c,
  cards: BLOG_POSTS.filter((p) => p.categoryId === c.id),
})).filter((c) => c.cards.length > 0);
