/*
 * /hire/staff-augmentation: the IT Staff Augmentation page.
 * Content from "ClickMasters IT Staff Augmentation Page: SEO Content Pack" (2 Dec 2026)
 * and its hire-staff-augmentation-schema.json. Edit copy here; page.jsx only renders it.
 *
 * This page owns "IT staff augmentation services (UK)", "software development staff augmentation",
 * "technical staff augmentation", "extend your development team", "IT resource augmentation" and
 * "staff augmentation for startups". "Hire dedicated developers" belongs to /hire (used once, as a
 * link there) and "dedicated development team" to /hire/dedicated-team. The comparison here is
 * three-way and responsibility-focused so it complements the dedicated-team page's comparison.
 * Specialist roles are summarised in one or two sentences and link to the /hire/<tech> pages.
 *
 * Never claim placement times, availability, vetting depth, cost savings, developer locations or
 * employment status: none is verified. Inline links use [anchor](/path) and render through
 * <RichText>. VERIFY comments mark items the pack says need owner confirmation (section 15).
 */

export const PATH = "/hire/staff-augmentation";

export const SEO = {
  // The site title template appends " | ClickMasters" (66 characters rendered).
  title: "IT Staff Augmentation Services UK | Extend Your Team",
  description:
    "IT staff augmentation services for UK businesses: add React, Node.js, mobile, AI, cloud and QA specialists to your in-house team, working to your priorities.",
  ogTitle: "IT Staff Augmentation Services | ClickMasters",
  ogDescription:
    "Add software specialists to your in-house team for extra capacity or missing skills, with your team keeping control of priorities.",
};

/** /contact pre-fills the enquiry from ?service= (see ScopingCallBlock). */
export const CONTACT_HREF = `/contact?service=${encodeURIComponent("IT staff augmentation")}#contact-form`;

export const HERO = {
  eyebrow: "IT Staff Augmentation UK",
  title: "IT Staff Augmentation Services",
  titleAccent: "to Extend Your Development Team",
  lead:
    "Your roadmap is growing faster than your team, or a project needs a skill nobody in-house has. ClickMasters provides IT staff augmentation services that add experienced software professionals to your existing engineering team, so you can increase capacity or fill a specific skill gap while your own leads stay in charge of priorities and technical direction.",
  audience:
    "We work with you to understand your team, your stack and what is missing, then propose professionals whose experience matches. They work in your tools, follow your standards and take part in your development process.",
  // Hero trust row: condensed from the pack's four hero bullets.
  stats: [
    { label: "Specialists", value: "Frontend, backend, mobile, AI, cloud, data, QA" },
    { label: "Capacity", value: "Busy periods, defined phases, growing roadmaps" },
    { label: "Integration", value: "Your repositories, sprints and code reviews" },
    { label: "Control", value: "Your leads set priorities and direction" },
  ],
  figureAlt: "External software developers joining an in-house engineering team's sprint, led by the client's technical lead",
};

export const WHAT_IS = {
  title: "What Is IT Staff Augmentation?",
  intro:
    "Software development staff augmentation, sometimes called team extension or IT resource augmentation, means adding external technical professionals to your existing team for as long as you need them. It is also called team augmentation or resource augmentation; the terms describe the same model. Instead of handing a project to a supplier, you bring extra people into the way your team already works.",
  practiceLead: "In practice, augmented professionals:",
  practice: [
    "fill a specific development skill gap, such as React, Node.js, mobile, AI or DevOps;",
    "add engineering capacity without relying only on permanent recruitment;",
    "work within your development process, using your project management and communication tools where agreed;",
    "join your repositories, code reviews and sprint activities;",
    "follow your technical direction and project priorities.",
  ],
  // VERIFY (pack 15.4): employment basis of individuals is not stated anywhere; keep this wording general.
  engaged:
    "The professionals are engaged through ClickMasters under a written agreement with your business. This is not a recruitment agency or permanent placement service. How the individuals are engaged, and the commercial and contractual terms, are set out in that agreement.",
  respTitle: "Who is responsible for what",
  respIntro: "Staff augmentation works when responsibilities are explicit. A typical split looks like this; your agreement confirms the details.",
  client: {
    label: "Your organisation usually",
    items: [
      "Sets priorities and assigns work",
      "Provides technical direction and architecture decisions",
      "Manages day-to-day development activity",
      "Reviews code and accepts completed work",
      "Provides access, documentation, environments and feedback",
      "Owns delivery of the overall product or project",
    ],
  },
  // VERIFY (pack 15.2): continuity/replacement arrangements and notice periods are not yet defined.
  provider: {
    label: "ClickMasters usually, depending on the agreement",
    items: [
      "Works with you to understand the technical requirement and team context",
      "Identifies and evaluates suitable professionals",
      "Coordinates introductions and your selection process",
      "Supports engagement administration, such as onboarding paperwork and time reporting",
      "Addresses continuity if someone becomes unavailable, as agreed in the contract",
      "Ensures the professionals work with reasonable care and skill and follow agreed confidentiality and security obligations",
    ],
  },
  respNote:
    "Because you direct the work, you also remain responsible for project management, technical leadership and overall delivery. If you want a partner to take responsibility for those, a dedicated team or a project is likely to suit you better (see the comparison below).",
};

export const WHEN = {
  title: "When Staff Augmentation Makes Sense, and When It Does Not",
  fitTitle: "Staff augmentation is often a good fit when:",
  fit: [
    ["Your team has more work than capacity.", "The backlog is growing and features are slipping, but the team and processes are sound."],
    ["A project needs a skill you do not have.", "For example, your web team needs a mobile developer, or your product needs its first AI feature."],
    ["You need extra developers for a defined phase,", "such as a migration, a major release or an integration programme."],
    ["You want to accelerate a roadmap", "with people who can work within your existing architecture."],
    ["You need temporary frontend or backend expertise", "while a team member is on leave or a workload peaks."],
    ["You need mobile specialists", "to build or maintain an app alongside your web product."],
    ["You are introducing AI into an existing product", "and need LLM, RAG or machine learning experience inside your team."],
    ["Your team needs QA or DevOps support,", "for example test automation or CI/CD improvements."],
    ["Permanent recruitment is under way", "and you need cover until new hires start."],
    ["An existing application needs development and maintenance capacity", "that your core team cannot spare."],
  ],
  notFitTitle: "It is usually not the right model when:",
  notFit: [
    "you have no technical lead or engineering manager to direct the work, review code and make decisions;",
    "you expect the partner to take full responsibility for delivering a complete project to an agreed outcome;",
    "requirements are undefined and nobody internally can turn them into tasks.",
  ],
  notFitNote:
    "In those cases, a [dedicated development team](/hire/dedicated-team) with its own technical leadership, or a defined project, is a better starting point.",
};

export const SPECIALISTS = {
  title: "Specialists You Can Add to Your Team",
  intro:
    "Software developer staff augmentation works best when the role is defined precisely. The groups below describe the technical staff augmentation roles businesses typically need. The right professional depends on your actual requirements, and suitability and availability are confirmed for each request.",
  items: [
    { id: "frontend", icon: "frontend", title: "Frontend developers", text: "React, Next.js, JavaScript and TypeScript developers, and UI-focused frontend engineers who implement designs and design systems. For profiles and assessment questions, see [hire React developers](/hire/react-developers)." },
    { id: "backend", icon: "backend", title: "Backend developers", text: "Node.js and Express.js, Python and Laravel developers, and API and integration specialists who build business logic, APIs and connections to other systems. See [hire Node.js developers](/hire/nodejs-developers)." },
    { id: "full-stack", icon: "fullstack", title: "Full-stack developers", text: "Professionals who work across frontend and backend, according to their verified experience. Useful on smaller teams or features that span the stack." },
    // VERIFY (pack 15): native Android/iOS capacity is confirmed per request, not claimed.
    { id: "mobile", icon: "mobile", title: "Mobile app developers", text: "Flutter developers for cross-platform Android and iOS apps, and cross-platform specialists. Native Android and iOS experience is confirmed per request. See [hire Flutter developers](/hire/flutter-developers)." },
    { id: "ai-ml", icon: "ai", title: "AI and machine learning specialists", text: "AI developers, generative AI and LLM developers, RAG developers, AI agent developers and machine learning engineers, for teams adding AI to an existing product. See [hire AI developers](/hire/ai-developers)." },
    { id: "cloud-devops", icon: "cloud", title: "Cloud and DevOps engineers", text: "AWS and cloud infrastructure engineers, CI/CD, Docker and deployment specialists, and monitoring and reliability engineers. Related: [cloud and DevOps engineering](/services/enterprise-cloud/cloud-devops)." },
    { id: "database", icon: "database", title: "Database specialists", text: "MongoDB, PostgreSQL and MySQL developers, and specialists in data modelling, migration and query optimisation. Related: [database design and development](/services/enterprise-cloud/database-design)." },
    { id: "qa", icon: "test", title: "Quality assurance engineers", text: "Manual testers, test automation engineers, API testers and performance testing specialists who help teams release with confidence." },
    { id: "ui-ux", icon: "ui", title: "UI/UX and product specialists", text: "UI/UX designers who research, prototype and design flows within your product, and, where the engagement needs them, analysis or product support roles." },
  ],
  cta: {
    text: "Tell us which skills are missing and we will discuss suitable professionals.",
    label: "Discuss Your Staffing Requirements",
  },
};

export const TECHNOLOGY = {
  title: "Technologies Our Professionals Work With",
  intro:
    "Augmented professionals specialise. Nobody needs to cover the whole stack; you add the skills your team lacks, and they work with the technologies you already use.",
  headers: ["Area", "Technologies", "Why it matters for augmentation"],
  rows: [
    ["Frontend", "React, [Next.js](/technologies/nextjs), JavaScript, TypeScript", "The most common frontend skill gaps in product teams"],
    ["Backend", "Node.js, Express.js, Python, [Laravel](/technologies/laravel)", "APIs, business logic and integrations behind your product"],
    ["Mobile", "[Flutter](/technologies/flutter), Android and iOS development", "Adding app capability to a web-focused team"],
    ["AI and machine learning", "[Python](/technologies/python-ai), PyTorch, TensorFlow, LLM integrations, RAG architectures, AI agents", "Bringing AI skills into a team that has not built AI features before"],
    ["Databases", "MongoDB, PostgreSQL, MySQL, Redis", "Data modelling, performance and migrations"],
    ["Cloud and DevOps", "[AWS](/technologies/aws-cloud), Docker, CI/CD, cloud infrastructure, application monitoring", "Release automation, reliability and infrastructure work"],
    ["Testing", "Jest, React Testing Library, Playwright, Cypress, API testing tools", "Automated tests that protect a growing codebase"],
  ],
  logos: ["React", "Node.js", "Flutter", "AWS", "PostgreSQL", "Docker"],
};

// VERIFY (pack 15.1): the evaluation approach is described in general terms; make it specific
// (technical interview, practical task) only once confirmed.
export const PROCESS = {
  title: "How Staff Augmentation Works",
  intro:
    "Each step below is agreed with you. Timescales depend on the role and are confirmed once we understand the requirement; we do not promise a fixed placement time.",
  steps: [
    { title: "Requirement discovery", text: "We learn about your team structure, current workload, product, technology stack and the capability that is missing. An NDA can be signed first if you ask." },
    { title: "Role and skill definition", text: "Together we define the role: technical skills, seniority, responsibilities, working hours and overlap, who the person will report to day to day, and how long you expect to need them." },
    { title: "Candidate evaluation", text: "Suitable professionals are assessed against the role through their technical background, relevant work examples, discussion of past projects and, where appropriate, a practical exercise. We explain how each proposed person's experience matches your requirement, and you can interview them yourself before deciding." },
    { title: "Technical and team alignment", text: "Before work starts, we confirm that the professional is comfortable with your architecture, tools, coding standards, branching model and ways of working, and agree the commercial terms and responsibilities in writing." },
    { title: "Onboarding", text: "You provide named accounts with least-privilege access, documentation and an introduction to the codebase. We help make sure communication channels, repositories, environments and security requirements are in place, and a first small task confirms everything works." },
    { title: "Ongoing collaboration", text: "The professional takes tasks from your backlog, joins your meetings, raises pull requests for review and reports progress and blockers. We stay in contact with you to pick up any concerns early." },
    { title: "Engagement review", text: "At agreed intervals we review fit, workload and future needs with you. The engagement can continue, change or end according to the terms in your agreement, with a structured handover when it does." },
  ],
};

export const WORKING = {
  title: "How Augmented Developers Work With Your In-House Team",
  intro:
    "Remote developer staff augmentation succeeds or fails on integration. Augmented professionals should feel like part of your team, not a separate group:",
  items: [
    { icon: "workflow", term: "Joining your workflows:", text: "the same backlog, definition of done and release process as everyone else." },
    { icon: "lead", term: "Working with your technical leads,", text: "who set direction, review designs and make architecture decisions." },
    { icon: "sprint", term: "Sprint planning:", text: "taking part in planning and estimation, so their capacity is visible." },
    { icon: "standup", term: "Stand-ups and reviews:", text: "attending daily stand-ups, progress reviews and retrospectives where appropriate." },
    { icon: "tasks", term: "Your project management tools:", text: "tasks tracked where your team already tracks them." },
    { icon: "standards", term: "Your coding standards:", text: "linting, formatting, naming and testing conventions." },
    { icon: "repo", term: "Your Git and repository processes:", text: "branching, protected branches and release tagging." },
    { icon: "review", term: "Pull requests and code reviews:", text: "every change reviewed, in both directions, so knowledge spreads across the team." },
    { icon: "docs", term: "Documentation and handover:", text: "recording decisions and setup steps so work can be picked up by others." },
    { icon: "chat", term: "Communicating progress and blockers", text: "early, in your channels, during agreed overlapping hours." },
  ],
  note:
    "Staff augmentation is most effective when you have sufficient technical leadership, clear responsibilities and an established way of managing development work. If those are still forming, say so at the start; we can help you plan the engagement around it, or suggest a model with more built-in leadership.",
};

export const COMPARISON = {
  title: "Staff Augmentation, Dedicated Team or Project Outsourcing?",
  intro:
    "These models overlap in practice, and the actual responsibilities must always be written into the contract. As a general guide:",
  headers: ["", "Staff augmentation", "Dedicated team", "Project outsourcing"],
  rows: [
    ["What you engage", "Individual specialists or additional professionals", "A coordinated development team", "Delivery of an agreed project or scope"],
    ["Daily work direction", "Typically client-led", "Depends on the agreed management arrangement; usually shared", "Typically provider-led"],
    ["Integration with your team", "High", "Varies by model", "Depends on the project structure"],
    ["Your technical involvement", "Usually high: direction, reviews, decisions", "Shared or as agreed", "Usually focused on requirements, milestones and acceptance"],
    ["Technical leadership needed in-house", "Yes", "Helpful, but the team can include it", "Not necessarily"],
    ["Best suited to", "Filling skill and capacity gaps", "Ongoing product development", "Defined project deliverables"],
    ["Delivery responsibility", "Depends on the contract; you usually direct the work and own delivery", "Depends on the management and delivery agreement", "Defined in the project contract"],
    ["Commercial basis", "Usually time and materials", "Usually time and materials", "Fixed price or time and materials"],
  ],
  choose: [
    { tone: "purple", term: "Staff augmentation", text: "Choose it when you have a capable team and leadership, and need more hands or a specific skill." },
    { tone: "teal", term: "Dedicated team", text: "Choose a [dedicated team](/hire/dedicated-team) when you need several disciplines working together with their own technical leadership on a product that will keep evolving." },
    { tone: "amber", term: "Project outsourcing", text: "Choose it when you can describe the outcome clearly and want a supplier accountable for delivering it. Our [custom software development](/services/software-development/custom-software-development) service works this way." },
  ],
  note:
    "None of these is universally better or cheaper. The right choice depends on your leadership capacity, how defined the work is and how much control you want day to day. To compare individual hiring options across technologies, see how to [hire dedicated developers](/hire).",
  outsourced:
    "Some businesses describe all of these as using outsourced software developers. The difference that matters is who directs the work and who is accountable for the result.",
  cta: { text: "Not sure which model fits your organisation?", label: "Talk it through with us" },
};

export const BENEFITS = {
  title: "Benefits, and What Staff Augmentation Does Not Do",
  canTitle: "What it can give you",
  can: [
    ["Access to specialist skills", "your team does not have today."],
    ["Additional engineering capacity", "for a growing backlog or a defined phase."],
    ["Flexibility in team composition", "as priorities change."],
    ["Integration with existing workflows,", "so there is no separate process to manage."],
    ["Control over technical priorities,", "because your leads direct the work."],
    ["Support for changing requirements", "without renegotiating a fixed scope."],
    ["Less dependence on lengthy permanent recruitment", "for every temporary or specialist need."],
    ["A way to address specific technology gaps,", "such as AI, mobile or DevOps."],
    ["Support for product development and modernisation", "alongside your core team."],
  ],
  notTitle: "What it does not do",
  not: [
    "Staff augmentation does not remove your responsibility for project management, technical leadership or delivery oversight.",
    "It also does not guarantee lower cost or faster delivery: those depend on how well the role is defined, how quickly people are onboarded and how effectively the wider team works. Be wary of any provider that promises otherwise.",
  ],
};

export const SECURITY = {
  title: "Security, Confidentiality and Intellectual Property",
  intro:
    "Augmented professionals work inside your systems, so responsibilities and obligations must be agreed before anyone receives access to your code, systems or confidential data.",
  items: [
    ["Confidentiality agreements:", "an NDA before you share confidential details, if you ask, and confidentiality obligations in our terms that extend to everyone working on your engagement."],
    ["Role-based access control and least privilege:", "access only to the repositories, environments and data each person's role requires."],
    ["Secure repository access:", "named individual accounts, multi-factor authentication where your systems support it, and protected main branches."],
    ["Development environment separation:", "work in development and staging environments, with production access granted only when explicitly agreed."],
    ["Secure credential management:", "secrets shared through your secrets manager or password vault, never by email or chat."],
    ["Data access restrictions:", "anonymised or test data wherever possible; any access to personal data agreed in writing, with roles under UK data protection law defined for your engagement."],
    ["Code review and testing:", "every change reviewed by your team and covered by your testing process."],
    ["Documentation and handover:", "work documented as it happens, so knowledge stays with your team."],
    ["Intellectual property:", "ownership of work created for you is set out in the agreement; under our standard terms, bespoke work transfers to you at the point the agreement defines, and pre-existing tools are licensed for your use."],
    ["Access revocation:", "all access removed promptly when an engagement or an individual's assignment ends."],
    ["Your own security and privacy requirements:", "we work within your policies, such as device requirements, VPNs, background checks or security training, where these are agreed."],
  ],
  disclaimer:
    "This section describes our approach and is not legal advice. Your contract governs confidentiality, data protection and IP, and you may wish to take independent advice.",
};

export const BUSINESS_TYPES = {
  title: "Staff Augmentation for Different Types of Business",
  items: [
    { icon: "rocket", title: "Startups", text: "Staff augmentation for startups usually means adding one specific skill, for example a Flutter developer for the first app or a backend developer to harden an MVP, while founders or a lead engineer keep direction. Related: [MVP and SaaS development](/services/software-development/mvp-saas-development)." },
    { icon: "growth", title: "Growing technology companies", text: "When the roadmap outpaces hiring, augmented developers can join existing squads to keep releases moving while permanent roles are filled." },
    { icon: "enterprise", title: "Established enterprises", text: "Engineering departments add specialists for programmes such as cloud migration, ERP integration or AI adoption, working within existing governance, security and change processes. Related: [ERP and CRM development](/services/enterprise-cloud/erp-crm-development)." },
    { icon: "agency", title: "Digital agencies", text: "Agencies add React, Node.js, mobile or AI specialists to deliver client projects that need skills outside their core team, with the agency keeping the client relationship and project management." },
    { icon: "saas", title: "SaaS businesses", text: "Product engineering teams extend capacity for new features, integrations, performance work and maintenance, while product managers and leads keep ownership of the roadmap." },
    { icon: "modernise", title: "Businesses modernising legacy systems", text: "Modernisation needs people who can read old code carefully and introduce new technology gradually. Augmented specialists add migration, refactoring, testing and DevOps expertise alongside the team that knows the existing system." },
  ],
  note:
    "None of these situations guarantees lower costs or faster delivery; the benefit comes from adding the right skills at the right time to a team that can direct them.",
};

export const PARTNER = {
  title: "How to Choose a Staff Augmentation Partner",
  intro: "Before selecting an IT staff augmentation company, check:",
  items: [
    ["How they understand your requirement.", "Do they ask about your team, leadership and process, or only about the job title?"],
    ["How professionals are evaluated.", "Can they explain how technical suitability is assessed, and will they let you interview people yourself?"],
    ["Who the professionals are engaged by,", "and where and when they work, so expectations on overlap and communication are realistic."],
    ["Continuity arrangements.", "What happens if someone leaves or is unavailable, and what notice applies?"],
    ["Security practices.", "Named accounts, least privilege, credential handling and access removal at the end of the engagement."],
    ["Contract clarity.", "Responsibilities, IP ownership, confidentiality, data protection, notice periods and how time is reported."],
    ["Honesty about fit.", "A good partner will tell you when staff augmentation is not the right model."],
  ],
  outro: "We are happy to answer each of these for your engagement before you commit.",
};

export const WHY = {
  title: "Why Choose ClickMasters for Staff Augmentation?",
  items: [
    { icon: "team", title: "We start with your team, not a CV", text: "Your structure, leadership, process and the real gap." },
    { icon: "match", title: "Matching skills to requirements", text: "Professionals proposed for the role you defined, with an explanation of why they fit." },
    { icon: "code", title: "Modern engineering technologies", text: "React, Next.js, Node.js, Python, Laravel, Flutter, AI, cloud, databases and testing." },
    { icon: "workflow", title: "Integration with established workflows", text: "Your tools, repositories, standards and ceremonies." },
    { icon: "flex", title: "Flexible resource discussions", text: "Roles and allocation reviewed with you as needs change." },
    { icon: "review", title: "Technical collaboration", text: "Professionals who contribute to design discussions and code reviews, not only tickets." },
    { icon: "contract", title: "Clear responsibilities and communication", text: "Written into the agreement and reviewed regularly." },
    { icon: "stack", title: "Support across the stack", text: "Frontend, backend, mobile, AI and cloud, so you can add different skills as your product evolves." },
  ],
  about:
    "If you need a complete product rather than extra people, see our [custom software development](/services/software-development/custom-software-development) service. Learn more [about ClickMasters](/about).",
};

/** 15 FAQs. The FAQPage JSON-LD is built from this same array, so text matches exactly. */
export const FAQS = [
  { q: "What is IT staff augmentation?", a: ["It is a way to add external software professionals to your existing team for a period, to increase capacity or fill a skill gap. They work within your processes and tools, and your team directs their work. The professionals are engaged through the provider under a written agreement, rather than becoming your employees."] },
  { q: "How does software development staff augmentation work?", a: ["You describe your team and the missing skills; together we define the role; suitable professionals are evaluated and you can interview them; we agree terms in writing; and the professional is onboarded into your tools and process. They then work on your backlog, with progress and fit reviewed at agreed intervals."] },
  { q: "When should a business use staff augmentation?", a: ["When you have a capable team and technical leadership but need more capacity or a specific skill, for example for a busy phase, a migration, a first mobile or AI feature, or cover while permanent recruitment continues. It is not the right model if nobody internally can direct the work."] },
  { q: "What is the difference between staff augmentation and outsourcing?", a: ["With staff augmentation, professionals join your team and you direct the work and own delivery. With project outsourcing, the provider takes responsibility for delivering an agreed scope, and your involvement focuses on requirements, milestones and acceptance."] },
  { q: "What is the difference between staff augmentation and a dedicated development team?", a: ["Staff augmentation adds individuals into your team structure under your leadership. A dedicated team is a coordinated, cross-functional unit with its own technical leadership; you set priorities, and the team organises how the work is done. The exact split depends on the agreement."] },
  { q: "Can I hire individual software developers through staff augmentation?", a: ["Yes. Many engagements involve one specialist, such as a React, Node.js or Flutter developer, working within your team. Dedicated software developers for hire through this model work to your priorities under an agreed allocation."] },
  { q: "Which software development roles can be augmented?", a: ["Frontend, backend and full-stack developers; mobile developers; AI and machine learning specialists; cloud and DevOps engineers; database specialists; QA and test automation engineers; and UI/UX designers. Suitability and availability are confirmed for each request."] },
  { q: "Can augmented developers work with our existing in-house team?", a: ["Yes, that is the purpose of the model. They join your stand-ups and planning, use your tools and repositories, follow your standards and take part in code reviews, with overlapping hours agreed in advance."] },
  { q: "Who manages the daily work of augmented developers?", a: ["Usually your organisation: your technical lead or engineering manager assigns tasks, sets priorities and reviews work. We support the engagement, stay in touch about fit and handle the agreed administrative and continuity arrangements."] },
  { q: "Can I augment my team with React or Node.js developers?", a: ["Yes. React and Node.js are among the most common requests, for frontend interfaces, APIs and integrations. We discuss the specific experience you need, such as TypeScript, Next.js or a particular framework, before proposing anyone."] },
  { q: "Can I use staff augmentation for AI and machine learning projects?", a: ["Yes, provided you have someone internally who can own the product direction. AI and machine learning specialists can bring LLM, RAG, agent or modelling experience into your team, while your team provides domain knowledge, data access and review."] },
  { q: "How do you assess the suitability of technical professionals?", a: ["Against the role you defined, through their technical background, relevant work examples, discussion of past projects and, where appropriate, practical exercises. We explain why each person fits, and you can interview them yourself before deciding."] },
  { q: "How are confidentiality and intellectual property handled?", a: ["We sign a reasonable NDA on request, confidentiality obligations apply to everyone working on your engagement, and access is role-based and removed when the engagement ends. Ownership of work created for you is set out in your agreement, with bespoke work transferring to you as it defines."] },
  { q: "Can staff augmentation support short-term and long-term requirements?", a: ["Yes. Engagements range from cover for a specific phase to longer-term support for a roadmap. Duration, notice periods and any minimum term are agreed in your contract, and the arrangement is reviewed as your needs change."] },
  { q: "What information should I prepare before starting a staff augmentation engagement?", a: ["Your team structure and who will manage the professional, the technology stack and tools, the skills or capacity required and why, expected start date and duration, required working hours, and any security, access or compliance requirements."] },
];

export const FINAL_CTA = {
  title: "Extend Your",
  titleAccent: "Development Team",
  body: {
    text: "Tell us about your team and the gap you need to fill, and we will discuss whether staff augmentation fits and which professionals could help. It helps to include the points listed here. Our contact form opens your email app with your details filled in, ready to send.",
  },
  bring: [
    "Your current team (size, roles and who leads it)",
    "Your technology stack and tools",
    "The skills or capacity that are missing, and why",
    "Expected start date and duration",
    "Working hours and overlap you need",
    "Security, access or compliance requirements",
  ],
};

/** Service node for the JSON-LD graph (hire-staff-augmentation-schema.json). No prices, ratings, availability or placement times. */
export const SCHEMA_SERVICE = {
  name: "IT Staff Augmentation Services",
  serviceType: ["IT staff augmentation"],
  description:
    "External software professionals added to a client's existing engineering team, working to the client's priorities and technical direction under a written agreement.",
  catalogName: "Specialists available for augmentation",
  catalog: SPECIALISTS.items.map((s) => s.title),
};
