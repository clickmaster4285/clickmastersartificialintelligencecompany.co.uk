import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

// The only third-party script in the code is Google Tag Manager (app/lib/analytics.ts).
// Origins are allowed for GTM itself (including its preview mode) and for the tags it is
// expected to load: GA4 (google-analytics.com) and Microsoft Clarity (clarity.ms, c.bing.com).
// Add an origin here before adding any other tag to the container. 'unsafe-inline' is required
// for Next.js inline bootstrap scripts, the GTM bootstrap and the inline styles in the design.
const GTM = "https://www.googletagmanager.com";
const GTM_PREVIEW = "https://tagmanager.google.com";
const GA = "https://*.google-analytics.com https://*.analytics.google.com";
const CLARITY = "https://*.clarity.ms https://c.bing.com";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${GTM} ${GTM_PREVIEW} ${CLARITY}`,
  `style-src 'self' 'unsafe-inline' ${GTM_PREVIEW} https://fonts.googleapis.com`,
  `img-src 'self' data: blob: ${GTM} ${GA} ${CLARITY} https://ssl.gstatic.com https://www.gstatic.com`,
  "font-src 'self' data: https://fonts.gstatic.com",
  `connect-src 'self' ${GTM} ${GA} ${CLARITY}`,
  `frame-src ${GTM}`,
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  // Dev mode needs eval for React Refresh, so CSP is applied to production only.
  ...(isProd ? [{ key: "Content-Security-Policy", value: contentSecurityPolicy }] : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: ["192.168.45.37"],
  images: {
    // No image on the site renders wider than 1280px (the content column), so
    // the largest variant is 1280: srcsets never offer w=1920 or wider
    // (audit D-06: photos were served at w=1920&q=75, 110-162 KB each).
    deviceSizes: [640, 750, 828, 1080, 1200, 1280],
    // AVIF first (about 20% smaller), WebP for browsers without AVIF support.
    formats: ["image/avif", "image/webp"],
    // q=70 is the default for every <Image>; the optimizer rejects others.
    qualities: [70],
  },
  async redirects() {
    return [
      // Audit D-01: the SaaS platform page is not published yet. Send visitors
      // and link equity to the MVP & SaaS development page until it is.
      // Remove this once app/solutions/saas-platform/page.tsx exists.
      { source: "/solutions/saas-platform", destination: "/services/software-development/mvp-saas-development", statusCode: 301 },
      // The About page lives at /about; send the common /about-us variant there.
      { source: "/about-us", destination: "/about", statusCode: 301 },
      // The Enterprise Cloud pillar lives at a lowercase, hyphenated URL like every
      // other service page; send the mixed-case and unhyphenated variants there.
      { source: "/services/EnterpriseCloud", destination: "/services/enterprise-cloud", statusCode: 301 },
      { source: "/services/enterprisecloud", destination: "/services/enterprise-cloud", statusCode: 301 },
      // The Software Development pillar moved from /services/softwaredevelopment to the
      // hyphenated /services/software-development (Dec 2026); old URLs and bookmarks follow.
      { source: "/services/softwaredevelopment", destination: "/services/software-development", statusCode: 301 },
      { source: "/services/softwaredevelopment/:path*", destination: "/services/software-development/:path*", statusCode: 301 },
      { source: "/services/SoftwareDevelopment", destination: "/services/software-development", statusCode: 301 },
      { source: "/services/SoftwareDevelopment/:path*", destination: "/services/software-development/:path*", statusCode: 301 },
      // The AI Services pillar moved from /services/aiservices to the hyphenated
      // /services/ai-services (16 Dec 2026); old URLs, bookmarks and PDFs follow.
      { source: "/services/aiservices", destination: "/services/ai-services", statusCode: 301 },
      { source: "/services/aiservices/:path*", destination: "/services/ai-services/:path*", statusCode: 301 },
      { source: "/services/AIServices", destination: "/services/ai-services", statusCode: 301 },
      { source: "/services/AIServices/:path*", destination: "/services/ai-services/:path*", statusCode: 301 },
      // Child service pages live under their pillar page (3 Dec 2026): Software Development,
      // AI Services and Enterprise & Cloud. Old flat URLs keep working and pass on link equity.
      { source: "/services/custom-software-development", destination: "/services/software-development/custom-software-development", statusCode: 301 },
      { source: "/services/web-application-development", destination: "/services/software-development/web-application-development", statusCode: 301 },
      { source: "/services/mobile-app-development", destination: "/services/software-development/mobile-app-development", statusCode: 301 },
      { source: "/services/mvp-saas-development", destination: "/services/software-development/mvp-saas-development", statusCode: 301 },
      { source: "/services/microservices-architecture", destination: "/services/software-development/microservices-architecture", statusCode: 301 },
      { source: "/services/ai-development", destination: "/services/ai-services/ai-development", statusCode: 301 },
      { source: "/services/rag-development", destination: "/services/ai-services/rag-development", statusCode: 301 },
      { source: "/services/llm-development-fine-tuning", destination: "/services/ai-services/llm-development-fine-tuning", statusCode: 301 },
      { source: "/services/ai-agent-development", destination: "/services/ai-services/ai-agent-development", statusCode: 301 },
      { source: "/services/generative-ai-development", destination: "/services/ai-services/generative-ai-development", statusCode: 301 },
      { source: "/services/ai-automation", destination: "/services/ai-services/ai-automation", statusCode: 301 },
      { source: "/services/machine-learning", destination: "/services/ai-services/machine-learning", statusCode: 301 },
      { source: "/services/custom-ai-development", destination: "/services/ai-services/custom-ai-development", statusCode: 301 },
      { source: "/services/nlp-development", destination: "/services/ai-services/nlp-development", statusCode: 301 },
      { source: "/services/computer-vision-development", destination: "/services/ai-services/computer-vision-development", statusCode: 301 },
      { source: "/services/predictive-analytics", destination: "/services/ai-services/predictive-analytics", statusCode: 301 },
      { source: "/services/ai-consulting-strategy", destination: "/services/ai-services/ai-consulting-strategy", statusCode: 301 },
      { source: "/services/erp-crm-development", destination: "/services/enterprise-cloud/erp-crm-development", statusCode: 301 },
      { source: "/services/cloud-devops", destination: "/services/enterprise-cloud/cloud-devops", statusCode: 301 },
      { source: "/services/database-design", destination: "/services/enterprise-cloud/database-design", statusCode: 301 },

      // Audit 1 Dec 2026 (04_old_urls_and_legacy_404s): URLs from the previous
      // site that Search Console still shows, or that return 404, each sent in
      // one hop to the closest live page.
      { source: "/faq", destination: "/services", statusCode: 301 },
      { source: "/faqs", destination: "/services", statusCode: 301 },
      { source: "/mobile-development", destination: "/services/software-development/mobile-app-development", statusCode: 301 },
      { source: "/mobile-development/:path*", destination: "/services/software-development/mobile-app-development", statusCode: 301 },
      { source: "/artificial-intelligence-ai", destination: "/services/ai-services/ai-development", statusCode: 301 },
      { source: "/artificial-intelligence-ai/:path*", destination: "/services/ai-services/ai-development", statusCode: 301 },
      // The guides library lives under the Resources hub.
      { source: "/guides", destination: "/resources/guides", statusCode: 301 },
      { source: "/guides/:path*", destination: "/resources/guides/:path*", statusCode: 301 },
      // Case studies and the blog moved under the Resources hub (2 Dec 2026), like every
      // other item in the Resources menu. Old URLs keep working and pass on link equity.
      { source: "/case-studies", destination: "/resources/case-studies", statusCode: 301 },
      { source: "/case-studies/:path*", destination: "/resources/case-studies/:path*", statusCode: 301 },
      { source: "/blog", destination: "/resources/blog", statusCode: 301 },
      { source: "/blog/:path*", destination: "/resources/blog/:path*", statusCode: 301 },
      { source: "/index.html", destination: "/", statusCode: 301 },
      { source: "/index.php", destination: "/", statusCode: 301 },
      // Common privacy and cookie policy URLs: one policy page covers both.
      { source: "/privacy", destination: "/privacy-policy", statusCode: 301 },
      { source: "/privacy-notice", destination: "/privacy-policy", statusCode: 301 },
      { source: "/cookie-policy", destination: "/privacy-policy", statusCode: 301 },
      { source: "/cookies", destination: "/privacy-policy", statusCode: 301 },
      // Search Console 404s from the previous site (reported 8 Dec 2026, fixed 10 Dec 2026).
      // The old site had one page per glossary term; the glossary is now a single page
      // at /resources/glossary, and none of the reported terms has its own entry there,
      // so every old term URL goes to the glossary page itself.
      { source: "/glossary", destination: "/resources/glossary", statusCode: 301 },
      { source: "/glossary/:path*", destination: "/resources/glossary", statusCode: 301 },
      { source: "/terms", destination: "/terms-and-conditions", statusCode: 301 },
      // Old "AI development for <use case>" pages. Customer service maps to the AI automation
      // page (customer support automation section); any other old sub-page goes to AI development.
      { source: "/ai-development", destination: "/services/ai-services/ai-development", statusCode: 301 },
      { source: "/ai-development/customer-service", destination: "/services/ai-services/ai-automation", statusCode: 301 },
      { source: "/ai-development/:path*", destination: "/services/ai-services/ai-development", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Audit 1 Dec 2026: "Book a scoping call" links create 28+ /contact?service=…
        // URLs. They canonicalise to /contact, but are also kept out of the index
        // so only /contact itself can be indexed. Links on them are still followed.
        source: "/contact",
        has: [{ type: "query", key: "service" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        // Static images rarely change; let browsers and CDNs cache them.
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      {
        // Icon sprite (scripts/build-icon-sprite.mjs). Pages reference it as
        // /icons.svg?v=<content hash>, so a long cache is safe.
        source: "/icons.svg",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
