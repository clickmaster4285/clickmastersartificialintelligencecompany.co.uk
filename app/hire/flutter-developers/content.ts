/*
 * /hire/flutter-developers: the Hire Flutter Developers page.
 * Content from "ClickMasters Hire Flutter Developers Page: SEO Content Pack" (2 Dec 2026)
 * and its hire-flutter-developers-schema.json. Edit copy here; page.jsx only renders it.
 *
 * This page owns "hire Flutter developers (UK)", "Flutter developers for hire", "hire dedicated
 * Flutter developers", "Flutter app / mobile app developers", "remote Flutter developers" and
 * "Flutter and Dart developers". "Flutter app development services/company" belongs to
 * /technologies/flutter, and the native vs cross-platform build decision to
 * /services/software-development/mobile-app-development: this page frames its comparison as "who to hire", does not
 * re-explain Flutter, and links to each once.
 * Inline links use [anchor](/path) and render through <RichText>; `code` spans are supported in
 * body copy (not in FAQs, which are also used verbatim in JSON-LD).
 * VERIFY comments mark items the pack says need owner confirmation (section 15).
 */

export const PATH = "/hire/flutter-developers";

export const SEO = {
  // The site title template appends " | ClickMasters" (69 characters rendered). Shorter pack
  // alternative if truncation matters: "Hire Flutter Developers UK | Flutter & Dart Experts" (64).
  title: "Hire Flutter Developers UK | Cross-Platform App Experts",
  description:
    "Hire Flutter developers for UK projects: Flutter and Dart engineers for Android and iOS apps, backend integrations and testing, as a developer, team or project.",
  ogTitle: "Hire Flutter Developers | ClickMasters",
  ogDescription:
    "Flutter and Dart developers for Android and iOS apps, backend integrations and reliable releases, working with your team.",
};

/** /contact pre-fills the enquiry from ?service= (see ScopingCallBlock). */
export const CONTACT_HREF = `/contact?service=${encodeURIComponent("hiring Flutter developers")}#contact-form`;

export const HERO = {
  eyebrow: "Hire Flutter Developers UK",
  title: "Hire Flutter Developers",
  titleAccent: "to Build High-Quality Cross-Platform Apps",
  lead:
    "One codebase for Android and iOS can save significant effort, but only if the people building it understand both the framework and the platforms underneath. ClickMasters helps UK businesses hire Flutter developers who build well-structured, tested mobile apps in Flutter and Dart and connect them securely to your backend, data and services.",
  audience:
    "Whether you need one specialist for your in-house team, want to hire Flutter programmers for an ongoing release cycle or need a small mobile team for a new product, we start with your users, platforms and existing systems, then recommend the skills that fit.",
  // Hero trust row: condensed from the pack's five hero bullets.
  stats: [
    { label: "Developers", value: "Flutter app developers for Android and iOS" },
    { label: "Apps", value: "Business, consumer and SaaS companion apps" },
    { label: "Integrations", value: "APIs, auth, push notifications, payments" },
    { label: "Engagement", value: "Individual, dedicated, team or project" },
  ],
  figureAlt: "Flutter developer building one app for Android and iOS from a shared Dart codebase",
};

export const BUILD = {
  title: "What Flutter Developers Can Build",
  intro:
    "Flutter suits most business and consumer apps where the same features are needed on Android and iOS. It is a weaker fit when an app depends heavily on brand-new platform features, specialist hardware or platform-specific UI that must match each operating system exactly; those cases may need native code alongside Flutter, or native development. The Flutter developers for hire through ClickMasters work on:",
  headers: ["App type", "Business problem", "Typical features", "Technical considerations"],
  rows: [
    ["Custom Android and iOS apps", "One product needed on both stores without two separate codebases", "Shared UI and logic, platform-appropriate navigation", "Platform permissions, store requirements, device testing matrix"],
    ["Cross-platform business apps", "Staff or customers need mobile access to business processes", "Forms, approvals, dashboards", "Role-based access, offline drafts, secure sign-in"],
    ["SaaS companion apps", "Web product customers expect a mobile app", "Notifications, key workflows, account access", "Shared API with the web app, tenant awareness, feature parity decisions"],
    ["E-commerce and retail apps", "Repeat customers want faster ordering and loyalty", "Catalogue, basket, wallet payments, order tracking", "Payment SDKs, deep links from campaigns, image performance"],
    ["Booking and appointment apps", "Phone and email booking is slow and error-prone", "Availability, booking, reminders, rescheduling", "Time zones, calendar sync, notification timing"],
    ["Logistics and delivery apps", "Drivers need job lists and proof of delivery", "Navigation hand-off, photos, signatures, scanning", "Offline-first sync, background location rules, battery use"],
    ["Healthcare and patient-facing apps", "Patients need appointments, messages and reminders in one place", "Secure messaging, questionnaires, reminders", "Sensitive data handling, accessibility, clear consent"],
    ["Education and e-learning apps", "Learners need content on the move", "Courses, quizzes, progress, downloadable lessons", "Offline content, large media, safeguarding"],
    ["Enterprise employee apps", "Field and frontline staff lack the right tools", "Rotas, inspections, checklists, incident reports", "Single sign-on, device management, offline capture"],
    ["Customer portals and account apps", "Customers want self-service", "Account details, documents, support chat", "Secure document access, session handling"],
    ["Real-time tracking and notification apps", "Users need live status updates", "Live maps, status timelines, push notifications", "WebSockets or streams, notification permissions, background limits"],
    ["AI-powered mobile apps", "Users want assistants, smart capture or search", "Chat, photo-to-form, natural-language search", "AI calls through your backend, streaming, human review; works with [AI developers](/hire/ai-developers)"],
    ["Existing Flutter app expansion and modernisation", "An older app is hard to change or behind on SDK versions", "New features, upgraded dependencies, refactoring", "Dart 3 null safety migration, plugin replacements, adding tests"],
  ],
  handoff:
    "If you would rather commission the whole app than hire developers, our [mobile app development](/services/software-development/mobile-app-development) service covers end-to-end delivery.",
};

export const SPECIALISATIONS = {
  title: "Which Flutter Developer Do You Need?",
  intro:
    "Flutter and Dart developers share a toolkit, but their strengths differ. Choosing the right profile avoids paying for skills you do not need or missing the ones you do.",
  items: [
    { id: "flutter-mobile-app-developer", icon: "mobile", title: "Flutter Mobile App Developer", text: "Builds complete cross-platform features in Flutter and Dart, from screens to API calls to local storage.", choose: "You need a capable all-rounder to build or extend an app.", lookFor: "Apps released to both stores, clean structure and tests." },
    { id: "flutter-dart-specialist", icon: "code", title: "Flutter and Dart Specialist", text: "Focuses on architecture, Dart language depth and keeping a growing codebase maintainable.", choose: "The app is large or long-lived, or an existing codebase has become hard to change.", lookFor: "Layered architecture, sound use of null safety and async code, and refactoring experience." },
    { id: "flutter-ui-developer", icon: "ui", title: "Flutter UI Developer", text: "Builds responsive interfaces, reusable widgets, animations and design systems that stay consistent across screens.", choose: "You have designs to implement precisely, or a brand-led consumer app.", lookFor: "Custom widgets, responsive layout across phones and tablets, accessibility and smooth animation." },
    { id: "flutter-integration-developer", icon: "api", title: "Flutter Backend Integration Developer", text: "Concentrates on how the app talks to the outside world: APIs, authentication, data synchronisation, push notifications and payments.", choose: "The app connects to several systems, works offline or handles sensitive data.", lookFor: "Typed API models, robust network-state handling, secure token storage and sync conflict handling." },
    { id: "flutter-full-stack-developer", icon: "fullstack", title: "Flutter Full-Stack Developer", text: "Works on both the Flutter app and its backend, typically Node.js, Python or Firebase, where they have real experience on both sides.", choose: "An MVP or small team needs one person across app and API.", lookFor: "Backend fundamentals (API design, data modelling, security), not only mobile skills. For backend specialists, see [hire Node.js developers](/hire/nodejs-developers)." },
    { id: "flutter-enterprise-developer", icon: "enterprise", title: "Flutter Enterprise App Developer", text: "Works on complex workflows, granular permissions, single sign-on, device management and integration with enterprise systems.", choose: "You are building apps for employees, field teams or B2B customers with strict access rules.", lookFor: "Offline-first data, audit trails, SSO, and experience with private or managed distribution." },
  ],
  cta: {
    text: "Not sure which profile fits? Describe the app and we will recommend the right Flutter skills.",
    label: "Discuss Your Mobile App Project",
  },
};

export const COMPARISON = {
  title: "Flutter, React Native or Native: Who Should You Hire?",
  intro:
    "Cross-platform app developers work in Flutter or React Native; native developers build separately for each platform. None is always faster or better. The right choice depends on your product, platform integrations, existing team skills and long-term plans, and it decides who you should hire.",
  headers: ["", "Flutter", "React Native", "Native (Android and iOS)"],
  rows: [
    ["Language", "Dart", "JavaScript or TypeScript, React concepts", "Kotlin (Android), Swift (iOS)"],
    ["Approach", "One codebase, Flutter's own widget framework", "One codebase, React components mapped to native views", "Separate codebase per platform"],
    ["UI rendering", "Flutter draws its own UI with its rendering engine (Impeller on iOS and modern Android)", "Renders platform-native UI components", "Platform UI toolkits directly"],
    ["Native integration", "Plugins, platform channels, Pigeon", "Native modules and libraries", "Full, immediate access to platform APIs"],
    ["Ecosystem", "pub.dev packages", "npm packages and the React ecosystem", "Platform SDKs and libraries"],
    ["Developer skills to hire", "Dart, Flutter widgets, state management, some platform knowledge", "React, JavaScript/TypeScript, mobile platform knowledge", "Platform specialists for each OS"],
    ["Performance considerations", "Consistent rendering across platforms; profile on real devices", "Depends on architecture and native module use; profile on real devices", "Most direct control over platform performance"],
    ["Maintenance", "One codebase; framework and plugin upgrades to manage", "One codebase; React Native and library upgrades to manage", "Two codebases to maintain"],
    ["Platform-specific features", "Possible through native code; new OS features may need custom plugins", "Possible through native modules; same caveat", "Available as soon as the OS supports them"],
  ],
  takeaways: [
    "If your web team already works in React, React Native may suit your skills; if you are starting fresh or want highly consistent UI across platforms, Flutter is a strong option.",
    "If your app relies on specialist hardware or the newest platform features, plan for native expertise, either within the app or as a separate native build.",
    "A Flutter developer who understands Android and iOS release processes and permissions is worth more than one who has only run apps on an emulator.",
  ],
  more: "Our [Flutter app development](/technologies/flutter) page explains when Flutter is, and is not, the right choice in more depth.",
};

// VERIFY (pack 15.4): Provider, Riverpod, Bloc, sqflite, drift, Hive, flutter_secure_storage and
// Firebase are presented as project-dependent skills, never as ClickMasters' standard stack.
// Review version-sensitive statements (Impeller, Dart 3, OS support) with each major Flutter release.
export const SKILLS = {
  title: "Skills to Look For When You Hire Flutter Developers",
  intro:
    "Flutter software developers need a mix of language, framework and mobile platform skills. The exact mix depends on your app's complexity and architecture.",
  groups: [
    {
      icon: "code", title: "Dart programming",
      items: [
        "Language fundamentals, object-oriented design and type-safe code.",
        "Sound null safety, used deliberately rather than bypassed with `!` everywhere.",
        "Asynchronous programming with `async`/`await`, Futures and Streams.",
        "Error handling that turns failures into clear states for the user.",
      ],
    },
    {
      icon: "flutter", title: "Flutter fundamentals",
      items: [
        "Widget-based architecture: stateless and stateful widgets, composition and keeping build methods cheap.",
        "Layout and responsive UI for different screen sizes, orientations and text scaling.",
        "Navigation and routing, including deep links (for example with `go_router`).",
        "The app lifecycle: foreground, background, resume and termination.",
        "Platform-specific integration through plugins, platform channels or Pigeon.",
      ],
    },
    {
      icon: "state", title: "State management",
      text: "Common approaches include Flutter's built-in tools (`setState`, `ChangeNotifier`, `ValueNotifier`), Provider, Riverpod, and Bloc and Cubit. Flutter's own documentation does not prescribe one; the right choice depends on app size, team familiarity and testing needs. What matters most is that the developer can explain the choice and apply it consistently.",
    },
    {
      icon: "api", title: "API and backend integration",
      items: [
        "REST API integration with typed models and JSON serialisation; GraphQL where relevant.",
        "Authentication flows and secure token management.",
        "File and image uploads with progress and retry.",
        "Real-time communication through WebSockets or streams.",
        "Handling of offline, slow and failed network states.",
      ],
    },
    {
      icon: "mobile", title: "Mobile application capabilities",
      items: [
        "Push notifications, camera and media, location services.",
        "Offline data handling and local storage.",
        "Deep linking from emails, campaigns and notifications.",
        "Runtime permissions requested at the right moment with a clear explanation.",
        "Native integrations through suitable plugins or platform channels.",
      ],
    },
    {
      icon: "test", title: "Testing and quality",
      items: [
        "Unit, widget and integration tests.",
        "Testing on real Android and iOS devices, not only emulators.",
        "Performance profiling with Flutter DevTools.",
        "Release validation through internal testing tracks.",
      ],
    },
  ],
};

export const ECOSYSTEM = {
  title: "The Flutter Ecosystem Your Developer May Work With",
  intro: "No app needs all of these. On an existing app, your developer works with what is already in place.",
  groups: [
    { area: "Core", logos: ["Flutter"], items: [["Flutter, Dart", "The UI toolkit and the language every Flutter app is written in"]] },
    { area: "State management", items: [["Provider, Riverpod, Bloc, Cubit", "Sharing state and dependencies; chosen by app size and team preference"]] },
    { area: "Backend and API integration", logos: ["Node.js", "Firebase"], items: [["REST APIs, GraphQL (where relevant)", "How the app reads and writes business data"], ["Node.js, Express.js, Python backends", "Common server-side technologies behind mobile APIs. See [Node.js development](/technologies/nodejs)."], ["Firebase (where appropriate)", "Managed authentication, messaging and some data services, useful for certain apps and MVPs"]] },
    { area: "Databases and storage", logos: ["PostgreSQL", "MongoDB"], items: [["SQLite (via sqflite or drift)", "Structured local data and offline-first apps"], ["Hive", "A key-value store found in many existing apps; for new apps, actively maintained options are usually preferred"], ["SharedPreferences", "Small, non-sensitive settings such as theme or onboarding status"], ["Secure local storage (Keychain / Keystore via `flutter_secure_storage`)", "Tokens and other sensitive values"], ["MongoDB, PostgreSQL", "Business data held on the server and accessed only through your backend API, never directly from the app"]] },
    { area: "Mobile services", items: [["Firebase Cloud Messaging, push notifications", "Delivering notifications to Android and iOS devices"], ["Authentication services", "Identity providers, OAuth 2.0 / OpenID Connect, single sign-on"], ["Analytics integrations", "Understanding feature use, with privacy-conscious configuration and consent"], ["Maps and location services", "Tracking, store finders and field-service routing"]] },
    { area: "Testing and delivery", items: [["Flutter testing tools (`flutter_test`, `integration_test`)", "Unit, widget and integration tests"], ["Android build and release", "Signing, build flavours, Play Console testing tracks"], ["iOS build and release", "Certificates and provisioning, TestFlight, App Store Connect"], ["CI/CD (where suitable)", "Automated tests, builds and distribution. Related: [cloud and DevOps](/services/enterprise-cloud/cloud-devops)."]] },
  ],
};

export const ASSESSMENT = {
  title: "How to Assess a Flutter Developer",
  intro: "Questions that reveal real experience:",
  items: [
    { q: "Which apps have you released to both stores, and what went wrong in review?", look: "Real release experience is hard to fake." },
    { q: "How did you choose your state management approach on your last app?", look: "Look for reasoning, not loyalty to one package." },
    { q: "How do you stop unnecessary widget rebuilds?", look: "Expect `const` constructors, splitting widgets and scoping state." },
    { q: "Where do you store an access token, and why?", look: "The answer should be secure storage, never SharedPreferences." },
    { q: "How does your app behave with no signal halfway through a form?", look: "Offline handling separates business apps that work in the field from those that do not." },
    { q: "When have you needed native code, and how did you add it?", look: "Plugins, platform channels or Pigeon, and when to involve a native specialist." },
    { q: "What do you cover with widget tests versus integration tests?", look: "Look for a balanced, practical approach." },
    { q: "How do you profile a janky scrolling list?", look: "DevTools, profile mode on a real device, then targeted fixes." },
  ],
  outro:
    "When we propose a developer, we explain how their experience matches your requirement, and you can discuss your app with them first.",
};

export const BUSINESS = {
  title: "Flutter Developers for Business and Enterprise Apps",
  intro: "Business apps succeed or fail on reliability in real working conditions. Flutter developers commonly work on:",
  items: [
    ["Enterprise mobile apps and internal employee apps", "for rotas, approvals, internal news and training."],
    ["CRM and ERP companion apps", "that let sales and operations staff view and update records on the move. Related: [ERP and CRM development](/services/enterprise-cloud/erp-crm-development)."],
    ["Inventory management apps", "with barcode scanning, stock checks and transfers."],
    ["Field service apps", "for job lists, inspections, photos, signatures and parts used."],
    ["Logistics and delivery platforms", "with driver workflows and proof of delivery."],
    ["Customer-facing SaaS apps", "that extend a web product to mobile. Related: [MVP and SaaS development](/services/software-development/mvp-saas-development)."],
    ["Booking and scheduling apps", "for services, appointments and resources."],
    ["Retail and e-commerce apps", "with loyalty, wallet payments and order tracking."],
    ["AI-powered mobile interfaces", "such as smart capture, assistants and natural-language search."],
  ],
  mustGet:
    "Authentication and single sign-on; role-based permissions enforced by the backend; data synchronisation and conflict handling; offline support where signal is unreliable; secure backend communication; and maintainable structure so the app can evolve for years.",
};

export const INTEGRATIONS = {
  title: "Connecting Your App to Backends, Data and Services",
  intro: "A mobile app is usually the visible part of a larger system. Flutter developers integrate with:",
  items: [
    ["Node.js and Express APIs and Python backend APIs,", "typically built by backend developers who agree API contracts with the mobile team."],
    ["REST and GraphQL", "endpoints, with typed models generated or written to match."],
    ["MongoDB- and PostgreSQL-backed applications through secure APIs.", "The app never holds database credentials; the backend checks who the user is and what they may access on every request. Related: [database design and development](/services/enterprise-cloud/database-design)."],
    ["Firebase services", "where they fit, such as push notifications or authentication."],
    ["Authentication and authorisation", "with your identity provider, OAuth 2.0 / OpenID Connect or SSO."],
    ["Payment providers", "using their official mobile SDKs, with payment confirmation verified on the server."],
    ["Maps and location APIs", "for tracking and location-aware features, with clear permission prompts."],
    ["Push notifications", "for reminders, updates and alerts."],
    ["CRM and ERP integrations,", "normally through your backend rather than directly from the app."],
    ["AI and LLM services,", "called from your backend so API keys, data access and costs stay under control."],
  ],
  security:
    "HTTPS for all traffic, short-lived tokens kept in secure storage, input validated on the server as well as in the app, and data access limited to what each user needs.",
  web: "If your web product uses React, the same backend can serve both; see [hire React developers](/hire/react-developers) for frontend specialists.",
};

export const QUALITY = {
  title: "Performance, Security and Testing",
  intro:
    "Quality and security come from architecture, implementation, testing and ongoing maintenance together. No framework guarantees them.",
  groups: [
    {
      icon: "speed", title: "Performance",
      items: [
        "Minimising widget rebuilds with `const` widgets, smaller widget trees and well-scoped state.",
        "Efficient state management so a change updates only the screens that need it.",
        "Image and asset optimisation: correct sizes, caching and compressed formats.",
        "Smooth scrolling and animation using lazy-building lists.",
        "Efficient network requests: pagination, caching and avoiding duplicate calls.",
        "Memory and resource management: disposing controllers and listening only while needed.",
        "Profiling in profile mode on real devices with Flutter DevTools before optimising.",
      ],
    },
    {
      icon: "shield", title: "Security",
      items: [
        "Secure authentication with your identity provider.",
        "Token storage in Keychain or Keystore through secure storage, never in plain preferences.",
        "HTTPS-only API communication, with certificate pinning considered where the risk justifies it.",
        "Platform permissions requested only when needed.",
        "Sensitive data minimised on the device and excluded from logs.",
        "Secure configuration: no secrets embedded in the app, since app binaries can be inspected.",
        "Backend access controls that do not rely on the app to enforce permissions.",
      ],
    },
    {
      icon: "test", title: "Quality assurance",
      items: [
        "Unit tests for logic, widget tests for components and integration tests for key journeys.",
        "Device and platform testing against an agreed matrix of Android and iOS versions and screen sizes.",
        "Error handling and crash reporting so issues are found quickly after release.",
        "Release validation on internal tracks and TestFlight.",
        "Regression testing before each release.",
      ],
    },
  ],
};

// VERIFY (pack 15.3): confirm publishing under the client's own developer accounts is standard practice.
export const RELEASE = {
  title: "From Build to App Store: Release and Maintenance",
  steps: [
    ["Requirements and platform assessment:", "users, devices, OS versions to support and platform-specific features."],
    ["Flutter architecture and project setup:", "structure, state management, environments (flavours) and CI."],
    ["UI and feature development", "in short iterations with regular builds for you to try."],
    ["Backend and API integration,", "agreed with your backend team."],
    ["Testing on relevant devices and platforms.", ""],
    ["Performance and security review.", ""],
    ["Android release preparation:", "signing, Play Console listing, data safety section and testing tracks."],
    ["iOS release preparation:", "certificates, provisioning, App Store Connect listing, privacy details and TestFlight."],
    ["Store submission coordination,", "where included in scope."],
    ["Maintenance and future improvements:", "OS and SDK updates, dependency upgrades and new features."],
  ],
  note:
    "Google Play and the Apple App Store each have their own policies, review processes and developer account requirements, and approval decisions rest with them. We recommend publishing under your own developer accounts so your business owns the listings.",
};

export const ENGAGEMENT = {
  title: "Ways to Hire Flutter Developers",
  items: [
    { icon: "developer", title: "Individual Flutter developer", text: "A Flutter specialist takes on a defined mobile task, such as a new feature, an SDK upgrade or a performance fix, alongside your team.", suits: "A contained mobile task where your team owns the wider app and reviews the work." },
    { icon: "dedicated", title: "Dedicated Flutter developer", text: "A named developer works on your app under an agreed allocation, joining your planning and code review. When you hire dedicated Flutter developers, your product owner sets priorities and the developer builds knowledge of your app release by release.", suits: "Ongoing releases where knowledge of your app builds up." },
    { icon: "team", title: "Flutter development team", text: "Flutter developers combined with backend, UI/UX and QA roles, with a technical lead. See how we shape a [dedicated development team](/hire/dedicated-team).", suits: "A new app or major platform where app, backend and design work depend on each other." },
    { icon: "project", title: "Project-based Flutter development", text: "We deliver a clearly defined app scope, taking responsibility for planning, delivery and release preparation.", suits: "A defined app or feature set with clear requirements." },
  ],
  headers: ["", "Individual", "Dedicated", "Team", "Project-based"],
  rows: [
    ["Typical scope", "Contained mobile task", "Ongoing releases", "New app or major platform", "Defined app or feature set"],
    ["Who directs day-to-day work", "Your team", "Your team", "Shared, with our technical lead", "ClickMasters, against agreed scope"],
    ["Flexibility", "High", "High", "High", "Lower; changes via change control"],
    ["Your involvement", "Direction and code review", "Priorities and reviews", "Priorities, progress reviews, approvals", "Requirements, milestones, acceptance"],
    ["Commercial basis", "Time and materials", "Time and materials", "Time and materials", "Fixed price or time and materials"],
  ],
  note: "Rates, availability and terms are confirmed in a written proposal. Our [hire developers](/hire) page compares models across all technologies. To add one specialist to your existing team under your own leadership, see [IT staff augmentation](/hire/staff-augmentation).",
  cta: { text: "Ready to talk about your app?", label: "Hire Flutter Developers" },
};

export const WORKFLOW = {
  title: "How Our Flutter Developers Work",
  intro: "Every Flutter application development engagement follows a clear rhythm, adapted to your team:",
  steps: [
    { title: "Requirement discovery", text: "Goals, users, key journeys and constraints." },
    { title: "Mobile platform and feature assessment", text: "Devices and OS versions, platform-specific needs, existing app review." },
    { title: "Technical architecture and state management planning", text: "Documented so others can follow it." },
    { title: "UI and component development", text: "From your designs or ours, building reusable widgets." },
    { title: "Backend and API integration", text: "With agreed contracts." },
    { title: "Testing and quality assurance", text: "On emulators and real devices." },
    { title: "Performance and security validation", text: "Profiling on real devices and a review of storage, permissions and network security." },
    { title: "Release preparation", text: "For internal testing and the stores." },
    { title: "Maintenance and iterative improvements", text: "Where agreed." },
  ],
  withYou:
    "Work runs in short iterations, usually two-week sprints, with test builds you can install and try. Technical decisions are reviewed with your team, code goes through pull requests, and architecture notes, setup instructions and release steps are documented so your team is never dependent on one person.",
};

export const INDUSTRIES = {
  title: "Flutter Developers for Your Industry",
  intro: "Platform, privacy and regulatory requirements differ by sector and are assessed for each app.",
  items: [
    { icon: "health", title: "Healthcare and health technology", text: "Appointment, reminder and secure messaging apps, with careful handling of health data and accessibility. See [healthcare software development](/industries/healthcare)." },
    { icon: "edtech", title: "Education and EdTech", text: "Learning apps with offline lessons, quizzes and progress tracking. See [EdTech software development](/industries/edtech)." },
    { icon: "cart", title: "E-commerce and retail", text: "Shopping, loyalty and click-and-collect apps. See [e-commerce development](/industries/ecommerce)." },
    { icon: "logistics", title: "Logistics and transportation", text: "Driver, dispatch and proof-of-delivery apps that work offline. See [logistics software development](/industries/logistics)." },
    { icon: "property", title: "Real estate", text: "Property search with maps, viewing bookings and tenant maintenance requests. See [real estate software development](/industries/real-estate)." },
    { icon: "finance", title: "Financial services", text: "Account dashboards, expense capture and onboarding, with strong authentication. See [finance software development](/industries/finance)." },
    { icon: "enterprise", title: "Enterprise software", text: "Employee, inspection and approval apps with SSO and device management. See [enterprise SaaS development](/industries/enterprise-saas)." },
    { icon: "travel", title: "Travel and hospitality", text: "Booking, check-in, itineraries and guest messaging, often with offline access to tickets and confirmations." },
  ],
};

export const WHY = {
  title: "Why Hire Flutter Developers Through ClickMasters?",
  items: [
    { icon: "users", title: "Product understanding first", text: "We start with your users, devices and business goals." },
    { icon: "architecture", title: "Appropriate Flutter and Dart architecture", text: "Layered, testable structure and a state management approach chosen for your app." },
    { icon: "devices", title: "Genuine cross-platform thinking", text: "Shared code where it helps, platform-specific behaviour where users expect it." },
    { icon: "api", title: "Backend and third-party integration", text: "Flutter developers who work closely with backend, database and AI engineers." },
    { icon: "ui", title: "Maintainable widget-based implementation", text: "Reusable widgets, documentation and code reviews." },
    { icon: "test", title: "Testing and performance built in", text: "Unit, widget and integration tests and profiling on real devices." },
    { icon: "chat", title: "Collaboration with your team", text: "Your repositories, tools and release processes." },
    { icon: "flex", title: "Flexible engagement", text: "Individual, dedicated, team or project, reviewed as your needs change." },
  ],
  about:
    "Learn more [about ClickMasters](/about), or explore [custom software development](/services/software-development/custom-software-development) if your app is part of a wider system.",
};

/** 15 FAQs. The FAQPage JSON-LD is built from this same array, so text matches exactly. */
export const FAQS = [
  { q: "How can I hire Flutter developers in the UK?", a: ["Tell us about your app, platforms and team. We recommend the Flutter profile and engagement model that fit, propose suitable developers and agree scope, responsibilities and terms in writing. You can talk to the developer before work begins. Remote Flutter developers collaborate with UK clients by video call and shared tools, with overlapping hours agreed in advance."] },
  { q: "What skills should I look for when hiring a Flutter developer?", a: ["Strong Dart, including null safety and asynchronous code; widget composition and responsive layout; a reasoned approach to state management; API integration with secure token storage; mobile capabilities such as notifications, offline data and permissions; testing; and real experience releasing apps to Google Play and the App Store."] },
  { q: "Can I hire dedicated Flutter developers?", a: ["Yes. A dedicated Flutter developer works on your app under an agreed allocation, joining your planning, repositories and code review, while your product owner sets priorities."] },
  { q: "Can Flutter developers build both Android and iOS applications?", a: ["Yes. Flutter builds Android and iOS apps from a single Dart codebase, with platform-specific code added where needed. Each platform still needs its own testing, signing and store submission, so experience with both release processes matters."] },
  { q: "What programming language is used in Flutter development?", a: ["Dart, a type-safe language developed by Google with sound null safety, async/await, Futures and Streams. Release builds compile ahead of time to native machine code. Platform-specific features may also involve some Kotlin or Swift through plugins or platform channels."] },
  { q: "What is the difference between Flutter and React Native?", a: ["Flutter uses Dart and draws its own UI with its widget framework and rendering engine. React Native uses React concepts with JavaScript or TypeScript and renders platform-native components. Both share one codebase across platforms; the better choice depends on your product, integrations and team skills."] },
  { q: "Is Flutter suitable for enterprise mobile applications?", a: ["Yes, for most enterprise apps such as employee, field service and approval apps, provided they are built with a clear architecture, single sign-on, server-enforced permissions, offline handling and automated tests. Apps that depend on specialist hardware or new platform features may need native code alongside Flutter."] },
  { q: "Can Flutter applications integrate with existing backend systems?", a: ["Yes. Flutter apps connect to existing systems through REST or GraphQL APIs, using your authentication. Where a system has no suitable API, a small backend layer is usually added so the app never connects to internal systems directly."] },
  { q: "Can Flutter developers work with Node.js and MongoDB?", a: ["Yes. A common setup is a Flutter app calling a Node.js and Express API that stores data in MongoDB or PostgreSQL. The app talks only to the API; it never connects to the database directly."] },
  { q: "Can Flutter support offline mobile applications?", a: ["Yes. Data can be stored locally (for example with SQLite through sqflite or drift), changes queued while offline and synchronised when the connection returns, with rules for resolving conflicts. Offline needs should be defined early because they shape the architecture."] },
  { q: "Can Flutter developers integrate payment gateways and push notifications?", a: ["Yes. Payment providers offer mobile SDKs that Flutter apps can use, with payments confirmed on the server. Push notifications are commonly delivered through Firebase Cloud Messaging for Android and iOS, triggered by your backend."] },
  { q: "How do Flutter developers test mobile applications?", a: ["With unit tests for logic, widget tests for individual components and integration tests for complete journeys, plus testing on real Android and iOS devices, profiling with DevTools and release validation through internal testing tracks and TestFlight."] },
  { q: "Can a Flutter developer improve an existing application?", a: ["Yes. Typical work includes upgrading Flutter and Dart versions, completing null safety migration, replacing unmaintained plugins, restructuring state management, fixing performance issues and adding tests. A short code review usually comes first."] },
  { q: "Can Flutter applications integrate with AI services?", a: ["Yes. Flutter apps can offer assistants, smart capture and natural-language search, with AI requests sent through your backend so API keys, data access and costs stay controlled. Responses can be streamed to the app, with human review for sensitive actions."] },
  { q: "What should I prepare before hiring a Flutter developer?", a: ["A description of the app and its users, target platforms and OS versions, designs if you have them, details of the backend and services it uses, repository and developer account access for existing apps, security or offline requirements, and your preferred engagement model and start date."] },
];

export const FINAL_CTA = {
  title: "Hire Flutter Developers",
  titleAccent: "for Your Mobile App",
  body: {
    text: "Tell us about your app and we will recommend the Flutter skills and engagement model that fit. It helps to include the points listed here. Our contact form opens your email app with your details filled in, ready to send.",
  },
  bring: [
    "What the app does, who uses it and on which platforms",
    "Whether it is new or existing (and, if existing, the Flutter version and repository access)",
    "The backend and services it connects to",
    "Designs or a design system, if available",
    "Offline, security or regulatory needs",
    "Whether you want an individual, dedicated developer, team or project, and when you want to start",
  ],
};

/** Service node for the JSON-LD graph (hire-flutter-developers-schema.json). No prices, ratings or availability. */
export const SCHEMA_SERVICE = {
  name: "Hire Flutter Developers",
  serviceType: ["Flutter developer hiring"],
  description:
    "Flutter and Dart developers for Android and iOS apps, engaged as an individual developer, a dedicated developer, a Flutter development team or a defined project.",
  catalogName: "Flutter developer specialisations",
  catalog: SPECIALISATIONS.items.map((s) => s.title),
};
