import type { Metadata } from "next";
import { pageJsonLd, pageMetadata, type RouteKey } from "./site";

export function metadataFor(route: RouteKey): Metadata {
  const { title, description } = PAGE_SEO[route];
  return pageMetadata({ route, title, description });
}

export function jsonLdFor(route: RouteKey, extra: { itemList?: { name: string; path: string }[] } = {}) {
  const { title, description, pageType, service } = PAGE_SEO[route];
  return pageJsonLd({ route, title, description, pageType, service, ...extra });
}

/** SEO title/description for a route (used where a page needs them directly). */
export function seoFor(route: RouteKey) {
  return PAGE_SEO[route];
}

type PageSeo = {
  title: string;
  description: string;
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  service?: { name: string; serviceType: string[]; description?: string; catalog?: string[] };
};

/**
 * Unique title + description for every indexable page.
 * Titles are rendered through the root layout template ("%s | ClickMasters"),
 * except the homepage, which uses an absolute title.
 */
export const PAGE_SEO: Record<RouteKey, PageSeo> = {
  home: {
    title: "AI Software Development Company UK | ClickMasters",
    description:
      // Audit CAU-04 (16 Dec 2026): title unchanged; it already holds "AI software development
      // company" and the exact phrase "software development company UK".
      "AI software development company for UK businesses: custom AI, RAG, AI agents and automation, plus the software around them, built and supported.",
  },
  solutions: {
    title: "Custom Business Software & AI Solutions UK",
    description:
      "Custom business software and AI solutions for UK organisations: ERP, CRM, automation, integration, portals and SaaS, matched to the problem you face.",
    service: {
      name: "Business Software and AI Solutions",
      serviceType: ["Business software solutions", "Artificial intelligence solutions", "Business process automation", "System integration"],
      description:
        "Ready-to-customise business systems, custom software, AI, automation and integration matched to specific business problems.",
      catalog: [
        "ERP Software Solutions",
        "CRM Software Solutions",
        "SaaS Platform Development",
        "Learning Management Systems",
        "Inventory and Warehouse Management Software",
        "Fleet and Logistics Software",
        "Intelligent Document Processing",
        "AI-Powered Customer Service",
        "Business Process Automation and Integration",
      ],
    },
  },
  // Hub for every service (software, AI, enterprise & cloud). The full AI
  // page now lives at /services/ai-services/ai-development (see its content.ts).
  services: {
    title: "Software & AI Development Services UK",
    description:
      "Custom software, web, mobile, ERP and AI development for UK businesses. Agile delivery, MVPs in 6-8 weeks. Get a free quote.",
    pageType: "CollectionPage",
  },
  // Hub for the eight /industries/<sector> pages (SEO topical map implementation, 3 Dec 2026).
  // Owns the broad "industry software development UK" intent; each sector page owns its own.
  industries: {
    title: "Industry Software Development & AI Solutions",
    description:
      "Custom software and AI for UK healthcare, finance, e-commerce, EdTech, real estate, logistics, SaaS and manufacturing, shaped around each sector.",
    pageType: "CollectionPage",
  },
  caseStudies: {
    title: "AI Use Cases & Example Projects",
    description:
      "Example AI projects ClickMasters can design and build: computer vision, fraud detection, demand forecasting, fleet routing, learning copilots and more.",
    pageType: "CollectionPage",
  },
  // Copy lives in app/portfolio/content.ts (SEO); keep the two in sync.
  portfolio: {
    title: "Portfolio: Web, E-commerce & Digital Projects",
    description:
      "Websites, online stores and web platforms delivered by ClickMasters, with what each client needed, what we built and real Search Console results. Download the PDF.",
    pageType: "CollectionPage",
  },
  // UK locations hub (14 Dec 2026). Remote delivery only: no offices or local teams claimed.
  locations: {
    // Audit 16 Dec 2026: location intent; "AI development services" belongs to the AI Development page.
    title: "Where We Work: AI Development in UK Cities",
    description:
      "AI development services for businesses across the UK, delivered remotely: custom AI, strategy, automation, integration, AI agents and machine learning.",
  },
  about: {
    // /about overrides the title as absolute (brand already in it); keep in sync with app/about/content.ts.
    title: "About ClickMasters Artificial Intelligence Company",
    description:
      "Meet ClickMasters Artificial Intelligence Company: AI, automation and custom software built around real business needs for UK organisations.",
    pageType: "AboutPage",
  },
  contact: {
    title: "Contact Us – Discuss Your AI Project",
    description:
      "Get in touch with ClickMasters to discuss AI development, automation or custom software. Tell us about your project and our team will respond.",
    pageType: "ContactPage",
  },
  // Blog / guides separation (3 Dec 2026): editorial intent only (AI and industry trends,
  // business technology commentary), distinct from /resources/guides and service pages.
  // The description does not claim articles exist; none are published yet.
  blog: {
    title: "Software, AI & Business Technology Blog",
    description:
      "Editorial insight from ClickMasters on AI trends, business technology and the software industry for UK organisations. Browse the latest articles.",
    pageType: "CollectionPage",
  },
};
