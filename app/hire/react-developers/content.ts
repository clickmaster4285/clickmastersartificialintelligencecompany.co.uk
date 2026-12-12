/*
 * /hire/react-developers: the Hire React Developers page.
 * Content from "ClickMasters Hire React Developers Page: SEO Content Pack" (2 Dec 2026)
 * and its hire-react-developers-schema.json. Edit copy here; page.jsx only renders it.
 *
 * This page owns "hire React developers (UK)", "React developers for hire", "hire dedicated
 * React developers", "remote React developers" and "React and TypeScript developers".
 * "React development services/company" belongs to /technologies/react: this page never uses
 * it in headings and links there for technology depth instead of re-explaining React.
 * Inline links use [anchor](/path) and render through <RichText>.
 * VERIFY comments mark items the pack says need owner confirmation (section 15).
 */

export const PATH = "/hire/react-developers";

export const SEO = {
  // The site title template appends " | ClickMasters".
  title: "Hire React Developers UK | React & TypeScript Experts",
  description:
    "Hire React developers for UK projects: React and TypeScript engineers for SaaS, dashboards and business web apps, as a dedicated developer, team or project.",
  ogTitle: "Hire React Developers | ClickMasters",
  ogDescription:
    "React and TypeScript developers for SaaS, dashboards and business web applications, working with your team and backend.",
};

/** /contact pre-fills the enquiry from ?service= (see ScopingCallBlock). */
export const CONTACT_HREF = `/contact?service=${encodeURIComponent("hiring React developers")}#contact-form`;

export const HERO = {
  eyebrow: "Hire React Developers UK",
  title: "Hire React Developers",
  titleAccent: "to Build Scalable Web Applications",
  lead:
    "Your web application is only as good as the people building it. ClickMasters helps UK businesses hire React developers who build fast, maintainable, component-based interfaces for SaaS products, dashboards, portals and internal business systems, and who connect them cleanly to your APIs, data and authentication.",
  audience:
    "Whether you need one specialist to strengthen your in-house team, want to hire React.js programmers for an ongoing roadmap or need a small React-led team for a new product, we start with your application, your codebase and the way your team works, then recommend the skills that fit.",
  // Hero trust row: condensed from the pack's four hero bullets.
  stats: [
    { label: "Developers", value: "React and TypeScript" },
    { label: "Interfaces", value: "Dashboards and data-heavy apps" },
    { label: "Backends", value: "Node.js, Python, Laravel; REST, GraphQL" },
    { label: "Engagement", value: "Individual, dedicated, team or project" },
  ],
  figureAlt: "React developer building a data dashboard with reusable components connected to a backend API",
};

export const BUILD = {
  title: "What React Developers Can Build for Your Business",
  intro:
    "React developers for hire through ClickMasters work on interfaces where users do real work: filtering data, completing multi-step tasks and collaborating. The table shows what each type of application asks of a frontend engineer.",
  headers: ["Application", "Business use case", "What the React developer must handle well"],
  rows: [
    ["Custom React web applications", "Tools built around a specific workflow, such as bookings, approvals or case management", "Component architecture, forms and validation, role-based views"],
    ["SaaS platforms and subscription apps", "A product customers sign up to and use daily", "Multi-tenant UI patterns, onboarding, billing screens, feature flags, frequent safe releases"],
    ["Enterprise dashboards and admin panels", "Operational oversight and back-office control", "Large tables, filtering, sorting, pagination, permission-aware actions, export"],
    ["CRM and ERP frontends", "Sales, stock, finance or HR processes on top of a business system", "Complex forms, record views, keyboard-friendly data entry, integration with ERP/CRM APIs"],
    ["E-commerce interfaces", "Product discovery, basket and checkout", "Performance on mobile, search and filtering, payment provider components, accessibility"],
    ["Customer portals and business platforms", "Self-service for customers, partners or tenants", "Authentication flows, document upload, notifications, clear error and empty states"],
    ["Real-time interactive applications", "Live tracking, chat, collaborative boards", "WebSocket or server-sent event integration, optimistic updates, conflict handling"],
    ["Data visualisation dashboards", "KPIs, trends and reporting", "Charting libraries, lazy-loading heavy charts, accessible colour use, large data sets"],
    ["API-powered web applications", "A frontend over one or several backend services or third-party APIs", "Data fetching and caching, loading and error states, typed API contracts"],
    ["AI-powered user interfaces", "Assistants, document review, AI search", "Streaming responses, citations, human approval screens; works alongside [AI developers](/hire/ai-developers) on the backend"],
    ["Progressive web app interfaces", "App-like access from a browser, sometimes offline", "Service workers, installability, offline states, where the use case justifies it"],
    ["Existing React application expansion and modernisation", "Adding features to, or upgrading, a product already in React", "Reading unfamiliar code, upgrading React and dependencies safely, migrating away from deprecated tooling such as Create React App, adding tests"],
  ],
  handoff:
    "If you would rather hand over the whole application than hire people, our [web application development](/services/software-development/web-application-development) service delivers it end to end.",
};

export const SPECIALISATIONS = {
  title: "Which React Developer Do You Need?",
  intro:
    "\"React developer\" covers several profiles. React application developers overlap, but their strengths differ, and hiring the wrong profile is a common source of frustration on both sides.",
  items: [
    { id: "frontend-react-developer", icon: "frontend", title: "Frontend React Developer", text: "Builds interactive interfaces and reusable components, connects them to APIs and makes sure they behave well across browsers and devices.", choose: "You have a backend and a design, and need the interface built or extended.", lookFor: "Solid component design, state handling, API integration and testing." },
    { id: "react-typescript-developer", icon: "typescript", title: "React and TypeScript Developer", text: "Builds type-safe React applications in which props, API responses and state are typed, so mistakes are caught before code runs and large codebases stay safe to change.", choose: "The application will grow, several developers will work on it, or it handles complex data. For most business applications, TypeScript is now the sensible default.", lookFor: "Typing of components, hooks and API data, rather than heavy use of `any`." },
    // Pack 15.4: /technologies/nextjs is now indexable, so the planned Next.js link is added here.
    { id: "react-nextjs-developer", icon: "nextjs", title: "React and Next.js Developer", text: "Works on React applications built with Next.js, using its routing, server rendering, static generation, React Server Components and server-side code where appropriate. See our [Next.js development](/technologies/nextjs) page.", choose: "Public pages need to load quickly and be indexed by search engines, or the product mixes marketing pages and a logged-in application.", lookFor: "Understanding of what runs on the server and what runs in the browser, caching behaviour and data fetching in the App Router." },
    { id: "react-ui-developer", icon: "ui", title: "React UI Developer", text: "Focuses on turning designs into precise, responsive, accessible interfaces, and on building and maintaining a design system or component library.", choose: "You have a designer or design system and need high-quality implementation and consistency across a large product.", lookFor: "CSS depth, accessibility knowledge and component API design." },
    { id: "react-full-stack-developer", icon: "fullstack", title: "React Full-Stack Developer", text: "Works across a React frontend and a backend, typically Node.js and Express.js, and sometimes Python or Laravel, depending on the individual's experience.", choose: "A small team needs versatility, for example an MVP or a feature that spans UI, API and database.", lookFor: "Genuine backend experience (API design, data modelling, security), not only frontend skills with some server code." },
    { id: "react-enterprise-developer", icon: "enterprise", title: "React Enterprise Application Developer", text: "Works on large, long-lived applications: complex dashboards, workflow-heavy screens, granular permissions, data-heavy views and codebases shared by several teams.", choose: "You are building or maintaining an internal platform or B2B product used all day by staff or customers.", lookFor: "Experience with large codebase structure, performance on heavy screens, integration with single sign-on and enterprise APIs, and disciplined testing." },
  ],
  cta: {
    text: "Not sure which profile fits? Describe the application and we will recommend the right React skills.",
    label: "Discuss Your React Project",
  },
};

export const VS_NEXT = {
  title: "React and Next.js: Which Skills Should You Hire For?",
  intro:
    "React is a library for building user interfaces; on its own it does not provide routing, server rendering or a backend. Next.js is a React framework that adds those application capabilities in an integrated way. React can also be used with other choices, such as React Router or a build tool like Vite, and the React team now recommends starting new applications with a framework. The right choice affects who you should hire.",
  headers: ["", "React (with your own routing and tooling)", "Next.js (React framework)"],
  rows: [
    ["Core purpose", "Building user interfaces from components", "A complete framework for React applications"],
    ["Architecture", "You choose routing, data fetching and build tools (for example React Router and Vite)", "Conventions for routing, rendering, data fetching and server code built in"],
    ["Routing", "Via a library such as React Router", "File-based routing with nested layouts"],
    ["Rendering options", "Usually client-side rendering; server rendering needs extra setup", "Server rendering, static generation, React Server Components and client components, chosen per route"],
    ["SEO considerations", "Fine for logged-in apps; public, search-dependent pages need extra work", "Well suited to public pages that must be indexed and load quickly"],
    ["Suitable projects", "Dashboards, internal tools, apps behind a login, widgets inside existing sites", "Marketing-plus-app products, content-heavy sites, e-commerce, SaaS with public pages"],
    ["Developer expertise needed", "Strong React, state and API skills, plus the chosen libraries", "All of that, plus server/client boundaries, caching and deployment of a server-rendered app"],
  ],
  takeaway:
    "Every Next.js developer must be a strong React developer, but not every React developer has production Next.js experience. If your product is (or will be) on Next.js, hire for it explicitly. Our [React development](/technologies/react) page explains the technology choice in more depth.",
};

// VERIFY (pack 15.1): the named tools (Redux Toolkit, Zustand, TanStack Query, Jest/Vitest, React
// Testing Library, Playwright/Cypress, Tailwind, Sass, Vite) are presented as project-dependent
// skills, never as tools ClickMasters always uses. Confirm with the engineering team.
export const SKILLS = {
  title: "Skills to Look For When You Hire React Developers",
  intro:
    "The skills below describe a capable React.js developer for hire. The exact mix depends on the project: a dashboard behind a login needs different depth from a public e-commerce storefront.",
  groups: [
    {
      icon: "react", title: "React fundamentals",
      items: [
        "Components and composition: building screens from small, focused components rather than large, tangled ones.",
        "JSX, props and state, and knowing where state should live.",
        "Hooks (`useState`, `useEffect`, `useContext`, `useReducer`, custom hooks) used correctly, including when an effect is not needed.",
        "Context for widely shared, slowly changing values, and dedicated state tools when complexity justifies them.",
        "The component lifecycle (mount, update, unmount) as expressed through effects; class lifecycle methods matter only for older codebases.",
        "Reusable UI architecture and error handling, including error boundaries and user-friendly failure states.",
      ],
    },
    {
      icon: "typescript", title: "Modern JavaScript and TypeScript",
      items: [
        "ES6+ JavaScript: modules, destructuring, spread, optional chaining.",
        "Asynchronous code with promises and `async`/`await`, including cancellation and race conditions.",
        "TypeScript for type-safe components, hooks and API data.",
      ],
    },
    {
      icon: "architecture", title: "Frontend architecture",
      items: [
        "Component-driven architecture and reusable design systems.",
        "Application state management matched to real complexity.",
        "Routing, protected routes and deep linking.",
        "Form handling and validation, in the browser for usability and on the server for safety.",
        "API integration and maintainable code organisation, typically by feature.",
      ],
    },
    {
      icon: "ui", title: "Styling and UI development",
      items: [
        "CSS3 and responsive, mobile-first layouts.",
        "Tailwind CSS, CSS Modules or Sass, according to the codebase.",
        "Component libraries where they speed delivery without fighting the design.",
        "Accessible, consistent interfaces.",
      ],
    },
    {
      icon: "api", title: "Data and backend integration",
      items: [
        "REST APIs, and GraphQL where relevant.",
        "Authentication and authorisation integration (sessions, OAuth 2.0 / OpenID Connect, single sign-on), with the understanding that the backend must enforce permissions.",
        "API error handling, data fetching and caching.",
        "WebSockets or server-sent events where real-time updates are needed.",
      ],
    },
    {
      icon: "test", title: "Testing and quality",
      items: [
        "Unit and component testing, for example with Jest or Vitest and React Testing Library.",
        "Integration and end-to-end testing with Playwright or Cypress for critical journeys.",
        "Linting, type checking and code review as everyday habits.",
      ],
    },
  ],
};

export const ECOSYSTEM = {
  title: "The React Ecosystem Your Developer May Work With",
  intro:
    "No project uses all of these. They show the tools an experienced React developer is likely to meet, and what each is for. On an existing product, your developer works with the stack you already have.",
  groups: [
    { area: "Core", logos: ["React", "TypeScript"], items: [["React, JavaScript, TypeScript, JSX", "Building the interface; JSX describes UI in JavaScript; TypeScript adds static types"]] },
    { area: "Frameworks and routing", logos: ["Next.js"], items: [["Next.js", "React framework with routing, server rendering and server-side code"], ["React Router", "Routing library for React; also usable as a framework"], ["Vite", "Build tool and development server for React apps built without a full framework"]] },
    { area: "State management", items: [["React Context", "Sharing values such as the current user or theme without passing props through every level"], ["Redux Toolkit", "Predictable global state for complex client-side state and larger teams"], ["Zustand", "Lightweight global state with less boilerplate"]] },
    { area: "Styling", logos: ["Tailwind CSS"], items: [["Tailwind CSS", "Utility-first styling for consistent, fast UI work"], ["CSS Modules", "Component-scoped CSS that avoids naming clashes"], ["Sass", "CSS preprocessor, common in established codebases"]] },
    { area: "Data and APIs", items: [["REST APIs", "The most common way a React app talks to a backend"], ["GraphQL", "Lets each screen request exactly the data it needs"], ["TanStack Query", "Fetching, caching and synchronising server data, with loading and error states"]] },
    { area: "Testing", items: [["Jest", "JavaScript test runner (Vitest is a common alternative in Vite projects)"], ["React Testing Library", "Tests components the way users interact with them"], ["Playwright, Cypress", "End-to-end browser testing of complete journeys"]] },
    { area: "Backend and infrastructure", logos: ["Node.js", "PostgreSQL", "AWS"], items: [["Node.js, Express.js", "JavaScript backends and APIs. See [Node.js development](/technologies/nodejs)."], ["MongoDB, PostgreSQL", "Document and relational databases, always accessed through a backend API"], ["AWS", "Hosting, content delivery, authentication and serverless functions. See [AWS cloud development](/technologies/aws-cloud)."]] },
  ],
};

export const ASSESSMENT = {
  title: "How to Assess a React Developer",
  intro:
    "Experienced React developers are distinguished less by the libraries they list and more by how they reason about structure, state and users. Useful questions:",
  items: [
    { q: "Walk me through a component you are proud of.", look: "Look for clear responsibilities, sensible props and reuse." },
    { q: "Where should this piece of state live, and why?", look: "Strong developers avoid duplicated or unnecessary state." },
    { q: "When would you not use useEffect?", look: "Good answers mention deriving values during render and handling events directly." },
    { q: "How do you handle loading, empty and error states?", look: "These separate polished applications from fragile ones." },
    { q: "How would you find out why a screen is slow?", look: "Look for profiling and measurement before optimisation." },
    { q: "How do you make a custom dropdown accessible?", look: "Expect keyboard support, focus management and appropriate ARIA, or a preference for native elements." },
    { q: "What do you test, and what do you not test?", look: "Look for user-focused tests of important behaviour, not snapshot-heavy suites." },
    { q: "Have you upgraded a React application or moved away from deprecated tooling?", look: "Experience of upgrades shows care for long-term maintenance." },
  ],
  outro:
    "When we propose a React developer, we explain how their experience matches your requirement, and you can talk to them about your application before the engagement begins.",
};

export const SCENARIOS = {
  title: "React Developers for Different Business Requirements",
  items: [
    { icon: "rocket", title: "Startup MVPs", text: "A React or Next.js full-stack developer builds the smallest useful product quickly, with a structure that will not need throwing away. Related: [MVP and SaaS development](/services/software-development/mvp-saas-development)." },
    { icon: "saas", title: "SaaS products", text: "React and TypeScript developers build onboarding, account settings, role-based workspaces and in-app analytics that can be released frequently." },
    { icon: "enterprise", title: "Enterprise software", text: "An enterprise-focused developer builds data-heavy screens with granular permissions and single sign-on, within your architecture and standards." },
    { icon: "crm", title: "CRM and ERP systems", text: "Complex forms and record views over ERP or CRM APIs, built for speed of data entry. Related: [ERP and CRM development](/services/enterprise-cloud/erp-crm-development)." },
    { icon: "cart", title: "E-commerce platforms", text: "Product listing, search and checkout interfaces where mobile performance and accessibility directly affect sales." },
    { icon: "portal", title: "Customer-facing portals", text: "Secure sign-in, document upload, messaging and account management for customers or tenants." },
    { icon: "dashboard", title: "Internal business dashboards", text: "Operational views that replace spreadsheets, with filters, exports and alerts." },
    { icon: "ai", title: "AI-enabled applications", text: "Streaming chat, document review and approval interfaces that sit on top of AI services built by backend and AI engineers." },
    { icon: "api", title: "API-driven platforms", text: "A single React frontend over several services or third-party APIs, with typed contracts and resilient error handling." },
    { icon: "modernise", title: "Existing application modernisation", text: "Upgrading React versions, replacing deprecated tooling, introducing TypeScript gradually and adding tests around critical flows." },
  ],
};

export const ENGAGEMENT = {
  title: "Ways to Hire React Developers",
  items: [
    { icon: "developer", title: "Individual React developer", text: "A React specialist works on a defined piece of frontend work, such as a new module or a performance or accessibility fix, alongside your team.", suits: "A contained task where your team owns the wider product and can review the work." },
    { icon: "dedicated", title: "Dedicated React developer", text: "A named React developer works on your product on an ongoing basis under an agreed allocation, joining your planning, repository and reviews.", suits: "A continuing roadmap where knowledge of your codebase builds up. When you hire dedicated React developers, your product owner or technical lead sets priorities." },
    { icon: "team", title: "React development team", text: "A React development team combines frontend developers with backend, QA, design or DevOps roles, with a technical lead coordinating the work. See how we put together a [dedicated development team](/hire/dedicated-team).", suits: "New products and larger platforms where frontend work depends closely on backend and design." },
    { icon: "project", title: "Project-based React development", text: "We deliver an agreed frontend or full application scope, taking responsibility for planning and delivery.", suits: "Clearly defined requirements, such as a dashboard rebuild or a customer portal." },
  ],
  headers: ["", "Individual", "Dedicated", "Team", "Project-based"],
  rows: [
    ["Who directs day-to-day work", "Your team", "Your team", "Shared, with our technical lead", "ClickMasters, against agreed scope"],
    ["Scope flexibility", "High", "High", "High", "Lower; changes go through change control"],
    ["Your involvement", "Direction and code review", "Priorities and reviews", "Priorities, progress reviews, approvals", "Requirements, milestones, acceptance"],
    ["Commercial basis", "Time and materials", "Time and materials", "Time and materials", "Fixed price or time and materials"],
  ],
  note: "Rates, availability and terms are confirmed in a written proposal. Our [hire developers](/hire) page compares engagement models across all technologies. To add one specialist to your existing team under your own leadership, see [IT staff augmentation](/hire/staff-augmentation).",
};

export const WORKFLOW = {
  title: "How Our React Developers Work",
  steps: [
    { title: "Requirements discovery", text: "Users, key journeys, existing systems and what success looks like." },
    { title: "Technical assessment", text: "For existing products, a review of the codebase, React version, dependencies, tests and build pipeline." },
    { title: "Architecture and component planning", text: "Framework or tooling choice, folder structure, state and data-fetching approach, and the shared components the application will rely on." },
    { title: "UI and frontend alignment", text: "Working from your designs or design system, with early feedback on feasibility and accessibility." },
    { title: "API and backend integration", text: "Agreeing API contracts with backend developers, handling authentication and every loading and error state." },
    { title: "Testing and quality assurance", text: "Component, integration and end-to-end tests proportionate to risk, plus code review on every change." },
    { title: "Performance and accessibility review", text: "Measuring real bottlenecks and checking keyboard use, screen reader behaviour and contrast." },
    { title: "Deployment coordination and ongoing improvement", text: "Where included in the agreed scope, working with your CI/CD and hosting, then iterating based on feedback." },
  ],
  outro:
    "Work usually runs in two-week sprints with regular progress reviews. Maintainable components, agreed code standards, up-to-date documentation and your feedback at each review matter more to a long-lived product than speed in any single sprint.",
  cta: { text: "Want to discuss your codebase or a new build?", label: "Hire React Developers" },
};

export const QUALITY = {
  title: "Performance, Accessibility and Code Quality",
  intro:
    "Performance work should start from measurements of your actual application, such as profiler results, Core Web Vitals and real-user monitoring, not from assumptions. The practices your React developer should apply:",
  items: [
    ["Component optimisation", "keeping components focused and state local, so changes re-render only what they need to."],
    ["Avoiding unnecessary re-renders", "fixing causes such as unstable props or over-broad context; the React Compiler can now handle much memoisation automatically where a project adopts it."],
    ["Code splitting and lazy loading", "splitting by route or feature and lazy-loading heavy components such as charts or editors."],
    ["Bundle size awareness", "checking what dependencies add before installing them."],
    ["Efficient data fetching", "caching, avoiding request waterfalls and fetching only what each screen needs."],
    ["Responsive interfaces", "that work on every screen size and input method."],
    ["Semantic HTML", "first, because native elements bring accessibility for free."],
    ["Keyboard accessibility", "logical focus order, visible focus and no keyboard traps."],
    ["Appropriate ARIA usage", "only where native HTML cannot express the behaviour."],
    ["Browser compatibility", "across the browsers your users actually use."],
    ["Testing and maintainability", "typed code, linting, tests of important behaviour and readable structure."],
  ],
  // Same destination as VS_NEXT.takeaway; kept because the pack lists both (section 9, link 10).
  more: "For a deeper explanation of React performance and accessibility, see our [React development](/technologies/react) page.",
};

export const EXISTING = {
  title: "Working With Your Existing Application and Team",
  intro: "Many businesses hire React developers to work on something that already exists. Our developers can work with:",
  items: [
    ["Existing React codebases,", "following your conventions, and older codebases using class components or deprecated tooling."],
    ["Legacy frontends", "(for example jQuery or server-rendered templates), migrating screen by screen rather than in one risky rewrite."],
    ["Node.js and Express backends,", "built by our [Node.js developers](/hire/nodejs-developers) or yours, as well as [Laravel](/technologies/laravel) and Python APIs."],
    ["MongoDB- and PostgreSQL-backed applications,", "always through your API. Data model changes are agreed with your backend team. Related: [database design and development](/services/enterprise-cloud/database-design)."],
    ["Existing authentication systems,", "such as session-based sign-in, OAuth/OIDC providers or single sign-on."],
    ["Third-party APIs", "for payments, maps, CRM or analytics, with keys kept on the server."],
    ["In-house engineering teams,", "sharing stand-ups, backlog and code review."],
    ["Existing CI/CD and deployment workflows,", "adding checks rather than replacing what works. Related: [cloud and DevOps](/services/enterprise-cloud/cloud-devops)."],
  ],
  joinTitle: "How remote React developers join your team",
  join: [
    { icon: "onboard", title: "Onboarding", text: "Individual accounts with least-privilege access, a walkthrough of the codebase and a first small task to confirm the setup works." },
    { icon: "repo", title: "Repository access", text: "Your repositories and branch protection rules; every change through a pull request." },
    { icon: "standards", title: "Coding standards", text: "Your linting, formatting and conventions, or agreed ones if none exist." },
    { icon: "docs", title: "Documentation", text: "Component usage, setup and decisions recorded as the work progresses." },
    { icon: "chat", title: "Communication", text: "Your chat tool, agreed overlapping hours, regular calls and progress reviews." },
    { icon: "review", title: "Code reviews", text: "Two-way, so your team understands and can maintain what is built." },
  ],
  confidentiality: "Confidentiality is covered by an NDA on request, and ownership of code written for you transfers as set out in your agreement.",
};

export const WHY = {
  title: "Why Hire React Developers Through ClickMasters?",
  items: [
    { icon: "users", title: "Product understanding first", text: "We ask what your users need to do before recommending components or libraries." },
    { icon: "architecture", title: "The right React architecture", text: "React with Vite, React Router or Next.js chosen for your rendering, SEO and complexity needs." },
    { icon: "ui", title: "Reusable, maintainable interfaces", text: "Component libraries and design systems that keep large products consistent." },
    { icon: "fullstack", title: "Frontend and backend together", text: "React developers who work closely with our Node.js, Python and Laravel engineers, so API mismatches are found early." },
    { icon: "shield", title: "Modern web application requirements", text: "TypeScript, accessibility, performance and secure authentication handling as standard expectations." },
    { icon: "chat", title: "Collaborative workflow", text: "Your tools, your repositories and regular progress reviews." },
    { icon: "test", title: "Quality you can measure", text: "Tests, code review and performance checks based on real data." },
    { icon: "flex", title: "Flexible engagement", text: "An individual, a dedicated developer, a team or a project, adjusted as your needs change." },
  ],
  about:
    "Learn more [about ClickMasters](/about), or if you need a complete product rather than developers, explore [custom software development](/services/software-development/custom-software-development).",
};

/** 15 FAQs. The FAQPage JSON-LD is built from this same array, so text matches exactly. */
export const FAQS = [
  { q: "How can I hire React developers in the UK?", a: ["Tell us about your application, current stack and team. We recommend the React specialisation and engagement model that fit, propose suitable developers and agree scope, responsibilities and terms in writing. You can speak to the proposed developer before work starts. Collaboration with UK clients is remote, by video call and shared tools."] },
  { q: "What skills should I look for when hiring a React developer?", a: ["Strong component design, correct use of hooks and state, TypeScript, API integration with proper loading and error handling, accessibility, testing (for example with React Testing Library and an end-to-end tool) and the ability to explain their decisions. For server-rendered products, add production Next.js experience."] },
  { q: "Can I hire dedicated React developers?", a: ["Yes. A dedicated React developer works on your product on an ongoing basis under an agreed allocation, joining your planning, repository and code reviews, while your product owner or technical lead sets priorities."] },
  { q: "What types of applications can React developers build?", a: ["SaaS platforms, dashboards and admin panels, customer portals, CRM and ERP frontends, e-commerce interfaces, real-time and data visualisation applications, AI-powered interfaces and progressive web app interfaces where appropriate."] },
  { q: "What is the difference between React and Next.js?", a: ["React is a library for building user interfaces. Next.js is a framework built on React that adds routing, server rendering, static generation, React Server Components and server-side code. A Next.js developer needs strong React skills plus an understanding of what runs on the server and how caching works."] },
  { q: "Can React developers work with TypeScript?", a: ["Yes, and for most business applications we recommend it. TypeScript types props, state and API data, catching errors before code runs and making large codebases safer to change. React's type definitions (@types/react) cover components and built-in Hooks."] },
  { q: "Can React developers build enterprise applications?", a: ["Yes, with the right architecture: a feature-based structure, a shared component library, TypeScript, state management matched to real complexity, automated tests and integration with single sign-on and enterprise APIs through a secure backend."] },
  { q: "Can a React developer integrate REST APIs?", a: ["Yes. Integrating REST APIs is a core React skill: fetching and caching data, typing responses, handling loading, empty and error states, and working with the backend team on API contracts. GraphQL is also common where screens need flexible data."] },
  { q: "Can React developers work with Node.js and MongoDB?", a: ["Yes. React frontends often sit on a Node.js and Express backend with MongoDB or PostgreSQL. A full-stack developer can work across all three; a frontend developer works through the API. The database is never accessed directly from the browser."] },
  { q: "Can I hire a React developer to improve an existing application?", a: ["Yes. Common work includes adding features, fixing performance or accessibility issues, upgrading React and dependencies, moving off deprecated tooling such as Create React App, introducing TypeScript gradually and adding tests. A short technical assessment usually comes first."] },
  { q: "What is the difference between a React frontend developer and a full-stack developer?", a: ["A React frontend developer specialises in the interface: components, state, styling, accessibility and API integration. A full-stack developer also builds the backend (APIs, business logic, database and security). Full-stack developers suit small teams and MVPs; frontend specialists suit complex, UI-heavy products."] },
  { q: "Can React developers build SaaS platforms?", a: ["Yes. React is widely used for SaaS frontends: onboarding, workspaces, role-based views, billing and settings screens and in-app dashboards. A SaaS product also needs backend, DevOps and QA skills, so a small team is often the better option."] },
  { q: "How do remote React developers collaborate with internal teams?", a: ["They work in your repositories and task tracker, join your chat channels, stand-ups and planning, raise pull requests for review and show progress regularly. Overlapping working hours and response times are agreed before the engagement starts."] },
  { q: "How do you approach React application performance and testing?", a: ["Performance work starts from measurement (profiling, Core Web Vitals and real-user data), then addresses causes such as unnecessary re-renders, large bundles and inefficient data fetching. Testing combines component tests of user-facing behaviour, end-to-end tests of critical journeys, type checking and code review."] },
  { q: "What should I prepare before hiring a React developer?", a: ["A short description of the application and its users, your current stack and React version, access arrangements for the repository, designs or a design system, the main priorities for the first few months, who will review the work, and your preferred engagement model and start date."] },
  // Final 22-page SEO task (Dec 2026).
  { q: "Is a React JS developer the same as a React developer?", a: ["Yes. React, React.js and React JS are names for the same JavaScript library, so the roles are identical. When you hire React JS developers through us, you get the same engineers described on this page."] },
];

export const FINAL_CTA = {
  title: "Hire React Developers",
  titleAccent: "for Your Next Project",
  body: {
    text: "Tell us about your application and we will recommend the React skills and engagement model that fit. It helps to include the points listed here. Our contact form opens your email app with your details filled in, ready to send.",
  },
  bring: [
    "What you are building or improving, and who uses it",
    "Your current stack (React version, framework, backend, hosting) and repository access arrangements",
    "Designs or a design system, if you have them",
    "The specialisation you think you need, if known",
    "Whether you want an individual, dedicated developer, team or project",
    "Your preferred start date and expected duration",
  ],
};

/** Service node for the JSON-LD graph (hire-react-developers-schema.json). No prices, ratings or availability. */
export const SCHEMA_SERVICE = {
  name: "Hire React Developers",
  serviceType: ["React developer hiring"],
  description:
    "React and TypeScript developers engaged as an individual developer, a dedicated developer, a React development team or a defined project.",
  catalogName: "React developer specialisations",
  catalog: SPECIALISATIONS.items.map((s) => s.title),
};
