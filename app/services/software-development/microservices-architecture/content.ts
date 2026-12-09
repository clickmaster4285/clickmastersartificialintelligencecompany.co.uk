/*
 * /services/software-development/microservices-architecture: Microservices Architecture Services.
 * Content from the "Microservices Architecture Services" SEO content pack (30 Nov 2026).
 * Edit copy here; page.jsx only renders it.
 *
 * The pack was written for /software-development/microservices-architecture on
 * clickmasterssoftware-developmentcompany.co.uk. On this site, service pages live
 * under /services/, so the page sits at /services/software-development/microservices-architecture and
 * its JSON-LD uses this site's own Organization, domain and contact details.
 *
 * Inline links use [anchor](/path) and render through <RichText>; **bold** is supported.
 * VERIFY comments mark claims that need owner confirmation before they are shown.
 */

export const PATH = "/services/software-development/microservices-architecture";

export const SEO = {
  // Rendered as "Microservices Architecture Services UK | ClickMasters" (53 chars).
  title: "Microservices Architecture Services UK",
  description:
    "ClickMasters provides microservices architecture services for UK businesses. Design, integrate and modernise software with scalable, independent services.",
  ogTitle: "Microservices Architecture Services UK | ClickMasters",
  ogDescription:
    "Architecture design, monolith migration, APIs, event-driven integration, containers and monitoring, planned around your application and team.",
};

export const HERO = {
  eyebrow: "Microservices Architecture UK",
  title: "Microservices Architecture Services",
  titleAccent: "Designed Around Your Business",
  lead:
    "Build software systems that are easier to manage, update and scale with microservices architecture designed around your business needs.",
  audience:
    "As your application grows, tightly connected components can make development and maintenance harder. A small change may affect other parts of the system, releases can become slower, and scaling one busy feature may require additional resources across the whole application.",
  // Process facts from the pack, not performance claims.
  stats: [
    { label: "Starting point", value: "Architecture assessment" },
    { label: "Migration", value: "Phased, not big-bang" },
    { label: "Delivery", value: "Containers and CI/CD" },
    { label: "After launch", value: "Monitoring built in" },
  ],
  figureAlt:
    "Microservices architecture diagram: web and mobile clients call an API gateway, which routes requests to independent order, payment, inventory and notification services, each with its own data store, connected by an event bus",
};

/** Hero diagram: clients → API gateway → independent services (own data) ↔ event bus. */
export const HERO_FLOW = {
  clients: ["Web app", "Mobile app", "Partner API"],
  gateway: "API gateway",
  gatewayItems: ["Authentication", "Routing", "Rate limiting"],
  services: ["Orders", "Payments", "Inventory", "Notifications"],
  bus: "Event bus (e.g. Kafka or RabbitMQ)",
};

/* VERIFY: the pack's stats bar ("10+ Years Experience | 200+ Projects Delivered |
 * 50+ Clients Served | 12+ Industries Served") is not shown. CONTENT-CLAIMS-REPORT.md
 * removed unverified figures from this site. Set SHOW_STATS to true once confirmed. */
export const SHOW_STATS = false;
export const STATS = [
  { value: "10+", label: "Years Experience" },
  { value: "200+", label: "Projects Delivered" },
  { value: "50+", label: "Clients Served" },
  { value: "12+", label: "Industries Served" },
];

export const INTRO = {
  title: "Smaller, Independent Services Where They Make Sense",
  paragraphs: [
    "Microservices architecture helps address these challenges by dividing an application into smaller, independent services. Each service handles a specific business function and can be developed, deployed and scaled separately where appropriate.",
    "ClickMasters provides microservices architecture services for businesses looking to modernise existing applications or build new software platforms. We assess your requirements, define suitable service boundaries and plan how the different parts of your application will work together.",
  ],
  honest:
    "Microservices are not the right choice for every project. We focus on finding an architecture that fits your application, team and long-term business goals.",
  capabilitiesTitle: "Our microservices capabilities include:",
  capabilities: [
    "Independent service design and deployment",
    "Scalable application architecture",
    "Event-driven communication",
    "Containerisation and cloud deployment",
    "Gradual monolith migration",
    "Monitoring and observability",
  ],
};

export const ABOUT = {
  title: "About Our Microservices Architecture Services",
  paragraphs: [
    "At ClickMasters, we build software around business requirements rather than forcing every application into the same technical approach.",
    "Our microservices architecture work starts with understanding your existing systems, business processes and future plans. We look at how your application is structured, where its current limitations are and whether independent services would provide a real advantage.",
    "We then plan the architecture around clear business functions, reliable communication, data ownership and suitable infrastructure.",
  ],
  paths: [
    { icon: "migrate", title: "For an existing application", text: "The process may involve separating selected components gradually instead of replacing the whole system." },
    { icon: "build", title: "For a new platform", text: "It means planning how services will communicate, manage data and handle failures from the start." },
  ],
  outro: "We aim to help you build software that your business can develop and maintain as its needs change.",
};

export const SERVICES = {
  title: "Our Microservices Architecture Services",
  intro:
    "We provide architecture design, application migration, API development, integration and supporting engineering services. Each part of the solution is planned around your application's requirements.",
  items: [
    {
      id: "architecture-design",
      icon: "design",
      title: "Microservices Architecture Design",
      intro: "We design independent services around the business functions and workflows within your application. Each service needs a clear responsibility and a well-defined way to communicate with other services.",
      listLabel: "Our design work can include:",
      list: [
        "Defining service boundaries and responsibilities",
        "Planning API contracts and service communication",
        "Deciding how each service manages its data",
        "Designing authentication and access controls",
        "Planning deployment and infrastructure requirements",
        "Defining monitoring and maintenance needs",
      ],
      outro: "The goal is to create meaningful separation between services without making the application more complicated than necessary.",
    },
    {
      id: "monolith-migration",
      icon: "migrate",
      title: "Monolith-to-Microservices Migration",
      intro: "A monolithic application can become difficult to maintain when its components depend heavily on one another. Changes may take longer, releases may require wider testing, and different parts of the system may have conflicting requirements. We assess your existing application and identify which components could benefit from independent services.",
      listLabel: "Migration can include:",
      list: [
        "Reviewing existing code, databases and dependencies",
        "Identifying suitable functions for separation",
        "Planning a phased migration strategy",
        "Extracting selected services from the existing application",
        "Connecting old and new components",
        "Testing each stage before moving further functionality",
      ],
      outro: "Where appropriate, we can use the **Strangler Fig pattern**. This approach replaces parts of an existing application gradually while the rest of the system continues to operate.",
    },
    {
      id: "api-development",
      icon: "api",
      title: "Microservices API Development",
      // The pack links "API Development & Integration Services"; that page does not exist on this site yet.
      intro: "APIs allow individual services and external applications to exchange information. They define how software components request data, share functionality and respond to each other. Our API development and integration services support the communication needs of microservices-based applications.",
      listLabel: "This service can include:",
      list: [
        "REST API development",
        "GraphQL APIs where suitable",
        "API gateway design",
        "Service-to-service communication",
        "API authentication and access control",
        "API versioning and documentation",
        "Third-party application connections",
      ],
    },
    {
      id: "integration",
      icon: "integration",
      title: "Microservices Integration",
      intro: "Independent services still need to work together as one application. Poorly planned connections can create delays, data errors and unwanted dependencies.",
      listLabel: "We plan integration around:",
      list: [
        "APIs and service contracts",
        "Messaging and event-based communication",
        "Authentication and authorisation",
        "Service discovery",
        "Data exchange and synchronisation",
        "Error handling and retry policies",
        "Reliable communication between services",
      ],
      outro: "This helps keep service connections clear and makes the wider application easier to manage.",
    },
    {
      id: "event-driven",
      icon: "events",
      title: "Event-Driven Architecture",
      intro: "Some applications need services to respond to events rather than wait for direct requests from other services. For example, when a customer places an order, the system may need to update inventory, start payment processing and send a notification.",
      listLabel: "Event-driven architecture can support workflows such as:",
      list: [
        "Order processing",
        "Inventory updates",
        "Customer notifications",
        "Payment events",
        "Data synchronisation",
        "Background processing",
      ],
      outro: "Depending on the requirements, messaging tools such as Apache Kafka or RabbitMQ may be suitable.",
    },
    {
      id: "containerisation",
      icon: "container",
      title: "Containerisation and Deployment",
      intro: "Containers package an application service with the components it needs to run. This helps keep its environment consistent across development, testing and production. Our [Cloud & DevOps Services](/services/enterprise-cloud/cloud-devops) can support the infrastructure and deployment requirements of microservices applications.",
      listLabel: "This process may include:",
      list: [
        "Docker containerisation",
        "Kubernetes orchestration where appropriate",
        "Cloud infrastructure planning",
        "CI/CD pipelines for repeatable testing and deployment",
        "Infrastructure automation",
        "Deployment configuration and release management",
      ],
    },
    {
      id: "observability",
      icon: "monitor",
      title: "Monitoring and Observability",
      intro: "When an application contains multiple services, finding the cause of a problem can be harder. A request may pass through several components before it reaches its destination. Monitoring and observability help teams understand what is happening across the system.",
      listLabel: "Depending on the application, this can include:",
      list: [
        "Application logging",
        "Performance metrics",
        "Distributed tracing",
        "Service health checks",
        "Alerts and error tracking",
        "Infrastructure monitoring",
      ],
      outro: "These tools help identify issues, understand service behaviour and support reliable application operation.",
    },
  ],
};

export const WHY = {
  title: "Why Choose ClickMasters for Microservices Architecture?",
  intro:
    "Microservices require more than splitting an application into smaller services. Each service needs to communicate reliably, manage its data and work as part of the wider system. Our approach focuses on the decisions that make a practical difference to your software.",
  items: [
    { icon: "honest", title: "Honest Architecture Advice", text: "Microservices are not automatically better than monolithic applications. We assess your requirements before recommending an approach, helping you avoid unnecessary technical complexity." },
    { icon: "boundary", title: "Service Boundaries That Make Sense", text: "Each service should have a clear business purpose. We focus on separating functions where independent development, deployment or scaling offers a real benefit." },
    { icon: "migrate", title: "Gradual Modernisation", text: "You do not always need to replace an entire application. A phased migration can help you modernise selected components while keeping suitable parts of your existing system in place." },
    { icon: "integration", title: "Reliable Integration", text: "Services need to exchange information correctly. We consider APIs, messaging, authentication, data ownership and error handling as part of the architecture." },
    { icon: "maintain", title: "Long-Term Maintainability", text: "An architecture should remain understandable after launch. Clear service responsibilities, documentation, testing and monitoring help support future changes." },
    { icon: "stack", title: "Technology Based on Requirements", text: "We consider your existing systems, development needs and infrastructure before selecting technologies. The aim is to use tools that suit the application rather than introduce technology without a clear reason." },
  ],
};

export const PROCESS = {
  title: "Our Microservices Architecture Development Process",
  intro: "We follow a structured process to understand your requirements, design the architecture and develop a solution that supports your business.",
  steps: [
    { title: "Architecture Assessment", text: "We review your existing application, business requirements, technical challenges and expected growth.", why: "This helps us understand whether microservices are suitable and where changes may be needed." },
    { title: "Service Boundary Definition", text: "We identify the main business functions within your application and decide which ones may benefit from operating independently.", why: "We also consider how services will manage their data and communicate with one another." },
    { title: "Architecture and Integration Design", text: "We plan the service structure, APIs, communication methods, databases and security requirements.", why: "You get a clearer view of how the proposed system will work before development begins." },
    { title: "Infrastructure Planning", text: "We plan where services will run and how they will be deployed, monitored and scaled.", why: "This may include containers, cloud infrastructure and automated deployment processes where appropriate." },
    { title: "Development and Migration", text: "We build new services or gradually separate suitable functions from your existing application.", why: "Development follows the agreed design, with components integrated as the work progresses." },
    { title: "Testing", text: "We test individual services and the connections between them.", why: "This can include functional, integration, performance and security testing to check how the wider application behaves." },
    { title: "Deployment and Monitoring", text: "We prepare the application for deployment and set up suitable monitoring.", why: "The handover can include relevant technical documentation and information to help your team understand and maintain the system." },
  ],
};

// VERIFY: confirm the technology list is current (Java, .NET, PHP and SQL Server are new to this site).
export const TECH = {
  title: "Technology Stack for Microservices Development",
  intro:
    "The right technology stack depends on your application, existing systems, performance needs and infrastructure. Our current technology capabilities include tools and platforms across the following areas.",
  groups: [
    { title: "Back-end development", items: ["Node.js", "Python", "Java", ".NET", "PHP", "Go"] },
    { title: "APIs and communication", items: ["REST", "GraphQL", "Service-to-service", "Messaging and events"] },
    { title: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "SQL Server"] },
    { title: "Containers and orchestration", items: ["Docker", "Kubernetes"] },
    { title: "Cloud and DevOps", items: ["AWS", "Microsoft Azure", "Google Cloud", "Terraform", "CI/CD pipelines", "Infrastructure automation"] },
  ],
  note: "Technology selection is based on the application's requirements. Not every project needs every tool or platform, and Kubernetes is used where appropriate.",
};

/* VERIFY: the pack's four case studies (Open Banking platform for a UK SME lender,
 * MES for a UK aerospace manufacturer, offshore wind monitoring platform, membership
 * platform for a UK professional institution) are not shown. None of them exists on
 * this site, their "Read the case study" pages are missing, and CONTENT-CLAIMS-REPORT.md
 * requires written client approval for client claims. Set SHOW_CASE_STUDIES to true
 * once confirmed, and add hrefs when the case study pages exist. */
export const SHOW_CASE_STUDIES = false;
export const CASE_STUDIES = {
  title: "Microservices Architecture Case Studies",
  intro:
    "Our software projects involve different business requirements, integrations and technical challenges. The following examples show how we approach complex software systems and connect different parts of an application.",
  note: "These projects are examples of our wider software engineering work, not claims that every solution uses microservices architecture.",
  items: [
    { title: "Open Banking Cash Management Platform", client: "UK SME Lender", text: "We developed an Open Banking AISP platform for a UK SME lender. The solution connected banking data with cash flow analysis and lending workflows. The project involved API integration, data processing and secure handling of financial information." },
    { title: "Manufacturing Execution System", client: "UK Aerospace Component Manufacturer", text: "We developed a digital manufacturing execution system to replace paper-based production records. The platform connected production workflows with SAP Business One and supported material traceability. The project involved system integration, operational data and controlled access to production information." },
    { title: "CleanTech Renewable Energy Monitoring Platform", client: "UK Offshore Wind Operator", text: "We developed a monitoring platform that brought together turbine data, maintenance records and environmental reporting. The solution involved data integration, monitoring workflows and predictive maintenance features." },
    { title: "Digital Membership Platform", client: "UK Professional Institution", text: "We developed a digital membership platform with member accounts, subscription management, examination booking and a public professional register. The solution connected several business functions through a central digital platform." },
  ],
};

export const FAQS = [
  { q: "What are microservices architecture services?", a: ["Microservices architecture services help businesses design, develop or modernise applications made up of smaller, independent services. This can include architecture planning, service design, API development, integration, migration, deployment and monitoring."] },
  { q: "What is microservices architecture?", a: ["Microservices architecture is a way of building software as a group of smaller services. Each service handles a specific business function and communicates with other services through APIs or messaging systems."] },
  { q: "What are the benefits of microservices architecture?", a: ["The main benefits can include independent development and deployment, scaling individual services when needed, clearer separation of business functions, more flexibility when updating applications and better alignment between services and business responsibilities.", "These benefits depend on good design and reliable operations."] },
  { q: "Are microservices better than a monolithic application?", a: ["Not always. A monolithic application can be simpler and more cost-effective for smaller products or applications with straightforward requirements.", "Microservices may be more suitable when different parts of a system need independent development, deployment or scaling.", "A modular monolith can also provide clear internal structure without the extra operational work of separate services."] },
  { q: "Can you migrate an existing monolith to microservices?", a: ["Yes. An existing monolithic application can be assessed to identify components that may benefit from independent services.", "Migration can take place in stages. This allows suitable parts of the system to be separated without replacing the entire application at once."] },
  { q: "Do microservices require APIs?", a: ["Microservices need defined ways to communicate, but not every connection has to use a REST API.", "Services may communicate through REST, gRPC or asynchronous messaging, depending on the application. Event-based communication can be useful when services need to respond to changes without waiting for direct requests."] },
  { q: "Can microservices share a database?", a: ["They can, but sharing a database between services can create dependencies and make independent changes harder.", "A common approach is for each service to own its data and provide controlled access through APIs or events. The right design depends on data consistency, business rules and existing systems."] },
  { q: "Do you provide DevOps support for microservices?", a: ["Our microservices work can include containerisation, cloud infrastructure planning, CI/CD pipelines, deployment automation and monitoring.", "The exact scope depends on the application and the infrastructure requirements."] },
  { q: "How much do microservices architecture services cost?", a: ["The cost depends on the project scope, application size, number of services, integrations, infrastructure and security requirements.", "A new application and a migration from an existing monolith can require very different levels of work. An assessment is needed before providing a reliable estimate."] },
  { q: "How long does it take to build or migrate a microservices application?", a: ["There is no single timeline for every project. The work depends on the number of services, application complexity, existing dependencies, data migration and testing requirements.", "A phased approach can help deliver changes in manageable stages."] },
  { q: "Are microservices suitable for ecommerce applications?", a: ["They can be useful for ecommerce platforms with separate requirements for areas such as product catalogues, orders, payments, inventory and customer accounts.", "However, a smaller ecommerce application may work better as a modular monolith. The right choice depends on its size, traffic, integrations and development needs."] },
  { q: "How do you secure a microservices application?", a: ["Security needs to be considered across the full application. This can include service authentication, authorisation, encrypted communication, access controls, secrets management and secure API design.", "Where personal data is involved, the application should also consider applicable UK GDPR and Data Protection Act 2018 requirements."] },
];

export const FINAL_CTA = {
  title: "Build a More Flexible",
  titleAccent: "Software Architecture",
  body: {
    text: "If your application is becoming difficult to maintain, integrate or scale, the right architecture can help you prepare for future development. ClickMasters can help you assess your requirements, plan suitable service boundaries and explore the right approach to microservices architecture. Whether you are building a new platform or modernising an existing application, let's discuss what your software needs.",
  },
  bring: ["How your application is built today", "Where it is hard to change or scale", "The systems it must connect to"],
};

export const SCHEMA_SERVICE = {
  name: "Microservices Architecture Services",
  serviceType: [
    "Microservices Architecture Design",
    "Monolith-to-Microservices Migration",
    "Microservices API Development",
    "Microservices Integration",
    "Event-Driven Architecture",
    "Containerisation and Deployment",
    "Monitoring and Observability",
  ],
  description:
    "Microservices architecture services for businesses looking to design, develop, integrate or modernise applications using independent software services. Services include architecture design, migration planning, API development, integration, event-driven communication, containerisation, deployment and monitoring.",
  catalogName: "Microservices architecture services",
  catalog: [
    "Microservices architecture design",
    "Monolith-to-microservices migration",
    "Microservices API development",
    "Microservices integration",
    "Event-driven architecture",
    "Containerisation and deployment",
    "Monitoring and observability",
  ],
  relatedServicePath: "/services/enterprise-cloud/cloud-devops",
};

/** Social sharing image (opengraph-image.tsx). */
type OgTone = "plain" | "purple" | "teal" | "sun";
export const OG: { title: string; accent: string; rows: [string, OgTone][][] } = {
  title: "Microservices Architecture",
  accent: "Independent services, planned around your business",
  rows: [
    [["Web", "plain"], ["Mobile", "plain"], ["Partner API", "plain"]],
    [["API gateway", "purple"]],
    [["Orders", "teal"], ["Payments", "teal"], ["Inventory", "teal"]],
    [["Event bus · Kafka · RabbitMQ", "sun"]],
  ],
};
