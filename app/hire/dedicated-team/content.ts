/*
 * /hire/dedicated-team: the Hire a Dedicated Development Team page.
 * Content from "ClickMasters Hire a Dedicated Development Team Page: SEO Content Pack"
 * (2 Dec 2026) and its hire-dedicated-team-schema.json. Edit copy here; page.jsx only renders it.
 *
 * This page owns "hire dedicated development team", "dedicated software development team (UK)",
 * "dedicated engineering team" and "remote / outsourced software development team".
 * /hire owns "hire software developers" and the general engagement comparison; this page goes
 * deeper on team composition, team shapes, who decides what and the four-way comparison,
 * and links to /hire rather than repeating its process, collaboration and security sections.
 * Inline links use [anchor](/path) and render through <RichText>.
 * VERIFY comments mark items the pack says need owner confirmation (section 15).
 */

export const PATH = "/hire/dedicated-team";

export const SEO = {
  // The site title template appends " | ClickMasters".
  title: "Hire a Dedicated Development Team UK",
  description:
    "Hire a dedicated software development team for your UK business: developers, QA, DevOps and design roles shaped around your product, working with your team.",
  ogTitle: "Hire a Dedicated Development Team | ClickMasters",
  ogDescription:
    "A cross-functional software team built around your product, working to your priorities with clear responsibilities.",
};

/** /contact pre-fills the enquiry from ?service= (see ScopingCallBlock). */
export const CONTACT_HREF = `/contact?service=${encodeURIComponent("a dedicated development team")}#contact-form`;

export const HERO = {
  eyebrow: "Dedicated Development Teams UK",
  title: "Hire a Dedicated Software Development Team",
  titleAccent: "for Your Business",
  lead:
    "Some products need more than one developer and more flexibility than a fixed project allows. A dedicated team gives you a coordinated group of engineers, and where needed designers and QA, who work on your product continuously, learn your systems and adapt as your priorities change.",
  audience:
    "ClickMasters helps UK businesses hire a dedicated development team built around what they are actually trying to do: launch a new product, extend an existing platform, add AI capabilities or modernise software that has become hard to change. Team composition is agreed with you, the team works with your stakeholders and in-house developers, and you keep ownership of the product direction.",
  // Hero trust row: condensed from the pack's four hero bullets.
  stats: [
    { label: "Team", value: "Cross-functional, shaped to your product" },
    { label: "Codebase", value: "New builds and existing systems" },
    { label: "Engineering", value: "Web, mobile, SaaS, cloud and AI" },
    { label: "Visibility", value: "Regular progress reviews and reporting" },
  ],
  figureAlt:
    "Dedicated development team of a technical lead, developers, QA and DevOps working on one client product, with priorities set by the client's product owner",
};

export const WHAT_IS = {
  title: "What Is a Dedicated Software Development Team?",
  intro:
    "A dedicated software development team is a group of specialists assigned to your product for an ongoing period. Instead of buying a fixed list of deliverables, you engage a team's capacity and expertise and direct it at the work that matters most, sprint by sprint. Most dedicated teams are remote: when you hire a remote development team, it works in your tools and to your sprint rhythm, with agreed overlap hours for calls.",
  listIntro: "In practice, a dedicated engineering team usually means:",
  items: [
    { icon: "target", title: "A team assembled around your product or development scope", text: "Roles are chosen for what you are building, for example two full-stack developers, a QA engineer and part-time DevOps support." },
    { icon: "dedicated", title: "Dedicated allocation", text: "The agreed people work on your product as their assigned engagement, so knowledge of your code, users and domain builds up instead of being lost between projects. The exact allocation (full-time or part-time for each role) is set out in the agreement." },
    { icon: "roles", title: "Defined responsibilities", text: "Everyone knows who owns product decisions, architecture, code quality, testing and releases." },
    { icon: "tools", title: "Shared processes", text: "The team uses agreed tools for planning, code, documentation and communication, ideally your existing ones." },
    { icon: "integrate", title: "Integration with your workflows", text: "The team joins your planning and review routines and works alongside your staff where you have them." },
    { icon: "flex", title: "Flexible priorities", text: "The backlog can change as you learn from users and the market, without renegotiating a fixed scope each time." },
  ],
  outro: "The arrangement, allocation, management responsibilities and duration are agreed for each engagement and confirmed in writing.",
  fitTitle: "Is a dedicated team right for you?",
  fitYesTitle: "A dedicated team is usually a good fit when…",
  fitYes: [
    "Your product will keep evolving for months, not weeks",
    "The work needs several disciplines at once, such as frontend, backend, QA and DevOps",
    "Requirements are likely to change as you learn",
    "You want one team to build up deep knowledge of your system",
    "You can provide someone to set priorities and make product decisions",
  ],
  fitNoTitle: "Another model may suit you better when…",
  fitNo: [
    "The scope is small and well defined (a fixed-scope project is simpler)",
    "You only need one specific skill added to your own team (a dedicated developer or staff augmentation)",
    "Nobody on your side can make product decisions or attend reviews regularly. A team without direction tends to drift, whichever supplier you choose.",
  ],
  fitLink: "Our [hire developers](/hire) page compares all engagement models if you are still deciding.",
};

// VERIFY (pack 15.1): business analyst, project/delivery manager and product manager are not
// stated elsewhere on the site as roles ClickMasters supplies. Remove any that are not offered.
export const ROLES = {
  title: "Who Can Be in Your Dedicated Team?",
  intro:
    "A software development team for hire should match your product, not a template. The roles below are the ones a dedicated team may include. Most teams use only some of them, and some roles are part-time.",
  groups: [
    {
      title: "Product and delivery roles", icon: "delivery",
      items: [
        ["Technical lead", "owns architecture decisions with you, sets coding standards, reviews code and keeps the team technically aligned. Needed in almost every team of more than two engineers, unless your own lead fills the role."],
        ["Project manager or delivery lead", "plans sprints, tracks progress, manages risks and dependencies, and reports to you. Useful when the team is larger or several stakeholders are involved; on small teams the technical lead often covers it."],
        ["Business analyst", "turns business processes and stakeholder needs into clear requirements and acceptance criteria. Valuable for internal systems, CRM and ERP work, and regulated processes."],
        ["Product manager", "shapes the roadmap, prioritises the backlog and talks to users. Most clients keep product ownership in-house; external support is most useful where a business has no product function yet."],
      ],
    },
    {
      title: "Design roles", icon: "design",
      items: [
        ["UI/UX designer", "researches user needs, designs flows and interfaces, and produces prototypes that can be tested before development. Needed for new products and significant new features."],
        ["Product designer", "works across user experience, interface design and product decisions over time, maintaining a design system so the product stays consistent as it grows."],
      ],
    },
    {
      title: "Engineering roles", icon: "engineering",
      items: [
        ["Frontend developer", "builds the interfaces users interact with, focusing on usability, accessibility and performance."],
        ["Backend developer", "builds APIs, business logic, integrations and data handling."],
        ["Full-stack developer", "works across frontend and backend; efficient on smaller teams and early-stage products."],
        ["Mobile app developer", "builds iOS and Android apps, usually with Flutter, and handles app store releases."],
        ["AI and machine learning developer", "adds LLM features, retrieval over your documents, AI agents or predictive models. Needed only when AI is part of the product. See [hire AI developers](/hire/ai-developers) for the specialisms."],
        ["Cloud and DevOps engineer", "sets up hosting, CI/CD pipelines, monitoring and infrastructure as code. Often part-time once pipelines are stable."],
        ["Database engineer", "designs data models, migrations and performance tuning. Important for data-heavy systems and legacy migrations."],
        ["QA and test automation engineer", "defines test approaches, writes automated tests and checks releases against acceptance criteria. Becomes more important as the product and release frequency grow."],
      ],
    },
  ],
  shapesTitle: "Example team shapes",
  shapesIntro: "These are illustrations of how roles combine, not fixed packages. Your team is proposed after we understand the requirement.",
  shapesHeaders: ["Situation", "A team might include"],
  shapes: [
    ["Early-stage product after an MVP", "Technical lead (hands-on), 1–2 full-stack developers, part-time UI/UX designer, part-time QA"],
    ["Growing SaaS platform", "Technical lead, frontend and backend developers, QA automation engineer, part-time DevOps engineer"],
    ["Web platform plus mobile app", "Technical lead, backend developer, frontend developer, Flutter developer, QA across devices"],
    ["Legacy system modernisation", "Technical lead experienced in the current stack, backend developers, database engineer, DevOps engineer"],
    ["Product adding AI features", "Your existing developers plus an AI developer and a backend developer, with a technical lead coordinating"],
  ],
  cta: {
    text: "Not sure what your team should look like? Tell us about the product and we will suggest a team shape.",
    label: "Get a team recommendation",
  },
};

export const TEAM_TYPES = {
  title: "Types of Dedicated Development Teams",
  intro: "Team composition changes with the product. These are the team types businesses most often need.",
  labels: { responsibilities: "Responsibilities", skills: "Skills", suits: "Suits" },
  items: [
    { icon: "web", title: "Dedicated Web Development Team", responsibilities: "Building and evolving web applications, portals and dashboards; APIs; performance and accessibility.", skills: "Frontend ([React developers](/hire/react-developers), Next.js), backend ([Node.js developers](/hire/nodejs-developers), Laravel or Python), UI/UX, QA.", suits: "Customer portals, internal tools and web platforms that are updated continuously. Related: [web application development](/services/software-development/web-application-development)." },
    { icon: "mobile", title: "Dedicated Mobile App Development Team", responsibilities: "iOS and Android apps, the APIs behind them, offline behaviour, notifications and store releases.", skills: "[Flutter](/hire/flutter-developers) or native mobile development, backend, device testing.", suits: "Businesses with an app that needs regular releases, or a web product adding a companion app. Related: [mobile app development](/services/software-development/mobile-app-development)." },
    { icon: "stack", title: "Dedicated Full-Stack Development Team", responsibilities: "End-to-end features from database to interface, with a small number of versatile engineers.", skills: "Full-stack JavaScript/TypeScript or a Laravel or Python stack, plus a technical lead.", suits: "Early-stage products and smaller platforms where speed and flexibility matter more than deep specialisation." },
    { icon: "saas", title: "Dedicated SaaS Product Development Team", responsibilities: "Multi-tenant architecture, subscriptions and billing, onboarding, admin tools, release automation and product analytics.", skills: "Full-stack and backend developers, DevOps, QA automation, UI/UX.", suits: "SaaS businesses scaling after launch or rebuilding an early product for growth. Related: [MVP and SaaS development](/services/software-development/mvp-saas-development)." },
    { icon: "ai", title: "Dedicated AI Development Team", responsibilities: "LLM and retrieval-based features, AI agents, machine learning models, evaluation and the software that connects them to your systems.", skills: "AI or ML developers working with backend developers, plus QA that covers AI output.", suits: "Products where AI is a core capability, not a single feature. Related: [AI agent development](/services/aiservices/ai-agent-development) and [generative AI development](/services/aiservices/generative-ai-development)." },
    { icon: "enterprise", title: "Dedicated Enterprise Software Development Team", responsibilities: "Internal systems with complex permissions, audit trails, single sign-on and integration with CRM, ERP and finance platforms.", skills: "Technical lead or architect, backend and frontend developers, business analyst, database engineer, QA.", suits: "Organisations replacing spreadsheets and disconnected tools, or extending core systems. Related: [ERP and CRM development](/services/enterprise-cloud/erp-crm-development)." },
    { icon: "cloud", title: "Dedicated Cloud and DevOps Team", responsibilities: "Cloud architecture, infrastructure as code, CI/CD pipelines, monitoring, cost management and security hardening.", skills: "Cloud and DevOps engineers, with backend support for application changes.", suits: "Businesses moving to the cloud, improving release reliability or bringing order to infrastructure that grew without a plan. Related: [cloud and DevOps engineering](/services/enterprise-cloud/cloud-devops)." },
    { icon: "modernise", title: "Dedicated Software Maintenance and Modernisation Team", responsibilities: "Bug fixing, security and dependency updates, adding tests around critical behaviour, refactoring and gradual migration to newer frameworks or architecture.", skills: "Senior developers in the existing technology, database and DevOps support.", suits: "Established systems that the business depends on but which have become slow or risky to change. Gradual modernisation is usually safer than a full rewrite. For larger systems, see [microservices architecture](/services/software-development/microservices-architecture)." },
  ],
};

export const TECH = {
  title: "Technologies Your Team Can Work With",
  intro:
    "Technology choices follow your product, existing architecture, security requirements and the skills your own team will need to maintain it. No team uses every technology listed, and on existing systems we normally work with what you already have.",
  groups: [
    // Pack 15.6: /technologies/nextjs is now indexable, so its link is added in the Frontend group.
    { icon: "frontend", title: "Frontend", logos: ["React", "Next.js", "TypeScript"], text: "React, Next.js, JavaScript and TypeScript for responsive, accessible web interfaces. See our [React development](/technologies/react) and [Next.js development](/technologies/nextjs) expertise." },
    { icon: "backend", title: "Backend", logos: ["Node.js", "Laravel"], text: "Node.js and Express.js for APIs and real-time services ([Node.js development](/technologies/nodejs)), Python for data-heavy and AI back ends, and [Laravel](/technologies/laravel) for robust PHP platforms and portals." },
    { icon: "mobile", title: "Mobile", logos: ["Flutter"], text: "Flutter for cross-platform iOS and Android apps from one codebase ([Flutter app development](/technologies/flutter)), with native development where a project needs it." },
    { icon: "ai", title: "AI and machine learning", text: "Python with PyTorch or TensorFlow for model work, LLM integrations, retrieval-augmented generation (RAG) architectures and AI agents. See [Python and AI development](/technologies/python-ai)." },
    { icon: "database", title: "Databases", logos: ["PostgreSQL", "MySQL", "MongoDB"], text: "PostgreSQL, MySQL and MongoDB, with vector search (such as pgvector or a dedicated vector database) where AI retrieval is involved. See [database design and development](/services/enterprise-cloud/database-design)." },
    { icon: "cloud", title: "Cloud and DevOps", logos: ["AWS", "Docker"], text: "AWS and other major cloud platforms, Docker, CI/CD pipelines, infrastructure as code, monitoring and deployment workflows. See [AWS cloud development](/technologies/aws-cloud)." },
  ],
};

export const WORK = {
  title: "What a Dedicated Team Can Work On",
  intro: "A dedicated team is defined by how it works, not by one type of project. Typical scenarios include:",
  items: [
    ["Custom software development", "an operations platform that replaces spreadsheets and email, extended in phases as each department comes on board. Related: [custom software development](/services/software-development/custom-software-development)."],
    ["SaaS platform development", "a team taking a product from first paying customers to a stable, multi-tenant platform with automated releases."],
    ["MVP development and product validation", "a small team building an MVP, then staying on to iterate based on user feedback rather than handing over and leaving."],
    ["Enterprise applications", "internal systems with role-based access, approval workflows and reporting, built alongside the IT team that will run them."],
    ["CRM and ERP systems", "custom modules, integrations and data migration delivered in stages so the business can keep operating."],
    ["Web application development", "customer portals and dashboards with a steady stream of new features."],
    ["Mobile applications", "regular app releases supported by the same team that maintains the API."],
    ["E-commerce platforms", "catalogue, checkout and order integrations, plus performance work before peak trading periods."],
    ["AI-powered business applications", "adding document processing, knowledge assistants or forecasting to an existing product."],
    ["API and third-party integrations", "connecting payment, accounting, logistics or partner systems, with monitoring and error handling."],
    ["Legacy application modernisation", "stabilising an old system, adding tests and moving it step by step to a maintainable architecture."],
    ["Ongoing product development and maintenance", "a long-term team that keeps a business-critical product secure, up to date and improving."],
  ],
};

export const PROCESS = {
  title: "How We Set Up and Run a Dedicated Team",
  intro:
    "Every engagement is planned around your situation; the steps below describe the usual journey. Timescales for starting depend on the roles required and are confirmed in the proposal.",
  steps: [
    { title: "Requirement discovery", text: "We learn about your business goals, the product and its stage, your existing systems and team, and any constraints such as deadlines, budgets or regulation. An NDA can be signed first if you ask." },
    { title: "Scope and team planning", text: "We recommend the roles, seniority and allocation the work needs, explain why and agree how the team will work with your people. You can meet the proposed team members before the engagement starts." },
    { title: "Technical alignment", text: "Together we agree the architecture direction, technology stack, coding standards, branching and release approach, definition of done and the access the team needs." },
    { title: "Onboarding and collaboration", text: "Accounts are created with least-privilege access, communication channels and meetings are set up, and the team learns your codebase, documentation and domain. On existing systems, a short technical review at this stage surfaces risks early." },
    { title: "Iterative development", text: "Work is planned in short iterations, usually two-week sprints, with reviews of working software so you can give feedback and change priorities." },
    { title: "Quality assurance", text: "Code reviews on every change, automated tests appropriate to the product, QA against acceptance criteria and security checks on dependencies and access." },
    { title: "Continuous improvement", text: "We regularly review priorities, delivery, technical health and team composition with you, and adjust the team as the product's needs change. If the engagement ends, it ends with a structured handover." },
  ],
  cta: {
    text: "The first step is a conversation about your product, with no obligation.",
    label: "Start the conversation",
  },
};

export const COLLAB = {
  title: "Collaboration, Priorities and Project Management",
  intro:
    "The most common worry about an external, remote software development team is losing control of the product. A dedicated team works the other way: you set direction, and the team takes responsibility for how the work gets done well.",
  decidesTitle: "Who decides what",
  decidesHeaders: ["Area", "Your organisation", "The dedicated team"],
  decides: [
    ["Product vision and priorities", "Decides, through a named product owner", "Advises on effort, risk and trade-offs"],
    ["Backlog and sprint goals", "Approves", "Prepares stories, estimates and proposes sprint plans"],
    ["Architecture", "Agrees major decisions (with your technical lead, if you have one)", "Proposes, documents and implements"],
    ["Code quality and reviews", "Can review or approve merges to your main branch", "Reviews every change and maintains standards"],
    ["Testing", "Carries out acceptance testing of key features", "Writes and runs automated and manual tests"],
    ["Releases", "Approves production releases", "Prepares, deploys and monitors releases"],
    ["Day-to-day coordination", "Attends agreed ceremonies", "Runs the team's day-to-day work and reporting"],
  ],
  decidesNote: "The exact split is agreed at the start and written into the engagement, so nothing depends on assumptions.",
  rhythmTitle: "The working rhythm",
  rhythm: [
    ["Communication channels and meetings", "a shared channel for quick questions, short daily check-ins within the team and regular calls with you for planning, progress reviews and retrospectives."],
    ["Task management and prioritisation", "one backlog, ideally in your existing tool, ordered by your product owner."],
    ["Sprint planning", "sprint goals agreed with you at the start of each iteration; lighter planning for maintenance-focused teams."],
    ["Code repositories and version control", "your repositories, or ours with full access for you, as agreed. Every change is tracked."],
    ["Documentation and knowledge sharing", "architecture notes, setup guides and decision records kept up to date, so knowledge does not sit only in people's heads."],
    ["Code review and quality standards", "pull requests reviewed before merging, with agreed conventions and automated checks."],
    ["Progress reporting", "reviews of working software plus a short written update on progress, risks and upcoming work."],
    ["Client feedback and approvals", "feedback captured in the backlog; sign-off on features and releases where you require it."],
    ["Coordination with internal teams", "shared stand-ups or regular syncs with your developers, IT, security or operations teams as needed."],
  ],
  // /hire renders id="working-together" on its collaboration section.
  more: "For how our developers work alongside in-house staff more generally, see [working alongside your existing team](/hire#working-together) on our hiring page.",
};

export const COMPARISON = {
  title: "Dedicated Team, Staff Augmentation, Fixed-Scope Project or Freelancers?",
  intro: "Each model works well in the right situation. The question is which fits your product, your in-house capability and how certain your scope is.",
  headers: ["", "Dedicated development team", "Staff augmentation", "Fixed-scope project", "Freelance developers"],
  rows: [
    ["Typical use", "Ongoing product development with evolving requirements", "Adding specific specialists to an existing internal team", "Clearly defined deliverables and scope", "Individual specialist tasks or limited requirements"],
    ["Team structure", "Cross-functional team with technical leadership", "Individuals join your team structure", "Delivery team organised by the supplier", "Independent individuals"],
    ["Who manages day-to-day work", "Shared: you set priorities, the team runs delivery", "You", "The supplier", "You"],
    ["Scope flexibility", "High", "High", "Low; changes go through a change process", "Varies by individual"],
    ["Client involvement", "Regular: priorities, progress reviews, approvals", "High: direction and supervision", "Concentrated in discovery and acceptance", "High"],
    ["Continuity and cover", "Team-based, with knowledge shared across members", "Depends on the individuals", "For the project duration", "Depends on one person's availability"],
    ["Commercial basis", "Usually time and materials", "Usually time and materials", "Fixed price or time and materials", "Hourly or daily rates, per individual"],
  ],
  summaryTitle: "In short",
  summary: [
    { term: "Dedicated team", tone: "purple", text: "Choose a dedicated team when you need several disciplines working together on a product that will keep changing." },
    { term: "Staff augmentation", tone: "teal", text: "Choose [staff augmentation](/hire/staff-augmentation) (or [hire dedicated developers](/hire) individually) when you already have a team and engineering leadership and need extra hands or a missing skill." },
    { term: "Fixed-scope project", tone: "sun", text: "Choose a fixed-scope project when you can describe the result clearly and want a supplier accountable for delivering it." },
    { term: "Freelancers", tone: "grey", text: "Use freelancers for contained tasks where you can manage and review the work yourself, and accept the dependency on one person." },
  ],
  outro:
    "Engagements can move between models. Many products start as a fixed-scope MVP and continue with a dedicated team, or start with one augmented developer and grow into a team. An outsourced software development team does not have to be all or nothing.",
  cta: { text: "Unsure which model fits?", label: "Talk it through with us" },
};

// VERIFY (pack 15.4): {{IP_TRANSFER_POINT}} in the terms and whether a DPA is offered as standard.
export const SECURITY = {
  title: "Security, Confidentiality and Intellectual Property in a Team Engagement",
  intro:
    "A dedicated team works inside your code, systems and sometimes your data for a long period, so access and ownership need to be clear from day one and reviewed as the team changes.",
  items: [
    { icon: "lock", title: "Confidentiality", text: "An NDA before you share confidential details, if you ask, and confidentiality obligations in our terms that apply to everyone working on your product." },
    { icon: "least", title: "Role-based, least-privilege access", text: "Each person has their own named account with only the access their role needs. Production access is limited and agreed explicitly." },
    { icon: "changes", title: "Access that follows team changes", text: "When someone joins, access is granted against their role; when someone leaves the team, their access is removed promptly." },
    { icon: "repo", title: "Repository and environment controls", text: "Protected main branches, reviewed merges and separate development, staging and production environments." },
    { icon: "key", title: "Secure development workflow", text: "Secrets kept in a secrets manager, dependency and vulnerability checks, and code review with security in mind." },
    { icon: "data", title: "Data handling and privacy", text: "Anonymised or synthetic test data where possible. Where personal data is processed, responsibilities under UK GDPR are agreed in writing for your engagement." },
    { icon: "test", title: "Code review and testing", text: "Every change reviewed, with automated tests protecting critical behaviour." },
    { icon: "handover", title: "Documentation and handover", text: "Documentation maintained throughout, and a structured handover of code, credentials and knowledge if the engagement ends." },
    { icon: "ip", title: "Intellectual property", text: "Ownership of work created specifically for you transfers to you as set out in your agreement; pre-existing tools and components we bring are licensed for your use. Open-source components remain under their own licences." },
    { icon: "cloud", title: "Working within your infrastructure", text: "The team can work in your cloud accounts, repositories and tools under your security policies, where you prefer that." },
  ],
  disclaimer: "This is a summary of our approach, not legal advice. Your contract governs ownership, confidentiality and permitted use.",
};

export const INDUSTRIES = {
  title: "Dedicated Development Teams by Industry",
  intro: "Every sector brings its own data, integrations and rules, so requirements are assessed for each engagement rather than assumed.",
  items: [
    { icon: "health", title: "Healthcare and health technology", text: "Patient-facing apps and administrative platforms that need careful data handling and integration with existing clinical or booking systems. See [healthcare software development](/industries/healthcare)." },
    { icon: "finance", title: "Financial services", text: "Customer portals, onboarding and internal tools, where audit trails, access control and change control shape how the team releases. See [finance software development](/industries/finance)." },
    { icon: "education", title: "Education and EdTech", text: "Learning platforms that evolve every term, with accessibility and safeguarding considered in design. See [EdTech software development](/industries/edtech)." },
    { icon: "cart", title: "E-commerce and retail", text: "Storefronts, order and stock integrations, and performance work ahead of seasonal peaks. See [e-commerce development](/industries/ecommerce)." },
    { icon: "home", title: "Real estate", text: "Property platforms, portals for agents and tenants, and document workflows. See [real estate software development](/industries/real-estate)." },
    { icon: "truck", title: "Logistics and transportation", text: "Tracking, dispatch and warehouse integrations where reliability and real-time data matter. See [logistics software development](/industries/logistics)." },
    { icon: "saas", title: "Enterprise SaaS", text: "Multi-tenant products with frequent releases, where a long-running team protects quality as the customer base grows. See [enterprise SaaS development](/industries/enterprise-saas)." },
    { icon: "briefcase", title: "Professional services", text: "Client portals, case or matter management and workflow automation for firms that rely on documents and deadlines." },
  ],
};

export const WHY = {
  title: "Why Build Your Team With ClickMasters?",
  items: [
    { icon: "business", title: "Planning starts with the business", text: "We look at your goals, users and constraints before recommending roles or technology." },
    { icon: "fit", title: "Team composition that fits", text: "A team proposed for your product, including part-time roles where full-time ones are not justified." },
    { icon: "stack", title: "Full-stack engineering capability", text: "Web, mobile, backend, cloud, data and AI skills, so the team can grow with the product." },
    { icon: "integrate", title: "Comfortable working with existing teams", text: "We follow your standards and tools, and help establish them where they do not yet exist." },
    { icon: "architecture", title: "Maintainable architecture", text: "Code, tests and documentation written for the people who will maintain the product next, including your own team." },
    { icon: "test", title: "Practical quality processes", text: "Code review, automated testing and release checks proportionate to the product's risk." },
    { icon: "flex", title: "Flexible engagement discussions", text: "Allocation and composition reviewed with you as the product changes." },
    { icon: "ai", title: "Software and AI under one roof", text: "When your product needs AI features, the same team can add them, supported by our [AI development services](/services/aiservices/ai-development)." },
  ],
  about: "Learn more [about ClickMasters](/about).",
};

/** 15 FAQs. The FAQPage JSON-LD is built from this same array, so text matches exactly. */
// VERIFY (pack 15.2–15.3): minimum commitment, notice periods, replacements, and working hours
// and location. FAQ 3 deliberately avoids "UK-based"; confirm before changing it.
export const FAQS = [
  { q: "What is a dedicated software development team?", a: ["It is a group of specialists, such as developers, QA and design or DevOps roles, assigned to your product for an ongoing period. You direct the priorities, and the team plans, builds, tests and releases the work, building up knowledge of your product over time."] },
  { q: "When should a business hire a dedicated development team?", a: ["When a product needs continuous development across several disciplines and requirements are likely to change, for example after launching an MVP, when scaling a SaaS platform or when modernising a business-critical system. For a small, clearly defined piece of work, a fixed-scope project is usually simpler."] },
  { q: "How do I hire a dedicated software development team in the UK?", a: ["Start with a conversation about your product, goals and current team. We then recommend roles and allocation, agree how the team will work with you, and set out scope, responsibilities and commercial terms in a written proposal. Collaboration with UK clients is remote, by video call and shared tools, and working hours and overlap are agreed up front."] },
  { q: "What roles can be included in a dedicated development team?", a: ["Depending on your product: a technical lead, frontend, backend, full-stack and mobile developers, AI or machine learning developers, cloud and DevOps engineers, database engineers, QA and test automation engineers, and UI/UX designers. Delivery or analysis roles can be added where the engagement needs them. Few teams need every role."] },
  { q: "What is the difference between a dedicated team and staff augmentation?", a: ["With staff augmentation, individual specialists join your team and you manage their work day to day. A dedicated team is a cross-functional unit with its own technical leadership and delivery routines; you set priorities, and the team organises how the work is done."] },
  { q: "How is a dedicated development team different from outsourcing a project?", a: ["Project outsourcing usually means a fixed scope and deliverables, with changes handled through a change process. A dedicated team gives you ongoing capacity whose priorities can change each sprint. Both are forms of outsourced software development; the difference is flexibility and how responsibility is shared."] },
  { q: "Can a dedicated team work with our in-house developers?", a: ["Yes. The team can share your repositories, conventions, code review and planning, with your developers and ours working on the same backlog. Responsibilities between the two groups are agreed at the start."] },
  { q: "Can I hire a dedicated team for SaaS development?", a: ["Yes. A SaaS team typically combines full-stack or backend developers, frontend, QA and DevOps support, and works on multi-tenancy, billing, onboarding, release automation and new features as the product grows."] },
  { q: "Can a dedicated team build AI-powered software?", a: ["Yes. A dedicated AI development team adds AI or ML developers to the engineering roles, for LLM features, retrieval over your documents, AI agents or predictive models, with evaluation and human review built in where outputs affect important decisions."] },
  { q: "How does communication work with a remote development team?", a: ["Through agreed channels for quick questions, regular video calls for planning, progress reviews and retrospectives, a shared backlog and written progress updates. If you hire a remote development team through us, response expectations and overlapping hours are agreed before work starts."] },
  { q: "Who manages tasks and development priorities?", a: ["You decide product priorities through a named product owner. The team turns them into planned work, estimates effort, raises risks and runs day-to-day delivery. The full split of responsibilities is written into the engagement."] },
  { q: "How do you maintain software quality?", a: ["Through code review on every change, automated tests suited to the product, QA against acceptance criteria, agreed coding standards, dependency and security checks, and documentation kept up to date. Quality is reviewed with you regularly, not only at release time."] },
  { q: "How are confidentiality and intellectual property handled?", a: ["We sign a reasonable NDA on request, everyone on your team is bound by confidentiality obligations, and access is role-based and removed when people leave the team. Ownership of work created for you transfers as set out in your agreement, with pre-existing components licensed for your use."] },
  { q: "Can the team composition change as our project evolves?", a: ["Yes. Teams often change as products move from build to growth to maintenance, for example adding a QA engineer before a major release or reducing DevOps time once pipelines are stable. Changes, and any notice periods, are agreed under your engagement terms."] },
  { q: "What should I prepare before hiring a dedicated development team?", a: ["A short description of the product and its stage, your goals for the next six to twelve months, existing technology and documentation, your in-house team and who will be product owner, any security or compliance requirements, your preferred start date and expected duration."] },
];

export const FINAL_CTA = {
  title: "Tell Us About",
  titleAccent: "the Team You Need",
  body: {
    text: "Tell us about your product and we will suggest a team shape and engagement approach. It helps to include the points listed here. Our contact form opens your email app with your details filled in, ready to send.",
  },
  bring: [
    "What you are building or improving, and its current stage",
    "Your existing technology and any in-house team",
    "The skills you think are missing",
    "Who will act as product owner",
    "Your preferred start date and how long you expect to need the team",
    "Any security, data or regulatory requirements",
  ],
};

/** Service node for the JSON-LD graph (hire-dedicated-team-schema.json). No prices, ratings, team sizes or availability. */
export const SCHEMA_SERVICE = {
  name: "Dedicated Software Development Team",
  serviceType: ["Dedicated software development team"],
  description:
    "A cross-functional software development team, with roles agreed per engagement, working on a client product on an ongoing basis.",
  catalogName: "Dedicated development team types",
  catalog: TEAM_TYPES.items.map((t) => t.title),
};
