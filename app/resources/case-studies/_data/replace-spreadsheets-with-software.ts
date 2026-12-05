/*
 * /resources/case-studies/replace-spreadsheets-with-software (inventory B19).
 * Rewritten 5 Dec 2026 as a long-form illustrative case study.
 *
 * Content integrity: this is an ILLUSTRATIVE scenario (classification "illustrative" in
 * ./entries.ts). There is no client, no client name, no company size, no quotes and no
 * measured results. Benefits are written as expected benefits with how to measure them.
 * Keep it that way unless verified, client-approved project facts are supplied.
 *
 * The downloadable PDF is generated from this file: npm run case-study:pdf
 * Re-run it after editing, or the PDF will drift from the page.
 */
import type { Article } from "./articles";

export const REPLACE_SPREADSHEETS: Article = {
  crumb: "From Spreadsheets to Custom Software",
  industryLabel: "Any multi-team operation",
  banner:
    "This is an illustrative case study: a realistic, conceptual project scenario that shows how ClickMasters approaches replacing spreadsheets with custom software. It does not describe a specific client engagement, and it reports no measured results.",
  title: "From Spreadsheets to Custom Software: Transforming Business Operations with a Purpose-Built Solution",
  intro:
    "Most businesses do not decide to run on spreadsheets. It happens gradually. A workbook is created to track orders or jobs, it works well, and so more people start using it. Columns are added, tabs multiply, formulas grow, and before long several departments depend on a set of files that nobody designed as a business system.\n\nThis illustrative case study follows that journey through to its sensible conclusion: replacing spreadsheet-dependent processes with a purpose-built web application. It covers how to recognise the point at which spreadsheets start holding the business back, how a replacement is scoped and designed, how spreadsheet data is migrated safely, and how to judge whether custom software, better spreadsheet automation or an off-the-shelf product is the right answer for you.",
  mobileToc: true,
  glance: [
    { label: "Type", value: "Illustrative case study (conceptual scenario)" },
    { label: "Starting point", value: "Shared Excel workbooks used by several teams" },
    { label: "Outcome sought", value: "One reliable system for data, workflow and reporting" },
    { label: "Approach", value: "Discovery, workflow mapping, phased build and migration" },
  ],
  sections: [
    {
      title: "Executive Summary",
      toc: "Executive summary",
      variant: "highlight",
      md: "This case study describes how a growing business could **replace spreadsheets with software** built around its own processes. In the scenario, customer records, pricing, orders, scheduling and reporting are spread across shared Excel workbooks. The files work, but only because experienced staff know which version to trust, which formulas not to touch and which report to rebuild every Monday.\n\nThe proposed solution is a custom web application with a single central database, structured data entry with validation, role-based permissions, approval workflows, automated notifications, dashboards and a full audit trail. Spreadsheet data is cleaned and migrated through scripted, repeatable imports, and each module replaces its workbook only once the business trusts it.\n\nBecause this is an illustrative scenario rather than a completed client project, no figures for time saved, cost reduction or return on investment are claimed. Instead, the case study explains which improvements a business can reasonably expect and how to measure them before and after go-live.",
    },
    {
      title: "The Business Challenge: When Spreadsheets Become a Business Bottleneck",
      toc: "The business challenge",
      md: "Consider a growing business, for example a distributor, a field-service company or a professional services firm, where several teams rely on the same set of workbooks:\n\n- **Sales** maintain a customer list and a pricing workbook with customer-specific rates and discounts.\n- **Operations** plan jobs or deliveries in a scheduling spreadsheet that copies data from the sales file.\n- **Finance** export figures from both into a third workbook for invoicing checks and month-end reporting.\n- **Managers** rebuild a weekly performance report by hand from all three.\n\nEach file was created for a good reason by someone who understood the job. The problem is not that anyone did anything wrong. The problem is that the business has outgrown a tool designed for individual analysis, and it is now using that tool as its operational system.\n\nThe symptoms are familiar: a question as simple as \"what price did we agree with this customer?\" needs a phone call to the one person who knows; a new starter takes weeks to learn which tab is current; and a single mistyped value can flow silently into an invoice or a delivery plan.",
    },
    {
      title: "Why Traditional Spreadsheets Become Difficult to Scale",
      toc: "Why spreadsheets do not scale",
      md: "Spreadsheets are excellent at what they were built for: flexible calculation and analysis by one person or a small group. They become difficult to scale because the qualities that make them flexible are the same qualities that make them fragile as a shared business system.\n\n| Spreadsheet characteristic | Why it helps at first | Why it hurts at scale |\n|---|---|---|\n| Anyone can change anything | Fast to adapt, no IT involvement | No control over who changes prices, records or formulas |\n| Data and logic live in the same cells | Easy to see and tweak a calculation | Business rules are hidden, copied and silently broken |\n| Files can be copied freely | Easy to share and work offline | Several versions of the truth, each slightly different |\n| No fixed structure | Any layout, any column | Inconsistent formats, duplicates and free-text values |\n| One file per purpose | Simple to start | Data re-keyed between files, with errors at each hand-off |\n| Built-in charts and pivots | Quick, ad hoc reporting | Reports rebuilt by hand, so they are slow and hard to repeat |\n\nCloud spreadsheet tools have improved co-authoring and version history, which helps. They do not, on their own, provide relational data, enforced validation, granular permissions, workflow or a reliable audit trail of business events. Those are the capabilities a business system needs once processes, rather than calculations, depend on the file.",
    },
    {
      title: "The Operational Problems",
      toc: "Operational problems",
      tone: "problem",
      md: "In the scenario, discovery workshops and a review of the workbooks surface eight recurring problems. None of them is dramatic on its own; together they consume time, create risk and make the business harder to grow.",
      cards: [
        { icon: "versions", title: "Multiple spreadsheet versions", text: "Files are emailed, downloaded and saved as copies such as \"Pricing_final_v3.xlsx\". Staff are never fully sure which copy is current, and changes made in one are lost in another." },
        { icon: "duplicates", title: "Duplicate and inconsistent records", text: "The same customer appears under several spellings, product codes are typed differently, and dates use mixed formats, so totals and lookups quietly disagree." },
        { icon: "entry", title: "Manual data entry", text: "Information is typed into one workbook and then re-keyed into another. Each re-keying step is an opportunity for error and a drain on staff time." },
        { icon: "formula", title: "Formula and calculation risks", text: "Formulas have been extended, copied and overwritten by different people over years. A hard-coded value or a broken range can produce a wrong number that looks entirely plausible." },
        { icon: "permissions", title: "Limited user permissions", text: "Sheet protection is easy to bypass and coarse. It is difficult to let sales view prices while allowing only managers to change them." },
        { icon: "visibility", title: "Poor workflow visibility", text: "Approval status lives in colour coding, comments and email threads. Nobody can see at a glance what is waiting, for whom, and for how long." },
        { icon: "reporting", title: "Manual reporting", text: "Weekly and monthly reports are assembled by hand from several files. They arrive late, take skilled time to produce and are hard to reproduce exactly." },
        { icon: "audit", title: "Lack of audit history", text: "There is no dependable record of who changed a price, a quantity or a status, or when. Investigating a disputed invoice means guesswork." },
      ],
    },
    {
      title: "Understanding the Existing Business Process",
      toc: "Mapping the current process",
      md: "A spreadsheet replacement fails when it copies the files instead of the work. So the first phase studies how the business actually operates, including the parts that only exist in people's habits.\n\n### What discovery covers\n\n- **Workbook inventory.** Every file in scope, who owns it, who edits it, how often, and which other files it feeds.\n- **Observation sessions.** Short sessions watching people use the spreadsheets for real tasks. This is where undocumented workarounds appear, such as a colour that means \"do not invoice yet\".\n- **Formula catalogue.** Each important formula is listed with the rule it represents in plain English and the person who relies on it.\n- **Data profiling.** Counting duplicates, blanks, inconsistent formats and orphaned rows, so the migration effort is understood before it is estimated.\n- **Decision points.** Where approvals, exceptions and hand-offs between teams happen today, and what triggers them.\n\n### What discovery produces\n\nThe output is a current-state process map, a list of the real data entities hiding in the workbooks (customers, contacts, products, price agreements, orders, jobs, invoices), a prioritised requirements list and a clear statement of what is out of scope. Our guide to [writing a software requirements specification](/resources/guides/software-requirements-specification-guide) explains how much of this needs to be written down for a project of this kind.\n\n> **Decision point:** where two workbooks calculate the same thing differently, the business decides which rule is correct before anything is built. Software makes rules consistent; it cannot decide which rule is right.",
    },
    {
      title: "The Proposed Custom Software Solution",
      toc: "The proposed solution",
      md: "The recommended solution in this scenario is a secure, browser-based business application that becomes the single place where operational data is created, changed, approved and reported on. It is [custom software development](/services/softwaredevelopment/custom-software-development) in the practical sense: built around the business's own pricing rules and workflow, which are part of how it competes, rather than forcing the business to adopt a generic process.\n\nThree principles shape the design:\n\n1. **Start with the data, not the screens.** A clean data model, with each customer, product and order stored once and linked properly, solves many problems that look like interface problems.\n2. **Turn formulas into rules.** Each agreed rule is rebuilt as tested business logic, checked against historical spreadsheet results so the new system produces the numbers people expect.\n3. **Keep what people like about spreadsheets.** Fast, keyboard-friendly tables, bulk editing, filtering and export to Excel or CSV for ad hoc analysis. The spreadsheet stops being the master record; it does not have to disappear from people's working lives.\n\nThe first release covers the foundation every other process depends on (customers, products and pricing), followed by orders or jobs, then scheduling, then reporting. Each module replaces its workbook only when it has been tested and accepted by the people who use it.",
    },
    {
      title: "Core Software Features",
      toc: "Core software features",
      md: "Each feature below maps directly to one or more of the operational problems identified earlier. Features that do not solve a real problem in the current process are deliberately left out of the first release.",
      cards: [
        { icon: "database", title: "Centralised database", text: "One relational database holds every record once, with links between customers, products, orders and documents. No more copies, and no more conflicting versions." },
        { icon: "form", title: "Structured data entry", text: "Purpose-built forms and editable tables with dropdowns, lookups and sensible defaults, so information is captured in a consistent format first time." },
        { icon: "validation", title: "Data validation", text: "Rules check entries as they are made: required fields, valid ranges, correct formats and duplicate warnings, before bad data can spread." },
        { icon: "roles", title: "Role-based access control", text: "Each role sees and changes only what it should. Sales can quote, managers approve price changes, and finance can lock completed periods." },
        { icon: "workflow", title: "Workflow and approval management", text: "Requests, approvals and hand-offs follow defined steps with clear status, so work no longer waits unnoticed in an inbox." },
        { icon: "notify", title: "Automated notifications", text: "Email or in-app alerts when something needs attention: an approval is due, a job is overdue or a value falls outside agreed limits." },
        { icon: "dashboard", title: "Reporting dashboards", text: "Live dashboards and scheduled reports generated from the same data everyone works with, replacing reports rebuilt by hand." },
        { icon: "documents", title: "Document management", text: "Contracts, delivery notes and supporting files attached to the records they belong to, with access controlled by the same permissions." },
        { icon: "search", title: "Search and filtering", text: "Fast search across records and saved filters for common views, so finding the right customer or order takes seconds rather than scrolling tabs." },
        { icon: "integrations", title: "Third-party integrations", text: "Connections to accounting, CRM, ERP or e-commerce systems through their APIs, so data flows between systems instead of being re-keyed." },
        { icon: "audit", title: "Audit trails", text: "Every change recorded with the user, the time, and the before and after values. Disputes and compliance questions can be answered from facts." },
      ],
    },
    {
      title: "How Spreadsheet Data Is Migrated into Software",
      toc: "Data migration",
      md: "Spreadsheet to software migration is where many projects slip, because spreadsheet data is almost always messier than it looks. A safe migration treats the data as a project in its own right.\n\n1. **Profile the data.** Automated checks report duplicates, blanks, inconsistent formats, invalid values and rows that refer to records that no longer exist.\n2. **Map every column.** Each spreadsheet column is mapped to a field in the new data model, with transformation rules (for example, splitting a combined \"name and town\" column, or normalising date formats).\n3. **Clean with the business.** Staff who know the data agree which duplicates to merge and which values are correct. Each decision is recorded so it can be applied consistently.\n4. **Script the import.** The migration is written as repeatable scripts rather than a one-off copy and paste, so it can be run, checked and improved many times in a test environment.\n5. **Reconcile.** Counts, totals and spot checks are compared between the spreadsheets and the application until they agree, and any differences are explained.\n6. **Run in parallel, briefly.** For an agreed short period, key figures are compared between the old and new processes.\n7. **Cut over and retire.** Once a module is trusted, its workbook is made read-only, then archived, so two sources of truth cannot drift apart.\n\n| Common spreadsheet issue | How the migration handles it |\n|---|---|\n| The same customer under several spellings | Fuzzy matching proposes merges; the business confirms them; the decision is logged |\n| Free-text values in a status column | Mapped to a fixed list of statuses; unmapped values are reported for review |\n| Hard-coded numbers in place of formulas | Flagged during profiling and checked against the agreed rule |\n| Historical rows nobody uses | Archived in a read-only form rather than migrated into live tables |\n| Personal data with no clear purpose | Reviewed against data protection obligations before it is carried over |",
    },
    {
      title: "Custom Software Architecture and Technology Considerations",
      toc: "Architecture",
      md: "Business owners do not need to choose frameworks, but it helps to understand the building blocks of a proper spreadsheet replacement application and why each one matters.",
      diagram: "architecture",
      after:
        "| Building block | What it does in plain English | Why it matters |\n|---|---|---|\n| Frontend application | The screens people use in their browser: tables, forms, dashboards | Must be at least as quick to use as the spreadsheet, or people will drift back to it |\n| Backend APIs and business logic | The part that applies your rules: pricing, approvals, calculations | Rules live in one tested place instead of being copied between cells |\n| Centralised database | Stores every record once, with links between related records | Constraints stop impossible data, such as an order with no customer |\n| Authentication and authorisation | Confirms who someone is, then what they are allowed to do | Ideally single sign-on with your existing Microsoft or Google accounts |\n| Role-based permissions | Groups permissions by job role rather than by individual | Enforced on the server, so they cannot be bypassed like sheet protection |\n| Data validation | Checks every entry, both in the form and again on the server | Bad data is stopped at the point of entry, not discovered at month-end |\n| Import and transformation | Brings spreadsheet and partner data in through checked, repeatable routines | New data from suppliers or customers can still arrive as files, safely |\n| Data integrity and duplicate detection | Unique rules and matching checks when records are created or imported | Prevents the duplicate customers that caused problems in the first place |\n| Reporting and dashboards | Reads from the live database, or a reporting copy for heavy analysis | Everyone sees the same figures, produced the same way every time |\n| Integrations | Connects to CRM, ERP, accounting and other systems through their APIs | Removes re-keying and keeps each system's data in step |\n| Backups and data protection | Automated backups, tested restores, encryption and access logging | Supports UK GDPR obligations and protects the business if something goes wrong |\n| Testing and maintenance | Automated tests for business rules, monitoring and planned updates | Keeps the system reliable as rules change and the business grows |\n\n### Technology choices\n\nThe stack is chosen for the problem, the client's existing environment and who will maintain the system, not to follow fashion. For a data-heavy business application like this one, a relational database such as PostgreSQL is a natural fit because the data is structured and integrity matters. Typical options for the application itself are a [React](/technologies/react) or [Next.js](/technologies/nextjs) frontend with a [Node.js](/technologies/nodejs) or [Laravel](/technologies/laravel) backend, hosted on a managed cloud platform such as [AWS](/technologies/aws-cloud). Careful [database design](/services/enterprise-cloud/database-design) matters more to the long-term success of the system than any framework choice.",
    },
    {
      title: "Implementation Roadmap",
      toc: "Implementation roadmap",
      md: "The roadmap below shows the stages a project like this typically follows. Durations depend on scope, data quality and how quickly decisions can be made, so they are agreed after discovery rather than assumed in advance.",
      steps: [
        { title: "Discovery and requirements", text: "Interviews, observation sessions and workbook review. Agree objectives, users, priorities and what is out of scope for the first release." },
        { title: "Workflow mapping", text: "Map the current process and design the future one: who does what, in which order, with which approvals and exceptions." },
        { title: "System architecture", text: "Design the data model, permissions, integrations and hosting. Decide how the system will be secured, backed up and monitored." },
        { title: "UI/UX design", text: "Prototype key screens with real users. Pay particular attention to data-entry speed, tables and the views each role uses every day." },
        { title: "Development", text: "Build in short iterations, module by module, with working software shown to users regularly so feedback arrives early." },
        { title: "Data migration", text: "Profile, clean and map the spreadsheet data, then rehearse the scripted import until it reconciles with the source files." },
        { title: "Quality assurance", text: "Automated tests for business rules, user acceptance testing with the people who know the edge cases, plus security and permission checks." },
        { title: "User training", text: "Role-based training, short guides and named champions in each team who can help colleagues during the first weeks." },
        { title: "Launch and ongoing support", text: "Go live module by module, retire each workbook formally, then monitor, support and improve the system as the business evolves." },
      ],
    },
    {
      title: "Business Benefits and Operational Improvements",
      toc: "Expected benefits",
      md: "Because this is an illustrative scenario, the improvements below are **expected benefits, not measured results**. Their size in any real project depends on how much manual work, rework and risk the spreadsheets currently involve. The responsible approach is to record a baseline before the project starts and measure again after each module goes live.\n\n| Area | Expected improvement | How to measure it |\n|---|---|---|\n| Data quality | One record per customer and product, validated at entry | Duplicate and error counts before and after migration |\n| Staff time | Less re-keying and no manual report assembly | Hours spent on data entry and reporting, logged for a typical month |\n| Control | Changes limited by role, with approvals where they matter | Number of unapproved or untraceable changes found in reviews |\n| Visibility | Live status of work, approvals and exceptions | Time taken to answer common operational questions |\n| Accountability | Full history of who changed what and when | Time taken to investigate a disputed record |\n| Onboarding | New starters learn one system instead of many files | Time until a new team member works unaided |\n| Growth | Processes that hold up as users, volume and sites increase | Ability to add users or locations without new workbooks |\n\nA well-built system also creates a foundation for further [business process automation](/services/aiservices/ai-automation), such as automatically reading incoming documents or flagging unusual orders, once the underlying data is reliable. Automation built on top of messy spreadsheets tends to automate the mess.",
    },
    {
      title: "When Should a Business Replace Excel with Custom Software?",
      toc: "When to replace Excel",
      md: "Not every spreadsheet should become an application. Spreadsheets remain the right tool for analysis, modelling and one-off work. The question is whether a particular workbook has quietly become a business-critical system. If several of these statements are true, it probably has:\n\n- [ ] More than a few people edit the same file, and changes are sometimes overwritten or lost.\n- [ ] Copies of the file circulate, and people are unsure which one is current.\n- [ ] The same data is typed into more than one workbook or system.\n- [ ] Important rules live in formulas that only one or two people understand.\n- [ ] Approvals and status are tracked through colours, comments or email.\n- [ ] Reports are rebuilt by hand every week or month.\n- [ ] You cannot easily tell who changed a value, or when.\n- [ ] The file holds personal or commercially sensitive data that not everyone should see.\n- [ ] The business would be seriously disrupted if the file were corrupted or its owner left.\n\nOn the other hand, if one person maintains the workbook, the process rarely changes and the data is not sensitive, improving the spreadsheet is usually the better investment. For a wider view of the warning signs, read our article [from spreadsheets to smart business software](/resources/blog/from-spreadsheets-to-smart-business-software).",
    },
    {
      title: "Custom Software vs Spreadsheet Automation vs Off-the-Shelf Software",
      toc: "Comparing the options",
      md: "There are three realistic routes away from fragile spreadsheets. Each is the right answer for some businesses, so the options are compared honestly before anything is built.\n\n| | Spreadsheet automation | Off-the-shelf software | Custom software |\n|---|---|---|---|\n| What it is | Improving the existing workbooks with macros, scripts, cloud co-authoring, structured tables and low-code flows | A ready-made product, such as an inventory, CRM, job management or ERP system | A business application designed and built around your own processes |\n| Best suited to | Small teams, simple processes, limited users | Processes that are close to industry standard | Processes that are distinctive, complex or a source of competitive advantage |\n| Speed to start | Fastest | Fast, once a product is chosen and configured | Slower; delivered in phases |\n| Upfront cost | Lowest | Low to moderate, plus ongoing subscriptions | Highest upfront; no per-user licence fees for the software you own |\n| Fit to your process | Limited by what spreadsheets can do | You adapt to the product | Built to fit, and changes as you change |\n| Control, permissions and audit | Basic | Usually good | Designed to your exact requirements |\n| Integrations | Fragile, often manual | Depends on the product's connectors | Built for the systems you use |\n| Main risk | The same fragility returns as the business grows | Heavy customisation, or workarounds outside the product | Poor scoping; needs a capable development partner |\n\nIn this scenario, the business's customer-specific pricing and scheduling logic is unusual and central to how it wins work, so a focused custom application is justified. Where processes are standard, an off-the-shelf product is often the better first step, and where the core need is accounting or stock control, an [ERP or CRM solution](/services/enterprise-cloud/erp-crm-development) may fit better. Our [custom software vs off-the-shelf software guide](/resources/guides/custom-software-vs-off-the-shelf-software) covers total cost of ownership in more detail, and the [cost section of our custom software page](/services/softwaredevelopment/custom-software-development#cost-heading) explains what drives budgets.",
    },
    {
      title: "Key Lessons for Business Decision-Makers",
      toc: "Key lessons",
      variant: "highlight",
      md: "- **Treat critical spreadsheets as systems.** If the business cannot operate without a workbook, it deserves the same controls as any other business system.\n- **Fix the data model first.** Duplicate and inconsistent records are a design problem, and a database solves them only if the model is right.\n- **Make hidden rules visible.** Every formula that matters should be written down, agreed and tested before it is rebuilt.\n- **Involve the heaviest spreadsheet users early.** They know the edge cases, and their support decides whether the new system is adopted.\n- **Match spreadsheet speed.** Keyboard-friendly tables, bulk edits and exports are requirements, not extras.\n- **Migrate in phases and retire files formally.** Read-only, then archived, so two systems never run side by side for long.\n- **Measure honestly.** Record a baseline before you start, so you can show what changed after go-live.\n- **Choose the simplest option that works.** Build custom software where it creates real advantage, and use proven products where it does not.",
    },
  ],
  faqs: [
    {
      q: "What does it mean to replace spreadsheets with software?",
      a: [
        "It means moving business-critical processes that currently run on shared spreadsheets into a proper business application with a central database, structured data entry, user permissions, workflow and reporting. The spreadsheets are usually kept for analysis and exports, but they stop being the master record.",
      ],
    },
    {
      q: "Is custom software better than Excel?",
      a: [
        "Not in every case. Excel is excellent for analysis, modelling and work done by one person or a small team. Custom software is better when many people share the same data, when the process involves approvals and hand-offs, and when you need control, validation and an audit trail. Many businesses use both: software for operations and Excel for analysis.",
      ],
    },
    {
      q: "How much does it cost to replace spreadsheets with custom software?",
      a: [
        "Cost depends on the number of processes and users, the complexity of the business rules, the condition of the data and the integrations required. A focused application replacing a small set of workbooks is a very different project from a system spanning several departments. The [custom software cost guidance on our service page](/services/softwaredevelopment/custom-software-development#cost-heading) explains the main factors, and a discovery phase produces an estimate based on your actual scope.",
      ],
    },
    {
      q: "How long does a spreadsheet to software migration take?",
      a: [
        "Timescales depend on scope, data quality and how quickly decisions can be made. Phased delivery helps: a first module covering the most important records can go live before the rest of the system is complete, so the business benefits earlier and risk is reduced. A realistic timeline is agreed after discovery rather than promised in advance.",
      ],
    },
    {
      q: "Will we lose our existing spreadsheet data?",
      a: [
        "No. Existing data is profiled, cleaned with your team's input and migrated through repeatable, scripted imports that are tested and reconciled against the original files. The original workbooks are kept as read-only archives after cut-over, so nothing is lost.",
      ],
    },
    {
      q: "Can we still export data to Excel after moving to custom software?",
      a: [
        "Yes, and we recommend it. Export to Excel or CSV lets people continue to analyse data in a familiar way. The difference is that the export is a copy taken from a single, reliable source rather than a competing version of the truth.",
      ],
    },
    {
      q: "Can the new system integrate with our accounting, CRM or ERP software?",
      a: [
        "In most cases, yes. Modern accounting, CRM and ERP products provide APIs that allow customers, orders, invoices and stock to be synchronised. Which data flows in which direction, and which system is the master for each type of record, is agreed during architecture design.",
      ],
    },
    {
      q: "Is this case study based on a real client?",
      a: [
        "No. This is an illustrative case study, a conceptual scenario that shows how ClickMasters approaches this type of project. It does not describe a specific client, and the benefits described are expected benefits rather than measured results.",
      ],
    },
  ],
  download: {
    href: "/resources/case-studies/files/replace-spreadsheets-with-software.pdf",
    fileName: "ClickMasters-From-Spreadsheets-to-Custom-Software.pdf",
    label: "Download the Case Study",
    text: "Keep a PDF copy of this case study, including the readiness checklist and options comparison, to share with your team.",
  },
  related: [
    {
      label: "Related case studies",
      links: [
        { label: "Document Management System with Search and Retention", href: "/resources/case-studies/document-management-system" },
        { label: "Building a Custom Customer Portal", href: "/resources/case-studies/customer-portal-development" },
        { label: "Migrating a Microsoft Access Database to a Web Application", href: "/resources/case-studies/access-database-to-web-app" },
        { label: "Job Management System for a Trades Business", href: "/resources/case-studies/job-management-system" },
        { label: "Digitising Paper Forms into Online Workflows", href: "/resources/case-studies/digitise-paper-forms" },
      ],
    },
    {
      label: "Guides and articles",
      links: [
        { label: "Custom software vs off-the-shelf software", href: "/resources/guides/custom-software-vs-off-the-shelf-software" },
        { label: "How to write a software requirements specification", href: "/resources/guides/software-requirements-specification-guide" },
        { label: "From spreadsheets to smart business software", href: "/resources/blog/from-spreadsheets-to-smart-business-software" },
      ],
    },
    {
      label: "Services",
      links: [
        { label: "Custom software development", href: "/services/softwaredevelopment/custom-software-development" },
        { label: "Software development services", href: "/services/softwaredevelopment" },
        { label: "Web application development", href: "/services/softwaredevelopment/web-application-development" },
        { label: "Database design", href: "/services/enterprise-cloud/database-design" },
      ],
    },
  ],
  cta: {
    text: "Is your business running on spreadsheets? Tell us how your workbooks are used today, and we will give you an honest view of whether custom software, an off-the-shelf product or better spreadsheets is the right next step",
    href: "/contact",
  },
};
