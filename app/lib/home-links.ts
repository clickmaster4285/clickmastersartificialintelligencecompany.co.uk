import { livePaths } from "../config/navigation";

/**
 * Internal link map for the homepage (SEO brief, section 2).
 *
 * A target is rendered as a real <a> link only when its page is "live":
 * a core route, a nav item with status "live" in app/config/navigation.ts, or
 * a path listed in EXTRA_LIVE_PATHS below (for pages not in the navigation,
 * e.g. city landing pages). Everything else renders as plain text, so the
 * homepage never links to a missing or noindex placeholder page.
 */
const EXTRA_LIVE_PATHS: string[] = [
  // e.g. "/locations/london",
];

const LIVE_PATHS: ReadonlySet<string> = new Set([...livePaths(), ...EXTRA_LIVE_PATHS]);

export function isLive(href: string): boolean {
  return LIVE_PATHS.has(href.split("#")[0] || "/");
}

/** Service landing pages (NEW). */
export const SERVICE_LINKS = {
  aiDev: "/services/ai-services/ai-development",
  rag: "/services/ai-services/rag-development",
  agents: "/services/ai-services/ai-agent-development",
  genAi: "/services/ai-services/generative-ai-development",
  ml: "/services/ai-services/machine-learning",
  custom: "/services/software-development/custom-software-development",
  aiAutomation: "/services/ai-services/ai-automation",
  chatbots: "/services/ai-chatbots",
  web: "/services/software-development/web-application-development",
  mobile: "/services/software-development/mobile-app-development",
  erpCrm: "/services/enterprise-cloud/erp-crm-development",
  cloud: "/services/enterprise-cloud/cloud-devops",
  database: "/services/enterprise-cloud/database-design",
} as const;

/** Industry landing pages (NEW). */
export const INDUSTRY_LINKS = {
  healthcare: "/industries/healthcare",
  finance: "/industries/finance",
  ecommerce: "/industries/ecommerce",
  edtech: "/industries/edtech",
  realEstate: "/industries/real-estate",
  logistics: "/industries/logistics",
  enterpriseSaas: "/industries/enterprise-saas",
  manufacturing: "/industries/manufacturing",
} as const;

/** Location landing pages (NEW). */
export const LOCATION_LINKS = {
  london: "/locations/london",
  manchester: "/locations/manchester",
  birmingham: "/locations/birmingham",
  leeds: "/locations/leeds",
  glasgow: "/locations/glasgow",
  bristol: "/locations/bristol",
} as const;

/** Solution landing pages (NEW). */
export const SOLUTION_LINKS = {
  erp: "/solutions/erp-software",
  crm: "/solutions/crm-software",
  // /solutions/saas-platform is not published; it 301s to this page.
  saas: "/services/software-development/mvp-saas-development",
  lms: "/solutions/lms-development",
  inventory: "/solutions/inventory-management",
  fleet: "/solutions/fleet-management",
} as const;
