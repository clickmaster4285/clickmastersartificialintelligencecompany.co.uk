/*
 * Free Tools & Calculators: page content and form definitions for the ten working tools
 * (Free Tools pack, 2 Dec 2026; ported from the prototype's src/ui.js). Calculation logic
 * is in ../_lib/logic.mjs (tested: npm run test:tools).
 *
 * Shared by the server pages (hub, tool pages) and the client form (../_components/ToolForm.jsx),
 * so it holds data only: no React, no functions that close over browser state.
 *
 * Rules (pack sections 2 and 10):
 *   • Only tools in TOOLS are shown or linked anywhere. PLANNED_TOOLS are a record of
 *     what comes next and are never displayed as available.
 *   • No invented data: cost estimators use editable starting assumptions and the user's
 *     own day rate; the cloud planner uses only prices the user enters.
 *   • Owner review required: the effort-estimator defaults in logic.mjs are planning
 *     assumptions written for the pack, not derived from ClickMasters project data.
 *   • Nothing entered is sent anywhere or stored. Do not add analytics on field values.
 */
import {
  API_QUESTIONS, MOBILE_ASSUMPTIONS, PLATFORMS, PROJECT_TYPES, READINESS_DIMENSIONS, SOFTWARE_ASSUMPTIONS,
} from "../_lib/logic.mjs";

export const TOOLS_BASE = "/resources/free-tools";

const opts = (o) => Object.entries(o);

/** Hub categories, in display order; a category without a tool is hidden. */
export const TOOL_CATEGORIES = [
  { key: "software", icon: "code", title: "Software Cost & Planning", text: "Indicative effort ranges with editable assumptions, plus a structured first draft of your requirements." },
  { key: "ai", icon: "ai", title: "AI & Automation", text: "Model the return on automating a task, and check how prepared you are to start an AI project." },
  { key: "saas", icon: "saas", title: "SaaS, CRM & ERP", text: "Recurring revenue, churn, pricing, contribution and break-even." },
  { key: "tech", icon: "cloud", title: "Technology & Project", text: "Size storage and hosting budgets, and gauge integration complexity." },
];

export const TOOLS = [
  {
    slug: "ai-roi-calculator", title: "AI ROI Calculator", category: "ai", icon: "ai",
    seoTitle: "Free AI ROI Calculator: Model Automation Savings",
    description: "Model the time savings, costs, ROI and payback of automating a task with AI, using your own figures and transparent formulas. Free, no sign-up.",
    intro: "Model the potential time savings, costs and return of automating a repetitive task with AI. Use your own figures; results are scenario estimates, not forecasts.",
    who: "Operations leaders and business owners comparing the cost of an AI or automation project with the time it could save.",
    fields: [
      { name: "tasksPerMonth", label: "Tasks per month", type: "number", def: 1000, help: "How many times the task is done each month (e.g. invoices processed)." },
      { name: "minutesPerTask", label: "Minutes per task today", type: "number", def: 6 },
      { name: "hourlyCost", label: "Hourly staff cost (£)", type: "number", def: 25, help: "Fully loaded cost per hour, including employer costs." },
      { name: "automationPct", label: "Share of tasks automated (%)", type: "number", def: 60, help: "Be conservative; exceptions usually still need people." },
      { name: "reviewMinutesPerTask", label: "Human review minutes per automated task", type: "number", def: 1, help: "Time still spent checking automated output." },
      { name: "implementationCost", label: "One-off implementation cost (£)", type: "number", def: 15000 },
      { name: "annualRunningCost", label: "Annual running cost (£)", type: "number", def: 3000, help: "Model usage, hosting, licences and support." },
      { name: "years", label: "Analysis period (years)", type: "number", def: 3 },
    ],
    formulas: [
      "Hours per year = tasks per month × 12 × minutes per task ÷ 60",
      "Hours saved per year = tasks per month × 12 × automation % × (minutes per task − review minutes) ÷ 60",
      "Annual benefit = hours saved × hourly cost",
      "Total cost = implementation cost + annual running cost × years",
      "ROI % = (annual benefit × years − total cost) ÷ total cost × 100",
      "Payback (months) = implementation cost ÷ ((annual benefit − annual running cost) ÷ 12), shown only when the annual benefit exceeds running costs",
    ],
    limits: [
      "Assumes task volume and staff cost stay constant; no discounting or inflation.",
      "Does not include change management, training time or productivity dips during roll-out.",
      "Accuracy of automation varies by process; pilot results should replace the automation % estimate.",
    ],
    links: [
      ["AI automation services", "/services/aiservices/ai-automation"],
      ["How to prepare your business for AI adoption", "/resources/guides/how-to-prepare-for-ai-adoption"],
      ["AI development services", "/services/aiservices/ai-development"],
    ],
  },
  {
    slug: "ai-readiness-assessment", title: "AI Readiness Assessment", category: "ai", icon: "readiness",
    seoTitle: "Free AI Readiness Assessment for Businesses",
    description: "Answer eight questions to get an AI readiness score, see your gaps and get practical next steps before starting an AI project.",
    intro: "Answer eight questions to see how prepared your organisation is to start an AI project, where the gaps are and what to do next.",
    who: "Business owners, directors and operations leads considering their first or next AI project.",
    fields: READINESS_DIMENSIONS.map((d) => ({ name: d.id, label: d.question, type: "radio", options: d.options.map((o, i) => [String(i), o]) })),
    formulas: [
      "Each answer scores 0, 1, 2 or 3 (in the order shown).",
      "Score = total ÷ 24 × 100, rounded.",
      "Bands: 0–39 Early stage; 40–59 Developing; 60–79 Ready for a focused pilot; 80–100 Well prepared.",
      "Gaps are areas scored 0 or 1.",
    ],
    limits: [
      "All eight areas are weighted equally; in practice data and ownership often matter most.",
      "Answers are subjective; involve more than one person for a fairer view.",
    ],
    links: [
      ["How to prepare your business for AI adoption", "/resources/guides/how-to-prepare-for-ai-adoption"],
      ["AI consulting and strategy", "/services/aiservices/ai-consulting-strategy"],
      ["How to assess an AI developer", "/hire/ai-developers#assessment-heading"],
    ],
  },
  {
    slug: "software-development-cost-calculator", title: "Software Development Cost Calculator", category: "software", icon: "code",
    seoTitle: "Software Development Cost Calculator (UK)",
    description: "Estimate effort for a custom software project with transparent, editable assumptions, and convert it to a cost range with your own day rate.",
    intro: "Get an indicative effort range for a custom software project and, with your own day rate, a cost range. Every assumption is shown and can be edited.",
    who: "Business owners and product managers budgeting for a web application, portal, internal tool or SaaS product.",
    assumptions: "software",
    fields: [
      { name: "projectType", label: "Project type", type: "select", options: opts(PROJECT_TYPES), def: "web-app" },
      { name: "features", label: "Number of major features", type: "number", def: 8, help: "Distinct capabilities, e.g. bookings, invoicing, reporting." },
      { name: "featureComplexity", label: "Typical feature complexity", type: "select", options: [["simple", "Simple (forms and lists)"], ["standard", "Standard (business rules, workflows)"], ["complex", "Complex (calculations, real-time, heavy logic)"]], def: "standard" },
      { name: "userRoles", label: "Number of user roles", type: "number", def: 3 },
      { name: "integrations", label: "Third-party integrations", type: "number", def: 2 },
      { name: "integrationComplexity", label: "Integration complexity", type: "select", options: [["standard", "Standard (documented REST APIs)"], ["complex", "Complex (legacy, poor docs, two-way sync)"]], def: "standard" },
      { name: "auth", label: "Authentication", type: "select", options: [["none", "None (public tool)"], ["standard", "Email and password with MFA option"], ["sso", "Single sign-on (e.g. Microsoft, Google)"]], def: "standard" },
      { name: "admin", label: "Admin dashboard", type: "select", options: [["none", "None"], ["basic", "Basic management screens"], ["advanced", "Advanced (reporting, configuration)"]], def: "basic" },
      { name: "design", label: "Design", type: "select", options: [["existing", "Use existing designs"], ["template", "Adapted UI kit or template"], ["custom", "Custom UI/UX design"]], def: "custom" },
      { name: "testing", label: "Testing level", type: "select", options: [["basic", "Basic"], ["standard", "Standard (automated tests for key journeys)"], ["extensive", "Extensive (regulated or high-risk)"]], def: "standard" },
      { name: "dayRate", label: "Your assumed day rate (£, optional)", type: "number", def: "", help: "Leave blank to see effort only. This is your assumption, not a ClickMasters rate." },
    ],
    formulas: [
      "Build days = set-up + features × days per feature + extra roles × days per role + integrations × days per integration + authentication + admin + design",
      "Adjusted days = build days × (1 + testing %) × (1 + project management %)",
      "Range = adjusted days × (1 − 20%) to × (1 + 40%), editable",
      "Cost range = range × your day rate",
    ],
    limits: [
      "Weights are starting assumptions for planning, not ClickMasters' rates or a quote; edit them to reflect your situation.",
      "Excludes discovery, data migration, licences, hosting, support and VAT unless you add them.",
      "The range is wider above the estimate because software scope usually grows.",
    ],
    links: [
      ["Custom software development", "/services/software-development/custom-software-development"],
      ["What affects custom software cost", "/services/software-development/custom-software-development#cost-heading"],
      ["How to write a software requirements specification", "/resources/guides/software-requirements-specification-guide"],
    ],
  },
  {
    slug: "mobile-app-cost-calculator", title: "Mobile App Development Cost Calculator", category: "software", icon: "mobile",
    seoTitle: "Mobile App Cost Calculator: Effort Estimate",
    description: "Estimate the effort to build an iOS and Android app, see what drives it, and convert it to a cost with your own day rate.",
    intro: "Estimate the effort to build an iOS and Android app and see what drives it: platforms, screens, backend, payments, notifications and offline use.",
    who: "Founders and businesses planning a customer, employee or companion app.",
    assumptions: "mobile",
    fields: [
      { name: "platform", label: "Platform approach", type: "select", options: opts(PLATFORMS), def: "cross-platform" },
      { name: "screens", label: "Number of screens", type: "number", def: 12 },
      { name: "screenComplexity", label: "Typical screen complexity", type: "select", options: [["simple", "Simple"], ["standard", "Standard"], ["complex", "Complex (maps, media, custom interactions)"]], def: "standard" },
      { name: "auth", label: "User authentication", type: "select", options: [["none", "None"], ["standard", "Email/social sign-in"], ["sso", "Company single sign-on"]], def: "standard" },
      { name: "backend", label: "Backend", type: "select", options: [["existing", "Use an existing API"], ["new", "New backend and API needed"]], def: "existing" },
      { name: "payments", label: "Payments", type: "checkbox", def: false },
      { name: "push", label: "Push notifications", type: "checkbox", def: true },
      { name: "offline", label: "Offline data and sync", type: "checkbox", def: false },
      { name: "admin", label: "Admin dashboard", type: "select", options: [["none", "None"], ["basic", "Basic"], ["advanced", "Advanced"]], def: "none" },
      { name: "testing", label: "Testing level", type: "select", options: [["basic", "Basic"], ["standard", "Standard"], ["extensive", "Extensive"]], def: "standard" },
      { name: "dayRate", label: "Your assumed day rate (£, optional)", type: "number", def: "", help: "Leave blank to see effort only." },
    ],
    formulas: [
      "Build days = set-up + screens × days per screen × platform multiplier + authentication + backend + payments + notifications + offline + admin + store releases",
      "Adjusted days = build days × (1 + testing %) × (1 + project management %)",
      "Range and cost as for the software calculator",
    ],
    limits: [
      "Starting assumptions for planning only; edit them to suit.",
      "Separate native apps roughly duplicate screen effort; cross-platform shares most of it.",
      "Excludes developer account fees, test devices, licences and ongoing maintenance.",
    ],
    links: [
      ["Mobile app development", "/services/software-development/mobile-app-development"],
      ["How to publish an app on the App Store and Google Play", "/resources/guides/how-to-publish-an-app"],
      ["Native vs cross-platform", "/services/software-development/mobile-app-development#native-heading"],
    ],
  },
  {
    slug: "software-requirements-generator", title: "Software Requirements Generator", category: "software", icon: "requirements",
    seoTitle: "Free Software Requirements Generator (Draft)",
    description: "Turn your project idea into a structured draft of software requirements with numbered features, starting non-functional requirements and open questions.",
    intro: "Turn your project idea into a structured first draft of software requirements, with numbered features, starting non-functional requirements and open questions to resolve.",
    who: "Founders and business owners preparing to brief a development team.",
    fields: [
      { name: "projectName", label: "Project name", type: "text", def: "" },
      { name: "objective", label: "Business objective", type: "textarea", def: "", help: "What problem does it solve and for whom?" },
      { name: "users", label: "Target users (one per line)", type: "textarea", def: "" },
      { name: "roles", label: "User roles (one per line, optional)", type: "textarea", def: "" },
      { name: "features", label: "Main features (one per line)", type: "textarea", def: "" },
      { name: "platform", label: "Platform", type: "select", options: [["", "Not sure yet"], ["Web application", "Web application"], ["Mobile app (iOS and Android)", "Mobile app"], ["Web application and mobile app", "Web and mobile"]], def: "" },
      { name: "integrations", label: "Systems to integrate with (one per line, optional)", type: "textarea", def: "" },
      { name: "constraints", label: "Constraints (one per line, optional)", type: "textarea", def: "", help: "e.g. budget, deadline, regulation, existing technology." },
    ],
    formulas: [
      "Template-based: each line you enter becomes a numbered requirement (FR-01…) or integration (IR-01…).",
      "Starting non-functional requirements and open questions are added from a fixed checklist; questions are added for anything left blank.",
      "No AI is used and nothing is sent or stored: the draft is created in your browser.",
    ],
    limits: [
      "A starting point only; requirements need review by users, developers and testers.",
      "Acceptance criteria and priorities must be added.",
    ],
    links: [
      ["How to write a software requirements specification", "/resources/guides/software-requirements-specification-guide"],
      ["Software Requirements Specification (SRS) Template (Word)", "/resources/templates/software-requirements-specification-template"],
      ["Example: replacing spreadsheets with a web application", "/resources/case-studies/replace-spreadsheets-with-software"],
      ["Custom software development", "/services/software-development/custom-software-development"],
    ],
  },
  {
    slug: "mrr-arr-calculator", title: "SaaS MRR & ARR Calculator", category: "saas", icon: "saas",
    seoTitle: "MRR and ARR Calculator for SaaS",
    description: "Calculate MRR, ARR, churn and net new MRR, and project recurring revenue from this month's movements. Formulas explained.",
    intro: "Calculate monthly and annual recurring revenue, customer churn and net new MRR, with a simple projection based on this month's movements.",
    who: "SaaS founders, finance leads and product managers tracking subscription revenue.",
    fields: [
      { name: "customers", label: "Paying customers at start of month", type: "number", def: 200 },
      { name: "averageMonthlyRevenue", label: "Average monthly revenue per customer (£)", type: "number", def: 50, help: "Recurring subscription revenue only, excluding one-off fees and VAT." },
      { name: "newCustomers", label: "New customers this month", type: "number", def: 20 },
      { name: "lostCustomers", label: "Customers lost this month", type: "number", def: 10 },
      { name: "expansionMRR", label: "Expansion MRR this month (£, optional)", type: "number", def: 0, help: "Extra recurring revenue from upgrades or add-ons." },
      { name: "projectionMonths", label: "Projection period (months)", type: "number", def: 12 },
    ],
    formulas: [
      "MRR = paying customers × average monthly revenue per customer",
      "Churn rate = customers lost ÷ customers at start of month",
      "Net new MRR = new MRR − churned MRR + expansion MRR",
      "ARR = MRR × 12",
      "Projection: customers(t) = customers(t−1) × (1 − churn rate) + new customers; MRR(t) = customers(t) × average revenue × (1 + expansion MRR ÷ starting MRR)^t",
    ],
    limits: [
      "Uses one month's movements as a constant trend; real growth and churn vary.",
      "Assumes every customer pays the average price; mixed plans change the picture.",
      "Excludes contraction (downgrades) unless netted into expansion.",
    ],
    links: [
      ["How to build a SaaS MVP", "/resources/guides/how-to-build-a-saas-mvp"],
      ["MVP and SaaS development", "/services/software-development/mvp-saas-development"],
    ],
  },
  {
    slug: "saas-pricing-calculator", title: "SaaS Pricing Calculator", category: "saas", icon: "pricing",
    seoTitle: "SaaS Pricing Calculator: Revenue and Break-Even",
    description: "Model subscription revenue, payment fees, per-customer costs, contribution and break-even customers for your SaaS price.",
    intro: "Model monthly revenue, payment fees, per-customer costs, contribution and break-even for a subscription price. Revenue is not profit, and this tool keeps them separate.",
    who: "Founders and product teams testing a subscription price against their costs.",
    fields: [
      { name: "price", label: "Monthly price per customer (£, excluding VAT)", type: "number", def: 49 },
      { name: "customers", label: "Number of paying customers", type: "number", def: 120 },
      { name: "paymentFeePct", label: "Payment processing fee (%)", type: "number", def: 1.5, help: "Use your payment provider's actual rate." },
      { name: "paymentFeeFixed", label: "Fixed fee per payment (£)", type: "number", def: 0.2 },
      { name: "costPerCustomer", label: "Other cost per customer per month (£)", type: "number", def: 4, help: "e.g. hosting, AI usage, email, support tools." },
      { name: "fixedMonthlyCosts", label: "Fixed monthly costs you want to include (£)", type: "number", def: 3000, help: "Only the costs you enter here are deducted." },
    ],
    formulas: [
      "Revenue = price × customers",
      "Payment fees = customers × (price × fee % + fixed fee)",
      "Contribution = revenue − payment fees − per-customer costs",
      "After fixed costs = contribution − fixed monthly costs entered",
      "Break-even customers = fixed costs ÷ contribution per customer, rounded up",
    ],
    limits: [
      "All customers assumed on one price, paying monthly.",
      "Excludes VAT, refunds, discounts, failed payments and tax.",
    ],
    links: [
      ["How to build a SaaS MVP", "/resources/guides/how-to-build-a-saas-mvp"],
      ["Enterprise SaaS", "/industries/enterprise-saas"],
    ],
  },
  {
    slug: "database-storage-estimator", title: "Database Storage Estimator", category: "tech", icon: "database",
    seoTitle: "Database Storage Estimator: Size and Growth",
    description: "Estimate database and backup storage as your data grows, with allowances for indexes and storage overhead.",
    intro: "Estimate how much database and backup storage you will need as your data grows, with allowances for indexes and storage overhead.",
    who: "Developers, architects and IT leads sizing a database or cloud storage budget.",
    fields: [
      { name: "records", label: "Current number of records (rows or documents)", type: "number", def: 1000000 },
      { name: "avgRecordBytes", label: "Average record size (bytes)", type: "number", def: 1000, help: "Measure a sample if possible; 1 KB ≈ 1,000 bytes." },
      { name: "growthPct", label: "Annual growth (%)", type: "number", def: 50 },
      { name: "years", label: "Planning period (years)", type: "number", def: 3 },
      { name: "indexPct", label: "Index allowance (% of data)", type: "number", def: 30 },
      { name: "overheadPct", label: "Storage engine overhead (%)", type: "number", def: 20 },
      { name: "backupCopies", label: "Full backup copies retained", type: "number", def: 7 },
      { name: "backupCompressionPct", label: "Backup compression (%)", type: "number", def: 0 },
    ],
    formulas: [
      "Projected records = records × (1 + growth %)^years",
      "Raw data = projected records × average record size",
      "Database size = raw data × (1 + index %) × (1 + overhead %)",
      "Backups = database size × copies retained × (1 − compression %)",
      "Sizes in binary units (1 GiB = 1,073,741,824 bytes)",
    ],
    limits: [
      "Real storage depends on the database engine, data types, document structure, fragmentation and workload.",
      "Incremental or snapshot backups often use far less than full copies.",
      "Index and overhead percentages are allowances to adjust once you can measure a real sample.",
    ],
    links: [
      ["PostgreSQL database design guide", "/resources/guides/postgresql-database-design"],
      ["Database design and development", "/services/enterprise-cloud/database-design"],
    ],
  },
  {
    slug: "cloud-hosting-cost-planner", title: "Cloud Hosting Cost Planner", category: "tech", icon: "cloud",
    seoTitle: "Cloud Hosting Cost Planner: Monthly Budget",
    description: "Build a transparent monthly cloud budget from your own prices for compute, storage, database, data transfer, backups and monitoring.",
    intro: "Build a transparent monthly hosting budget from your own unit prices for compute, storage, database, data transfer, backups, monitoring and extra environments.",
    who: "Technical leads and finance teams planning cloud running costs.",
    // Made-up sample numbers for the "Fill illustrative example" button; not provider prices.
    example: { instances: 2, instanceHourlyRate: 0.05, hoursPerMonth: 730, storageGB: 100, storageRate: 0.08, databaseMonthly: 60, egressGB: 200, egressRate: 0.07, backupGB: 150, backupRate: 0.02, monitoringMonthly: 15, nonProdEnvs: 1, nonProdPct: 50 },
    fields: [
      { name: "instances", label: "Compute instances", type: "number", def: 0 },
      { name: "instanceHourlyRate", label: "Price per instance-hour (£)", type: "number", def: 0, help: "Take this from your provider's pricing page or calculator." },
      { name: "hoursPerMonth", label: "Hours running per month", type: "number", def: 730, help: "730 ≈ always on." },
      { name: "storageGB", label: "Storage (GB)", type: "number", def: 0 },
      { name: "storageRate", label: "Storage price per GB-month (£)", type: "number", def: 0 },
      { name: "databaseMonthly", label: "Managed database per month (£)", type: "number", def: 0 },
      { name: "egressGB", label: "Outbound data per month (GB)", type: "number", def: 0 },
      { name: "egressRate", label: "Outbound data price per GB (£)", type: "number", def: 0 },
      { name: "backupGB", label: "Backup storage (GB)", type: "number", def: 0 },
      { name: "backupRate", label: "Backup price per GB-month (£)", type: "number", def: 0 },
      { name: "monitoringMonthly", label: "Monitoring and logging per month (£)", type: "number", def: 0 },
      { name: "nonProdEnvs", label: "Non-production environments (e.g. staging)", type: "number", def: 0 },
      { name: "nonProdPct", label: "Size of each non-production environment (% of production)", type: "number", def: 50 },
    ],
    formulas: [
      "Compute = instances × hourly price × hours per month",
      "Storage, backups = GB × price per GB-month; data transfer = GB × price per GB",
      "Production = sum of all lines",
      "Non-production = production × environments × size %",
      "Annual = monthly × 12",
    ],
    limits: [
      "No live or built-in provider prices: the example button fills in made-up sample numbers for illustration only.",
      "Excludes request charges, licences, support plans, reserved-instance discounts and VAT.",
    ],
    links: [
      ["AWS cloud development", "/technologies/aws-cloud"],
      ["Cloud solutions and DevOps", "/services/enterprise-cloud/cloud-devops"],
      ["Migrating an on-premises application to AWS", "/resources/case-studies/on-premise-to-aws-migration"],
    ],
  },
  {
    slug: "api-integration-checker", title: "API Integration Complexity Checker", category: "tech", icon: "api",
    seoTitle: "API Integration Complexity Checker",
    description: "Rate the complexity of connecting your systems and get a tailored integration checklist covering auth, sync, limits and security.",
    intro: "Answer nine questions about the systems you need to connect to get a complexity rating and a tailored integration checklist.",
    who: "Product owners, developers and IT leads planning integrations between business systems.",
    fields: API_QUESTIONS.map((q) => ({ name: q.id, label: q.label, type: "radio", options: q.options.map((o, i) => [String(i), o[0]]) })),
    formulas: [
      "Each answer scores 0–3 (number of systems) or 0–2 (other questions); maximum 19.",
      "Bands: 0–4 Low; 5–9 Moderate; 10–14 High; 15–19 Very high.",
      "Checklist items are added for each risk factor you select.",
    ],
    limits: [
      "Does not inspect real APIs; undocumented behaviour is the most common surprise.",
      "Equal weighting; one very difficult system can dominate in practice.",
    ],
    links: [
      ["REST API design guide", "/resources/guides/rest-api-design-guide"],
      ["ERP and CRM development", "/services/enterprise-cloud/erp-crm-development"],
      ["Hire Node.js developers", "/hire/nodejs-developers"],
    ],
  },
];

export const ASSUMPTION_SETS = { software: SOFTWARE_ASSUMPTIONS, mobile: MOBILE_ASSUMPTIONS };

/** Featured on the hub, chosen for usefulness (no usage data exists, so no "popular" label). */
export const FEATURED_TOOLS = ["ai-roi-calculator", "ai-readiness-assessment", "software-development-cost-calculator", "mrr-arr-calculator"];

/** Specified in the pack (section 8) but not built. Never shown as available. */
export const PLANNED_TOOLS = [
  "Website Development Cost Calculator", "MVP Development Estimator", "Software Project Timeline Estimator",
  "AI Automation Opportunity Finder", "AI Project Complexity Estimator", "AI Integration Readiness Checker",
  "SaaS Development Cost Calculator", "CRM Requirements Assessment", "ERP Requirements Assessment", "Technology Stack Selector",
];

export const toolPath = (t) => `${TOOLS_BASE}/${t.slug}`;
export const findTool = (slug) => TOOLS.find((t) => t.slug === slug);
