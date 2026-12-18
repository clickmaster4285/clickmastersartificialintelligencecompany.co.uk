/*
 * /resources/blog: the editorial blog hub (content type "blog" only).
 *
 * Blog / guides separation (3 Dec 2026, blog-guides-separation-2026/): this hub used to
 * list the published guides. Those are educational and technical guides, so they now
 * live only on /resources/guides (data: app/resources/guides/_data/cards.ts). The blog
 * reads only its own registry, ./_data/posts.ts, which is empty until the first
 * editorial article is published, so the page shows an honest empty state.
 *
 * Positioning: editorial insight (AI and industry trends, business technology
 * commentary). It must not compete with service pages or the guides library.
 */
export { BLOG_CATEGORIES, BLOG_CATEGORY_SECTIONS, BLOG_POSTS, FEATURED_POSTS } from "./_data/posts";

export const PATH = "/resources/blog";

export const HERO = {
  eyebrow: "ClickMasters Blog",
  title: "Software Development, AI and",
  titleAccent: "Business Technology Blog",
  lead:
    "Editorial insight for UK organisations on where AI, software and business technology are heading: industry developments, what they mean in practice, and the questions worth asking before you invest.",
  support:
    "The blog is for commentary and analysis. Step-by-step and technical material lives in our guides library.",
};

export const EMPTY_STATE = {
  title: "No blog articles have been published yet",
  text:
    "We are writing the first editorial pieces now and will publish them here when they are ready. We would rather show an empty page than fill it with filler. In the meantime, the guides library has practical, published material on the same subjects.",
};

export const GUIDES_CALLOUT = {
  eyebrow: "Looking for practical guidance?",
  title: "Software Development and AI Guides",
  text:
    "Step-by-step and decision guides on requirements, API design, SaaS MVPs, databases, architecture, RAG applications and AI readiness, each written for a specific reader.",
  cta: { label: "Browse the guides library", href: "/resources/guides" },
};

export const COVERAGE = {
  title: "What the Blog Will Cover",
  intro:
    "Four editorial themes, chosen to complement the guides rather than repeat them. Each theme becomes a filter once it has published articles.",
};

export const SERVICE_BRIDGE = {
  title: "Ready to Talk About a Project?",
  intro:
    "If you are already weighing up a build, these service pages explain how we approach the work. The blog itself will stay editorial.",
  links: [
    { label: "Software development services", href: "/services/software-development" },
    { label: "AI development services", href: "/services/ai-services/ai-development" },
    { label: "Custom software development", href: "/services/software-development/custom-software-development" },
    { label: "AI consultancy and strategy", href: "/services/ai-services/ai-consulting-strategy" },
  ],
};
