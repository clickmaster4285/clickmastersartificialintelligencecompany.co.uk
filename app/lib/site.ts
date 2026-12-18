import type { Metadata } from "next";
import { LAST_REVIEWED, REVIEWER, findAuthor } from "../config/editorial";

/**
 * Single source of truth for site-wide SEO configuration.
 *
 * Only put VERIFIED business facts in here. Anything left as `null` is
 * intentionally omitted from structured data and the UI until the business
 * confirms the real value (no invented addresses, phone numbers or ratings).
 */
export const SITE = {
  name: "ClickMasters",
  // Preferred, canonical origin: HTTPS, apex host (no www), no trailing slash.
  url: "https://clickmastersartificialintelligencecompany.co.uk",
  locale: "en_GB",
  logo: "/assets/logo.png",
  defaultTitle: "AI Software Development Company UK | ClickMasters",
  defaultDescription:
    "ClickMasters delivers AI-powered software development, intelligent automation, custom applications and enterprise solutions for businesses across the UK.",
} as const;

/**
 * Official social and directory profiles, supplied by the owner (26 Nov 2026).
 * Checked 18 Dec 2026 (audit CAU-09): every profile that could be read is titled
 * "Clickmasters Digital Marketing Agency UK", and LinkedIn and Clutch link to
 * clickmastersdigitalmarketing.co.uk, not this site. GoodFirms and TechBehemoths
 * returned 403; Facebook, Instagram, YouTube and Pinterest showed no readable body.
 * Shown as linked brand icons in the homepage hero and used as the
 * Organization `sameAs` list in the JSON-LD. `icon` is a file in
 * public/assets/social/ (each brand's own logo and colours).
 */
export type SocialLink = { name: string; url: string; icon: string };

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { name: "Facebook", url: "https://www.facebook.com/clickmastersdigitalmarketingagencyuk", icon: "/assets/social/facebook.svg" },
  { name: "Instagram", url: "https://www.instagram.com/clickmastersdigitalmarketinguk/", icon: "/assets/social/instagram.svg" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/clickmasters-digital-marketing-agency-uk/", icon: "/assets/social/linkedin.svg" },
  { name: "YouTube", url: "https://www.youtube.com/@ClickmastersDigitalMarketinguk", icon: "/assets/social/youtube.svg" },
  { name: "Pinterest", url: "https://uk.pinterest.com/clickmastersuk/", icon: "/assets/social/pinterest.svg" },
  { name: "Clutch", url: "https://clutch.co/profile/clickmasters-digital-marketing-agency-uk", icon: "/assets/social/clutch.png" },
  { name: "GoodFirms", url: "https://www.goodfirms.co/company/clickmasters-digital-marketing-agency-uk", icon: "/assets/social/goodfirms.png" },
  { name: "TechBehemoths", url: "https://techbehemoths.com/company/clickmasters-digital-marketing-agency-uk", icon: "/assets/social/techbehemoths.svg" },
];

/**
 * Profile URLs for Organization `sameAs`.
 *
 * `sameAs` tells search engines "these profiles ARE this organisation". The
 * SOCIAL_LINKS above are the ClickMasters digital-marketing agency's profiles,
 * not profiles of ClickMasters Artificial Intelligence Company, so listing them
 * merged the two entities (audit 1 Dec 2026, "one consistent entity": fail).
 * They stay visible on the site as links, but are not claimed as identity.
 *
 * TODO (owner): add profiles that belong to THIS company once they exist,
 * e.g. its own LinkedIn company page, Companies House entry, Google Business
 * Profile, Clutch / GoodFirms listing.
 */
export const SOCIAL_PROFILES: string[] = [];

/** The organisation's full public name, as written on the site (the entity name in JSON-LD). */
export const ORG_NAME = "ClickMasters Artificial Intelligence Company";

/**
 * Legal entity facts for the Organization JSON-LD and the /about and /contact
 * pages (audit D-09). Each field is published only once it is filled in.
 *
 * TODO (owner): supply the real values:
 *   - legalName:     the registered company name, exactly as on Companies House
 *   - companyNumber: the Companies House registration number
 *   - foundingDate:  ISO date or year, e.g. "2019" or "2019-03-01"
 *   - address:       the registered or trading address
 * and add the Google Business Profile and Companies House page URLs to
 * SOCIAL_LINKS above when available.
 */
export const ORG_FACTS: {
  legalName: string | null;
  companyNumber: string | null;
  foundingDate: string | null;
  address: {
    streetAddress: string;
    addressLocality: string;
    postalCode: string;
    addressRegion?: string;
    addressCountry: string;
  } | null;
} = {
  legalName: null,
  companyNumber: null,
  foundingDate: null,
  address: null,
};

/** The address as one line for display, or null when not supplied. */
export function addressLine(): string | null {
  const a = ORG_FACTS.address;
  if (!a) return null;
  return [a.streetAddress, a.addressLocality, a.addressRegion, a.postalCode, a.addressCountry].filter(Boolean).join(", ");
}

/**
 * Contact details, shared by the contact page, footer, locations page and the
 * Organization JSON-LD so they can never drift apart.
 *
 * - Phone numbers were supplied by the business owner.
 * - `email` is the address already published on the site. It is shown in the
 *   UI (the contact form needs a destination) but is only added to structured
 *   data once `emailVerified` is set to true by the owner.
 * - No postal address has been supplied, so none is published anywhere.
 */
export type ContactPhone = {
  country: string;
  /** ISO 3166-1 alpha-2 code, used for schema.org areaServed. */
  countryCode: string;
  display: string;
  /** E.164 format for tel: links and structured data. */
  e164: string;
};

export const CONTACT = {
  email: "sales@clickmastersartificialintelligencecompany.co.uk",
  emailVerified: true,
  responseTime: "within a few hours",
  phones: [
    { country: "United Kingdom", countryCode: "GB", display: "+44 7988 576086", e164: "+447988576086" },
    { country: "United States", countryCode: "US", display: "+1 325 202 4074", e164: "+13252024074" },
    { country: "Pakistan", countryCode: "PK", display: "+92 332 5394285", e164: "+923325394285" },
  ] as readonly ContactPhone[],
} as const;

/** Every indexable route. Used by the sitemap, canonicals and breadcrumbs. */
export const ROUTES = {
  home: { path: "/", name: "Home" },
  solutions: { path: "/solutions", name: "Solutions" },
  services: { path: "/services", name: "Services" },
  industries: { path: "/industries", name: "Industries" },
  // Resources children sit under /resources; `parent` adds the hub to their breadcrumb.
  caseStudies: { path: "/resources/case-studies", name: "Case Studies", parent: { path: "/resources", name: "Resources" } },
  portfolio: { path: "/portfolio", name: "Portfolio" },
  locations: { path: "/locations", name: "Locations" },
  about: { path: "/about", name: "About Us" },
  contact: { path: "/contact", name: "Contact" },
  blog: { path: "/resources/blog", name: "Blog", parent: { path: "/resources", name: "Resources" } },
} as const;

export type RouteKey = keyof typeof ROUTES;

/** The hub a route sits under (e.g. Resources for /resources/blog), for breadcrumbs. */
export function parentOf(route: RouteKey): { path: string; name: string } | undefined {
  const r = ROUTES[route];
  return "parent" in r ? r.parent : undefined;
}

export function absoluteUrl(path = "/"): string {
  return path === "/" ? SITE.url : `${SITE.url}${path}`;
}

/** Builds complete, page-specific metadata (canonical, OG, Twitter). */
export function pageMetadata({
  route,
  title,
  description,
}: {
  route: RouteKey;
  title: string;
  description: string;
}): Metadata {
  const { path } = ROUTES[route];
  return {
    title: route === "home" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: SITE.locale,
      url: path,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

/** Organization + WebSite graph, rendered once in the root layout. */
export function siteJsonLd() {
  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": ORG_ID,
    name: ORG_NAME,
    alternateName: SITE.name,
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: `${SITE.url}${SITE.logo}` },
    description: SITE.defaultDescription,
  };
  // Primary (UK) line for the organisation, plus one ContactPoint per line.
  organization.telephone = CONTACT.phones[0].e164;
  if (CONTACT.emailVerified) organization.email = CONTACT.email;
  if (SOCIAL_PROFILES.length > 0) organization.sameAs = SOCIAL_PROFILES;
  if (ORG_FACTS.legalName) organization.legalName = ORG_FACTS.legalName;
  if (ORG_FACTS.companyNumber) {
    organization.identifier = { "@type": "PropertyValue", propertyID: "Companies House", value: ORG_FACTS.companyNumber };
  }
  if (ORG_FACTS.foundingDate) organization.foundingDate = ORG_FACTS.foundingDate;
  if (ORG_FACTS.address) organization.address = { "@type": "PostalAddress", ...ORG_FACTS.address };
  organization.contactPoint = CONTACT.phones.map((phone) => ({
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: phone.e164,
    areaServed: phone.countryCode,
    availableLanguage: ["English"],
    ...(CONTACT.emailVerified ? { email: CONTACT.email } : {}),
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE.name,
        url: absoluteUrl("/"),
        inLanguage: "en-GB",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

/** WebPage (+ optional Service) and BreadcrumbList for an individual page. */
export function pageJsonLd({
  route,
  title,
  description,
  pageType = "WebPage",
  service,
  itemList,
}: {
  route: RouteKey;
  title: string;
  description: string;
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  service?: { name: string; serviceType: string[]; description?: string; catalog?: string[] };
  /** Pages listed by a hub/collection page (emitted as an ItemList). */
  itemList?: { name: string; path: string }[];
}) {
  const url = absoluteUrl(ROUTES[route].path);
  const graph: Record<string, unknown>[] = [
    {
      "@type": pageType,
      "@id": `${route === "home" ? `${url}/` : url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: "en-GB",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      ...(route !== "home" && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
      ...(service && { mainEntity: { "@id": `${url}#service` } }),
      ...(!service && itemList && { mainEntity: { "@id": `${url}#itemlist` } }),
    },
  ];

  if (itemList) {
    graph.push({
      "@type": "ItemList",
      "@id": `${url}#itemlist`,
      numberOfItems: itemList.length,
      itemListElement: itemList.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        url: absoluteUrl(it.path),
      })),
    });
  }

  if (route !== "home") {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { name: ROUTES.home.name, item: absoluteUrl("/") },
        ...(parentOf(route) ? [{ name: parentOf(route)!.name, item: absoluteUrl(parentOf(route)!.path) }] : []),
        { name: ROUTES[route].name, item: url },
      ].map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
    });
  }

  if (service) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.name,
      serviceType: service.serviceType,
      description: service.description ?? description,
      url,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "United Kingdom" },
      audience: { "@type": "BusinessAudience", name: "Businesses and enterprises" },
      ...(service.catalog && {
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: service.name,
          itemListElement: service.catalog.map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
      }),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}


// ---------------------------------------------------------------------------
// Detail pages (e.g. /services/software-development/custom-software-development) that are not in
// ROUTES: metadata and a WebPage + BreadcrumbList + Service graph with any
// breadcrumb depth.
// ---------------------------------------------------------------------------

export type DetailCrumb = { name: string; path: string };

export function detailPageMetadata({
  path,
  title,
  description,
  ogTitle,
  ogDescription,
}: {
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: SITE.locale,
      url: path,
      title: ogTitle ?? title,
      description: ogDescription ?? description,
    },
    twitter: { card: "summary_large_image", title: ogTitle ?? title, description: ogDescription ?? description },
  };
}

export function detailPageJsonLd({
  path,
  name,
  description,
  crumbs,
  service,
}: {
  path: string;
  name: string;
  description: string;
  /** Trail after Home, ending with this page. */
  crumbs: DetailCrumb[];
  service?: {
    name: string;
    alternateName?: string;
    serviceType: string[];
    description: string;
    catalogName?: string;
    catalog?: string[];
    /** Path of a related service page (its #service node). */
    relatedServicePath?: string;
  };
}) {
  const url = absoluteUrl(path);
  const reviewed = LAST_REVIEWED[path];
  // A named reviewer once the owner supplies one (config/editorial.ts);
  // until then the Organization is the accurate author and reviewer.
  const reviewer = REVIEWER
    ? { "@type": "Person", name: REVIEWER.name, jobTitle: REVIEWER.jobTitle, url: absoluteUrl(REVIEWER.url), worksFor: { "@id": ORG_ID } }
    : { "@id": ORG_ID };
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: "en-GB",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      ...(reviewed && {
        dateModified: reviewed,
        lastReviewed: reviewed,
        author: { "@id": ORG_ID },
        reviewedBy: reviewer,
      }),
      ...(service && { mainEntity: { "@id": `${url}#service` } }),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [{ name: ROUTES.home.name, path: "/" }, ...crumbs].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: absoluteUrl(c.path),
      })),
    },
  ];
  if (service) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.name,
      ...(service.alternateName && { alternateName: service.alternateName }),
      serviceType: service.serviceType,
      description: service.description,
      url,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "United Kingdom" },
      audience: { "@type": "BusinessAudience", name: "Businesses and enterprises" },
      ...(service.relatedServicePath && {
        isRelatedTo: { "@type": "Service", "@id": `${absoluteUrl(service.relatedServicePath)}#service` },
      }),
      ...(service.catalog && {
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: service.catalogName ?? service.name,
          itemListElement: service.catalog.map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })),
        },
      }),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

// ---------------------------------------------------------------------------
// Hub pages (e.g. /resources) that are not in ROUTES: a CollectionPage whose
// main entity is an ItemList of the destinations it routes visitors to.
// ---------------------------------------------------------------------------

export function collectionPageJsonLd({
  path,
  name,
  description,
  crumbs,
  listName,
  items,
}: {
  path: string;
  name: string;
  description: string;
  /** Trail after Home, ending with this page. */
  crumbs: DetailCrumb[];
  listName: string;
  /** Destinations listed on the page; paths may carry a #section fragment. */
  items: { name: string; path: string }[];
}) {
  const url = absoluteUrl(path);
  const reviewed = LAST_REVIEWED[path];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "en-GB",
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORG_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#resources` },
        ...(reviewed && { dateModified: reviewed, lastReviewed: reviewed }),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [{ name: ROUTES.home.name, path: "/" }, ...crumbs].map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: absoluteUrl(c.path),
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${url}#resources`,
        name: listName,
        numberOfItems: items.length,
        itemListElement: items.map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: it.name,
          url: absoluteUrl(it.path),
        })),
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// Article pages (case studies, guides, and blog posts as BlogPosting): an Article
// published by the Organization, plus its breadcrumb. The author is the verified
// Person from config/editorial.ts AUTHORS when the record names one; otherwise the
// Organization, which is accurate (audit PF-05). No Review, Product, Service or
// FAQPage here (Case Studies pack, section 6).
// ---------------------------------------------------------------------------

export function caseStudyJsonLd({
  path,
  headline,
  description,
  about,
  datePublished,
  dateModified,
  crumbs,
  author: authorKey,
}: {
  path: string;
  headline: string;
  description: string;
  about: string;
  datePublished: string;
  dateModified: string;
  /** Trail after Home, ending with this page. */
  crumbs: DetailCrumb[];
  /** Key into AUTHORS (config/editorial.ts); verified people only. */
  author?: string;
}) {
  const url = absoluteUrl(path);
  const hub = absoluteUrl(crumbs[crumbs.length - 2]?.path ?? "/");
  const person = findAuthor(authorKey);
  const author = person
    ? {
        "@type": "Person",
        name: person.name,
        jobTitle: person.jobTitle,
        ...(person.url && { url: absoluteUrl(person.url) }),
        ...(person.sameAs?.length && { sameAs: person.sameAs }),
        worksFor: { "@id": ORG_ID },
      }
    : { "@id": ORG_ID };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline,
        description,
        inLanguage: "en-GB",
        datePublished,
        dateModified,
        mainEntityOfPage: url,
        author,
        publisher: { "@id": ORG_ID },
        about,
        isPartOf: { "@id": `${hub}#webpage` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [{ name: ROUTES.home.name, path: "/" }, ...crumbs].map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: absoluteUrl(c.path),
        })),
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// Template pages (/resources/templates/<slug>): a free DigitalDocument published by the
// Organization, plus its breadcrumb. No Product, Offer, Review or ratings (Templates pack, 5).
// ---------------------------------------------------------------------------

export function templateJsonLd({
  path,
  name,
  description,
  encodingFormat,
  license,
  dateModified,
  crumbs,
}: {
  path: string;
  name: string;
  description: string;
  /** MIME type of the downloadable file. */
  encodingFormat: string;
  /** Path of the licence statement. */
  license: string;
  dateModified: string;
  /** Trail after Home, ending with this page. */
  crumbs: DetailCrumb[];
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DigitalDocument",
        "@id": `${url}#document`,
        name,
        description,
        inLanguage: "en-GB",
        encodingFormat,
        url,
        isAccessibleForFree: true,
        license: absoluteUrl(license),
        publisher: { "@id": ORG_ID },
        dateModified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [{ name: ROUTES.home.name, path: "/" }, ...crumbs].map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: absoluteUrl(c.path),
        })),
      },
    ],
  };
}
