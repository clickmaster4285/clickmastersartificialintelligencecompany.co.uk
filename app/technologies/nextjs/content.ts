/*
 * /technologies/nextjs: Next.js Development Services.
 * Content from the "ClickMasters Next.js Technology Page: SEO Content Pack" (1 Dec 2026).
 * Edit copy here; page.jsx only renders it.
 *
 * Boundary with /technologies/react: this page owns the framework layer (App Router,
 * Server and Client Components, rendering, caching, Metadata API, Route Handlers,
 * Server Functions, full-stack and SEO architecture). Avoid "React development
 * services", "React UI development" and "React single page applications" here.
 * Exactly four contextual links (Custom Web Application Development, MVP and SaaS
 * Development, AI Agent Development, Custom Software Development).
 *
 * Inline links use [anchor](/path); **bold** and `code` are supported in body copy
 * (not in FAQs, which are also used verbatim in JSON-LD).
 * VERIFY comments mark claims that need owner confirmation (pack section 10).
 */

export const PATH = "/technologies/nextjs";

export const SEO = {
  // Rendered as "Next.js Development Services UK | ClickMasters" (46 chars; audit 1 Dec 2026: keep titles to 60).
  title: "Next.js Development Services UK",
  description:
    "Next.js development services for UK businesses: full-stack App Router apps, server rendering, SEO-ready architecture, SaaS platforms and AI interfaces.",
  ogTitle: "Next.js Development Services UK | ClickMasters",
  ogDescription:
    "Full-stack Next.js applications with server rendering, caching, secure server-side logic and search-ready architecture, for UK businesses.",
};

export const HERO = {
  eyebrow: "Next.js Development Company UK",
  title: "Next.js Development Services for",
  titleAccent: "Fast, Scalable and Search-Ready Web Applications",
  lead:
    "The best web applications are fast on the first visit, easy for search engines to understand, and still feel instant when a signed-in user is clicking through a dashboard. Next.js makes that combination achievable by letting one application choose, page by page, what is rendered on the server, what is prerendered ahead of time and what runs interactively in the browser.",
  audience:
    "ClickMasters provides Next.js development services for UK businesses building serious digital products, including SaaS platforms, customer portals, enterprise applications, e-commerce experiences and AI-powered tools. We treat Next.js as an application architecture, not a website builder. That means a rendering and caching strategy designed around your data, server-side security, clean integration with your back-end systems, and code your team can maintain as the product grows.",
  // Verified facts only (pack: trust line under the CTAs).
  stats: [
    { label: "Framework", value: "Next.js App Router" },
    { label: "Stack", value: "React, TypeScript, Node.js" },
    { label: "Delivery", value: "Two-week sprints, weekly demos" },
    { label: "Enquiries", value: "We reply within a few hours" },
  ],
  figureAlt:
    "Full-stack Next.js architecture: the browser receives server-rendered HTML with small interactive Client Components, a Next.js server layer runs Server Components, Route Handlers, Server Functions and caching, and connects to back-end APIs, PostgreSQL and MongoDB databases, and AI services",
};

/** Hero diagram: browser → Next.js server layer → APIs, data and AI. */
export const HERO_FLOW = {
  browser: "Browser",
  browserItems: ["Server-rendered HTML", "<AddToBasket /> client"],
  server: "Next.js server layer",
  serverItems: ["Server Components", "Route Handlers", "Server Functions", "Caching"],
  backends: ["REST and GraphQL APIs", "PostgreSQL / MongoDB", "AI services"],
};

export const WHAT = {
  title: "What Is Next.js?",
  intro:
    "Next.js is a **React framework** for building full-stack web applications. React provides the components that make up the interface. Next.js adds what a production application needs around them: routing, server rendering, prerendering, data fetching and caching, server-side code, image and font optimisation, metadata for search and social sharing, and an optimised build. It extends React rather than replacing it. Every Next.js application is a React application.",
  listIntro: "The key building blocks are:",
  items: [
    { title: "The App Router", text: "Routes are defined by folders in an `app` directory (file-system routing). A `page` file makes a route publicly accessible, and a `layout` file wraps it in shared UI such as navigation, which stays in place while the content changes." },
    { title: "Server Components", text: "By default, pages and layouts render on the server. They can read data directly from a database or API, keep secrets and heavy libraries off the user's device, and send the browser ready-to-display HTML." },
    { title: "Client Components", text: "Marked with the `\"use client\"` directive, these handle interactivity: state, event handlers, effects and browser APIs. They are sent to the browser and hydrated, meaning React attaches behaviour to the server-rendered HTML." },
    { title: "Rendering flexibility", text: "Each route can be prerendered at build time, rendered on request or streamed, mixing static and dynamic content on the same page." },
    { title: "Data fetching and caching", text: "Data is fetched on the server with async components, and you decide what is cached and how fresh it must be." },
    { title: "Server-side functionality", text: "Route Handlers create API endpoints, and Server Functions (Server Actions) handle form submissions and data changes, both inside the same project. Next.js can also sit in front of separate back-end services as a backend-for-frontend layer." },
    { title: "Production architecture", text: "Applications can run as a Node.js server, in Docker containers, as a static export, or on platforms through deployment adapters." },
  ],
};

export const WHY_NEXT = {
  title: "Why Choose Next.js for Modern Web Development?",
  intro: "Next.js is powerful, but it is not automatically the right choice. Here are the benefits it offers, and the trade-offs that come with them.",
  items: [
    { icon: "rendering", title: "Flexible rendering strategies", text: "The biggest advantage of Next.js is choice per route. A marketing page can be prerendered, a product page can combine a cached static shell with live stock levels, and an account dashboard can render per request.", tradeoff: "That flexibility needs deliberate decisions. Without a clear rendering strategy, teams can end up with pages that are slower or staler than they should be." },
    { icon: "ssr", title: "Server-side rendering", text: "Rendering on the server for each request delivers complete, personalised or up-to-the-minute HTML. That suits search results, account pages and frequently changing data.", tradeoff: "Every request does work on the server, so data access and caching must be efficient." },
    { icon: "static", title: "Static generation and prerendering", text: "Pages that do not change per visitor can be generated ahead of time and served instantly from a CDN, with dynamic routes prerendered using `generateStaticParams`.", tradeoff: "Content changes need revalidation or a rebuild to appear." },
    { icon: "rsc", title: "React Server Components", text: "Server Components keep data access, secrets and heavy dependencies on the server and send less JavaScript to the browser.", tradeoff: "Developers must understand the boundary between server and client code. Getting it wrong can leak data into client bundles or create unnecessary hydration work." },
    { icon: "router", title: "App Router architecture", text: "Nested layouts, loading states, error boundaries and route groups give large applications a clear structure that mirrors the user's journey.", tradeoff: "Older Pages Router knowledge does not transfer directly, so migrations need planning." },
    { icon: "files", title: "File-based routing", text: "The folder structure is the routing table. That makes routes easy to find and reason about, including dynamic segments such as `/products/[slug]`." },
    { icon: "metadata", title: "Built-in metadata capabilities", text: "Titles, descriptions, canonical URLs, Open Graph images, sitemaps and robots rules are generated in code, from the same data as the page." },
    { icon: "image", title: "Image optimisation", text: "The `next/image` component resizes, lazy-loads and serves modern formats such as WebP and AVIF, and reserves space to prevent layout shift. Fonts can be self-hosted with `next/font`." },
    { icon: "split", title: "Code splitting and loading strategies", text: "Code is automatically split by route, and heavy components can be loaded lazily. Streaming with `loading` files and React Suspense shows meaningful content while slower data is still arriving." },
    { icon: "api", title: "API and back-end integration", text: "Route Handlers and Server Functions let a single project contain front end and server logic. Next.js can equally act as a thin, secure layer in front of existing APIs and microservices." },
    { icon: "scale", title: "Scalable application architecture", text: "Clear route boundaries, server-side data access and caching support applications that grow in users, data and features.", tradeoff: "Scale comes from the architecture and infrastructure, not from the framework alone." },
    { icon: "productivity", title: "Developer productivity and maintainability", text: "TypeScript support, fast local development with Turbopack (now the default bundler), sensible conventions and an extensive ecosystem help teams ship and maintain features efficiently." },
  ],
  simpler:
    "**When something simpler may be better:** a small brochure site with occasional updates may be cheaper with a good content management system or a static site generator. A purely internal tool behind a login with no search requirements may not need server rendering at all. We recommend Next.js where its capabilities pay for themselves.",
};

export const SERVICES = {
  title: "Our Next.js Development Services",
  intro:
    "Whether you are launching a new product, scaling a platform or moving an older React codebase forward, each service is planned around rendering, data, security and the systems behind your application.",
  items: [
    {
      id: "custom-nextjs-development",
      icon: "custom",
      title: "Custom Next.js web application development",
      paragraphs: [
        "Customer portals, user dashboards, booking systems and complex multi-step experiences all benefit from what Next.js does best: fast first loads from the server, then instant client-side navigation once the user is signed in. We build custom Next.js applications around your processes and data, with public pages optimised for search and private areas optimised for speed and security. Our [Custom Web Application Development](/services/software-development/web-application-development) service covers the full journey, from discovery and design through to integration, launch and support.",
      ],
    },
    {
      id: "nextjs-enterprise-development",
      icon: "enterprise",
      title: "Next.js enterprise application development",
      paragraphs: [
        "Enterprise applications need structure as much as speed. We use route groups and nested layouts to separate functional areas, enforce role-based access on the server, and integrate with identity providers, ERP, CRM and reporting systems through a well-defined data access layer. Caching and rendering decisions are documented per route, so performance and data freshness stay predictable as more teams contribute.",
      ],
    },
    {
      id: "nextjs-saas-development",
      icon: "saas",
      title: "Next.js SaaS application development",
      paragraphs: [
        // VERIFY (pack 10.7): confirm subdomain-based tenancy has been delivered before emphasising it.
        "Next.js suits SaaS products because one codebase can serve a search-friendly marketing site, a sign-up and onboarding flow, and a fast authenticated application. We design for SaaS requirements from day one. That includes tenant-aware routing (such as per-customer subdomains or paths), account dashboards, customer workspaces, subscription and billing screens connected to a payment provider, and caching that never mixes one customer's data with another's. To plan the product as a whole, from MVP validation to scale, explore our [MVP and SaaS Development](/services/software-development/mvp-saas-development) service.",
      ],
    },
    {
      id: "nextjs-frontend-development",
      icon: "frontend",
      title: "Next.js frontend development",
      paragraphs: [
        "On the front end, we build responsive interfaces from reusable React components and, where appropriate, a design system that keeps every screen consistent. We keep components on the server wherever possible and add client interactivity only where users need it. This keeps JavaScript lean without sacrificing rich interactions such as filters, editors and drag-and-drop.",
      ],
    },
    {
      id: "full-stack-nextjs-development",
      icon: "fullstack",
      title: "Full-stack Next.js development",
      paragraphs: [
        "For many products, Next.js can handle both the interface and a meaningful share of the server-side work. Route Handlers expose APIs for webhooks and mobile apps, Server Functions handle forms and data changes, and server-side data access reads directly from databases. Where business logic is complex, shared across channels or needs independent scaling, we keep it in dedicated back-end services (Node.js, Python or Laravel) and use Next.js as the secure application layer in front of them. Choosing that boundary is one of the most important architecture decisions in a Next.js project.",
      ],
    },
    {
      id: "nextjs-ecommerce-development",
      icon: "ecommerce",
      title: "Next.js e-commerce development",
      paragraphs: [
        // VERIFY (pack 10.6): commerce platforms are deliberately not named.
        "Online retail depends on search visibility and speed. We build category and product listing pages that are prerendered for discovery, product detail pages that combine cached content with live pricing and stock, faceted search and filtering, and checkout flows integrated with payment providers and commerce platforms. Personalised elements such as baskets, recommendations and account details are rendered dynamically, so catalogue pages remain fast and indexable.",
      ],
    },
    {
      id: "nextjs-modernisation",
      icon: "modernise",
      title: "Next.js application modernisation",
      paragraphs: [
        "Many businesses run React single-page applications, older Next.js Pages Router projects, or applications on deprecated tooling such as Create React App. We assess the codebase, then plan an incremental migration: moving routes to the App Router step by step, introducing Server Components where they reduce client JavaScript, upgrading Next.js and React versions in supported increments, and adding tests around critical journeys before anything changes. The App Router and Pages Router can run side by side during a migration, so there is rarely a need for a risky big-bang rewrite.",
      ],
    },
    {
      id: "nextjs-api-integration",
      icon: "api",
      title: "Next.js API integration",
      paragraphs: [
        "We connect Next.js applications to REST and GraphQL APIs, Node.js back ends, authentication services, PostgreSQL and MongoDB databases, and third-party platforms such as payments, CRM, ERP, email and mapping. Server-side integration keeps API keys and credentials out of the browser. Typed clients, validation and consistent error handling make integrations reliable.",
      ],
    },
  ],
};

export const ARCHITECTURE = {
  title: "Next.js Architecture and Technical Capabilities",
  intro:
    "This is how the capabilities above are engineered in practice: the decisions that keep a Next.js application fast, secure and predictable as it grows.",
  items: [
    { icon: "router", title: "App Router architecture", text: "Each folder in the `app` directory is a route segment. Layouts wrap segments and persist across navigation, `loading` files show instant loading states while content streams in, and `error` files contain failures to the part of the page that broke instead of the whole application. Route groups organise code by area (for example marketing, application and admin) without changing URLs. This structure keeps large applications navigable for developers and resilient for users." },
    { icon: "rsc", title: "React Server Components", text: "Server Components are the default. We use them for data access, business logic close to the data, and rendering content that does not need browser interactivity. Their code never reaches the browser, which reduces JavaScript and keeps secrets, database queries and heavy libraries on the server. We also make sure only the data a component needs is passed to the client, never whole database records." },
    { icon: "client", title: "Client Components", text: "A component needs to run in the browser when it uses state, event handlers such as `onClick`, effects, or browser APIs such as `localStorage` or geolocation. We place the `\"use client\"` boundary as low in the component tree as possible. A product page stays a Server Component while its \"add to basket\" button becomes a small Client Component." },
    { icon: "ssr", title: "Server-side rendering", text: "Request-time rendering suits content that depends on who is asking or changes constantly, such as account areas, search results, live availability and personalised dashboards. We pair it with efficient data access and streaming, so users see the page structure immediately while slower sections load." },
    { icon: "static", title: "Static site generation and prerendering", text: "Content that is the same for every visitor, such as service pages, articles, documentation and catalogue pages, can be generated at build time and served instantly. Dynamic routes with known parameters, such as product or location pages, are prerendered with `generateStaticParams`." },
    { icon: "cache", title: "Dynamic rendering and caching", text: "Caching is where Next.js applications are won or lost, and there is no single right strategy. Current Next.js offers **Cache Components** (enabled with the `cacheComponents` option). Data is dynamic by default, and developers opt in to caching with the `use cache` directive, a defined lifetime (`cacheLife`) and tags for targeted invalidation. Applications that do not use Cache Components rely on the previous caching model, so we check which model a project uses before changing anything. For every route, we decide how fresh the data must be, when cached content should be revalidated, and what must never be cached, such as user-specific or sensitive data in shared caches." },
    { icon: "data", title: "Data fetching", text: "Data is fetched on the server in async Server Components, in parallel where possible to avoid request waterfalls. Calls to APIs and databases go through a data access layer that handles authentication, validation and error handling consistently. Loading and error states are designed, not left to chance, and client-side fetching is reserved for data that genuinely needs it, such as polling or real-time updates." },
    { icon: "routing", title: "Routing and navigation", text: "We use dynamic routes for entities such as `/projects/[id]`, nested layouts for dashboards with persistent sidebars, and route groups to organise large applications. The `<Link>` component prefetches routes for near-instant client-side navigation. URLs are designed to be readable, shareable and stable, which matters for both users and SEO." },
    // VERIFY (pack 10.3): no authentication providers or libraries are named.
    { icon: "auth", title: "Authentication and authorisation", text: "We integrate authentication providers or proven authentication libraries, with secure, HTTP-only session cookies. Proxy (the Next.js 16 name for Middleware) can make fast, optimistic checks such as redirecting signed-out users. However, Next.js's own guidance is clear that real authorisation must happen close to the data.", callout: "**Every Server Function, Route Handler and data access call verifies the user's identity and permissions on the server**, because Server Functions can be called directly, not just through the interface. Hiding a button in the UI is never treated as security." },
    { icon: "performance", title: "Performance engineering", text: "We use automatic route-level code splitting, lazy loading for heavy components, `next/image` and `next/font` for optimised assets, bundle analysis to find oversized dependencies, and caching to reduce server work. Every decision is measured against Core Web Vitals (Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift) using lab tests and, after launch, real-user data." },
    { icon: "typescript", title: "TypeScript integration", text: "Next.js supports TypeScript out of the box. Typed route parameters, data models, API responses and component props catch mistakes before they reach users, make refactoring safer and act as living documentation for the team." },
    // VERIFY (pack 10.4): testing tools are described by type, not named.
    { icon: "testing", title: "Testing and quality assurance", text: "Testing is matched to risk: unit tests for logic and data transformation, component and integration tests for features, and end-to-end tests that run real browser journeys, such as sign-up, checkout or approval workflows, against a production build. Linting, type checks and automated tests run in CI before every release." },
  ],
};

export const SEO_SECTION = {
  title: "Next.js and SEO: Building Search-Ready Architecture",
  intro:
    "Next.js gives developers strong technical SEO capabilities. Whether a site ranks still depends on how well those capabilities are used, and on much more besides.",
  provides: {
    title: "What Next.js provides",
    items: [
      "**Server rendering and prerendering.** Crawlers receive complete HTML with the page's content and links, rather than an empty shell waiting for JavaScript.",
      "**Metadata API.** A static `metadata` object defines titles, descriptions and robots rules for fixed pages.",
      "**Dynamic metadata with `generateMetadata`.** Pages such as products, articles and locations generate unique titles and descriptions from their own data, so thousands of pages do not share duplicate metadata.",
      "**Canonical URLs.** Canonicals are set per page through metadata to consolidate duplicate or parameterised URLs.",
      "**Open Graph and social metadata.** Titles, descriptions and images control how pages appear when shared. Open Graph images can even be generated in code with the `opengraph-image` file convention.",
      "**Structured data.** JSON-LD is rendered as a `<script>` tag in the page or layout, as the Next.js documentation recommends, describing services, products, articles, breadcrumbs and organisations to search engines.",
      "**XML sitemap generation.** A `sitemap.ts` file generates the sitemap from the same data that creates the pages, so it stays current.",
      "**Robots directives.** `robots.ts` manages crawl rules, and per-page metadata controls `index` and `noindex`.",
      "**Image optimisation.** Correctly sized, modern-format images with alt text support both page speed and image search.",
    ],
  },
  adds: {
    title: "What good implementation adds",
    items: [
      "**Semantic HTML** with one H1, a logical heading hierarchy and real landmarks.",
      "**Internal linking** through crawlable `<Link>` elements, which render as standard anchor tags with descriptive anchor text.",
      "**Crawlable content.** Important content is present in the server-rendered HTML, not hidden behind client-only interactions.",
      "**An appropriate rendering strategy** for each route type.",
      "**Core Web Vitals monitoring** with real-user data after launch.",
      "**Clean URL management,** including consistent casing, trailing slashes, and redirects for retired URLs.",
    ],
  },
  rankingsTitle: "Technical SEO is not the same as rankings",
  rankings:
    "A technically excellent Next.js site gives search engines the best possible access to your content, but it does not rank on its own. Rankings also depend on the quality and usefulness of the content, site architecture, crawlability and indexing, authority and backlinks, user experience, and competition in your market. Next.js removes technical barriers. It does not replace a content and SEO strategy, and no framework can guarantee rankings.",
};

export const AI = {
  title: "Next.js for AI-Powered Applications",
  intro:
    "AI products need an application layer that is secure, responsive and able to handle long-running interactions. Next.js is well suited to this role.",
  division:
    "It is important to be clear about the division of work: **Next.js is not an AI technology.** The AI models, orchestration, retrieval and data processing run in back-end services and external AI infrastructure. Next.js provides the interface and the secure server layer between your users and those services. API keys, prompts and access to company data stay on the server.",
  listIntro: "Applications this architecture supports include:",
  items: [
    { icon: "sparkle", title: "AI-powered web applications", text: "Summarisation, classification or drafting embedded into everyday business screens." },
    { icon: "chat", title: "AI chat interfaces and conversational assistants", text: "Responses streamed to the browser as they are generated, with conversation history and file uploads." },
    { icon: "agent", title: "AI agent dashboards", text: "Dashboards for configuring agents, monitoring their tasks and inspecting their tool usage and audit trails. These dashboards complement our [AI Agent Development](/services/aiservices/ai-agent-development) service, where agents are built with scoped tools and human approval for high-impact actions." },
    { icon: "rag", title: "RAG-powered knowledge platforms", text: "Platforms that answer questions from company documents and show citations so users can verify the source." },
    { icon: "document", title: "Document processing interfaces", text: "Screens for uploading, reviewing and correcting AI-extracted data, side by side with the original document." },
    { icon: "search", title: "AI-powered search", text: "Natural-language queries combined with filters, rendered on the server for speed." },
    { icon: "stream", title: "Real-time AI interactions", text: "Streaming responses, with the ability to stop or retry." },
    { icon: "enterprise", title: "Enterprise AI portals", text: "Single sign-on, role-based access to different AI tools, and usage reporting." },
    { icon: "workflow", title: "Intelligent workflow interfaces", text: "Interfaces where AI suggests next steps and a person decides." },
    { icon: "approval", title: "Human approval and review systems", text: "Queues where staff approve, amend or reject AI-proposed actions, with a full record, enforced server-side through authorised Server Functions." },
  ],
};

export const ECOSYSTEM = {
  title: "The Next.js Technology Ecosystem",
  intro:
    "Next.js works well with a broad range of technologies. Each combination below is chosen to suit a project's needs, and not every project needs all of them.",
  headers: ["Combination", "Why it is useful"],
  rows: [
    ["Next.js and React", "React provides the component model. Next.js adds routing, rendering, data fetching and server capabilities around it."],
    ["Next.js and TypeScript", "Supported out of the box, so typed routes, data and props make large applications safer to change."],
    ["Next.js and Node.js", "Next.js runs on Node.js. Separate Node.js services can handle heavy background jobs, queues or real-time features."],
    // VERIFY (pack 10.2): Express.js is not named elsewhere on the site.
    ["Next.js and Express.js", "An existing Express API can sit behind a Next.js front end, which calls it from the server. This is useful when an established API serves several clients."],
    ["Next.js and MongoDB", "A document database for flexible or varied data, accessed only from server-side code through a data access layer or a separate API, never from the browser."],
    ["Next.js and PostgreSQL", "A relational database for structured, transactional data such as orders, accounts and permissions. Server Components and Server Functions can query it through a data access layer."],
    ["Next.js and REST APIs", "The most common integration pattern for internal services and third-party platforms. Server-side calls keep credentials private."],
    ["Next.js and GraphQL", "Lets server components request exactly the data a page needs from complex, related data sources."],
    // VERIFY (pack 10.5): no hosting partnership is claimed.
    ["Next.js and cloud infrastructure", "Deployable as a Node.js server, in Docker containers on AWS, Azure or Google Cloud, as a static export, or through platform adapters, with CDNs in front for static assets."],
    ["Next.js and AI services", "The server layer calls language models, retrieval and agent services securely and streams results to the interface."],
    ["Next.js and authentication providers", "Integrates with identity providers and authentication libraries for sign-in, single sign-on and multi-factor authentication, with sessions verified on the server."],
    ["Next.js and third-party business integrations", "Payments, CRM, ERP, email, analytics and mapping, connected server-side, with webhooks received through Route Handlers."],
  ],
  logos: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "Docker", "AWS"],
};

export const APPLICATIONS = {
  title: "Practical Next.js Business Applications",
  note: "These are illustrative examples of what Next.js is well suited to. They are development opportunities, not completed ClickMasters client projects.",
  headers: ["Application", "Business need", "Next.js functionality", "Potential benefit"],
  rows: [
    ["Enterprise web application", "Replace disconnected tools with one secure platform", "Route groups by department, server-side RBAC, ERP and identity integration", "One consistent system with clear permissions"],
    ["SaaS platform", "Launch a product with a marketing site and an app in one codebase", "Prerendered marketing pages, tenant-aware routing, authenticated dashboards", "Search-visible acquisition and a fast product experience"],
    ["Customer self-service portal", "Reduce routine calls and emails", "Server-rendered account pages, document downloads, case tracking, secure forms", "Lower service costs and 24/7 access"],
    ["AI-powered application", "Give staff AI help with oversight", "Streaming AI responses, citations, approval queues through server-side functions", "Productivity gains with control and auditability"],
    ["E-commerce platform", "Win search traffic and convert it", "Prerendered catalogue, dynamic pricing and stock, optimised images, checkout integration", "Discoverable products and a fast buying journey"],
    ["Business management dashboard", "Real-time view of operations", "Streamed dashboard sections, cached aggregates with planned revalidation", "Timely decisions without manual reports"],
    ["Learning management interface", "Accessible learning with progress tracking", "Static course content, dynamic progress, role-based tutor views", "Better learner engagement and simpler administration"],
    ["Financial software interface", "Secure access to sensitive financial data", "Request-time rendering, no shared caching of personal data, strict server-side authorisation", "Safer handling of sensitive information"],
    ["Booking and appointment platform", "End double-bookings and phone-based scheduling", "Live availability rendered per request, Server Functions for bookings, confirmation emails", "Fewer errors and less admin"],
    ["Content-driven website", "Publish large volumes of content that ranks", "Static generation, generateMetadata, automatic sitemaps, JSON-LD", "Strong technical SEO foundations for content marketing"],
    ["CRM interface", "A faster, task-focused view of customer data", "Server-side data access to CRM APIs, interactive pipelines as Client Components", "Better adoption and data quality"],
    ["Internal business portal", "One place for requests, approvals and policies", "SSO integration, role-based navigation, workflow forms", "Faster internal processes with an audit trail"],
  ],
};

export const ENGINEERING = {
  title: "Performance, Accessibility and Security Engineering",
  groups: [
    {
      icon: "performance",
      title: "Performance",
      items: [
        "**Core Web Vitals** are targets from the start, not a final check.",
        "**Initial page rendering:** important content arrives in server-rendered HTML, with streaming for slower sections.",
        "**JavaScript bundle optimisation:** Server Components by default, small Client Components, lazy loading and regular bundle analysis.",
        "**Image delivery:** `next/image` with correct sizes, modern formats and priority loading for the main above-the-fold image.",
        "**Responsive design:** mobile-first layouts tested on real devices and slower connections.",
      ],
    },
    {
      icon: "a11y",
      title: "Accessibility",
      // VERIFY (pack 10.8): no WCAG conformance level is claimed.
      items: [
        "**Semantic HTML** and a logical heading structure.",
        "**Keyboard accessibility,** with visible focus and a logical tab order.",
        "**Accessible interactive elements:** labelled form fields, announced errors, and modals, menus and tabs that follow established accessibility patterns, measured against WCAG.",
      ],
    },
    {
      icon: "auth",
      title: "Security",
      items: [
        "**Input validation** on the server for every form, Server Function and API request, regardless of client-side checks.",
        "**Secure API communication** over HTTPS, with credentials kept server-side.",
        "**Authentication** through proven providers or libraries, with secure session cookies.",
        "**Server-side authorisation** in every Server Function, Route Handler and data access call.",
        "**Environment variable management:** secrets live in server-only environment variables. Only deliberately public values use the `NEXT_PUBLIC_` prefix, because those are included in browser code.",
        "**Secure handling of sensitive information:** minimal data passed to Client Components, no personal data in shared caches, and security headers including a Content Security Policy.",
        "**Logging and monitoring:** error tracking, performance monitoring and audit logs for sensitive actions.",
        "**Backup and recovery planning,** where the application stores business data, covering databases, file storage and tested restore procedures.",
      ],
    },
  ],
  note: "A framework provides tools, not guarantees. Security and compliance, including UK GDPR obligations, come from how the application is designed, built, configured and operated.",
};

export const WHY = {
  title: "Why Choose ClickMasters as Your Next.js Development Company?",
  intro:
    "We design rendering, data, security and integration together, and we work with the same framework every day.",
  items: [
    // VERIFY (pack 10.1): verified in the repository; confirm you are happy to state it publicly.
    { icon: "nextjs", title: "We use Next.js ourselves", text: "This website is built with the Next.js App Router, using generated metadata, prerendered routes, an automatic sitemap, optimised images and structured data. The capabilities on this page are ones we work with every day." },
    { icon: "fullstack", title: "Application engineering, not just websites", text: "We design rendering, caching, data access and authorisation together, so applications are fast, secure and predictable." },
    { icon: "team", title: "Front end and back end in one team", text: "Our Next.js developers work alongside Node.js, Python and Laravel engineers, so the boundary between Next.js and your back-end services is designed, not improvised." },
    { icon: "data", title: "Data architecture", text: "We choose between PostgreSQL, MySQL, MongoDB and Redis for each job." },
    { icon: "saas", title: "SaaS product experience", text: "Including tenant-aware architecture, subscriptions and customer dashboards." },
    { icon: "agent", title: "AI integration", text: "Through secure server-side layers for AI agents, RAG and language-model features." },
    { icon: "cloud", title: "Cloud and DevOps", text: "Deployment on AWS, Azure or Google Cloud with Docker and CI/CD." },
    { icon: "business", title: "Business understanding", text: "We start with your operational requirements, not the framework, and recommend something simpler when Next.js is not the right fit." },
    { icon: "delivery", title: "Transparent delivery", text: "Two-week sprints with weekly demos, fixed-price or time-and-materials options, and ongoing support after launch." },
  ],
};

export const PROCESS = {
  title: "Our Next.js Development Process",
  intro:
    "The process adapts to scope. A migration, performance audit or SEO review may use only some of these stages, while a new platform uses them all.",
  steps: [
    { title: "Requirements discovery", text: "We cover users, goals, content, data, integrations, compliance needs and success measures." },
    { title: "Technical feasibility and architecture planning", text: "We decide the rendering and caching strategy per route type, the boundary between Next.js and back-end services, the data model and hosting." },
    { title: "User experience and interface planning", text: "We produce journeys, wireframes and key screens, validated with stakeholders and users." },
    { title: "Next.js architecture setup", text: "We set up the App Router structure, layouts, route groups, TypeScript, linting, CI and environments." },
    { title: "Frontend and server-side development", text: "We build Server and Client Components, Route Handlers and Server Functions in two-week sprints, with weekly demos." },
    { title: "API and database integration", text: "We build the data access layer, external APIs, databases and third-party services." },
    { title: "Authentication and security implementation", text: "This covers sign-in, sessions, server-side authorisation, validation, secrets and security headers." },
    { title: "Testing and quality assurance", text: "We run unit, integration and end-to-end tests, plus manual testing of critical journeys." },
    { title: "Performance and SEO review", text: "We check Core Web Vitals, bundle analysis, metadata, canonicals, sitemap, structured data and accessibility." },
    { title: "Deployment and ongoing improvements", text: "We handle production deployment, monitoring, framework upgrades, security updates and continuous improvement." },
  ],
};

// Plain text only (no `code` or **bold**): these strings are also the FAQPage JSON-LD.
export const FAQS = [
  { q: "What is Next.js, and how is it different from React?", a: ["Next.js is a framework built on React. React is a library for building user interfaces from components, while Next.js adds what a full application needs around it: file-system routing with the App Router, server-side rendering and prerendering, React Server Components, data fetching and caching, API endpoints through Route Handlers, image and font optimisation, and SEO metadata. Every Next.js application uses React. Next.js is not a replacement for it, and it is not the same as Node.js, the runtime it runs on."] },
  { q: "What are Next.js development services?", a: ["Next.js development services cover planning, building and maintaining web applications and websites with the Next.js framework. Typical work includes custom web applications, SaaS platforms, customer portals, enterprise systems, e-commerce sites and content-driven websites, plus related services such as API and database integration, authentication, performance and SEO optimisation, and migrations from older React or Next.js setups. A good Next.js development company also advises on rendering and caching strategy, not just building pages."] },
  { q: "Is Next.js suitable for enterprise web applications?", a: ["Yes, when it is architected properly. The App Router's nested layouts and route groups give large applications a clear structure, and Server Components keep data access and business logic on the server. Rendering can be chosen per route, and Next.js integrates with identity providers, ERP, CRM and back-end services. Enterprise success depends on a well-designed data access layer, server-side authorisation, a documented caching strategy, TypeScript, automated testing and reliable deployment, not on the framework alone."] },
  { q: "Is Next.js good for SEO?", a: ["Next.js provides strong technical SEO foundations. Server rendering and prerendering deliver complete HTML to search engines, the Metadata API and generateMetadata produce unique titles, descriptions and canonical URLs, and file conventions generate sitemaps, robots rules and Open Graph images. It does not guarantee rankings. Results still depend on content quality, site architecture, crawlability, indexing, backlinks, page experience and competition, and on implementing these features correctly."] },
  { q: "What is the difference between Server Components and Client Components in Next.js?", a: ["Server Components render on the server and are the default in the App Router. They can fetch data directly, keep secrets and heavy libraries off the user's device, and send no component JavaScript to the browser. Client Components, marked with \"use client\", run in the browser as well and are needed for interactivity: state, event handlers such as clicks, effects and browser APIs. The best practice is to keep most of the page as Server Components and use small Client Components only where interaction is needed."] },
  { q: "Can Next.js be used to build SaaS applications?", a: ["Yes. Next.js is a popular choice for SaaS because one codebase can serve a search-friendly marketing site, sign-up and onboarding, and a fast authenticated application. SaaS builds typically include customer dashboards, team and role management, subscription and billing screens integrated with a payment provider, and multi-tenant routing using subdomains or paths. Tenant isolation, authorisation and caching rules must be enforced on the server, so one customer's data can never appear for another."] },
  { q: "Can Next.js work with Node.js, Express and MongoDB?", a: ["Yes. Next.js itself runs on Node.js, and its server-side code can query MongoDB directly through a data access layer, or call a separate Express or Node.js API. Using a separate API makes sense when several clients, such as web and mobile apps, share the same back end, or when business logic needs to scale independently. Database access always happens on the server, never from the browser. Next.js works equally well with PostgreSQL, Python, Laravel and other back ends."] },
  { q: "What is the Next.js App Router?", a: ["The App Router is Next.js's routing and application architecture, based on the app directory. Folders define routes, page files make them accessible, and layout files provide shared UI that persists across navigation. Special files add loading states that stream in while data loads, and error boundaries that contain failures. It is built on React Server Components and supports nested and dynamic routes, route groups, streaming and server-side data fetching. It is the recommended approach for new Next.js applications."] },
  { q: "Can you migrate an existing React application to Next.js?", a: ["Yes. Migration starts with an assessment of routing, data fetching, state management, authentication, third-party libraries and any browser-only code. Next.js provides migration paths from Create React App and Vite. A common approach is to move the application in first with minimal changes, then progressively adopt App Router routes, server rendering and Server Components where they bring real benefits. Testing critical journeys before and after each step, and planning hosting, redirects and SEO changes, keeps the migration low-risk."] },
  { q: "How much does Next.js development cost in the UK?", a: ["Cost depends on scope rather than the framework itself. The main factors are the number and complexity of pages and user roles, design requirements, integrations with existing systems, authentication and security needs, data volumes, rendering and caching complexity, hosting and infrastructure, testing depth and ongoing maintenance. A performance or SEO review of an existing Next.js site costs far less than a new multi-tenant SaaS platform. The most reliable route to a realistic figure is a short project assessment, after which we provide a scoped estimate with fixed-price or time-and-materials options."] },
];

export const FINAL_CTA = {
  title: "Ready to Build Your",
  titleAccent: "Next.js Application?",
  body: {
    text: "A purpose-built Next.js application can do three jobs at once: help customers find you, give users a fast and dependable experience, and support the operations behind your digital products. Getting there depends on decisions made early, including rendering, caching, data access, security and integration. If your application sits within a wider system, our [[link]] service covers the full build around your business workflows, from back-end services and integrations to deployment and support. Tell us about your product, platform or migration. We will review your requirements and recommend a practical architecture, with an honest view of whether Next.js is the right fit.",
    link: { href: "/services/software-development/custom-software-development", anchor: "Custom Software Development" },
  },
  bring: ["The product, platform or migration you are planning", "Which pages must rank and which sit behind a login", "The APIs, data and systems it must connect to"],
};

export const SCHEMA_SERVICE = {
  name: "Next.js Development Services",
  alternateName: "Next.js Development",
  serviceType: [
    "Next.js development services",
    "Custom Next.js web application development",
    "Next.js enterprise application development",
    "Next.js SaaS application development",
    "Next.js frontend development",
    "Full-stack Next.js development",
    "Next.js e-commerce development",
    "Next.js application modernisation",
    "Next.js API integration",
  ],
  description:
    "Next.js development services for UK businesses: full-stack App Router applications with server rendering, caching, secure server-side logic and search-ready architecture, for SaaS platforms, customer portals, enterprise applications, e-commerce and AI-powered tools.",
  catalogName: "Next.js development services",
  catalog: [
    "Custom Next.js web application development",
    "Next.js enterprise application development",
    "Next.js SaaS application development",
    "Next.js frontend development",
    "Full-stack Next.js development",
    "Next.js e-commerce development",
    "Next.js application modernisation",
    "Next.js API integration",
  ],
  relatedServicePath: "/services/software-development/web-application-development",
};

/** Social sharing image (opengraph-image.tsx). */
type OgTone = "plain" | "purple" | "teal" | "sun";
export const OG: { title: string; accent: string; rows: [string, OgTone][][] } = {
  title: "Next.js Development Services",
  accent: "Fast, scalable and search-ready web applications",
  rows: [
    [["Prerendered", "plain"], ["Cached", "plain"], ["Request-time", "plain"]],
    [["App Router · Server Components", "purple"]],
    [["APIs", "teal"], ["PostgreSQL", "teal"], ["AI services", "teal"]],
  ],
};
