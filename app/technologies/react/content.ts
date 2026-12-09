/*
 * /technologies/react: React Development Services.
 * Content from the "ClickMasters React.js Technology Page: SEO Content Pack" (1 Dec 2026).
 * Edit copy here; page.jsx only renders it.
 *
 * Positioning: a technology expertise page. Business-level web app, SaaS and
 * custom software content stays on the service pages, reached through exactly
 * four contextual links (Custom Web Application Development, SaaS Product
 * Development, AI Agent Development, Custom Software Development). Avoid "hire"
 * phrasing so this page does not compete with /hire/react-developers.
 *
 * Inline links use [anchor](/path) and render through <RichText>; **bold** is supported.
 * VERIFY comments mark claims that need owner confirmation (pack section 10).
 */

export const PATH = "/technologies/react";

export const SEO = {
  // Rendered as "React Development Services UK | ClickMasters" (44 chars; audit 1 Dec 2026: keep titles to 60).
  title: "React Development Services UK",
  description:
    "React development services for UK businesses: custom React.js web apps, SaaS dashboards, portals, API integration, modernisation and performance work.",
  ogTitle: "React Development Services UK | ClickMasters",
  ogDescription:
    "Custom React.js applications, SaaS dashboards, enterprise interfaces and AI-powered front ends, built on maintainable component architecture.",
};

export const HERO = {
  eyebrow: "React.js Development Company UK",
  title: "React Development Services for",
  titleAccent: "Scalable, Maintainable Web Applications",
  lead:
    "React powers the interface your users touch every day: the dashboard they check each morning, the portal where customers manage their accounts, the workspace where your team gets things done. Built well, a React application feels fast, behaves consistently and is easy to extend. Built badly, it becomes a tangle of components that nobody wants to change.",
  audience:
    "ClickMasters provides React development services for UK businesses that need more than a template. We design and build custom React.js applications, including SaaS dashboards, customer and employee portals, enterprise interfaces and AI-powered tools. We base them on reusable components, clear state management and a front-end architecture your team can maintain for years. Every React front end we build is connected properly to the APIs, databases and business systems behind it.",
  // Verified facts only (pack: trust line under the CTAs).
  stats: [
    { label: "Front-end stack", value: "React, Next.js, TypeScript" },
    { label: "Back ends", value: "Node.js, Python, Laravel" },
    { label: "Delivery", value: "Two-week sprints, weekly demos" },
    { label: "Enquiries", value: "We reply within a few hours" },
  ],
  figureAlt:
    "Diagram showing a React dashboard built from reusable components such as navigation, filters, charts and data tables, connected through REST and GraphQL APIs to back-end services, a database and AI services",
};

/** Hero diagram: a screen composed from components, fed by an API layer. */
export const HERO_FLOW = {
  shell: "<App />",
  nav: "<NavBar />",
  sidebar: "<Sidebar />",
  main: ["<Filters />", "<Chart />", "<DataTable />"],
  api: "REST and GraphQL APIs",
  backends: ["Back-end services", "Database", "AI services"],
};

export const WHY_REACT = {
  title: "Why Choose React.js for Modern Web Applications?",
  intro:
    "React is a JavaScript library for building user interfaces. It does not handle databases, server logic or hosting on its own. Its job is the part of an application people see and interact with, and it does that job exceptionally well for interactive, data-rich software.",
  items: [
    { icon: "components", title: "Component-based architecture", text: "A React interface is built from components: self-contained pieces such as a data table, a booking form or a navigation bar. Each component manages its own markup and behaviour, and larger screens are composed from smaller ones. Teams can then build, test and improve one part of an application without unexpected effects elsewhere." },
    { icon: "reuse", title: "Reusable UI components", text: "A well-built button, date picker or permissions-aware menu is written once and reused across the whole product. Reuse keeps the interface consistent, reduces duplicated code and makes design changes cheaper, because a fix in one component fixes it everywhere it appears." },
    { icon: "declarative", title: "Declarative user interfaces", text: "With React, developers describe what the interface should look like for a given state, and React works out how to update the page. This removes a large class of bugs found in older, manually updated interfaces, where the screen and the underlying data could drift out of step." },
    { icon: "state", title: "State management and interactive experiences", text: "Filters, live search, multi-step forms, drag-and-drop boards and real-time notifications all depend on state: data that changes while the user works. React's model for handling state makes these interactive experiences predictable, even when many parts of the screen respond to the same change." },
    { icon: "api", title: "Integration with APIs and back-end services", text: "React applications get their data from back-end services through REST or GraphQL APIs. Because React is not tied to any back end, it works equally well with Node.js, Python, Laravel, Java or a third-party platform's API." },
    { icon: "ecosystem", title: "Ecosystem flexibility, maintainability and scale", text: "React has one of the largest ecosystems in front-end development. It has mature options for routing, forms, data fetching, testing and accessibility, and it works with TypeScript. Combined with sensible conventions, this makes React a strong foundation for large applications maintained by several developers over many years." },
    { icon: "mobile", title: "Cross-platform opportunities", text: "React's component model extends beyond the browser. React Native uses the same ideas to build iOS and Android apps, so a team that knows React can share knowledge, and sometimes business logic, between web and mobile products." },
  ],
  fitTitle: "When React is the right choice, and when it is not",
  goodFit: {
    title: "React is usually a good fit when you need:",
    items: [
      "a highly interactive application such as a dashboard, portal, workspace or internal tool",
      "a product that will grow over time, with many screens and a design system",
      "complex, frequently changing data on screen",
      "a front end that must work with several back-end services or AI capabilities",
    ],
  },
  notFit: {
    title: "React may not be the best choice when:",
    items: [
      "the site is mainly static content, such as a brochure site or a simple blog. A content management system or a static site generator may be simpler and cheaper to run.",
      "your team already maintains a healthy Angular or Vue.js application. Switching frameworks rarely pays for itself without a clear reason.",
      "search visibility is critical and the plan is a purely client-rendered single page application. In that case, use React through a framework with server rendering, such as Next.js.",
    ],
  },
  nextjsNote:
    "**React and Next.js are not the same thing.** React is the UI library. Next.js is a framework built on React that adds routing, server-side rendering, static generation, React Server Components and server-side code. React's own documentation now recommends starting most new applications with a framework, or with a build tool such as Vite when a framework is not needed. We recommend the setup that fits your application rather than a default.",
};

export const SERVICES = {
  title: "Our React Development Services",
  intro:
    "From a new React application to an ageing front end that needs rescuing, each service is planned around the product, its users and the systems behind it.",
  items: [
    {
      id: "custom-react-development",
      icon: "custom",
      title: "Custom React web application development",
      paragraphs: [
        "Off-the-shelf software rarely matches how a business actually works. Custom React development lets us build the interface around your process: an interactive dashboard that shows your team exactly what they need, a customer portal that handles bookings, documents and payments in one place, or a complex multi-step interface that replaces spreadsheets and email chains. As part of our [Custom Web Application Development](/services/software-development/web-application-development) service, React provides the fast, responsive front end, connected to secure back-end services and the systems you already use.",
      ],
    },
    {
      id: "react-frontend-development",
      icon: "frontend",
      title: "React frontend development",
      paragraphs: [
        "Good React frontend development is about more than making screens look right. We build responsive interfaces that work from mobile to widescreen, structure them around reusable components and, where a product needs one, create a design system: a shared library of components, styles and patterns that keeps every screen consistent. The result is React UI development that designers and developers can extend confidently, without rewriting what already works.",
      ],
    },
    {
      id: "react-saas-development",
      icon: "saas",
      title: "React SaaS application development",
      paragraphs: [
        "SaaS products live or die by their interface. React suits the parts of a SaaS product customers spend their time in: analytics dashboards, customer workspaces, settings and billing screens, onboarding flows, and multi-role interfaces where administrators, managers and standard users each see something different. We plan the front end around tenants, roles and subscription plans from the start, so new features fit the structure. For the wider product journey, from validation to launch, see our [SaaS Product Development](/services/software-development/mvp-saas-development) service.",
      ],
    },
    {
      id: "enterprise-react-applications",
      icon: "enterprise",
      title: "Enterprise React applications",
      paragraphs: [
        "Enterprise applications bring their own demands: complex workflows with approvals and exceptions, role-based interfaces, large datasets that need fast filtering and pagination, and integrations with ERP, CRM, identity and reporting systems. We use modular architecture, separating features into well-defined areas with clear boundaries, so that several teams can work on a large React application without stepping on each other's work.",
      ],
    },
    {
      id: "react-single-page-applications",
      icon: "spa",
      title: "React single page applications",
      paragraphs: [
        "A single page application (SPA) loads once and then updates the screen as the user moves around, using client-side navigation instead of full page reloads. That makes SPAs feel fast and fluid for logged-in tools, dashboards and internal systems, where application state such as filters, selections and unsaved form data should survive navigation.",
        "SPAs need care elsewhere. Because content is rendered in the browser, the initial load depends on JavaScript, and search engines may see less content than users do. For public, search-dependent pages, we recommend server rendering or static generation. For authenticated application screens, a client-rendered SPA is often exactly right.",
      ],
    },
    {
      id: "react-api-integration",
      icon: "api",
      title: "React API integration",
      paragraphs: [
        // VERIFY (pack 10.1): Express.js is not named elsewhere on the site.
        "A React front end is only as useful as the data behind it. We connect React applications to Node.js and Express services, Python and Laravel back ends, REST and GraphQL APIs, and third-party platforms such as payment, CRM and mapping services. That includes typed API clients, consistent loading and error states, retries, pagination and caching. Where possible, we use shared TypeScript types or API contracts so that a change on one side cannot silently break the other.",
      ],
    },
    {
      id: "react-ui-modernisation",
      icon: "modernise",
      title: "React UI modernisation",
      paragraphs: [
        "Many businesses run React applications that have aged badly: outdated dependencies, class components mixed with hooks, inconsistent styling, a toolchain such as Create React App (which the React team deprecated in 2025), or a codebase that nobody wants to touch. We assess the application first, then modernise incrementally. We upgrade React and its dependencies in planned steps, refactor components towards current patterns, move to a supported build setup and add tests around risky areas before changing them. For older non-React interfaces, we can replace screens progressively rather than attempting a risky all-at-once rewrite.",
      ],
    },
    {
      id: "react-performance-optimisation",
      icon: "performance",
      title: "React performance optimisation",
      paragraphs: [
        "Slow React applications usually have identifiable causes. These include components re-rendering more than they need to, large JavaScript bundles, unoptimised images, waterfall data requests or expensive calculations on every keystroke. React performance optimisation starts with measurement: profiling renders, analysing bundles and reviewing real-user metrics. We then fix what matters, using code splitting, lazy loading, memoisation where it helps (or the React Compiler, which applies it automatically at build time), list virtualisation, caching and better data-fetching patterns, with Core Web Vitals in mind.",
      ],
    },
  ],
};

export const ARCHITECTURE = {
  title: "React Architecture and Engineering Practices",
  intro:
    "The practices below are what keep a React codebase easy to change after the first release, not just on launch day.",
  items: [
    {
      icon: "components",
      // Renamed from "Component-based architecture" to avoid a duplicate H3 (pack section 5 note).
      title: "Component architecture and composition",
      paragraphs: [
        "We separate components by responsibility. Presentational components display data, while feature components handle behaviour and data access. Shared UI belongs in a component library. Composition, building complex components from simple ones, is favoured over deep inheritance or sprawling \"do everything\" components. A predictable folder structure organised by feature helps new developers find their way around a large codebase quickly.",
      ],
    },
    {
      icon: "state",
      title: "State management",
      paragraphs: ["Not every application needs a state management library. We match the approach to the application's complexity:"],
      // VERIFY (pack 10.3): no state or data libraries are named on purpose.
      list: [
        "**Local component state** (useState, useReducer) for state that belongs to one part of the screen.",
        "**React Context** for values many components read but which change rarely, such as the current user, theme or locale.",
        "**Server-state tools** for caching and synchronising data fetched from APIs, which is often the largest source of complexity.",
        "**A dedicated state library** only when shared client state is genuinely complex.",
      ],
      after: "Adding heavy state tooling too early makes simple applications harder to change. Leaving it too late makes complex ones fragile.",
    },
    {
      icon: "routing",
      title: "Routing and navigation",
      paragraphs: [
        "React applications use client-side routing for fast navigation, nested layouts that keep headers, sidebars and tabs in place while content changes, and deep-linkable URLs so users can bookmark and share specific views. Protected routes redirect signed-out users and hide screens a role should not use. That improves the experience, but it is **not** a security control on its own (see authentication and authorisation).",
      ],
    },
    {
      icon: "data",
      title: "API and data integration",
      paragraphs: [
        "Every data request has three states the user can notice: loading, success and failure. We design all three: skeleton screens or progress indicators while loading, useful error messages with a way to retry, and empty states that explain what to do next. Data from APIs is validated before use, and forms are validated in the browser for usability and again on the server for safety.",
      ],
    },
    {
      icon: "auth",
      title: "Authentication and authorisation",
      paragraphs: [
        "React applications integrate with back-end authentication, including session-based sign-in, OAuth 2.0 and OpenID Connect providers, single sign-on and multi-factor authentication. Tokens and sessions are handled so they are not exposed to unnecessary risk. The interface adapts to each user's permissions, showing and hiding actions by role.",
      ],
      callout:
        "**An important principle:** anything in a browser can be inspected and modified. Hiding a button or route in React improves usability but does not protect data. **Every permission and sensitive action must also be enforced by the back end**, which checks who the user is and what they are allowed to do on every request.",
    },
    {
      icon: "responsive",
      title: "Responsive UI development",
      paragraphs: [
        // VERIFY (pack 10.5): no WCAG conformance level is claimed.
        "We build mobile-first layouts that adapt to every screen size, with touch-friendly controls and readable typography. Accessibility is part of the build, not an afterthought. That means semantic HTML, keyboard navigation, visible focus states, sufficient colour contrast, correctly labelled form fields and screen reader support, using the Web Content Accessibility Guidelines (WCAG) as the benchmark.",
      ],
    },
    {
      icon: "testing",
      title: "Testing and code quality",
      paragraphs: ["Testing is proportionate to the risk and complexity of the application. It typically combines:"],
      // VERIFY (pack 10.2): testing tools are described by type, not named.
      list: [
        "**Unit tests** for logic and utility functions.",
        "**Component tests** that check behaviour the way a user would experience it.",
        "**Integration and end-to-end tests** for critical journeys such as sign-up, checkout or approvals.",
        "**TypeScript, linting and code review** to catch problems before they reach testing.",
      ],
      after: "Automated checks run in a CI pipeline so problems are caught before release.",
    },
    {
      icon: "performance",
      title: "Application performance",
      paragraphs: [
        "Performance is planned rather than patched. That means keeping bundles small, splitting code by route and feature, lazy-loading heavy components such as charts and editors, optimising images and fonts, and avoiding unnecessary re-renders. After launch, monitoring real-user performance and errors shows where users actually feel slowness, rather than relying on guesswork.",
      ],
    },
  ],
};

export const ECOSYSTEM = {
  title: "React and the Technologies Around It",
  intro:
    "React is one layer of a complete application. These are the combinations we use most, and when each one makes sense. Not every project needs all of them.",
  headers: ["Combination", "Purpose", "When it is useful"],
  rows: [
    ["React and Node.js", "JavaScript on both front end and back end, so one language serves the whole application", "Real-time features, API-heavy products and teams who want a single language across the stack"],
    ["React and Express.js", "A lightweight Node.js framework for building REST APIs that a React front end consumes", "Straightforward APIs where a minimal, flexible server is preferable to a heavier framework"],
    // VERIFY (pack 10.1): MERN is described as a pattern, not offered as a branded package.
    ["React and MongoDB (through an API)", "A document database for flexible or varied data, always accessed through a back-end API, never directly from the browser", "Products with varied content or evolving data shapes. React, Node.js and MongoDB together are often called the MERN stack when Express is used."],
    ["React and REST APIs", "The most common way to exchange data between front end and back end", "Most business applications and third-party integrations"],
    ["React and GraphQL", "Lets the front end request exactly the data each screen needs", "Data-rich interfaces drawing on many related entities, or several clients (web and mobile) sharing one API"],
    ["React and TypeScript", "Static typing that catches mistakes before they run, and makes components self-documenting", "Almost any application expected to grow or be maintained by more than one developer"],
    ["React and Next.js", "A React framework adding server rendering, static generation, routing and server-side code", "Public, search-dependent pages, content-heavy products, or applications mixing marketing and logged-in areas"],
    ["React and cloud services", "Hosting, content delivery networks, authentication, storage and serverless functions on AWS, Azure or Google Cloud", "Applications needing global performance, scalability and managed infrastructure"],
    ["React and AI-powered back ends", "An interface for AI services that run on the server: language models, retrieval and agents", "AI assistants, document processing, intelligent search and automation tools"],
    ["React and third-party integrations", "Payments, maps, calendars, CRM, analytics and communication tools, usually through a back-end layer that keeps API keys secret", "Almost every business application, sooner or later"],
  ],
  logos: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "PostgreSQL", "AWS", "Google Cloud"],
};

export const AI = {
  title: "React Interfaces for AI-Powered Applications",
  intro:
    "AI capabilities are only valuable if people can use them confidently. That makes the interface as important as the model. React suits AI products because they are highly interactive. Responses arrive gradually, users need to check sources, and some actions need a person's approval before they happen.",
  division:
    "A clear division of responsibilities matters. **React provides the user interface. The AI processing, data retrieval, business rules and security run in back-end services and AI infrastructure.** Model API keys, prompts, access to company data and decisions about what an AI system is allowed to do are never placed in the browser.",
  listIntro: "The kinds of AI interfaces we build with React include:",
  items: [
    { icon: "dashboard", title: "AI-powered dashboards", text: "Dashboards that put predictions, anomaly alerts and AI-generated summaries alongside the operational data they relate to." },
    { icon: "chat", title: "Conversational AI interfaces", text: "Chat experiences with conversation history, suggested prompts, file uploads and clear indicators of what the assistant can and cannot do." },
    { icon: "agent", title: "AI agent management dashboards", text: "Interfaces for configuring agents, monitoring the tasks they run, reviewing tool usage and inspecting audit trails. These interfaces sit naturally alongside our [AI Agent Development](/services/aiservices/ai-agent-development) service, where agents are designed with scoped tools and human approval for high-impact actions." },
    { icon: "rag", title: "RAG-powered knowledge applications", text: "Search-and-answer tools over company documents that display citations, so users can open the source and verify an answer." },
    { icon: "document", title: "Document processing interfaces", text: "Screens for uploading, extracting, reviewing and correcting data from invoices, contracts or forms, with side-by-side comparison of the original and the extracted fields." },
    { icon: "search", title: "AI-assisted search and discovery", text: "Natural-language search, smart filters and recommendations within catalogues, knowledge bases or records." },
    { icon: "workflow", title: "Intelligent workflow interfaces", text: "Interfaces where AI suggests the next step, drafts a response or routes a case, and a person stays in control." },
    { icon: "stream", title: "Real-time AI response experiences", text: "Streaming answers token by token, with the ability to stop, retry or refine, so long responses feel responsive." },
    { icon: "approval", title: "Human approval and review interfaces", text: "Queues where staff approve, edit or reject AI-proposed actions before they take effect, with a clear record of who decided what." },
  ],
};

export const USE_CASES = {
  title: "Practical React Development Use Cases",
  note: "The following are illustrative examples of applications React is well suited to. They are development opportunities, not completed ClickMasters client projects.",
  headers: ["Use case", "Business requirement", "Proposed React application", "Potential value"],
  rows: [
    ["SaaS management dashboard", "Customers need to see usage, manage users and change plans without contacting support", "A multi-tenant dashboard with role-based views, usage charts, team management and billing settings", "Fewer support requests and a product that feels self-explanatory"],
    ["Enterprise administration portal", "Administrators manage users, permissions and configuration across many systems", "A modular admin console with searchable user tables, permission editors and an audit log", "Faster administration and clearer accountability"],
    ["Customer self-service portal", "Customers phone or email for routine tasks such as updating details, downloading documents or tracking requests", "A secure portal for account management, documents, case tracking and notifications", "Lower service costs and 24/7 access for customers"],
    ["CRM or ERP front end", "Staff struggle with a dated or generic interface on top of core business data", "A modern React interface over existing CRM or ERP APIs, shaped around daily tasks", "Quicker data entry, fewer errors and better adoption"],
    ["E-commerce interface", "Shoppers expect fast filtering, product configuration and a smooth checkout", "Interactive product listing, configurators and basket components, server-rendered where search visibility matters", "A smoother buying journey that can support conversion"],
    ["Data analytics dashboard", "Managers rely on exported spreadsheets to understand performance", "Interactive charts, drill-downs, saved views and scheduled exports over a reporting API", "Timely, shared insight without manual reporting"],
    ["AI-powered business application", "Teams want AI help with drafting, summarising or classifying work, with oversight", "An interface with streaming AI responses, citations and approval steps, backed by secure AI services", "Productivity gains with humans in control"],
    ["Learning management interface", "Learners and administrators need an engaging, accessible place to study and track progress", "Course players, quizzes, progress tracking and admin reporting", "Better learner engagement and simpler course administration"],
    ["Booking and appointment application", "Bookings arrive by phone and email, causing double-bookings and admin work", "Real-time availability calendars, booking flows, reminders and staff schedules", "Fewer errors and less time spent on admin"],
    ["Inventory management dashboard", "Stock levels are unclear across sites and channels", "Live stock views, low-stock alerts, transfers and barcode-friendly screens for warehouse staff", "Fewer stock-outs and less over-ordering"],
    ["Fleet management portal", "Dispatchers need a single view of vehicles, drivers and jobs", "Map-based tracking, job allocation, driver status and compliance reminders", "Better utilisation and faster response to issues"],
    ["Internal employee application", "Staff juggle forms, spreadsheets and email for requests and approvals", "A single internal app for requests, approvals, policies and team information", "Faster internal processes and a clear record of decisions"],
  ],
};

export const QUALITY = {
  title: "Performance, Accessibility and SEO in React Applications",
  intro:
    "React does not automatically make a website fast, accessible or search-friendly. Those results come from how the application is planned and built. We consider them from the first architecture decision.",
  renderingTitle: "Choosing the right rendering strategy",
  renderingHeaders: ["Strategy", "How it works", "Best for", "Trade-offs"],
  renderingRows: [
    ["Client-side rendering (CSR)", "The browser downloads JavaScript, then React builds the page", "Logged-in dashboards, internal tools, highly interactive apps", "Slower first content on weaker devices; search engines may index less reliably"],
    ["Server-side rendering (SSR)", "The server renders HTML for each request; React then makes it interactive (hydration)", "Public pages with personalised or frequently changing content", "Requires a server and careful caching"],
    ["Static site generation (SSG)", "Pages are rendered to HTML at build time and served from a CDN", "Marketing pages, documentation and content that changes rarely", "Content updates need a rebuild or incremental regeneration"],
  ],
  renderingOutro:
    "Frameworks such as Next.js let one application mix all three, and add React Server Components, which render parts of the interface on the server and send less JavaScript to the browser. Public pages can then be fast and indexable while logged-in screens stay highly interactive.",
  groups: [
    {
      icon: "performance",
      title: "Performance and Core Web Vitals",
      items: [
        "**Fast initial loading:** serve meaningful HTML early where it matters, prioritise above-the-fold content, and defer everything else.",
        "**Efficient JavaScript bundles:** split code by route and feature, lazy-load heavy components, remove unused dependencies and check bundle size in every release.",
        "**Core Web Vitals:** plan for Largest Contentful Paint (loading), Interaction to Next Paint (responsiveness) and Cumulative Layout Shift (visual stability). For example, reserve space for images and keep long tasks off the main thread.",
        "**Responsive layouts:** design mobile-first, with images sized for each screen.",
      ],
    },
    {
      icon: "a11y",
      title: "Accessibility",
      items: [
        "**Semantic HTML:** use real buttons, links, lists and landmarks rather than clickable div elements.",
        "**Keyboard accessibility:** make every action possible without a mouse, with visible focus and logical tab order.",
        "**Accessible forms and controls:** give fields labels and connect error messages to them. Custom components such as menus, modals and tabs follow established accessibility patterns.",
        "**Heading structure:** use one H1 per page and a logical H2–H3 hierarchy, which helps screen reader users and search engines alike.",
      ],
    },
  ],
  seoTitle: "Search engine discoverability",
  seo:
    "For pages that need to rank, a rendering strategy that delivers content in the initial HTML is the foundation. It is supported by unique titles and meta descriptions, canonical URLs, crawlable links (real <a href> elements), an XML sitemap, structured data where relevant and good performance. Rendering strategy, content delivery, metadata, crawlability and implementation quality all matter. Choosing React does not decide the outcome either way.",
};

export const WHY = {
  title: "Why Choose ClickMasters as Your React Development Company?",
  intro:
    "A React interface is only as good as the system it sits on. Our strength is that we work across the whole stack, so the front end is designed alongside the APIs, data and infrastructure it depends on, not in isolation.",
  items: [
    { icon: "custom", title: "Custom software, not templates", text: "We build applications around how your business works, from first screen to final integration." },
    { icon: "frontend", title: "Front-end engineering with React, Next.js and TypeScript", text: "We use component-driven, typed and tested front ends, with the rendering approach chosen for each part of the application." },
    { icon: "backend", title: "Back-end integration", text: "Our React.js developers work alongside back-end engineers using Node.js, Python with Django and Laravel. They design APIs together rather than discovering mismatches late." },
    { icon: "data", title: "Data and database architecture", text: "PostgreSQL, MySQL, MongoDB and Redis are each chosen for the job, so the interface is backed by data structures that perform." },
    { icon: "saas", title: "SaaS experience", text: "We work with multi-tenant thinking, role-based interfaces and product dashboards for subscription businesses." },
    { icon: "agent", title: "AI application integration", text: "AI agents, RAG and language-model features are connected securely through the back end, with interfaces designed for trust and oversight." },
    { icon: "cloud", title: "Cloud and DevOps", text: "We deploy on AWS, Azure or Google Cloud with CI/CD pipelines, so releases are frequent and repeatable." },
    { icon: "delivery", title: "Transparent delivery", text: "We work in two-week sprints with weekly demos, offer fixed-price or time-and-materials options, and provide ongoing support after launch." },
    { icon: "ownership", title: "Maintainable code you own", text: "We use clear conventions, documentation and tests, so your application is not locked to us." },
  ],
};

export const PROCESS = {
  title: "Our React Development Process",
  intro:
    "Every project is different, and the process below adapts to scope. A focused upgrade or performance review may need only a few of these stages, while a new enterprise application uses all of them.",
  steps: [
    { title: "Business and technical requirements discovery", text: "We understand your users, goals, existing systems and constraints, and agree what success looks like." },
    { title: "Application architecture planning", text: "We choose the rendering strategy, framework, state approach, API design and hosting, with trade-offs documented." },
    { title: "User experience and interface planning", text: "We map user journeys, wireframes and key screens, testing ideas with real users where possible." },
    { title: "Component and design system development", text: "We build the shared components and patterns the application will rely on, documented and reusable." },
    { title: "React frontend implementation", text: "We build features in short sprints, with working software shown in weekly demos." },
    { title: "Backend and API integration", text: "We connect to APIs, authentication and third-party services, with server-side enforcement of permissions." },
    { title: "Testing and quality assurance", text: "We use unit, component, integration and end-to-end testing proportionate to the risk, plus manual testing of key journeys." },
    { title: "Performance and accessibility review", text: "We check bundle size, Core Web Vitals, keyboard use, screen readers and contrast before launch." },
    { title: "Deployment planning", text: "We set up environments, CI/CD, monitoring, rollback plans and a release approach that avoids disruption." },
    { title: "Ongoing maintenance and improvements", text: "We provide dependency and security updates, React version upgrades, performance monitoring and new features as your needs evolve." },
  ],
};

export const FAQS = [
  { q: "What is React.js, and why is it used for web development?", a: ["React.js is an open-source JavaScript library, created at Meta, for building user interfaces from reusable components. Developers describe what the interface should look like for each state, and React updates the page efficiently when data changes. It is widely used for interactive web applications such as dashboards, portals and SaaS products because component-based development keeps large interfaces consistent, testable and easier to maintain over time."] },
  { q: "What types of applications can be built with React?", a: ["React is suited to almost any interactive web interface: SaaS platforms and customer workspaces, analytics and operations dashboards, enterprise administration systems, customer and employee portals, e-commerce product and checkout experiences, booking systems, learning platforms and AI-powered tools. With React Native, the same component approach can also be used for iOS and Android apps. It is less necessary for simple, mainly static websites, where lighter options are often more cost-effective."] },
  { q: "Is React suitable for large enterprise applications?", a: ["Yes, provided the application is architected for scale. Large React applications rely on a clear modular structure organised by feature, a shared component library or design system, state management matched to genuine complexity, TypeScript for safer changes, and automated testing around critical workflows. Enterprise integrations such as single sign-on, ERP and CRM APIs work through well-defined back-end services. With these foundations, several teams can work on one React codebase for many years."] },
  { q: "What is the difference between React.js and Next.js?", a: ["React is a library for building user interfaces. Next.js is a framework built on React that adds file-based routing, server-side rendering, static generation, React Server Components and server-side code such as API routes. A React application on its own typically renders in the browser, while Next.js can deliver ready-made HTML from the server, which helps public pages load quickly and be indexed. Many projects use both: React for the interface, Next.js as the application framework."] },
  { q: "Can React be used to develop SaaS applications?", a: ["Yes. React is a strong choice for SaaS front ends because subscription products are interactive and change frequently. Typical React SaaS development includes customer dashboards, team and user management, role-based interfaces, onboarding flows, settings, and billing screens connected to a payment provider. Authentication, tenant isolation and subscription rules are enforced by the back end, while React presents the right features to the right users based on their role and plan."] },
  { q: "Is React suitable for SEO-friendly websites?", a: ["React can support strong SEO, but it does not provide it automatically. A purely client-rendered React app sends little content in its initial HTML, which can make indexing slower or less reliable. For pages that need to rank, server-side rendering or static generation (for example, with Next.js) delivers complete HTML to search engines. Unique metadata, canonical URLs, crawlable links, semantic headings, structured data and good Core Web Vitals then complete the technical SEO foundation."] },
  { q: "Can React integrate with Node.js, MongoDB and other back-end technologies?", a: ["Yes. React communicates with back-end services through APIs, usually REST or GraphQL, so it can work with almost any back end. A common pattern is React on the front end, Node.js with Express for the API and MongoDB for data, known as the MERN stack. React never connects to the database directly. The API handles validation, authentication and business rules. React works equally well with Python, Laravel, Java or third-party platform APIs."] },
  { q: "How can React application performance be improved?", a: ["Start by measuring: profile component renders, analyse the JavaScript bundle and review real-user Core Web Vitals. Common improvements include splitting code by route, lazy-loading heavy components such as charts and editors, removing unused dependencies, optimising images and fonts, virtualising long lists and avoiding unnecessary re-renders, either manually or with the React Compiler. Better data fetching, such as caching responses, avoiding request waterfalls and paginating large datasets, often brings the biggest gains."] },
  { q: "Can you modernise or upgrade an existing React application?", a: ["Yes. We begin with a codebase assessment covering React and dependency versions, build tooling, component patterns, test coverage, performance and security issues. From that we create a phased plan, such as moving off deprecated tooling like Create React App, upgrading React in supported steps, refactoring class components and fragile areas, and introducing TypeScript or a design system gradually. Tests are added around critical journeys before changes, so the application keeps working while it improves."] },
  { q: "How much does React application development cost in the UK?", a: ["Cost depends on scope rather than the technology itself. The main factors are the number of screens and user roles, workflow complexity, integrations with existing systems, authentication requirements, design work, rendering and SEO needs, data volumes, testing depth and ongoing maintenance. A focused performance review or upgrade costs far less than a new multi-role SaaS platform. The most reliable way to get a realistic figure is a short project assessment, after which we provide a scoped estimate with fixed-price or time-and-materials options."] },
];

export const FINAL_CTA = {
  title: "Build a React Application",
  titleAccent: "That Fits Your Business",
  body: {
    text: "A purpose-built React application gives your users an interface designed around their work and your team a codebase they can extend with confidence. Whether you are starting a new product, scaling a SaaS platform or rescuing an ageing front end, the right architecture from the start saves time and cost later. If React is one part of a larger system, our [[link]] service covers the full build around your specific business workflows, from back end and integrations to deployment and support. Tell us what you are planning. We will review your requirements and recommend a realistic approach, whether that is React, Next.js or something simpler.",
    link: { href: "/services/software-development/custom-software-development", anchor: "Custom Software Development" },
  },
  bring: ["What you want to build, upgrade or speed up", "Who will use it, and in which roles", "The APIs and systems it must connect to"],
};

export const SCHEMA_SERVICE = {
  name: "React Development Services",
  alternateName: "React.js Development",
  serviceType: [
    "React development services",
    "Custom React web application development",
    "React frontend development",
    "React SaaS application development",
    "Enterprise React applications",
    "React single page applications",
    "React API integration",
    "React UI modernisation",
    "React performance optimisation",
  ],
  description:
    "React development services for UK businesses: custom React.js web applications, SaaS dashboards, customer and employee portals, enterprise interfaces and AI-powered front ends, built on maintainable component architecture and connected to the APIs, databases and business systems behind them.",
  catalogName: "React development services",
  catalog: [
    "Custom React web application development",
    "React frontend development",
    "React SaaS application development",
    "Enterprise React applications",
    "React single page applications",
    "React API integration",
    "React UI modernisation",
    "React performance optimisation",
  ],
  relatedServicePath: "/services/software-development/web-application-development",
};

/** Social sharing image (opengraph-image.tsx). */
type OgTone = "plain" | "purple" | "teal" | "sun";
export const OG: { title: string; accent: string; rows: [string, OgTone][][] } = {
  title: "React Development Services",
  accent: "Scalable, maintainable React.js applications",
  rows: [
    [["<NavBar />", "plain"], ["<Filters />", "plain"], ["<DataTable />", "plain"]],
    [["React · TypeScript · Next.js", "purple"]],
    [["REST & GraphQL APIs", "teal"], ["Node.js", "teal"], ["AI services", "teal"]],
  ],
};
