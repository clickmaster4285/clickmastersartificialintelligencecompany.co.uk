/*
 * /technologies/flutter: Flutter Development Services.
 * Content from the "ClickMasters Flutter Technology Page: SEO Content Pack" (1 Dec 2026).
 * Edit copy here; page.jsx only renders it.
 *
 * Boundary with /services/softwaredevelopment/mobile-app-development (the parent topic): that page answers
 * "which way should we build our app?"; this page answers "how is a Flutter app
 * engineered, and is Flutter right for us?". "Mobile app development" is used only as
 * anchor text for that page.
 * Exactly four contextual links (Mobile App Development, Database Design and
 * Development, AI Agent Development, Web Application Development), plus one hiring
 * link to /hire/flutter-developers in the WHY intro (that page owns "hire" phrasing).
 *
 * Inline links use [anchor](/path); **bold**, *italic* and `code` are supported in
 * body copy (not in FAQs, which are also used verbatim in JSON-LD).
 * Review the device support sentence with each major Flutter release.
 * VERIFY comments mark claims that need owner confirmation (pack "Missing company information").
 */

export const PATH = "/technologies/flutter";

export const SEO = {
  // Rendered as "Flutter App Development Services UK | ClickMasters" (50 chars; audit 1 Dec 2026: keep titles to 60).
  title: "Flutter App Development Services UK",
  description:
    "Flutter development services for UK businesses: custom cross-platform apps for Android, iOS, web and desktop, integrated with your APIs, data and systems.",
  ogTitle: "Flutter Development Services UK | ClickMasters",
  ogDescription:
    "Custom Flutter apps for Android, iOS, web and desktop from one codebase, engineered, tested and released to Google Play and the App Store.",
};

export const HERO = {
  eyebrow: "Flutter App Development Company UK",
  title: "Flutter Development Services for",
  titleAccent: "Custom Cross-Platform Applications",
  lead:
    "Flutter lets one engineering team build an application for Android, iOS and, where it makes sense, the web and desktop, from a single shared codebase. For businesses, that can mean one product roadmap, one design system and one set of business logic, instead of separate apps that drift apart over time.",
  audience:
    "ClickMasters provides Flutter development services for UK businesses building customer apps, workforce tools, SaaS products and enterprise applications. We design the architecture, build the interface and business logic in Flutter and Dart, connect the app securely to your APIs and systems, and take it through testing and release to Google Play and the App Store. We are also clear about what a shared codebase does not remove: platform-specific testing, integrations, accessibility checks and store requirements are still part of the job, and we plan for them from day one.",
  // Verified facts only (pack: trust line under the CTAs).
  stats: [
    { label: "Toolkit", value: "Flutter and Dart" },
    { label: "Platforms", value: "Android and iOS" },
    { label: "Release", value: "App Store and Google Play handled" },
    { label: "Enquiries", value: "We reply within a few hours" },
  ],
  figureAlt:
    "One Flutter codebase written in Dart, sharing the interface, navigation, business logic and API clients, deploying to Android, iOS, web and desktop, with a platform-specific layer for permissions, signing, push notification setup and store listings",
};

/** Hero diagram: one Dart codebase → platform targets, plus the platform-specific layer. */
export const HERO_FLOW = {
  codebase: "One Flutter codebase · Dart",
  shared: ["Interface and widgets", "Navigation", "Business logic", "API clients and tests"],
  targets: ["Android", "iOS", "Web", "Desktop"],
  platform: "Still platform-specific: permissions, signing, push setup, store listings",
};

export const EXPLAINED = {
  title: "Custom Flutter App Development, Explained",
  intro: "Before choosing Flutter, it helps to understand what it is, how it works and how it differs from building separate native apps.",
  items: [
    { icon: "flutter", title: "What Flutter is", paragraphs: ["Flutter is Google's open-source UI toolkit for building applications from a single codebase for mobile (Android and iOS), web, and desktop (Windows, macOS and Linux). It provides the user interface framework, rendering engine and tooling needed to build and ship an app, while still letting the app talk directly to each platform's native services. It is a framework, not a programming language. Flutter apps are written in Dart."] },
    { icon: "dart", title: "How Dart powers Flutter", paragraphs: ["Dart is a client-optimised programming language, also developed by Google. It has a familiar, C-style syntax and **sound null safety**, which catches a whole class of \"missing value\" errors before the app runs. During development, Dart uses just-in-time (JIT) compilation so changes appear almost instantly. For release builds, its ahead-of-time (AOT) compiler produces optimised native machine code."] },
    { icon: "widgets", title: "Widgets: how Flutter interfaces are built", paragraphs: ["Everything on screen in Flutter is a **widget**: a button, a padding rule, a list, an entire page. Widgets are composed into a tree, and the interface is described *declaratively*. Developers state what the screen should look like for the current data, and Flutter updates it efficiently when the data changes. Reusable custom widgets become the building blocks of a design system, so every screen stays consistent."] },
    {
      icon: "layers",
      title: "Framework, engine and embedders",
      paragraphs: ["Flutter is built in layers:"],
      list: [
        "**The framework,** written in Dart, provides widgets, layout, animation, gestures and the Material and Cupertino design libraries.",
        "**The engine** handles rendering, text layout and the Dart runtime. Its modern renderer, **Impeller**, is the default on iOS and on Android (API 29 and above). It precompiles shaders at build time for more predictable performance.",
        "**Platform embedders** host the Flutter app inside each operating system, connecting it to windows, input, accessibility services and the app lifecycle.",
      ],
      after: "Because Flutter draws its own interface rather than wrapping each platform's native UI components, an app can look and behave identically on every device. That is a strength for brand consistency, but it also means platform conventions need deliberate attention.",
    },
    { icon: "reload", title: "Hot reload and developer productivity", paragraphs: ["**Hot reload** injects code changes into a running app in about a second while preserving its current state, so developers and designers can refine screens and interactions rapidly. Together with a large package ecosystem on pub.dev and strong tooling (Dart DevTools for profiling and debugging), this shortens the build–review cycle."] },
    { icon: "compile", title: "Native compilation and deployment", paragraphs: ["Release builds compile to native ARM or x64 machine code for mobile and desktop, and to JavaScript or WebAssembly for the web. Mobile apps are packaged and signed as standard Android and iOS apps and distributed through Google Play, the App Store or private enterprise channels."] },
    // VERIFY (pack item 3): native Kotlin/Swift code inside Flutter apps; the mobile service page flags native delivery claims.
    { icon: "native", title: "How Flutter differs from traditional native development", paragraphs: ["Native development means building separate apps in Kotlin (Android) and Swift (iOS), each with the platform's own UI toolkit. Flutter replaces most of that duplication with one codebase. Native code is still used where needed: Flutter apps call platform APIs through **plugins** and **platform channels**, and specialised features can be written in Kotlin or Swift and called from Dart. The result is usually mostly shared code, plus a small amount of platform-specific code where the product requires it."] },
  ],
};

export const FIT = {
  title: "Why Businesses Choose Flutter, and When They Should Not",
  good: {
    title: "Where Flutter is a strong fit",
    items: [
      "**One product, several platforms.** Shared UI and business logic help Android and iOS (and, if needed, web or desktop) stay in step, with features released together.",
      "**A distinctive, consistent brand experience.** Flutter's own rendering gives precise control over design and animation on every device.",
      "**Business apps with forms, lists, workflows and dashboards,** which make up the majority of customer and workforce applications.",
      "**Teams that want one skill set** across platforms, rather than separate Android and iOS specialists for every feature.",
      "**Products expected to evolve quickly,** where hot reload and a shared codebase speed up iteration.",
    ],
  },
  other: {
    title: "Where another approach may be better",
    items: [
      "**Heavy dependence on brand-new or specialised platform features,** such as advanced AR, deep OS integrations, or new platform APIs on the day of release. Native development may be simpler.",
      "**Apps that must look exactly like each platform's native components** in every detail, rather than offering a consistent custom design.",
      "**Content-heavy, SEO-led websites.** Flutter Web renders to a canvas and is best suited to app-like experiences, so React or Next.js is usually the better choice.",
      "**An organisation already invested in React** may find React Native a more natural fit for its team.",
    ],
  },
  outro: "Flutter is a powerful option, not a universal answer. We recommend it when it suits the product, the users and the team.",
};

export const SERVICES = {
  title: "Our Flutter Development Services",
  intro: "From a new app to an older Flutter codebase that needs bringing up to date, each service covers design, engineering, integration and release.",
  items: [
    { id: "custom-flutter-application-development", icon: "custom", title: "Custom Flutter application development", text: "We build Flutter apps around your business processes: customer accounts and self-service, bookings, ordering, field data capture, approvals, inspections and dashboards. Each app is designed with your users, built from a reusable widget library, and connected to the systems that hold your data." },
    { id: "flutter-enterprise-app-development", icon: "enterprise", title: "Flutter enterprise app development", text: "Enterprise apps need single sign-on, role-based screens, offline working for staff in low-signal locations, secure storage of credentials, and deployment through mobile device management or private distribution. We structure enterprise Flutter apps so several developers can work in parallel and the app can be maintained for years." },
    { id: "flutter-for-saas-products", icon: "saas", title: "Flutter for SaaS products", text: "SaaS businesses often need a mobile companion to their web platform. Flutter suits apps where customers check dashboards, act on notifications, manage accounts and complete key tasks on the go. These apps share the same APIs, authentication and permission model as the web product, so behaviour stays consistent across channels." },
    // VERIFY (pack item 2): confirm you are comfortable delivering Flutter Web and desktop targets.
    { id: "flutter-web-and-desktop", icon: "desktop", title: "Flutter web and desktop applications", text: "Flutter can also target the **web** and **Windows, macOS and Linux desktops** from the same codebase. That is useful for internal tools, kiosk and point-of-sale interfaces, and companion apps where sharing logic with the mobile app is valuable. We recommend these targets only where requirements justify them. For public, search-led websites, conventional web technologies remain the better choice." },
    { id: "flutter-app-modernisation", icon: "modernise", title: "Flutter app modernisation and upgrades", text: "Older Flutter apps can fall behind. They may be on outdated Flutter and Dart versions, use abandoned packages, have no tests, or have architecture that makes every change risky. We assess the codebase, upgrade Flutter and dependencies in planned steps, adopt null safety and current platform requirements, refactor towards a clear architecture, and add tests before making risky changes." },
    { id: "flutter-maintenance-support", icon: "support", title: "Flutter maintenance and support", text: "Mobile apps need regular care. App store target-SDK requirements rise every year, operating systems change, and dependencies receive security fixes. Ongoing maintenance covers OS and store compliance updates, Flutter upgrades, dependency updates, crash monitoring, bug fixes and new features." },
  ],
};

export const PLATFORMS = {
  title: "Flutter Android and iOS App Development",
  intro:
    "Flutter's main strength is building for **Android and iOS** together, but shipping a high-quality app to both stores still involves platform-specific engineering. For the wider choice between native, Flutter and React Native, and the full scope of mobile delivery, see our [Mobile App Development](/services/softwaredevelopment/mobile-app-development) services.",
  shared: {
    title: "What is shared and what is not",
    shared: ["The interface", "Navigation", "Business logic", "Data models", "API clients", "Validation", "Most tests"],
    specific: ["App icons and splash screens", "Permissions text", "Signing and build configuration", "Push notification setup", "Some native SDK integrations", "Store listings and compliance requirements"],
    note: "Behaviour on each platform also needs separate testing.",
  },
  items: [
    { icon: "design", title: "Designing for both platforms", text: "Flutter provides both Material (Android-style) and Cupertino (iOS-style) components, and adaptive widgets that adjust to the platform. We decide feature by feature where to keep a consistent brand design and where to follow platform conventions, such as back navigation, date pickers, haptics and system sheets. That way the app feels right to Android and iPhone users alike." },
    { icon: "device", title: "Device capabilities, permissions and native integrations", text: "Camera, location, biometrics, Bluetooth, NFC, file access and notifications are accessed through plugins. When no suitable plugin exists, or a native SDK (for example, a payment terminal or specialist hardware SDK) must be integrated, we write the platform code in Kotlin or Swift and connect it through platform channels. Permission requests are made in context, with clear explanations, and comply with each store's policies." },
    { icon: "lifecycle", title: "App lifecycle and background behaviour", text: "Apps move between foreground, background and terminated states, and each platform restricts background work differently. We handle state restoration, background sync and notification handling within those rules, so the app is reliable without draining batteries." },
    { icon: "testing", title: "Device compatibility and testing", text: "As of Flutter 3.50, supported targets include Android 7.0 (API 24) and later and iOS 15 and later. Real devices still vary in screen size, performance and manufacturer behaviour. We agree a device and OS support matrix, and test on real phones and tablets as well as emulators, including small screens, large text settings and lower-end Android hardware." },
    { icon: "release", title: "Release workflows: Google Play and the App Store", text: "Releases involve signing keys, build flavours for test and production environments, Play Console tracks and TestFlight for beta testing, store listings, privacy declarations (such as Apple's privacy details and Google Play's data safety section) and review guidelines. We automate builds through CI/CD and manage submissions, so releases are repeatable and review issues are resolved quickly." },
  ],
};

export const ARCHITECTURE = {
  title: "Cross-Platform Application Architecture",
  intro: "A Flutter app that is easy to build in month one should still be easy to change in year three. That depends on architecture.",
  items: [
    {
      icon: "layers",
      title: "Layered, feature-based structure",
      paragraphs: ["We follow the layered approach recommended in Flutter's own architecture guidance:"],
      list: [
        "**A UI layer** (views and view models) that only displays data and handles user input.",
        "**A data layer** (repositories and services) that fetches, caches and stores data.",
        "**An optional domain layer** (use cases) for complex business rules shared across features.",
      ],
      after: "Code is organised by feature (for example accounts, bookings or payments), so each part of the app has clear boundaries and teams can work on features independently.",
    },
    {
      icon: "state",
      title: "Choosing a state management approach",
      paragraphs: ["State management decides how data flows through the app and how screens update. No single approach is best for every app:"],
      // VERIFY (pack item 1): libraries are options chosen per project, not a company standard.
      list: [
        "**Built-in tools** (`setState`, `ChangeNotifier` and `ValueNotifier`) are often enough for small apps or local screen state.",
        "**Provider** offers simple dependency and state sharing, and is widely used in established apps.",
        "**Riverpod** provides compile-safe, testable dependency and state management with strong support for asynchronous data.",
        "**Bloc** offers an explicit, event-driven pattern that suits large teams and complex workflows needing strict predictability.",
      ],
      after: "We choose based on app size, team familiarity and testing needs, and use it consistently. Mixing approaches without reason is a common source of fragile code.",
    },
    {
      icon: "di",
      title: "Dependency injection and repositories",
      paragraphs: ["Repositories hide where data comes from (an API, a local database or a cache) behind clear interfaces. Dependency injection supplies those repositories to the rest of the app, which makes it possible to swap implementations, run the app against test data, and unit-test business logic without a network."],
    },
    {
      icon: "navigation",
      title: "Navigation, forms and offline-first data",
      paragraphs: [],
      list: [
        "**Navigation:** declarative routing (for example go_router) with deep links, guarded routes for signed-in areas, and nested navigation for tabbed apps.",
        "**Forms and validation:** reusable form widgets with immediate validation feedback. The server always re-validates.",
        "**Offline-first,** where needed: data is stored locally, actions are queued while offline and synchronised later, and conflict rules are defined for records changed in two places.",
      ],
    },
    {
      icon: "errors",
      title: "Error handling and logging",
      paragraphs: ["Errors are handled explicitly at each layer, for example by distinguishing \"no connection\" from \"not authorised\" or \"server error\", so users see helpful messages and the app recovers gracefully. Uncaught errors and crashes are logged with context to a monitoring service, without recording personal data unnecessarily."],
    },
  ],
};

export const MID_CTA_1 = {
  text: "Planning an app for Android and iOS? Tell us about your users and workflows, and we'll recommend the right architecture.",
  label: "Talk to a Flutter Developer",
};

export const INTEGRATIONS = {
  title: "Backend, API and Database Integrations",
  intro: "A Flutter app is usually the front end of a larger system. Getting the integration right matters as much as the interface.",
  items: [
    { icon: "api", title: "REST and GraphQL APIs", text: "Most apps communicate with REST APIs using typed models generated from the API contract. GraphQL suits apps that need flexible queries across related data, or that share an API with a web front end. We handle pagination, caching, retries, timeouts and error mapping in the data layer, so screens stay simple." },
    { icon: "backend", title: "Node.js, Express, Laravel and other back ends", text: "Flutter works with any backend that exposes an API, including Node.js and Express services, Laravel applications, and Python or other platforms. Where a backend does not yet exist, or needs extending for mobile (for example, push notifications, file uploads or mobile-friendly endpoints), we design both sides together so the API contract fits the app." },
    { icon: "data", title: "Databases through secure APIs", text: "Business data in MongoDB, PostgreSQL, MySQL or other databases is accessed **through a secure backend API, never directly from the app.** Anything shipped inside a mobile app can be extracted, so database credentials, API secrets and privileged operations must stay on the server. For the data model and performance behind your app, our [Database Design and Development](/services/enterprise-cloud/database-design) service designs the schemas, indexes and migrations the API relies on." },
    { icon: "auth", title: "Authentication and authorisation", text: "Users sign in through your identity provider, with OAuth 2.0 or OpenID Connect, social sign-in, or biometrics to unlock a stored session. Tokens are kept in platform secure storage (the iOS Keychain or Android Keystore), refreshed safely, and revoked on sign-out. **Authorisation is enforced by the API on every request.** Hiding a screen in the app improves usability, but it does not protect data." },
    { icon: "firebase", title: "Firebase where it fits", text: "Firebase can provide authentication, push notifications (Firebase Cloud Messaging), analytics, crash reporting, remote configuration and, for suitable apps, a managed database. We use it where it fits the product and its data requirements, with security rules written and tested properly, and alongside your own backend where business logic needs more control." },
    // VERIFY (pack item 4): payment providers are not named.
    { icon: "payments", title: "Payments and third-party services", text: "Apps integrate payment providers for card and wallet payments. Apple and Google's in-app purchase systems are used where store rules require them, for example for digital subscriptions. Payment confirmation is always verified server-side. Other integrations include maps and location services, CRM and helpdesk platforms, messaging, analytics and document scanning." },
  ],
  logos: ["Flutter", "Kotlin", "Swift", "Firebase", "Node.js", "Laravel", "PostgreSQL", "MongoDB"],
};

export const QUALITY = {
  title: "Flutter App Performance, Security and Testing",
  groups: [
    {
      icon: "performance",
      title: "Performance",
      items: [
        "**Widget rebuild optimisation:** we use `const` widgets, keep state close to where it is used, and split large widgets so only what changed is rebuilt.",
        "**Efficient rendering:** we build lists lazily, avoid expensive effects in scrolling content, and profile frame times with Flutter DevTools.",
        "**Asset management:** images are sized for the device, compressed, cached and loaded lazily. Fonts and icons are optimised to keep the app small.",
        "**Network performance:** we batch requests, paginate, cache responses and compress payloads, and design for slow and intermittent connections.",
        "**Memory and resources:** we dispose of controllers and streams, limit image memory, and avoid leaks that slow apps over long sessions.",
      ],
    },
    {
      icon: "auth",
      title: "Security",
      // VERIFY (pack item 6): certificate pinning and obfuscation are risk-based options.
      items: [
        "**Secure authentication and token handling,** with short-lived tokens, secure refresh and platform secure storage.",
        "**API-side authorisation** for every action and every record.",
        "**Secure storage considerations:** no secrets in source code or app bundles, encrypted local storage for sensitive cached data, and data cleared on sign-out.",
        "**Transport security:** HTTPS everywhere, with certificate pinning where the risk profile justifies it.",
        "**Dependency maintenance:** we review packages before adoption, keep them updated, and replace abandoned ones.",
        "**Code obfuscation for release builds,** while recognising it is a deterrent, not a substitute for server-side security.",
      ],
    },
    {
      icon: "testing",
      title: "Testing",
      intro: "Flutter supports three levels of automated testing, and we use all three in proportion to risk:",
      items: [
        "**Unit tests** for business logic, view models and repositories.",
        "**Widget tests** that render individual screens and components and check their behaviour.",
        "**Integration tests** that run complete user journeys on real devices or emulators.",
      ],
      after: "Automated tests run in CI on every change, supported by manual exploratory testing on both platforms before each release.",
    },
  ],
  extras: [
    { icon: "a11y", title: "Accessibility and usability", text: "Flutter exposes a semantics tree to screen readers (TalkBack and VoiceOver). We label controls meaningfully, support system text scaling and dynamic type, maintain sufficient contrast and touch-target sizes, and test with assistive technologies on both platforms, using WCAG as the benchmark." },
    // VERIFY (pack item 5): monitoring tools are described generically.
    { icon: "monitor", title: "Monitoring and maintenance", text: "After release, crash reporting, performance monitoring and privacy-conscious analytics show how the app behaves on real devices. Planned maintenance keeps it compatible with new OS versions, store requirements and Flutter releases." },
  ],
};

export const AI = {
  title: "Flutter for AI, Real-Time and Data-Driven Applications",
  division:
    "Flutter is a UI toolkit, **not an AI or machine-learning framework**. AI capabilities generally reach a Flutter app through backend services and APIs, or through suitable on-device integrations for specific tasks. Flutter's job is to make those capabilities usable on a phone or tablet.",
  items: [
    { icon: "sparkle", title: "AI-powered mobile interfaces", text: "Assistants, smart forms that pre-fill from photos or documents, and AI-generated summaries inside everyday workflows." },
    { icon: "plug", title: "AI API integrations", text: "The app calls your backend, which handles model providers, permissions, data access and cost controls. API keys never sit in the app." },
    { icon: "agent", title: "Business automation apps", text: "Approving AI-proposed actions, reviewing extracted data, and handling exceptions on the move. Our [AI Agent Development](/services/aiservices/ai-agent-development) service builds agents with scoped tools and human approval, and a Flutter app can be the place where staff review and approve their work." },
    { icon: "chat", title: "Intelligent search and conversational interfaces", text: "Natural-language search and chat, with responses streamed to the screen as they are generated." },
    { icon: "realtime", title: "Real-time data experiences", text: "Live order tracking, job status, chat and dashboards using WebSockets or push messaging." },
    { icon: "analytics", title: "Analytics and reporting apps", text: "Interactive charts and KPIs for managers away from their desks, with offline caching of the latest figures." },
  ],
};

export const INDUSTRIES = {
  title: "Flutter Development for Different Industries",
  note: "The following are illustrative scenarios that show where Flutter fits. They are not completed ClickMasters client projects.",
  items: [
    { icon: "health", title: "Healthcare and patient-facing apps", text: "Appointment booking, secure messaging, questionnaires and reminders, with careful handling of health data, accessibility for all ages, and clinical safety and data protection considerations where applicable." },
    { icon: "finance", title: "Finance and FinTech interfaces", text: "Account dashboards, payments, expense capture and onboarding with document photos. Biometric unlock, secure storage and server-side controls are central." },
    { icon: "retail", title: "E-commerce and retail", text: "A branded shopping app with product search, wishlists, loyalty, wallet payments and order tracking, sharing a design system with marketing campaigns." },
    { icon: "logistics", title: "Logistics and fleet operations", text: "Driver apps with job lists, navigation hand-off, proof of delivery (photos and signatures), barcode scanning and offline sync for poor-signal routes." },
    { icon: "education", title: "Education and e-learning", text: "Course content, quizzes, progress tracking and downloadable lessons, with age-appropriate design where children are users." },
    { icon: "property", title: "Real estate and property", text: "Property search with maps, viewing bookings, tenant maintenance requests with photos, and document signing." },
    { icon: "workforce", title: "Enterprise workforce apps", text: "Inspections, checklists, timesheets, approvals and internal communications, deployed through device management with single sign-on." },
    { icon: "saas", title: "SaaS and subscription products", text: "Mobile companions for web platforms, giving customers notifications, dashboards and key actions, with subscriptions handled in line with store rules." },
  ],
};

export const COMPARISON = {
  title: "Flutter vs React Native vs Native Development, and Web Alternatives",
  intro: "Flutter is one of several good options. This is how we decide between them.",
  headers: ["Comparison", "Choose Flutter when...", "Choose the alternative when..."],
  rows: [
    ["Flutter vs React Native", "You want a highly consistent, custom-designed UI across platforms, with rendering controlled by the framework, and your team is happy to work in Dart", "Your team and codebase are already built on React and TypeScript, you want to share knowledge with a React web app, or platform-native UI components are a priority. React Native renders using each platform's native components."],
    ["Flutter vs native Android (Kotlin) and iOS (Swift)", "Most features are shared (forms, lists, workflows, dashboards) and you want one team and one codebase for both platforms", "The app depends heavily on specialised or brand-new platform capabilities, highly platform-specific experiences, or advanced graphics and AR. Native gives the most direct access, at the cost of two codebases."],
    ["Flutter vs React for web interfaces", "You are building an app-like experience (an internal tool, kiosk or companion app) and sharing code with Flutter mobile apps is valuable", "You are building a conventional web application, where browser-native rendering, accessibility conventions, established web tooling and a large web talent pool matter. React renders real HTML in the browser."],
    ["Flutter vs Next.js for web applications", "Search visibility is not a goal and the web app mirrors a Flutter mobile app", "Public pages must be indexed and fast to load (marketing sites, content, e-commerce catalogues). Next.js provides server rendering, metadata and web SEO tooling. Flutter Web renders to a canvas and is not designed for SEO-led sites."],
  ],
  outro:
    "For browser-first products, our [Web Application Development](/services/softwaredevelopment/web-application-development) service builds with React and Next.js. A common, sensible split is a Next.js website and web app, with a Flutter mobile app, both using the same backend APIs.",
};

export const MID_CTA_2 = {
  text: "Not sure whether Flutter, React Native or native is right? We will give you an honest recommendation.",
  label: "Get Technology Advice",
};

export const PROCESS = {
  title: "Our Flutter Application Development Process",
  intro: "The process adapts to scope. An upgrade or audit uses only some of these steps, while a new product uses them all.",
  steps: [
    { title: "Discovery", text: "We cover users, journeys, business goals, platforms (mobile, web or desktop) and integration points." },
    { title: "Technical feasibility", text: "We confirm that Flutter suits the requirements, and identify any native SDKs, hardware or platform features that need special handling." },
    { title: "UX and UI design", text: "We produce wireframes, then a design system and screen designs, with platform conventions decided feature by feature." },
    { title: "Architecture and setup", text: "We set up the layered structure, state management choice, navigation, build flavours, CI/CD and environments." },
    { title: "Sprint-based development", text: "We build features in two-week sprints with weekly demos and test builds on real devices." },
    { title: "API and backend integration", text: "We connect existing APIs, or design and build new backend endpoints alongside the app." },
    { title: "Security implementation", text: "This covers authentication, secure storage, API authorisation checks and privacy declarations." },
    { title: "Testing and quality assurance", text: "We run unit, widget and integration tests, device matrix testing and accessibility checks." },
    { title: "Store preparation and release", text: "We prepare signing, listings, privacy details, beta testing through TestFlight and Play tracks, and submission." },
    { title: "Monitoring, maintenance and improvement", text: "We provide crash and performance monitoring, OS and store updates, Flutter upgrades and new features." },
  ],
};

export const WHY = {
  title: "Why Choose ClickMasters as Your Flutter App Development Company?",
  intro: "A good app depends on what sits behind it and on the platform work nobody sees. We plan for both. To add Flutter engineers to your own team instead, [hire Flutter developers](/hire/flutter-developers).",
  items: [
    { icon: "system", title: "The whole system, not just the app", text: "Our Flutter developers work alongside engineers who build the APIs, databases, cloud infrastructure and AI services behind the app, so integration is designed rather than patched together." },
    { icon: "honest", title: "Honest technology advice", text: "We build natively, with Flutter or with React Native, so we recommend Flutter when it fits, not by default." },
    { icon: "device", title: "Platform realism", text: "We plan device testing, accessibility, store compliance and platform-specific code from the start, rather than discovering them at release." },
    { icon: "release", title: "Release handled", text: "We take apps through App Store and Google Play submission, including beta tracks and review requirements." },
    { icon: "delivery", title: "Business-focused delivery", text: "Two-week sprints with weekly demos, fixed-price or time-and-materials options, and ongoing support after launch." },
    { icon: "maintain", title: "Long-term maintainability", text: "A clear architecture, automated tests and planned upgrades, so your app does not become a liability." },
  ],
};

// Plain text only (no `code` or **bold**): these strings are also the FAQPage JSON-LD.
export const FAQS = [
  { q: "What is Flutter and why is it used for app development?", a: ["Flutter is Google's open-source UI toolkit for building apps for Android, iOS, web and desktop from a single codebase written in the Dart language. Interfaces are built from composable widgets and rendered by Flutter's own engine, so designs look consistent on every device, and hot reload lets developers see changes in about a second. Businesses use Flutter to build one app for several platforms with shared business logic, a consistent brand experience and a single development team, while still accessing native device features through plugins."] },
  { q: "Can Flutter build both Android and iOS applications?", a: ["Yes. Building for Android and iOS together is Flutter's most common use. The interface, navigation, business logic and API integration are shared, and release builds compile to native code for each platform. Some work remains platform-specific: permissions and privacy text, push notification setup, signing and build configuration, certain native SDK integrations, store listings and review requirements. Both platforms also need their own testing on real devices. A good Flutter team plans for this from the start rather than assuming one codebase means no platform work."] },
  { q: "Is Flutter suitable for enterprise mobile applications?", a: ["Yes, when it is engineered properly. Enterprise Flutter apps benefit from a layered, feature-based architecture, a consistent state management approach, dependency injection and automated unit, widget and integration tests. They also typically need single sign-on, role-based screens, secure token storage, offline working with synchronisation, and deployment through mobile device management or private distribution. Flutter supports all of these, and one codebase helps large organisations keep Android and iOS features in step and maintain the app over many years."] },
  { q: "What is the difference between Flutter and React Native?", a: ["Both build cross-platform mobile apps from one codebase, but they work differently. Flutter uses Dart and draws its interface with its own rendering engine, giving precise, consistent design and behaviour across platforms. React Native uses JavaScript or TypeScript with React and renders each platform's native UI components, which suits teams already working in React and apps that should look fully platform-native. Both can reach native features and perform well for business apps. The better choice depends on design goals, existing skills and code you may want to share with a web product."] },
  { q: "Can Flutter be used to develop web and desktop applications?", a: ["Yes. Flutter supports the web as well as Windows, macOS and Linux desktops from the same codebase. Flutter Web renders using CanvasKit or Skwasm (WebAssembly) and is well suited to app-like experiences such as internal tools, dashboards and companion apps that share code with a mobile app. It is not designed for content-heavy, SEO-led websites, where React or Next.js is usually more appropriate. Desktop targets suit internal and kiosk-style applications. We recommend these targets only when sharing code genuinely benefits the project."] },
  { q: "Can Flutter applications integrate with Node.js, Laravel and MongoDB?", a: ["Yes. Flutter apps communicate with back ends through APIs, usually REST or GraphQL, so they work with Node.js and Express services, Laravel applications, Python services and other platforms. Databases such as MongoDB, PostgreSQL or MySQL are accessed through those secure backend APIs, never directly from the app, because anything inside a mobile app can be extracted. That means credentials and privileged operations stay on the server, where authentication, authorisation, validation and business rules are enforced for every request."] },
  { q: "Is Flutter suitable for developing SaaS applications?", a: ["Yes, particularly for the mobile side of a SaaS product. Flutter is well suited to companion apps where customers view dashboards, receive notifications, manage accounts and teams, and complete key tasks on the go, using the same APIs and permission model as the web platform. Subscription sales inside the app must follow Apple and Google store rules for digital goods, which affects how billing is designed. Many SaaS businesses pair a Next.js or React web app with a Flutter mobile app on one shared backend."] },
  { q: "Can Flutter apps work with APIs, payment gateways and third-party services?", a: ["Yes. Flutter apps integrate with REST and GraphQL APIs, payment providers for card and wallet payments, maps and location services, analytics, crash reporting, messaging, CRM and helpdesk platforms, and services such as Firebase. Integrations use maintained plugins from pub.dev or, where none exists, native SDKs connected through platform channels. Payment confirmation should always be verified by your server, and API keys for privileged services should be held on the backend rather than in the app."] },
  { q: "Can you modernise or upgrade an existing Flutter application?", a: ["Yes. We start with an assessment covering Flutter and Dart versions, outdated or abandoned packages, architecture, state management, test coverage, performance, security, and compliance with current Google Play and App Store requirements. We then plan a staged upgrade: updating Flutter and dependencies, replacing unsupported packages, refactoring towards a clear layered architecture, and adding tests around critical journeys before making risky changes. Where an app's foundations are too weak, we advise honestly on whether a partial rebuild is more economical."] },
  { q: "How much does Flutter app development cost in the UK?", a: ["The cost of Flutter development services depends on scope rather than the framework. The main factors are the number of features and screens, which platforms are targeted (Android, iOS, web or desktop), design complexity, backend and API work, third-party integrations, offline and real-time requirements, security and compliance needs, the device testing matrix, store release work and ongoing maintenance. A focused MVP costs far less than an enterprise app with offline sync and device management. The most reliable starting point is a project assessment, after which we provide a scoped estimate with fixed-price or time-and-materials options."] },
];

export const FINAL_CTA = {
  title: "Ready to Build Your",
  titleAccent: "Flutter Application?",
  // No contextual link here: the pack's four links sit in Sections 4, 6, 8 and 10.
  body: {
    text: "A well-engineered Flutter app can put your service in customers' pockets, give your team the tools they need in the field, and extend your SaaS product to every device, while keeping one codebase and one roadmap. The results depend on the decisions made early: architecture, integrations, platform testing and release planning. Tell us what you want your app to do. We will review your requirements, recommend the right approach (Flutter, native or a combination), and give you a clear, scoped plan.",
  },
  bring: ["Who will use the app, and for what", "Which platforms you need: Android, iOS, web or desktop", "The APIs and systems it must connect to"],
};

export const SCHEMA_SERVICE = {
  name: "Flutter Development Services",
  alternateName: "Flutter App Development",
  serviceType: [
    "Flutter development services",
    "Custom Flutter application development",
    "Flutter enterprise app development",
    "Flutter for SaaS products",
    "Flutter web and desktop applications",
    "Flutter Android and iOS app development",
    "Flutter app modernisation and upgrades",
    "Flutter maintenance and support",
  ],
  description:
    "Flutter development services for UK businesses: custom cross-platform apps for Android, iOS, web and desktop from one Dart codebase, with architecture, API and database integration, testing, and release to Google Play and the App Store.",
  catalogName: "Flutter development services",
  catalog: [
    "Custom Flutter application development",
    "Flutter enterprise app development",
    "Flutter for SaaS products",
    "Flutter web and desktop applications",
    "Flutter app modernisation and upgrades",
    "Flutter maintenance and support",
  ],
  relatedServicePath: "/services/softwaredevelopment/mobile-app-development",
};

/** Social sharing image (opengraph-image.tsx). */
type OgTone = "plain" | "purple" | "teal" | "sun";
export const OG: { title: string; accent: string; rows: [string, OgTone][][] } = {
  title: "Flutter Development Services",
  accent: "Custom cross-platform applications",
  rows: [
    [["One codebase · Dart", "purple"]],
    [["Android", "teal"], ["iOS", "teal"], ["Web", "teal"], ["Desktop", "teal"]],
    [["App Store and Google Play releases", "sun"]],
  ],
};
