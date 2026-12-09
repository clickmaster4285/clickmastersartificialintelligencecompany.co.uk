/*
 * /technologies/aws-cloud: AWS Cloud Development Services.
 * Content from the "ClickMasters AWS Cloud Technology Page: SEO Content Pack" (1 Dec 2026).
 * Edit copy here; page.jsx only renders it.
 *
 * Boundary with /services/enterprise-cloud/cloud-devops and /services/enterprise-cloud: this page
 * targets AWS-named queries only and explains how systems are built on AWS in
 * particular. Platform-neutral DevOps, Kubernetes and Terraform intent is handed
 * to /services/enterprise-cloud/cloud-devops. Avoid "cloud application development UK",
 * "DevOps services UK" and "enterprise cloud services" as targets here.
 * Exactly four contextual links (Web Application Development, Database Design
 * and Development, Cloud and DevOps Services, Custom Software Development).
 *
 * Inline links use [anchor](/path); **bold** and *italic* are supported in body
 * copy and lists (not in table cells or FAQs, which are also used verbatim in JSON-LD).
 * VERIFY comments mark claims that need owner confirmation (pack section 12).
 */

export const PATH = "/technologies/aws-cloud";

export const SEO = {
  // Rendered as "AWS Cloud Development & Migration Services UK | ClickMasters" (60 chars).
  title: "AWS Cloud Development & Migration Services UK",
  description:
    "AWS cloud development services for UK businesses: architecture, migration, serverless, DevOps, security and cost optimisation, sized to your workload.",
  ogTitle: "AWS Cloud Development Services UK | ClickMasters",
  ogDescription:
    "Secure, scalable AWS architecture, migration and serverless development for UK businesses, with infrastructure as code and costs kept under control.",
};

export const HERO = {
  eyebrow: "AWS Cloud Development Company UK",
  title: "AWS Cloud Development Services for",
  titleAccent: "Secure, Scalable and Reliable Business Applications",
  lead:
    "We design, build, migrate and run applications on Amazon Web Services for UK businesses, from a first production environment for a start-up to the modernisation of systems an organisation depends on every day.",
  audience:
    "Every architecture is chosen for your workload, your team and your budget, not for the length of the AWS service catalogue.",
  // Verified facts only (pack: hero trust row).
  stats: [
    { label: "Architecture", value: "Sized to your workload" },
    { label: "Infrastructure", value: "Defined as code" },
    { label: "Delivery", value: "Two-week sprints, weekly demos" },
    { label: "Engagement", value: "Fixed-price or time-and-materials" },
  ],
  figureAlt:
    "AWS cloud development: a resilient application architecture spread across Availability Zones in the London Region, with Route 53 and CloudFront in front of a load balancer, application containers in private subnets and a Multi-AZ database",
};

/** Hero diagram: edge → load balancer → two Availability Zones → managed data tier. */
export const HERO_FLOW = {
  edge: ["Route 53", "CloudFront + WAF", "S3 static assets"],
  region: "Europe (London) Region · VPC",
  alb: "Application Load Balancer",
  zones: ["Availability Zone A", "Availability Zone B"],
  app: "App containers (private subnet)",
  db: ["Primary database", "Standby database"],
  footer: "IAM roles · CloudWatch · infrastructure as code",
};

/*
 * Long-form sections. Each block renders as an H3 (when `h3` is set) followed by,
 * in order: paragraphs, list, table, after, callout.
 * Lists: "**Lead:** text" renders the lead in bold.
 * Tables: { headers: string[], rows: string[][], minWidth? } (first cell is the row header).
 */

export const INTRO = {
  id: "aws-explained",
  eyebrow: "The platform",
  title: "AWS Cloud Solutions, Explained for Business and Technical Teams",
  intro:
    "Amazon Web Services (AWS) is a cloud platform: a large collection of on-demand services for computing, storage, databases, networking, security, analytics and AI, all billed by usage and controlled through software. It is not a single product or a development framework. Building on AWS means choosing a small number of those services, configuring them correctly and connecting them into a system that does what your business needs.",
  blocks: [
    {
      h3: "How AWS cloud infrastructure works",
      paragraphs: [
        "AWS runs its infrastructure in **Regions**, which are separate geographic areas. Each Region contains several **Availability Zones**: one or more physically separate data centres with independent power, cooling and networking, connected by low-latency links. UK organisations most often use the **Europe (London) Region**. Spreading an application across Availability Zones means the failure of one facility does not have to take the service down.",
        "Within a Region you can create resources in minutes and remove them when they are no longer needed. Capacity becomes a design decision, not a purchase order. That elasticity is AWS's main advantage, and also the reason costs need active management.",
      ],
    },
    {
      h3: "From virtual servers to fully managed services",
      paragraphs: [
        "AWS services sit on a spectrum. At one end, **virtual servers** (Amazon EC2) give you full control and full responsibility for the operating system. In the middle, **containers** and **managed platforms** remove most server management. At the other end, **managed and serverless services** such as Amazon RDS, DynamoDB and AWS Lambda leave AWS to operate the underlying infrastructure while you focus on the application. Moving along the spectrum trades control for less operational work, and the right point is different for each part of a system.",
      ],
    },
    {
      h3: "The shared responsibility model",
      paragraphs: [
        "AWS is responsible for security **of** the cloud: the physical data centres, hardware, network and the software that runs its services. You are responsible for security **in** the cloud: who has access, how networks and services are configured, how data is encrypted and backed up, and the security of your application code. The split shifts with the service. For an EC2 server you patch the operating system. For Lambda or DynamoDB, AWS does. Hosting on AWS does not by itself make an application secure or compliant.",
      ],
    },
    {
      h3: "Why architecture decisions matter",
      paragraphs: [
        "The same application can be cheap, fast and resilient on AWS, or expensive, fragile and hard to change. The difference is design: network layout, the choice of compute and database, how failures are handled, and how changes are released. We use the six pillars of the **AWS Well-Architected Framework** (operational excellence, security, reliability, performance efficiency, cost optimisation and sustainability) as a checklist for those decisions throughout this page and every project.",
      ],
    },
  ],
};

export const WHY_AWS = {
  title: "Why Businesses Choose AWS Cloud",
  items: [
    { icon: "managed", title: "Breadth of managed services", text: "Databases, queues, search, AI models, analytics and identity are available as managed services, so teams build less undifferentiated infrastructure." },
    { icon: "scale", title: "Elastic capacity", text: "Resources scale up for a product launch or seasonal peak and back down afterwards, so you are not paying all year for the busiest week." },
    { icon: "resilience", title: "Resilience by design", text: "Multiple Availability Zones in the London Region make it practical to design out single points of failure." },
    { icon: "location", title: "UK data location", text: "Data can be kept in the London Region where UK GDPR or customer contracts call for it." },
    { icon: "security", title: "Security tooling", text: "Identity, encryption, audit logging and threat detection are built into the platform, although they still need to be configured and monitored." },
    { icon: "ecosystem", title: "A large ecosystem", text: "Widely used by software teams, with extensive documentation, tooling and third-party integrations, which makes hiring and handover easier." },
    { icon: "cost", title: "Pay for usage", text: "No upfront hardware investment, with commitment-based discounts available once usage is steady." },
  ],
  notFit:
    "**When AWS may not be the right choice.** A brochure website, a small internal tool with steady traffic, or a business with no one to own a cloud account may be better served by managed hosting or a simple virtual private server with predictable pricing. Organisations built around Microsoft 365, Entra ID and .NET may find Azure fits more naturally. We will tell you if AWS is more platform than you need.",
};

export const CAPABILITIES = {
  title: "Our AWS Cloud Development Capabilities",
  intro: "Eleven areas of AWS work, from the first architecture diagram to running the environment after launch.",
  headers: ["Capability", "What it involves"],
  rows: [
    ["AWS cloud architecture and infrastructure design", "Account structure, networking, identity, compute, data, backup and monitoring, documented and defined as code"],
    ["Cloud-native application development", "New applications and APIs built on managed AWS services from the start"],
    ["AWS serverless development", "Event-driven systems using Lambda, API Gateway, SQS, SNS, EventBridge and DynamoDB"],
    ["AWS database and storage solutions", "RDS, Aurora, DynamoDB, ElastiCache and S3, with backups and recovery designed in"],
    ["AWS cloud migration and modernisation", "Assessment, migration planning, rehosting, replatforming and refactoring of existing systems"],
    ["AWS hosting and deployment", "EC2, containers on ECS or EKS, Elastic Beanstalk, and static and edge hosting with S3 and CloudFront"],
    ["AWS DevOps and CI/CD", "Automated pipelines, infrastructure as code, containers and safe release strategies"],
    ["AWS cloud security and governance", "Least-privilege IAM, network isolation, encryption, audit logging and threat detection"],
    ["AWS monitoring and reliability", "CloudWatch metrics, logs, alarms, tracing, health checks and disaster recovery"],
    ["AWS cloud cost optimisation", "Cost visibility, rightsizing, storage lifecycle, commitment planning and regular reviews"],
    ["AWS cloud infrastructure management", "Patching, upgrades, incident response and continuous improvement after launch"],
  ],
  cta: {
    text: "Not sure which AWS services you need? We will review your requirements and recommend a right-sized architecture.",
    label: "Talk to an AWS engineer",
  },
};

export const ARCHITECTURE = {
  id: "architecture",
  eyebrow: "Building blocks",
  title: "AWS Cloud Architecture and Infrastructure",
  intro:
    "A well-designed AWS environment is a small number of services, each with a clear job. These are the building blocks we use most often, and how they fit together.",
  blocks: [
    {
      h3: "The core building blocks",
      table: {
        headers: ["Service", "What it does", "Why it matters to your business"],
        minWidth: "min-w-[900px]",
        rows: [
          ["Amazon VPC", "Your private, isolated network in AWS, divided into public and private subnets across Availability Zones", "Databases and internal services are never exposed directly to the internet"],
          ["AWS IAM", "Controls who and what can access each resource, using roles and fine-grained policies", "Access is limited to what each person and service needs, and every action is attributable"],
          ["Amazon EC2", "Virtual servers in a wide range of sizes and processor types, including AWS Graviton", "Full control for workloads that need a specific operating system, long-running processes or specialised software"],
          ["Elastic Load Balancing", "Distributes traffic across healthy servers or containers. Application Load Balancers route HTTP/HTTPS requests; Network Load Balancers handle high-throughput TCP/UDP traffic", "Unhealthy instances are taken out of service automatically, and capacity can change without downtime"],
          ["AWS Auto Scaling", "Adds or removes capacity based on demand, schedules or metrics such as CPU or request count", "You pay for capacity when it is needed, and the application keeps up with spikes"],
          ["Amazon Route 53", "Managed DNS with health checks and routing policies such as failover, weighted and latency-based", "Reliable domain resolution and controlled traffic shifting during releases or failover"],
          ["Amazon CloudFront", "A content delivery network that caches content at edge locations and terminates TLS close to users", "Faster pages, lower load on your servers, and a layer where AWS WAF rules can filter traffic"],
          ["Amazon S3", "Highly durable object storage for files, images, backups, logs and static websites", "Cheap, scalable storage, with public access blocked by default and lifecycle rules to control cost"],
          ["AWS CloudFormation", "AWS's native infrastructure-as-code service; the AWS CDK lets teams define it in TypeScript or Python", "Environments can be recreated, reviewed and versioned like application code"],
          ["AWS Systems Manager", "Patching, secure shell-free server access (Session Manager), run commands, and configuration parameters", "Servers are kept up to date and administered without opening SSH ports to the internet"],
        ],
      },
    },
    {
      h3: "How the pieces fit together",
      paragraphs: [
        "A typical web application on AWS looks like this. **Route 53** resolves your domain to **CloudFront**, which serves static assets from **S3** and forwards dynamic requests to an **Application Load Balancer** in public subnets. The load balancer passes traffic to application servers or containers running in **private subnets** across at least two Availability Zones, grown and shrunk by **Auto Scaling**. The application reads and writes a managed database in isolated subnets, reached only from the application tier through **security groups**. **IAM roles** give each component only the permissions it needs, **Systems Manager** handles patching and access, and the whole environment is defined as code so staging and production match.",
        "This pattern is a starting point, not a template. A start-up's first release may run on a single small container service with a managed database, while a regulated platform may need separate AWS accounts per environment, centralised logging and stricter network controls. Using **AWS Organizations** with separate accounts for production and non-production is one of the simplest and most effective security and cost-control decisions you can make early.",
      ],
    },
    {
      h3: "Infrastructure as code",
      // VERIFY (pack 12.3): confirm the team uses CloudFormation / AWS CDK as well as Terraform;
      // otherwise trim the second sentence to "can work with".
      paragraphs: [
        "We define AWS infrastructure in code rather than by clicking through the console. Our default is **Terraform**, which works the same way across AWS, Azure and Google Cloud. Where an AWS-native tool suits better, for example a team already standardised on it, we use **AWS CloudFormation** or the **AWS CDK**. Either way, every change is reviewed, tested and applied through a pipeline, and the code becomes living documentation of your environment.",
      ],
    },
  ],
};

export const APPLICATIONS = {
  id: "applications",
  eyebrow: "What runs on it",
  title: "Cloud-Native Application Development on AWS",
  intro:
    "AWS supports most kinds of business software. The question is not *whether* it can host your application but *which deployment model* fits it.",
  blocks: [
    {
      h3: "What we build and run on AWS",
      // VERIFY (pack 12.6): Bedrock is presented as an option, not as delivered experience.
      list: [
        "**Custom web applications and customer portals:** containerised or EC2-hosted application tiers behind a load balancer, with static front ends delivered through CloudFront.",
        "**SaaS platforms:** multi-tenant architectures with tenant isolation designed at the data, identity and network layers, per-tenant usage metrics and environments that can be reproduced for larger customers.",
        "**Enterprise and business management applications:** private networking, single sign-on, audit logging and integrations with ERP, CRM, finance and HR systems.",
        "**Backend APIs and mobile application backends:** APIs on containers or Lambda, authentication with Amazon Cognito or an existing identity provider, push notifications and file uploads to S3 using short-lived pre-signed URLs.",
        "**E-commerce systems:** caching and autoscaling for promotional peaks, queue-based order processing so that a slow payment or stock system does not block checkout.",
        "**AI-powered applications:** applications that call foundation models through Amazon Bedrock or other model APIs, with retrieval over your own documents, guardrails, usage limits and logging.",
      ],
      after:
        "For many of these, AWS is the infrastructure layer of a larger product. Our [web application development](/services/software-development/web-application-development) team builds the front end and application layers that sit on this infrastructure, so architecture and code are designed together rather than handed between teams.",
    },
    {
      h3: "Choosing a deployment approach",
      table: {
        headers: ["Approach", "Best suited to", "Trade-offs"],
        minWidth: "min-w-[900px]",
        rows: [
          ["EC2 virtual machines", "Legacy or packaged software, specific OS requirements, long-running or specialised workloads", "Most control, but you own patching, scaling configuration and server hardening"],
          ["Containers on Amazon ECS (with AWS Fargate or EC2)", "Most modern web applications and APIs; teams that want containers without running Kubernetes", "Consistent builds from laptop to production; less operational overhead than Kubernetes; images stored in Amazon ECR"],
          ["Containers on Amazon EKS", "Organisations already invested in Kubernetes, many services, or a need for portability across environments", "Powerful and portable, but Kubernetes adds operational complexity that smaller teams may not need"],
          ["AWS Lambda (serverless)", "Event-driven processing, spiky or unpredictable traffic, APIs with variable load, scheduled jobs", "No servers to manage and pay-per-use pricing, but execution limits, cold starts and a different debugging model"],
          ["AWS Elastic Beanstalk", "Conventional web applications where a team wants AWS to manage provisioning, load balancing and scaling", "Quick to start, with less flexibility than a custom container or IaC setup"],
          ["Managed services (RDS, DynamoDB, ElastiCache, OpenSearch, Cognito)", "Almost every project, for databases, caching, search and identity", "AWS handles patching, backups and failover; less control over low-level configuration"],
        ],
      },
      after:
        "Most real systems combine several of these: for example, an API on ECS, background processing in Lambda, a managed PostgreSQL database and static assets on S3 with CloudFront.",
    },
  ],
};

export const SERVERLESS = {
  id: "serverless",
  eyebrow: "Event-driven",
  title: "AWS Serverless Application Development",
  intro:
    "Serverless on AWS means building with services that run your code or store your data without you provisioning or managing servers, and that scale automatically with demand.",
  blocks: [
    {
      h3: "The serverless toolkit",
      list: [
        "**AWS Lambda** runs functions in response to events: an HTTP request, a file arriving in S3, a message on a queue or a schedule. You pay for requests and execution time, and a single invocation can run for up to 15 minutes.",
        "**Amazon API Gateway** exposes Lambda functions and other back ends as HTTP, REST or WebSocket APIs, with authentication, throttling and request validation.",
        "**Amazon SQS** queues work so it can be processed reliably and at a controlled rate, with dead-letter queues for messages that repeatedly fail.",
        "**Amazon SNS** publishes one message to many subscribers (fan-out), such as triggering several downstream processes from one order event.",
        "**Amazon EventBridge** routes events between your services, AWS services and supported SaaS applications based on rules, and schedules recurring tasks.",
        "**AWS Step Functions** coordinates multi-step workflows with retries, branching and human approval steps, so complex processes are visible rather than hidden in code.",
        "**Amazon DynamoDB** provides a fully managed key-value and document database that scales with request volume, a common data store for serverless applications.",
      ],
    },
    {
      h3: "Event-driven architecture and asynchronous processing",
      paragraphs: [
        "Instead of one service calling another and waiting, services publish events (“order placed”, “document uploaded”) and other services react. A user uploads an invoice, S3 raises an event, a Lambda function extracts the data, a message goes to a queue, and an approval workflow starts in Step Functions. Each step can scale and fail independently, and slow downstream systems do not hold up the user.",
      ],
      flow: ["Invoice uploaded to S3", "Lambda extracts data", "Message on SQS", "Step Functions approval"],
      flowAlt: "Event-driven AWS serverless workflow: S3 upload triggers Lambda, messages pass through SQS and Step Functions manages approval",
    },
    {
      h3: "Designing for scale and failure",
      paragraphs: [
        "Serverless scales quickly, which means it can also overwhelm a database or third-party API that cannot. We design for this deliberately:",
      ],
      list: [
        "**Concurrency limits** on functions that call fragile downstream systems, with queues absorbing bursts.",
        "**Idempotent handlers**, because events can occasionally be delivered more than once.",
        "**Retries with backoff and dead-letter queues**, so failures are captured and can be replayed instead of lost.",
        "**Database connections managed** with Amazon RDS Proxy or a database designed for high connection counts.",
        "**Structured logs, metrics and tracing** in CloudWatch and AWS X-Ray, so a single request can be followed across functions.",
      ],
    },
    {
      h3: "When serverless is, and is not, the right fit",
      callout:
        "Serverless suits variable or unpredictable traffic, event processing, integrations, scheduled jobs and new products that want to avoid paying for idle capacity. It is less suitable for long-running processes, workloads that need persistent connections or specialised hardware, applications with steady high throughput where containers or reserved compute become cheaper, and latency-sensitive paths where occasional cold starts matter. In those cases we use containers or EC2 for the relevant parts and keep serverless where it adds value.",
    },
  ],
};

export const DATABASE = {
  id: "databases",
  eyebrow: "Data tier",
  title: "AWS Database and Storage Solutions",
  intro:
    "Choosing the database is one of the hardest decisions to reverse, so it should follow the data and its access patterns, not fashion.",
  blocks: [
    {
      h3: "Managed databases on AWS",
      list: [
        "**Amazon RDS** runs PostgreSQL, MySQL, MariaDB, SQL Server, Oracle and Db2 as managed services, with automated backups, point-in-time recovery, patching, read replicas and Multi-AZ deployments that fail over to a standby automatically.",
        "**Amazon Aurora** is AWS's MySQL- and PostgreSQL-compatible database. It stores data across three Availability Zones, offers fast failover and up to 15 read replicas, and has a serverless option that adjusts capacity to load.",
        "**Amazon DynamoDB** is a serverless key-value and document database with consistent performance at any scale, point-in-time recovery and optional multi-Region global tables. It rewards careful modelling around known access patterns and is poorly suited to ad-hoc relational queries.",
        "**Amazon ElastiCache** provides managed Valkey, Redis OSS and Memcached for caching, sessions, rate limiting and leaderboards, reducing load on the primary database.",
        "**Amazon S3** stores files, media, exports, backups and data-lake data, with versioning, replication and lifecycle rules.",
      ],
    },
    {
      h3: "Relational or NoSQL?",
      paragraphs: [
        "Choose a **relational database** (RDS or Aurora) when data is highly connected, transactions must be consistent across several tables, and reporting needs flexible queries: finance, orders, bookings, ERP and most business systems. Choose **NoSQL** (DynamoDB) when access patterns are known in advance, scale is very high or spiky, and the data is naturally organised by a key: sessions, IoT readings, event logs, user preferences. Many systems use both, plus a cache. Our [database design and development](/services/enterprise-cloud/database-design) service covers data modelling, indexing, query performance and migration in depth.",
      ],
    },
    {
      h3: "Availability, backup and recovery",
      paragraphs: [
        "Multi-AZ deployments protect against the loss of a data centre. Automated backups and point-in-time recovery protect against mistakes and corruption. **AWS Backup** applies consistent backup policies across databases, file systems and volumes, and backups can be copied to another account or Region so they survive the compromise of a production account. A backup is only proven by a successful restore, so restore tests are part of the plan.",
      ],
    },
    {
      h3: "Secure application-to-database communication",
      paragraphs: [
        "Databases live in private subnets with no public endpoint, and security groups allow connections only from the application tier. Connections are encrypted with TLS, data is encrypted at rest with AWS KMS keys, and credentials are stored in **AWS Secrets Manager** with rotation, or replaced by IAM database authentication where supported. Browsers and mobile apps never connect to the database directly or hold database credentials. They talk to an API that enforces authentication and authorisation.",
      ],
    },
    {
      h3: "Storage lifecycle management",
      paragraphs: [
        "Not all data needs the same storage. S3 storage classes range from frequently accessed (S3 Standard) to archive (S3 Glacier). **S3 Intelligent-Tiering** moves objects between tiers automatically, and lifecycle rules can archive or delete logs and old exports after a set period. This controls cost and supports data-retention policies.",
      ],
    },
  ],
};

export const MIGRATION = {
  id: "migration",
  eyebrow: "Moving to AWS",
  title: "AWS Cloud Migration and Modernisation",
  intro:
    "Most organisations do not start on AWS. They arrive with applications on on-premises servers, colocation, traditional hosting or another cloud, and the right route for each depends on its architecture, data volume, downtime tolerance, business constraints and budget.",
  blocks: [
    {
      h3: "Assessment and discovery",
      paragraphs: [
        "We start by understanding what exists: applications, servers, databases, integrations, scheduled jobs, file shares, DNS, certificates and the dependencies between them. We review performance and usage data, licensing, security and data-location requirements, and the people and processes that support each system. The outcome is a readiness assessment and an honest view of what should move, what should change and what should stay or be retired.",
      ],
    },
    {
      h3: "Choosing a migration strategy",
      table: {
        headers: ["Strategy", "What it means", "When it fits"],
        minWidth: "min-w-[820px]",
        rows: [
          ["Rehost (“lift and shift”)", "Move servers to EC2 largely unchanged, often using AWS Application Migration Service", "Fast exit from a data centre or expiring contract; modernise later"],
          ["Replatform", "Make targeted changes, such as moving a database to RDS or the app into containers", "Quick wins in resilience and maintenance without a rewrite"],
          ["Refactor", "Re-architect parts of the application to use cloud-native services", "Systems that need to scale, change faster or shed significant technical debt"],
          ["Repurchase, retain or retire", "Replace with SaaS, keep where it is, or switch off", "Systems with a better off-the-shelf alternative, unclear value or a planned end of life"],
        ],
      },
    },
    {
      h3: "Database migration",
      paragraphs: [
        "Database migration is usually the riskiest part. **AWS Database Migration Service (DMS)** can copy data and keep it synchronised with ongoing replication until cut-over, and the AWS Schema Conversion Tool helps when changing engines, for example from SQL Server to PostgreSQL. We plan for data volume, character sets, stored procedures, application compatibility and validation of record counts and checksums before switching over.",
      ],
    },
    {
      h3: "Modernisation",
      paragraphs: [
        "Modernisation can happen gradually: containerising an application, moving file storage to S3, adding a CDN, splitting background work into queues, or extracting one high-change area of a monolith into its own service. Each step should deliver value on its own, so the programme does not depend on a single large rewrite.",
      ],
    },
    {
      h3: "Testing, cut-over and rollback",
      paragraphs: [
        "Before cut-over we test functionality, performance, integrations, security configuration and backup restores in the new environment. Cut-over follows a rehearsed runbook: DNS TTLs lowered in advance, data synchronised, a defined freeze window, validation checks and clear go/no-go criteria. A rollback route is documented and kept available until the new environment is proven.",
      ],
      callout:
        "Downtime can often be kept short, but we do not promise zero downtime or guaranteed savings. Both depend on the system and are estimated honestly during assessment.",
    },
  ],
};

export const DEVOPS = {
  id: "devops",
  eyebrow: "Release engineering",
  title: "AWS DevOps and Deployment Automation",
  intro: "Cloud infrastructure delivers most value when releasing software is routine, automated and reversible.",
  blocks: [
    {
      h3: "Build and deployment pipelines",
      paragraphs: [
        "Every change runs through an automated pipeline: build, unit and integration tests, security and dependency scanning, container image build, and deployment to staging and then production with approval where needed. We commonly use **GitHub Actions** with short-lived credentials issued through OpenID Connect and IAM roles, so no long-lived AWS keys are stored in the repository. Where a team prefers to stay within AWS, **AWS CodePipeline** and **AWS CodeBuild** provide the same stages as managed services.",
      ],
      flow: ["Code change", "Automated tests and scans", "Container image to ECR", "Blue/green deploy"],
      flowAlt: "AWS CI/CD pipeline: code change, automated tests, container image build and blue/green deployment to production",
    },
    {
      h3: "Containers and environments",
      paragraphs: [
        "Applications are packaged as **Docker** images, stored in **Amazon ECR** and scanned for known vulnerabilities. Development, staging and production are created from the same infrastructure code, with configuration held in Systems Manager Parameter Store or Secrets Manager rather than baked into images.",
      ],
    },
    {
      h3: "Safer releases",
      list: [
        "**Rolling deployments** replace instances or tasks gradually behind the load balancer.",
        "**Blue/green deployments** run the new version alongside the old one and switch traffic only when it is healthy.",
        "**Canary releases** send a small share of traffic to the new version first, for example with weighted load-balancer targets or Lambda aliases.",
        "**Automated rollback** is triggered by failed health checks or CloudWatch alarms after release.",
      ],
    },
    {
      h3: "Release monitoring and configuration management",
      paragraphs: [
        "Each deployment is tagged so errors, latency and cost can be compared before and after release. Configuration drift is detected by comparing live resources with the code, and AWS Config records how resources change over time. For platform-neutral DevOps work, including Kubernetes, Terraform modules and pipeline design across AWS, Azure and Google Cloud, see our [cloud and DevOps services](/services/enterprise-cloud/cloud-devops).",
      ],
    },
  ],
};

export const SECURITY = {
  id: "security",
  eyebrow: "Secure, observable, recoverable",
  title: "AWS Security, Monitoring and Reliability",
  blocks: [
    {
      h3: "Identity and access",
      list: [
        "**Least privilege by default:** IAM roles with policies scoped to specific actions and resources, reviewed with IAM Access Analyzer.",
        "**No long-term keys for workloads:** applications use IAM roles; people sign in through AWS IAM Identity Center or your existing identity provider.",
        "**Multi-factor authentication** for every human user, and the root user locked away with MFA and used only for the few tasks that require it.",
        "**Role-based permissions** that separate developers, operators, auditors and break-glass access, with production access limited and logged.",
      ],
    },
    {
      h3: "Network and data protection",
      list: [
        "**VPC isolation** with private subnets for application and data tiers.",
        "**Security groups** (stateful, attached to resources) allow only required traffic between tiers; **network ACLs** (stateless, at subnet level) add a coarse second layer where useful.",
        "**Encryption in transit** with TLS, using certificates from AWS Certificate Manager, and **encryption at rest** for databases, volumes, S3 and backups using **AWS KMS** keys with controlled key policies.",
        "**AWS WAF** in front of CloudFront or load balancers to filter common web attacks and abusive traffic; **AWS Shield Standard** provides baseline DDoS protection automatically.",
        "**Secrets management** in AWS Secrets Manager or Parameter Store, never in source code or environment files committed to a repository.",
      ],
    },
    {
      h3: "Audit, detection and governance",
      list: [
        "**AWS CloudTrail** records API activity across your accounts. We configure organisation-wide trails delivered to a protected logging account so records are retained and tamper-resistant.",
        "**Amazon GuardDuty** analyses account, network and data activity to detect threats such as compromised credentials or unusual access patterns.",
        "**AWS Config** records resource configuration and evaluates it against rules, for example unencrypted volumes or publicly accessible buckets.",
        "**AWS Security Hub** brings findings together so they can be prioritised and acted on.",
        "**Incident response:** alerts routed to named owners, documented runbooks, and the ability to isolate resources and preserve evidence.",
      ],
      callout:
        "No system can be made perfectly secure, and AWS does not make an application compliant by itself. Where you process personal data, we help you choose regions, retention and access controls that support your UK GDPR obligations, and your own policies and processes remain essential. ClickMasters does not claim formal security certifications for this work.",
    },
    {
      h3: "Monitoring and observability",
      paragraphs: [
        "**Amazon CloudWatch** collects metrics, logs and alarms from AWS services and applications. We define dashboards around what users experience (error rates, latency, queue depth, failed jobs) as well as resource usage, and alarms that notify a person only when action is needed. **AWS X-Ray** and OpenTelemetry-based tracing follow requests across services. Health checks on load balancers and Route 53 detect failures and route around them, and CloudWatch Synthetics can test key user journeys continuously.",
      ],
    },
    {
      h3: "High availability, fault tolerance and disaster recovery",
      paragraphs: ["These three terms are often used interchangeably but mean different things:"],
      list: [
        "**High availability** keeps a service running through common failures, typically by running across multiple Availability Zones with load balancing, Auto Scaling and Multi-AZ databases. Brief interruptions during failover are possible.",
        "**Fault tolerance** goes further, so a component failure causes no interruption, usually through full redundancy at higher cost.",
        "**Disaster recovery** is how you restore service after a major event, such as a Region-wide problem, data corruption or a security incident. It is defined by your **recovery point objective (RPO)**, how much data you can afford to lose, and **recovery time objective (RTO)**, how quickly you must be back.",
      ],
      after:
        "AWS describes a range of disaster recovery strategies, from **backup and restore** (lowest cost, slowest recovery), through **pilot light** and **warm standby**, to **multi-site active/active** (fastest recovery, highest cost). We agree RPO and RTO with you, choose the strategy that matches, and test it. No provider or architecture can guarantee 100% uptime; good design makes outages rarer, shorter and less damaging.",
      // Ordered from lowest cost / slowest recovery to highest cost / fastest recovery.
      dr: ["Backup and restore", "Pilot light", "Warm standby", "Multi-site active/active"],
      drAlt: "AWS disaster recovery strategies compared: backup and restore, pilot light, warm standby and multi-site active/active, from lowest cost and slowest recovery to highest cost and fastest recovery",
    },
  ],
};

export const COST = {
  id: "cost",
  eyebrow: "FinOps on AWS",
  title: "AWS Cloud Cost Optimisation",
  intro:
    "Cost optimisation on AWS is a continuous engineering and financial process, not a one-off exercise in picking the cheapest server. Spending follows architecture, usage and habits, so it needs owners, visibility and regular review.",
  blocks: [
    {
      h3: "Visibility and accountability",
      list: [
        "**Cost allocation tags** by environment, product, team or customer, so every pound of spend has an owner.",
        "**AWS Cost Explorer** to analyse trends and identify what is driving spend.",
        "**AWS Budgets** with alerts on actual and forecast spend, so surprises are caught in days rather than at the end of the month.",
        "**Cost anomaly detection** and AWS cost and usage data exports for detailed reporting, including per-tenant costs for SaaS products.",
      ],
    },
    {
      h3: "Engineering levers",
      list: [
        "**Rightsizing** compute and databases using real utilisation and AWS Compute Optimizer recommendations, rather than the peak someone guessed at launch.",
        "**Choosing the right compute model:** Graviton-based instances where software supports them, Lambda for spiky workloads, containers for steady services, and **Spot Instances** for fault-tolerant batch work that can handle interruption.",
        "**Autoscaling and scheduling**, so capacity follows demand and non-production environments switch off out of hours.",
        "**Storage lifecycle policies** for logs, backups and old objects, and removal of unattached volumes and old snapshots.",
        "**Data transfer awareness:** outbound internet traffic, cross-Availability-Zone traffic and NAT gateway processing are charged, so architecture and caching decisions affect the bill.",
        "**Idle resource detection:** forgotten instances, unused load balancers, unattached IP addresses and abandoned test environments.",
      ],
    },
    {
      h3: "Commitment-based pricing",
      paragraphs: [
        "Once usage is stable, **Savings Plans** (including Compute, EC2 Instance and Database Savings Plans) and **Reserved Instances** offer lower rates in exchange for a one- or three-year commitment, depending on the plan. We recommend commitments only for the steady baseline, after rightsizing, so you do not lock in waste.",
      ],
    },
    {
      h3: "Continuous cost reviews",
      paragraphs: [
        "We review cost alongside performance and reliability, monthly or quarterly depending on spend. Savings depend entirely on your starting point and workload, so we do not quote percentages in advance. We show where the money goes and what each change would save.",
      ],
    },
  ],
  cta: {
    text: "Want to know where your AWS bill is going? Ask us about an AWS architecture and cost review.",
    label: "Request an AWS review",
  },
};

export const INDUSTRIES = {
  title: "AWS Solutions Across Industries",
  note:
    "The scenarios below are illustrative examples of how AWS is commonly used. They are not descriptions of completed ClickMasters client projects.",
  items: [
    { icon: "health", title: "Healthcare and health technology", text: "Patient portals and clinical applications hosted in the London Region, with special category data encrypted, access audited through CloudTrail, documents in S3 with strict bucket policies, and integrations with existing clinical systems through secure APIs and queues. Architecture supports your data protection obligations; it does not replace your own information governance." },
    { icon: "finance", title: "Financial services and FinTech", text: "Transaction-processing APIs on relational databases with Multi-AZ resilience, event-driven reconciliation using SQS and Step Functions, separate production accounts, detailed audit trails and least-privilege access designed with operational resilience expectations in mind." },
    { icon: "ecommerce", title: "E-commerce and retail", text: "Storefronts behind CloudFront with autoscaling application tiers for sales events, ElastiCache for sessions and product data, queue-based order and stock processing, and load testing before major campaigns." },
    { icon: "logistics", title: "Logistics and fleet management", text: "Telemetry from vehicles and scanners ingested through APIs or streaming services, processed by Lambda or containers, stored in DynamoDB for recent readings and S3 for history, and exposed through live dashboards and alerting." },
    { icon: "education", title: "Education and e-learning", text: "Learning platforms that scale ahead of term starts and exam periods, video and course materials delivered through S3 and CloudFront, and non-production environments switched off outside teaching periods to control cost." },
    { icon: "property", title: "Real estate and property technology", text: "Property management portals for landlords, agents and tenants, document storage with fine-grained access, scheduled workflows for rent, compliance and maintenance reminders through EventBridge, and integrations with listings and payment providers." },
    { icon: "saas", title: "Enterprise SaaS", text: "Multi-tenant platforms with tenant isolation in data and identity, per-tenant metrics and cost allocation, automated environment creation for enterprise customers, and release pipelines that support frequent deployment without downtime for the majority of changes." },
    { icon: "ai", title: "AI and data-driven applications", text: "Retrieval-augmented generation over company documents stored in S3, model access through Amazon Bedrock or other APIs, vector search, asynchronous processing of large documents with queues, and usage limits, logging and human review where outputs affect decisions." },
  ],
};

export const COMPARISON = {
  title: "AWS vs Azure vs Google Cloud: Choosing the Right Platform",
  intro:
    "There is no universally best cloud. All three major providers offer mature compute, storage, databases, networking, security and AI services, with UK regions. The right platform depends on your existing technology, workloads, skills, data-location and compliance requirements, availability needs, integrations and long-term operating costs.",
  headers: ["Option", "Typically a strong fit when", "Consider carefully when"],
  rows: [
    ["AWS", "You want the widest range of managed services, a large ecosystem and talent pool, mature serverless and container options, and a well-documented architecture framework", "Your team is small and has no cloud experience; the breadth of choice needs disciplined architecture and cost management"],
    ["Microsoft Azure", "You are built around Microsoft 365, Entra ID, Windows Server, SQL Server and .NET, or can benefit from existing Microsoft licensing", "Your stack is mainly open source, Linux and containers with no Microsoft dependency"],
    ["Google Cloud", "Analytics and data warehousing (BigQuery), machine learning or Kubernetes-heavy workloads are central", "You need a very wide range of niche managed services or specific third-party integrations"],
    ["VPS or dedicated hosting", "Simple, steady workloads; a small team; a need for fixed, predictable monthly cost", "You need elastic scaling, multi-data-centre resilience or managed databases and security tooling"],
    ["AWS managed services vs self-managed on EC2", "Managed services (RDS, ECS on Fargate, Lambda) reduce operational work and improve resilience", "Self-managed gives full control and can be cheaper at steady scale, but you own patching, backups, failover and on-call"],
  ],
  outro:
    "We work across all three platforms and will recommend AWS only where it fits. If you are already on another provider, we will tell you whether moving is worth it before suggesting a migration.",
  cta: {
    text: "Still deciding between AWS, Azure and Google Cloud? We will give you a platform-neutral recommendation.",
    label: "Get impartial advice",
  },
};

export const PROCESS = {
  title: "Our AWS Cloud Development Process",
  intro: "Eight stages, scaled to the size of the project. Foundations and guardrails come before any workload arrives.",
  steps: [
    { title: "Discovery and assessment", text: "We review your goals, current systems, traffic, data, security and compliance needs, team skills and budget." },
    { title: "Requirements and success criteria", text: "We agree availability targets, RPO and RTO, performance expectations, data location, release frequency and cost guardrails." },
    { title: "Architecture design", text: "We produce a documented AWS architecture with options and trade-offs, reviewed against the Well-Architected pillars, with an indicative running-cost estimate." },
    { title: "Landing zone and foundations", text: "We set up accounts, identity, networking, logging, guardrails and budgets as code before any workload arrives." },
    { title: "Build or migrate", text: "Development or migration happens in two-week sprints with a demo of working progress every week." },
    { title: "Security, performance and recovery testing", text: "We run a configuration review, vulnerability scanning, load tests, failover checks and a backup restore before go-live." },
    { title: "Launch", text: "Go-live follows a rehearsed runbook with monitoring, alarms and a rollback route in place." },
    // VERIFY (pack 12.4): if a defined support plan with response times exists, describe it here.
    { title: "Operate and optimise", text: "We provide ongoing patching, monitoring, incident response and cost and performance reviews, or a structured handover with documentation and runbooks to your own team." },
  ],
};

export const WHY = {
  title: "Why Choose ClickMasters for AWS Cloud Development?",
  items: [
    { icon: "right-size", title: "Architecture sized to your needs", text: "We start from your workload and budget, not from the most impressive diagram. Sometimes the right answer is fewer services." },
    { icon: "neutral", title: "Platform-neutral advice", text: "We work across AWS, Microsoft Azure and Google Cloud, so a recommendation for AWS is a judgement, not a default." },
    { icon: "together", title: "Application and infrastructure together", text: "The same team that designs your AWS environment can build the software that runs on it, which avoids gaps between “the developers” and “the cloud people”." },
    { icon: "code", title: "Everything as code", text: "Infrastructure, pipelines and configuration are version-controlled, reviewed and reproducible, and you own the code." },
    { icon: "security", title: "Security and cost designed in", text: "Least privilege, encryption, logging, budgets and tagging are part of the first environment, not a later clean-up." },
    { icon: "delivery", title: "Transparent delivery", text: "Two-week sprints, weekly demos, and fixed-price or time-and-materials engagements with a clear estimate and milestones." },
    { icon: "honest", title: "Honest commitments", text: "No guaranteed uptime, savings or security claims, and no certifications or partnerships we do not hold. You get clear trade-offs and evidence from testing." },
  ],
};

// Plain text only (no markers or links): these strings are also the FAQPage JSON-LD.
export const FAQS = [
  { q: "What is AWS cloud computing and how does it work?", a: ["AWS cloud computing means renting computing resources (servers, storage, databases, networking and higher-level services such as queues or AI models) from Amazon Web Services on demand, instead of buying and running your own hardware. Resources are created through the AWS console, APIs or infrastructure code, run in AWS data centres grouped into Regions and Availability Zones, and are billed according to usage. For UK organisations the Europe (London) Region is usually the default. Under the shared responsibility model, AWS secures and operates the underlying infrastructure, while you remain responsible for how you configure services, who has access and how your data and applications are protected. The value comes from elasticity and managed services; the risk comes from poor architecture and unmanaged costs, which is why design matters."] },
  { q: "What are AWS cloud development services?", a: ["They cover the design, build, migration and operation of software and infrastructure on AWS. In practice that includes architecture design, setting up secure accounts and networks, developing applications and APIs that use AWS managed services, serverless and container development, database design, migrating existing systems, building CI/CD pipelines and infrastructure as code, configuring security and monitoring, and ongoing cost and performance management. A good provider should also tell you which parts of AWS you do not need. The deliverable is not just a running system but documented, reproducible infrastructure that your team, or another supplier, can understand and maintain."] },
  { q: "Is AWS suitable for small businesses and start-ups?", a: ["Often, yes. Start-ups can begin with a small, low-cost setup, such as a container service or Lambda functions with a managed database, and scale without re-platforming as customers arrive. AWS offers free-tier allowances and credit programmes for new accounts and eligible start-ups, although terms change, so check the current details. The risks for small teams are complexity and unexpected bills, so a simple architecture, budgets and alerts from day one, and infrastructure defined as code matter more than using many services. For a brochure website or a small internal tool with steady traffic, managed hosting, Amazon Lightsail or a simple VPS may be cheaper and easier, and we will say so."] },
  { q: "Can AWS host enterprise applications and SaaS platforms?", a: ["Yes. AWS is widely used for both. Enterprise applications typically need private networking, single sign-on with an existing identity provider, audit logging, separate accounts for each environment, integration with ERP, CRM and finance systems, and agreed recovery objectives. SaaS platforms add multi-tenancy: deciding how tenants are isolated (shared database with tenant keys, separate schemas or separate databases), tracking usage and cost per tenant, and automating environment creation for larger customers. Both benefit from Multi-AZ deployment, automated pipelines and Well-Architected reviews. The platform supports these patterns; the quality of the result depends on how they are designed and operated."] },
  { q: "What is the difference between AWS EC2 and AWS Lambda?", a: ["Amazon EC2 provides virtual servers that run continuously until you stop them. You choose the operating system and instance size, and you are responsible for patching, scaling configuration and hardening. AWS Lambda runs your code only when an event occurs, such as an API request, a file upload or a queued message. AWS manages the servers, it scales automatically, and you pay per request and execution time. Lambda suits event-driven, spiky or intermittent workloads and removes server management, but each invocation is limited to 15 minutes, cold starts can add latency, and very steady high-volume workloads can cost more than containers or EC2. EC2 suits long-running processes, specialised software and full control. Many systems use both, often with containers on ECS in between."] },
  { q: "Can an existing application be migrated to AWS?", a: ["Usually, yes. The route depends on the application's architecture, its dependencies, data volume, downtime tolerance and budget. Some applications can be rehosted onto EC2 largely unchanged using AWS Application Migration Service; others benefit from replatforming, such as moving the database to Amazon RDS and the application into containers; and some justify refactoring parts of the system to use cloud-native services. Databases are often moved with AWS Database Migration Service, keeping data synchronised until cut-over. A sound migration includes discovery of dependencies, testing in the new environment, a rehearsed cut-over plan and a rollback route. Downtime can usually be kept short but should not be promised as zero, and savings should be estimated from your actual usage rather than assumed."] },
  { q: "How does AWS help secure business applications and data?", a: ["AWS provides strong building blocks: IAM for fine-grained access control and multi-factor authentication, VPCs, security groups and network ACLs for network isolation, AWS KMS for encryption at rest, TLS certificates for encryption in transit, Secrets Manager for credentials, CloudTrail for an audit log of API activity, GuardDuty for threat detection, AWS Config for configuration monitoring, and AWS WAF and Shield for web and DDoS protection. AWS secures the underlying infrastructure, but under the shared responsibility model you must configure these services correctly and secure your own application code and data. Most cloud security incidents come from misconfiguration and over-broad permissions, so least privilege, private networking, encryption by default, monitoring and tested backups are designed in from the start. AWS does not make a system compliant by itself."] },
  { q: "Can AWS integrate with Node.js, React, Next.js and MongoDB?", a: ["Yes. Node.js is a supported AWS Lambda runtime and runs well in containers on ECS or EKS, on Elastic Beanstalk or on EC2. React single-page applications are typically built as static files and served from Amazon S3 through CloudFront. Next.js applications that use server rendering can be hosted with AWS Amplify Hosting or run as containers behind a load balancer. For MongoDB, the main options are MongoDB Atlas, which runs on AWS including the London Region and can connect privately to your VPC, or Amazon DocumentDB, which offers MongoDB compatibility but is not identical, so feature compatibility should be checked before choosing it. In every case the database sits behind an API with private connectivity; browsers never receive database credentials."] },
  { q: "How can businesses monitor and optimise AWS cloud costs?", a: ["Start with visibility: tag resources by environment, product, team or customer, then use AWS Cost Explorer to see what drives spend and AWS Budgets to alert on actual and forecast costs. Cost anomaly detection flags unexpected spikes. Then apply engineering changes: rightsize instances and databases using real utilisation and AWS Compute Optimizer, use autoscaling and switch off non-production environments out of hours, apply S3 lifecycle rules, remove idle resources, and review data transfer and NAT gateway charges. Once usage is steady, Savings Plans or Reserved Instances can reduce the cost of the baseline. Cost optimisation should be a regular review alongside performance and reliability, not a one-off clean-up, and the achievable savings depend entirely on the starting point."] },
  { q: "How much do AWS cloud development and infrastructure services cost in the UK?", a: ["There are two parts. The project cost covers assessment, architecture, development or migration, testing and launch, and depends on the number and complexity of applications, the amount of data to migrate, integrations, security and compliance requirements, availability targets and how much existing infrastructure needs to change. The ongoing AWS bill depends on compute usage, storage, databases, data transfer, the architecture chosen, Multi-AZ or multi-Region resilience, monitoring and logging volumes, and whether commitment discounts are used. Ongoing support, monitoring and cost reviews are a separate, optional cost. We do not publish fixed prices because they would be misleading. After a free consultation, we provide a written estimate for the project, with fixed-price or time-and-materials options, and an indicative monthly AWS running-cost estimate based on your expected usage."] },
];

export const FINAL_CTA = {
  title: "Plan Your AWS Cloud Project",
  titleAccent: "with ClickMasters",
  body: {
    text: "Whether you are launching a new product on AWS, moving an existing application off ageing servers or bringing an AWS environment under control, we can help you choose the right architecture and build it properly. If your project includes the software itself as well as the infrastructure, our [[link]] service delivers the complete system, from architecture and code to deployment and support. Tell us what you are building or migrating. We will reply with initial questions and next steps, with no obligation.",
    link: { href: "/services/software-development/custom-software-development", anchor: "custom software development" },
  },
  bring: ["What you are building, migrating or bringing under control", "Current hosting, traffic and data volumes", "Availability, security and budget expectations"],
};

export const SCHEMA_SERVICE = {
  name: "AWS Cloud Development Services",
  serviceType: ["AWS cloud development services"],
  description:
    "Design, development, migration, security, monitoring and cost optimisation of applications and infrastructure on Amazon Web Services for UK businesses.",
  catalogName: "AWS cloud development capabilities",
  catalog: [
    "AWS cloud architecture and infrastructure design",
    "Cloud-native application development on AWS",
    "AWS serverless development",
    "AWS database and storage solutions",
    "AWS cloud migration and modernisation",
    "AWS hosting and deployment",
    "AWS DevOps and CI/CD",
    "AWS cloud security and governance",
    "AWS monitoring and reliability",
    "AWS cloud cost optimisation",
    "AWS cloud infrastructure management",
  ],
  relatedServicePath: "/services/enterprise-cloud/cloud-devops",
};

/** Social sharing image (opengraph-image.tsx). No AWS logo (pack: avoid implying partnership). */
type OgTone = "plain" | "purple" | "teal" | "sun";
export const OG: { title: string; accent: string; rows: [string, OgTone][][] } = {
  title: "AWS Cloud Development Services",
  accent: "Secure, scalable, reliable",
  rows: [
    [["Route 53", "plain"], ["CloudFront", "plain"], ["WAF", "plain"]],
    [["Load balancer · Multi-AZ · Auto Scaling", "purple"]],
    [["RDS / Aurora", "teal"], ["DynamoDB", "teal"], ["S3", "teal"]],
    [["IAM · CloudWatch · infrastructure as code", "sun"]],
  ],
};
