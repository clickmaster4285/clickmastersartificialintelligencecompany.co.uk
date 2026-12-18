/*
 * Guide H73: Custom Software vs Off-the-Shelf Software (text written 3 Dec 2026).
 * Brief, SEO set-up and validation: custom-software-vs-off-the-shelf-content-report/.
 *
 * Kept in its own module because of its length; registered in ./articles.ts under the
 * slug "custom-software-vs-off-the-shelf-software". scripts/build-guide-pdf.mjs imports
 * this file directly to build the downloadable PDF, so re-run `npm run guide:pdf` after
 * editing the text.
 *
 * Rules followed: no invented statistics, prices, clients, testimonials or project results.
 * ClickMasters capabilities are limited to what the service pages already state.
 * Contextual body links (verified routes): /services/software-development (section 1),
 * /services/software-development/web-application-development (section 4), /services/software-development/mvp-saas-development
 * (section 8), /services/software-development/custom-software-development (section 13), plus the cost calculator
 * in section 9. Keyword owner: "custom software vs off-the-shelf software" (this page only).
 */
import type { GuideArticle } from "./articles";

const SLUG = "custom-software-vs-off-the-shelf-software";

export const CUSTOM_VS_OFF_THE_SHELF_PDF = {
  /** Served from public/; built by `npm run guide:pdf`. */
  href: `/resources/guides/files/${SLUG}.pdf`,
  fileName: "ClickMasters-Custom-Software-vs-Off-the-Shelf-Guide-2026.pdf",
  label: "Download the guide (PDF)",
  text: "The full guide, with the comparison table, cost-planning framework and decision checklist, as a printable PDF to share with your team.",
};

const INTRO = `Most UK businesses do not choose between custom and off-the-shelf software in the abstract. They choose because something specific has gone wrong: a spreadsheet has become a critical system, two tools refuse to share data, or a subscription no longer fits how the team works. The honest short answer is that **neither option is better in general**. Off-the-shelf software is usually the right starting point when your processes are standard and a mature product covers most of what you need. Custom software earns its cost when your processes are distinctive, integrations are essential, or the workarounds around packaged tools have become expensive.

> **The short answer:** buy when a mature product fits at least most of your essential requirements and the gaps are tolerable. Build when the gaps are costly, persistent and central to how you operate or compete. Many organisations end up doing both: they buy the commodity and build the difference.

This guide explains how each option works, compares them across fifteen practical factors, sets out the real advantages and drawbacks of each, and walks through scenarios for startups, SMEs, enterprises and specialist sectors. It also covers total cost of ownership, security and UK GDPR, the signs that it is time to move from packaged to bespoke software, and a decision checklist you can use before you commit budget. You can also download the whole guide as a PDF to share with colleagues.`;

const S_UNDERSTANDING = `Custom software, also called bespoke software, is software designed and built for one organisation's requirements rather than for a broad market. Instead of adapting your processes to a product, the product is shaped around your processes, rules, data and users.

### How bespoke software is designed around your requirements

A custom project normally starts with discovery: mapping how work happens today, who is involved, where time is lost and what a better process would look like. Those findings become requirements, user roles and a prioritised list of features. The software is then designed, built and tested in stages, so the people who will use it can review working versions and correct course early. A written [software requirements specification](/resources/guides/software-requirements-specification-guide) is often the bridge between the business conversation and the build.

### What makes it "custom"

- **Business-specific workflows.** Approval chains, pricing rules, scheduling logic or compliance steps are modelled as they actually work in your organisation, including the exceptions that generic tools tend to ignore.
- **Tailored functionality.** You build the features you need and leave out the ones you do not, which usually means simpler screens for each type of user.
- **Integration with existing platforms.** The software can be designed to exchange data with your accounting package, CRM, e-commerce platform, warehouse system or data warehouse, using their APIs or other supported methods.
- **Custom architecture.** Hosting, database design and structure are chosen to suit your expected volumes, security needs and the skills of whoever will maintain the system.
- **Scalability and future development.** New modules, user groups or integrations can be added when the business needs them, rather than when a vendor's roadmap allows.

### Typical examples

- **Workflow management systems:** job tracking, approvals, case management or field-service scheduling built around a specific operating model.
- **Business portals:** customer, supplier or partner portals where people place orders, check status, upload documents or download reports.
- **Internal systems:** a single operational system that replaces a collection of spreadsheets, shared mailboxes and manual re-keying.
- **Specialised operational platforms:** quoting engines, pricing tools, compliance tracking or production planning where the logic itself is part of the business's expertise.

### Maintenance and ownership considerations

Custom software is an asset that needs looking after. Someone has to host it, monitor it, apply security updates, fix defects and develop it further. Ownership of the source code and intellectual property is set by the contract with whoever builds it, so it should be agreed in writing before work starts. You should also expect repository access, technical documentation and deployment details, so that another team could maintain the system if needed.

Custom development is only one of several approaches. Depending on the problem, the right answer might be a web application, a mobile app, an integration between existing products or a new SaaS product. Our overview of [software development services](/services/software-development) explains how these approaches differ and when each one fits.`;

const S_OFF_THE_SHELF = `Off-the-shelf software, also called ready-made, packaged or commercial off-the-shelf (COTS) software, is a product built once by a vendor and sold to many customers. Most business products are now delivered as software as a service (SaaS): you sign up, configure the product and access it through a browser or app, while the vendor runs the infrastructure.

### How it works

- **Standard functionality.** The product is designed around the most common needs of its target market. Accounting, payroll, email, document storage, help desks and many CRM systems are typical examples.
- **Subscription and licensing arrangements.** You usually pay a recurring fee, often per user, per month or per year, sometimes in feature tiers. Some products are still sold with a perpetual licence plus an annual maintenance fee. Either way, you are buying the right to use the software under the vendor's terms, not ownership of it.
- **Prebuilt integrations.** Many products offer connectors to popular tools, a public API or an app marketplace. The depth and reliability of these integrations vary considerably between vendors.
- **Configuration options.** Settings, custom fields, workflow rules, templates and user permissions let you adapt the product within limits the vendor has designed.
- **Vendor support.** Help centres, documentation, training material and support desks are part of the offer, with service levels that depend on your plan.
- **Product updates.** The vendor releases new features, fixes and security patches, normally without any action from you for cloud products.

### Common limitations

Configuration only goes so far. When a requirement falls outside what the vendor designed for, you face a choice between changing your process, adding another tool, building an extension, or living with a manual workaround. You also depend on the vendor's decisions about pricing, features and the product's future.

> **Worth remembering:** ready-made software is often an excellent choice. If a mature product already meets your essential requirements, buying it is usually faster, cheaper and less risky than building the same functionality yourself.`;

const S_COMPARISON = `The table compares the two options in general terms. Individual products and individual custom projects vary, so treat each row as a question to check rather than a fixed rule.

| Factor | Custom software | Off-the-shelf software |
|---|---|---|
| **Initial investment** | Higher: discovery, design, development and testing are paid for before or during the build | Lower: setup, configuration and the first subscription or licence fees |
| **Ongoing costs** | Hosting, monitoring, maintenance, security updates and further development | Subscription or licence fees for as long as you use it, often rising with users or tiers, plus any add-ons |
| **Implementation timeline** | Longer: depends on scope, integrations and how quickly decisions are made; a focused first release shortens it | Often shorter for standard needs, although configuration, data migration and training still take time |
| **Customisation** | Built around your processes, rules and terminology | Configurable within the vendor's limits; deeper changes may need add-ons, workarounds or process changes |
| **Scalability** | Depends on the architecture chosen; can be designed for expected growth | Usually scales well for standard use; costs and plan limits may change as you grow |
| **Integration capabilities** | Designed around the systems you use, subject to what those systems allow | Limited to the vendor's API, connectors and marketplace |
| **Data ownership and control** | You decide where data lives and how it is structured; contract terms still matter | Data sits in the vendor's platform under its terms; export options vary |
| **Security responsibilities** | You, or your development and hosting partners, are responsible for the application's security | The vendor secures the platform; you remain responsible for configuration, access and how you use it |
| **Maintenance** | Your responsibility, usually through an internal team or a support agreement | Handled by the vendor on its schedule |
| **Technical support** | From your development partner or internal team, on agreed terms | From the vendor, at the service level of your plan |
| **Vendor dependency** | Lower dependence on a product vendor, but you depend on whoever maintains the code | Higher: the vendor controls pricing, features and the product's future |
| **Long-term flexibility** | High, if the code is well structured, documented and owned by you | Limited to the product's direction and configuration options |
| **Business process alignment** | Close fit to how you work, if requirements are captured well | You adapt processes to the product, which can be useful where its process is good practice |
| **Product updates** | You decide what changes and when, and you pay for it | Regular updates from the vendor, including changes you did not ask for |
| **Licensing arrangements** | Ownership and licence terms are set in the development contract | Subscription or licence; you buy the right to use, not to own |

### What the differences mean in practice

- **The cost profile is different, not simply higher or lower.** Custom software moves cost to the start; off-the-shelf software spreads it over time. Which is cheaper depends on the period you assess, the number of users and how much workaround effort each option leaves.
- **Control and responsibility come together.** With custom software you decide the roadmap, but you also own maintenance, security and continuity. With a product, the vendor carries much of that work, and also makes the decisions.
- **Fit is the deciding factor more often than features.** A product with hundreds of features can still fail a business if one essential workflow does not fit. A custom system with fewer features can succeed because it does the essential things exactly right.
- **Integration requirements often settle the question.** If your systems must share data reliably and the products you are considering cannot do it, that gap tends to grow with the business.

### The hybrid option

The choice is rarely all or nothing. A common pattern is to buy commodity functions such as accounting, payroll, email and document storage, then build the parts that differentiate you, such as a customer portal, a pricing engine or an operational system, with integrations connecting the two. This keeps custom development focused where it adds the most value.`;

const S_CUSTOM_ADVANTAGES = `When it is well planned, built and maintained, custom software offers advantages that packaged products find hard to match.

- **Designed for specific business needs.** The software reflects your processes, terminology and rules, so staff no longer need to translate what they do into a generic product's way of thinking.
- **Greater control over workflows.** You decide how work moves between people and stages, which checks are mandatory and what happens in the exceptions that matter to you.
- **Tailored functionality.** Each type of user sees the features they need, which can reduce training time and mistakes compared with a crowded general-purpose interface.
- **Flexible integrations.** Data can move automatically between the new system and the tools you already rely on, removing re-keying and conflicting records. Many custom systems are delivered as browser-based applications for exactly this reason; [web application development](/services/software-development/web-application-development) covers portals, internal tools and dashboards that sit between existing systems.
- **Potential for long-term scalability.** An architecture sized for your expected growth can absorb more users, data and locations without a forced move to a different product or pricing tier.
- **Control over product direction.** You decide which features come next and when, rather than waiting for a vendor to prioritise them, or to remove a feature you rely on.
- **Support for distinctive operational processes.** Where the way you work is part of your competitive advantage, custom software can protect and strengthen it instead of flattening it into an industry standard.

> **Decision point:** these benefits are not automatic. They depend on clear requirements, sound architecture, disciplined delivery, proper testing and ongoing maintenance. Poorly scoped custom software can be harder to live with than a well-chosen product.`;

const S_CUSTOM_CHALLENGES = `Custom software has real costs and risks. Understanding them in advance is the best way to manage them.

- **Initial development investment.** You pay for design, development and testing before the full benefit arrives. Budgets need to include running costs after launch, not only the build.
- **Planning and discovery requirements.** Good custom software needs time from the people who know the process. Skipping discovery is one of the most common reasons projects build the wrong thing.
- **Development timelines.** A bespoke system takes longer to deliver than signing up to a product. Timelines depend on scope, integrations, data quality and how quickly decisions are made.
- **Testing and quality assurance.** Every workflow, permission and integration has to be tested, ideally with automated tests, so that future changes do not break existing behaviour.
- **Ongoing maintenance.** Frameworks, libraries and hosting platforms change. Security patches, dependency updates and bug fixes continue for as long as the system is used.
- **Technical support requirements.** Users need somewhere to report problems, and someone needs to monitor the system and respond to incidents.
- **Scope management.** Without clear priorities, the list of "small additions" grows until budgets and timelines slip.
- **Dependence on development expertise.** You need access to people who understand the code. If that knowledge sits with one developer or one supplier and is not documented, continuity is at risk.

### How to manage these challenges

1. **Start with discovery** and confirm that a product could not do the job before committing to a build.
2. **Release a focused first version** that solves the most valuable problem, then extend it based on real use.
3. **Agree a prioritisation and change process** so new ideas are weighed against budget and time.
4. **Insist on automated testing, documentation and code in a repository you control.**
5. **Agree ownership, hosting and support terms in the contract** before development begins.
6. **Budget for maintenance from day one,** as a recurring cost rather than a surprise.`;

const S_OTS_ADVANTAGES = `For many needs, buying a product is the sensible default.

- **Faster implementation in suitable situations.** When a product fits your requirements, you can often start using it after configuration, data import and training, without a development phase.
- **Established features.** Mature products have been shaped by many customers over time, and their workflows often reflect accepted practice in their category.
- **Existing documentation.** Help centres, user guides, training videos and user communities reduce the effort needed to onboard staff.
- **Vendor-provided support.** The vendor handles hosting, fixes and support, within the terms of your plan.
- **Standard integrations where available.** Popular products often connect to other common tools with little or no development effort.
- **Predictable licensing structures where offered.** Fixed per-user or tiered pricing makes the regular cost easy to forecast, at least until your usage or the vendor's prices change.
- **Less need to build common functionality from scratch.** Accounting, payroll, email and document storage are solved problems. Rebuilding them rarely creates any advantage.

> **Decision point:** if a product meets your essential requirements and the remaining gaps can be handled with modest process changes, buying is usually the lower-risk route.`;

const S_OTS_DISADVANTAGES = `The drawbacks of off-the-shelf software usually appear over time, as the business grows or diverges from the product's typical customer. They vary considerably by product and vendor.

- **Limited customisation.** Configuration stops at the boundaries the vendor has set. Requirements beyond them lead to workarounds, add-ons or process changes.
- **Unnecessary features.** Products built for a wide market include features you will not use, which can add complexity to screens, training and permissions.
- **Subscription costs.** Fees continue for as long as you use the product and often rise with users, data volumes or the tier needed for one essential feature. Vendors can change their prices.
- **Integration constraints.** If the vendor's API does not expose the data or events you need, integrations may be unreliable, partial or impossible.
- **Vendor dependency.** The vendor decides on pricing, features, support levels and, ultimately, whether the product continues. Acquisitions and product retirements happen.
- **Product roadmap limitations.** A feature you need may never be built if it does not matter to the vendor's wider customer base.
- **Data migration and exit considerations.** Leaving a product means exporting data in a usable format, rebuilding integrations and retraining staff. Check export options and contract terms before you commit, not when you want to leave.
- **Difficulty supporting specialised workflows.** Processes that are unusual, regulated or central to your advantage are the ones a generic product is least likely to support well.`;

const S_SCENARIOS = `The right answer depends far more on requirements than on the size of the organisation. These scenarios show how the decision typically plays out.

### Startups

- **When ready-made software may be enough:** for internal operations such as accounting, email, CRM, help desk and project management. Early-stage teams rarely benefit from building these.
- **When custom software may be appropriate:** when the software *is* the product. If you are launching a platform customers will pay for, that core product usually has to be built, starting with a minimum viable product that tests the riskiest assumptions first. Our approach to [MVP and SaaS development](/services/software-development/mvp-saas-development) shows how a focused first release is scoped and then grown into a full product.
- **What should guide the decision:** whether the software is your offering or your back office, runway, and how quickly you need evidence from real users.

### Small businesses

- **When ready-made software may be enough:** in most cases. Small teams with standard processes are usually well served by mainstream products and simple integrations.
- **When custom software may be appropriate:** when one specific process, such as quoting, scheduling or job tracking, consumes significant time and no product handles it properly. A small, focused application or an integration is often more appropriate than a large system.
- **What should guide the decision:** the measurable cost of the problem, available budget and who will maintain the solution.

### Growing SMEs

- **When ready-made software may be enough:** while products still fit and the main issue is adopting them consistently across the team.
- **When custom software may be appropriate:** when the business runs on several disconnected tools, data is re-keyed between them, per-user costs are rising and reporting relies on spreadsheets assembled by hand.
- **What should guide the decision:** integration needs, the cost of manual work, planned growth in users and locations, and whether the processes that make you different are being constrained.

### Established enterprises

- **When ready-made software may be enough:** for commodity functions where enterprise products are mature, such as finance, HR, payroll and collaboration.
- **When custom software may be appropriate:** for differentiating processes, complex integration layers, legacy systems that need replacing in stages, or internal platforms used across many teams.
- **What should guide the decision:** architecture standards, security and compliance requirements, existing technology investments, internal engineering capacity and long-term ownership.

### E-commerce companies

- **When ready-made software may be enough:** for most online shops. Established e-commerce platforms with themes, apps and payment integrations cover standard selling well.
- **When custom software may be appropriate:** for complex pricing or B2B ordering, product configurators, unusual fulfilment models, or integrations between the shop, stock, warehouse and finance systems that apps cannot handle reliably.
- **What should guide the decision:** how standard your catalogue and checkout are, order volumes, and how many systems must stay in sync.

### Logistics businesses

- **When ready-made software may be enough:** where transport, warehouse or fleet products match your operating model and integrate with your customers' and carriers' systems.
- **When custom software may be appropriate:** for distinctive routing or allocation rules, customer tracking portals, driver or warehouse apps that need to work offline, and integrations with several carriers, customers and telematics sources.
- **What should guide the decision:** the variety of integrations, real-time data needs, field and offline requirements, and how far your operating model differs from the standard one.

### SaaS businesses

- **When ready-made software may be enough:** for everything around the product: billing, customer support, analytics, marketing and internal tools, where mature services exist.
- **When custom software may be appropriate:** for the product itself, and for the parts that make it distinctive, such as multi-tenant architecture, the core workflows and the integrations customers expect.
- **What should guide the decision:** where your differentiation lies. Build that; buy almost everything else.

### Organisations with complex internal processes

- **When ready-made software may be enough:** if a specialist product for your sector already models your processes well, and configuration covers the remaining gaps.
- **When custom software may be appropriate:** when processes involve many approvals, roles, rules or regulatory steps that products handle only through manual workarounds.
- **What should guide the decision:** the cost and risk of the current workarounds, auditability requirements and how often the rules change.

> **Decision point:** none of these scenarios means "always build". In each one, start by checking whether a mature product, or a product plus a small integration, would meet the essential requirements.`;

const S_COSTS = `Comparing the build price of custom software with the monthly fee of a product is misleading. The fair comparison is **total cost of ownership (TCO)**: everything you will spend to acquire, run, change and eventually leave each option over the same period.

### Cost components to include

| Cost component | Custom software | Off-the-shelf software |
|---|---|---|
| **Initial development or licence** | Discovery, design, development and testing | Setup fees and first-year subscription or licence |
| **Setup and configuration** | Environments, deployment pipelines, initial data set-up | Configuring workflows, fields, permissions and templates |
| **Integrations** | Built as part of the project or added later | Connectors, middleware or integration-platform subscriptions, or custom integration work |
| **Hosting and infrastructure** | Cloud hosting, databases, backups, monitoring | Usually included; premium tiers or storage may cost extra |
| **User licences** | Usually none for your own staff, though third-party services used by the system may charge | Per-user or tiered fees that grow with headcount |
| **Training** | Training on a system designed around existing processes | Training on the product's way of working |
| **Maintenance and support** | Support agreement or internal team time | Included in the subscription at your plan's level |
| **Security updates** | Dependency and platform patching, security testing | Applied by the vendor; your configuration still needs reviewing |
| **Software upgrades** | Framework and platform upgrades every few years | Included, though major changes may need retraining or reconfiguration |
| **Data migration** | Moving data from existing tools into the new system | Moving data into the product, and out again if you leave |
| **Vendor exit costs** | Handover to another supplier, if needed | Data export, rebuilding integrations, retraining and overlapping subscriptions |

### A practical cost-planning framework

1. **Choose the comparison period.** Use the period you realistically expect to rely on the system, often several years, and apply it to both options.
2. **List every cost component in the table** for each option, including internal staff time.
3. **Price the workarounds.** Estimate the time staff spend on manual steps, re-keying, reconciliation and spreadsheet reporting under each option, and convert it to cost using your own salary data.
4. **Model growth.** Recalculate both options with your expected user numbers, data volumes and locations at the end of the period, not just today's.
5. **Add risk and exit.** Include the cost of switching away from each option and the impact of a vendor price change or a key developer leaving.
6. **Compare the outcome, not only the cost.** Note what each option enables, such as faster quoting, fewer errors or new services, that a cost-only comparison will miss.

> **Worked example:** a business is choosing between a product priced per user and a custom system. In year one, the product is clearly cheaper. If the team doubles and staff still spend hours each week moving data between the product and a spreadsheet, the cumulative cost of licences and workarounds may overtake the custom system's build and running costs within the comparison period. If the team stays small and the gaps are minor, it may never do so. Only your own figures can show which applies.

We have not included market prices, because they vary widely with scope, supplier and product, and any single figure would mislead. To see how scope, integrations and your own day rates combine for a custom build, try our free [software development cost calculator](/resources/free-tools/software-development-cost-calculator), then compare the result with real quotes for the products on your shortlist.`;

const S_SECURITY = `Neither option is automatically more secure. Security depends on how the software is designed, configured, hosted, maintained and used, and the responsibilities are split differently.

- **Access control.** Both options should support role-based permissions so that people see only what they need. With a product, check whether its roles are granular enough for your organisation; with custom software, roles must be designed and tested deliberately.
- **Authentication.** Look for single sign-on with your identity provider, multi-factor authentication and sensible session controls. Products may reserve some of these for higher pricing tiers; in custom software they need to be specified and built.
- **Data protection.** Confirm encryption in transit and at rest, where data is stored and processed, and who can access it, including the vendor's or developer's own staff.
- **Security updates.** Vendors patch their platforms, but you rely on them doing so promptly. With custom software, your development partner or team must keep frameworks and dependencies up to date for as long as the system runs.
- **Vendor responsibilities.** For products, review the vendor's security documentation, certifications, incident notification terms and sub-processors. The NCSC's [cloud security principles](https://www.ncsc.gov.uk/collection/cloud/the-cloud-security-principles) are a useful framework for assessing cloud services.
- **Hosting arrangements.** For custom software, choose hosting, network controls, monitoring and logging appropriate to the data held. For products, check the hosting regions and resilience the vendor offers.
- **Backup and recovery.** Know how data is backed up, how quickly it can be restored and whether restores are tested. Some products back up their platform but do not offer easy point-in-time recovery of your own records.
- **Integration risks.** Every integration is a connection that needs secure credentials, limited permissions and monitoring. Many risks sit between systems rather than inside them.
- **UK GDPR considerations.** Where software processes personal data, the UK GDPR and the Data Protection Act 2018 apply. You need a lawful basis, appropriate security, data protection by design and by default, and suitable contracts with processors such as SaaS vendors and development or hosting partners. Higher-risk processing may require a [Data Protection Impact Assessment](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/). Compliance remains the responsibility of the organisation that controls the data, whichever option you choose.

If you are commissioning custom software, the UK government's voluntary [Software Security Code of Practice](https://www.gov.uk/government/publications/software-security-code-of-practice) sets out principles you can ask suppliers to follow.`;

const S_SWITCH = `Many businesses start with off-the-shelf tools, which is often the right decision at the time. These signs suggest the tools may now be holding the business back.

- **Disconnected business systems.** Customer, order, stock and finance information lives in separate tools that do not reliably share data.
- **Repeated manual processes.** Staff copy the same information between systems, chase approvals by email or rebuild the same report every week.
- **Increasing integration difficulties.** Connectors break, middleware costs grow, or the data you need is not available through the vendor's API.
- **Workarounds using spreadsheets.** Critical information lives in spreadsheets maintained alongside, or instead of, the official system.
- **Limited reporting capabilities.** Managers cannot get a reliable view of operations without manual consolidation.
- **Growing operational complexity.** More products, locations, customers or rules are being forced into a system designed for something simpler.
- **Unusual business requirements.** The processes that distinguish you are the ones the product supports least well.
- **Existing software restricting planned growth.** New services, markets or business models are being delayed because the software cannot support them.

### How to evaluate whether the investment is justified

1. **Quantify the problem.** Estimate the time lost to workarounds, the cost of errors and the opportunities delayed, using your own data.
2. **Re-check the market.** Products change. A different product, a higher tier or an integration may solve the problem more cheaply than a build.
3. **Consider a partial step.** A custom integration, portal or reporting layer around existing products may deliver most of the value at a fraction of the scope.
4. **Compare total cost of ownership** for the realistic options over the same period, using the framework above.
5. **Assess delivery capacity.** Make sure you have, or can contract, the time and expertise to specify, build, adopt and maintain the new system.
6. **Plan the transition.** Moving away from a product involves data migration, parallel running and retraining; include them in the decision.

> **Decision point:** a single sign on its own rarely justifies a build. Several signs together, especially when they affect the processes that matter most to customers or revenue, are a strong reason to investigate custom software properly.`;

const S_HOW_TO_CHOOSE = `A structured decision avoids two common mistakes: building something a product already does well, and forcing a product to do something it was never designed for.

### Step-by-step decision framework

1. **Define business objectives.** Describe the outcomes you need, such as fewer errors, faster turnaround, better reporting or a new service, before discussing features.
2. **Document current workflows.** Map how work happens today, including exceptions, workarounds and the systems involved.
3. **Identify essential functionality.** Separate must-haves from nice-to-haves. Products should be judged against the must-haves.
4. **Assess integration requirements.** List the systems that must share data, in which direction and how often.
5. **Calculate total ownership costs** for each realistic option over the same period, including workarounds and exit costs.
6. **Evaluate scalability.** Test each option against your expected users, data and locations in a few years' time.
7. **Review security and compliance.** Check authentication, access control, data location, backups and UK GDPR obligations for each option.
8. **Compare available vendors.** Shortlist products, run trials against your own scenarios and ask for trials. Do the same with development partners if you are considering a build.
9. **Consider internal technical resources.** Be realistic about who will own, administer and support the system.
10. **Plan for future maintenance.** Confirm how updates, support and further development will be handled and funded.

### Checklist before you make a purchase decision

- [ ] We have written down the business outcomes this software must deliver.
- [ ] We have mapped the current process, including workarounds and exceptions.
- [ ] We have a prioritised list of must-have requirements, agreed by the people who do the work.
- [ ] We have tested at least two products against our must-haves using our own scenarios, not just a vendor's sales pitch.
- [ ] We know which systems must integrate, and we have confirmed the integration methods each one supports.
- [ ] We have compared total cost of ownership for each option over the same period, including staff time and workarounds.
- [ ] We have modelled costs and limits at our expected size, not only our current size.
- [ ] We know where our data will be stored, how it is backed up and how we can export it.
- [ ] We have reviewed security, access control and UK GDPR responsibilities for each option.
- [ ] We have checked contract terms: pricing changes, service levels, data ownership and exit.
- [ ] If building, we have agreed code ownership, documentation, hosting and support terms in writing.
- [ ] We know who will own, administer and maintain the system after launch.

### How to interpret your answers

If a product passes your must-have tests and its total cost of ownership is acceptable at your expected size, buy it and spend your effort on adoption. If no product passes the must-haves, or the workarounds dominate the cost comparison, custom software, or a custom layer around existing products, deserves serious consideration. If you cannot answer several items on the checklist, that is the first piece of work to do, whichever option you choose.`;

const S_CLICKMASTERS = `If your assessment points towards a bespoke system, or you are not yet sure, a structured discovery process is the safest next step. Discovery maps your workflows, users, integrations and constraints, and tests whether an existing product could meet the need before any development is estimated. That way the decision rests on evidence rather than on a supplier's preference.

ClickMasters Artificial Intelligence Company designs, builds and supports software for UK businesses. Our [custom software development services](/services/software-development/custom-software-development) start with discovery workshops and answer the build-or-buy question honestly; if extending a product you already use would meet the need at lower cost, we will say so. Where a build is the right answer, projects are delivered in two-week sprints with regular progress reviews, under fixed-price or time-and-materials arrangements, with maintenance plans available after launch.

Depending on what the assessment shows, the work might be:

- **Custom software development:** bespoke business systems, workflow tools and integrations built around your processes.
- **Web application development:** customer and staff portals, internal tools and dashboards that run in the browser.
- **Mobile application development:** apps for customers or field teams, including offline use where needed.
- **MVP and SaaS development:** a focused first release of a product you plan to sell, designed to grow.
- **Software architecture and integrations:** connecting new and existing systems so data flows reliably between them.

Before talking to any supplier, including us, work through the checklist above. It will make every conversation more productive.`;

export const CUSTOM_VS_OFF_THE_SHELF_ARTICLE: GuideArticle = {
  crumb: "Custom Software vs Off-the-Shelf Software",
  typeLabel: "Comparison",
  audience:
    "UK business owners, founders, operations and IT leaders, and CTOs deciding whether to build bespoke software or buy a ready-made product.",
  notes: [],
  title: "Custom Software vs Off-the-Shelf Software: Which Is Right for You?",
  intro: INTRO,
  heroImage: true,
  mobileToc: true,
  download: CUSTOM_VS_OFF_THE_SHELF_PDF,
  sections: [
    { id: "understanding-custom-software", toc: "Understanding custom software", title: "Understanding Custom Software Development", md: S_UNDERSTANDING },
    { id: "what-is-off-the-shelf-software", toc: "What is off-the-shelf software?", title: "What Is Off-the-Shelf Software?", md: S_OFF_THE_SHELF,
      image: { src: "/assets/guides/custom-software-vs-off-the-shelf/build-your-own.webp", alt: "Multiple monitors showing colourful source code in a dark developer workspace", caption: "Custom software is written for your processes; off-the-shelf software is built once for many customers.", credit: "Unsplash License (unsplash.com/photos/v-jFS1AsHXo)" } },
    { id: "comparison", toc: "Complete comparison", title: "Custom Software vs Off-the-Shelf Software: Complete Comparison", md: S_COMPARISON },
    { id: "advantages-of-custom-software", toc: "Advantages of custom software", title: "Advantages of Custom Software", md: S_CUSTOM_ADVANTAGES,
      image: { src: "/assets/guides/custom-software-vs-off-the-shelf/plan-together.webp", alt: "Team planning a project with colourful sticky notes on a glass wall", caption: "Custom software starts with mapping how your business actually works.", credit: "Vitaly Gariev, Unsplash License (unsplash.com/photos/euNzbqwIIUI)" } },
    { id: "custom-software-challenges", toc: "Challenges of custom software", title: "Disadvantages and Challenges of Custom Software", md: S_CUSTOM_CHALLENGES },
    { id: "advantages-of-off-the-shelf-software", toc: "Advantages of off-the-shelf", title: "Advantages of Off-the-Shelf Software", md: S_OTS_ADVANTAGES,
      image: { src: "/assets/guides/custom-software-vs-off-the-shelf/ready-made-dashboards.webp", alt: "Laptop showing ready-made analytics dashboards and charts", caption: "Off-the-shelf tools give you proven features from day one.", credit: "Luke Chesser, Unsplash License (unsplash.com/photos/JKUTrJ4vK00)" } },
    { id: "disadvantages-of-off-the-shelf-software", toc: "Disadvantages of off-the-shelf", title: "Disadvantages of Off-the-Shelf Software", md: S_OTS_DISADVANTAGES },
    { id: "which-is-better", toc: "Which is better for your business?", title: "Custom vs Off-the-Shelf Software: Which Is Better for Different Businesses?", md: S_SCENARIOS,
      image: { src: "/assets/guides/custom-software-vs-off-the-shelf/weighing-the-options.webp", alt: "Two colleagues discussing options over a laptop in a glass-walled office", caption: "The right choice depends on your processes, growth plans and budget.", credit: "Vitaly Gariev, Unsplash License (unsplash.com/photos/qlLIFT8cceo)" } },
    { id: "costs", toc: "Costs and total cost of ownership", title: "How Much Does Custom Software vs Off-the-Shelf Software Cost?", md: S_COSTS },
    { id: "security-and-data", toc: "Security and data", title: "Custom Software vs Off-the-Shelf: Security and Data Considerations", md: S_SECURITY,
      image: { src: "/assets/guides/custom-software-vs-off-the-shelf/security-and-data.webp", alt: "Combination padlock resting on a computer keyboard, representing data security", caption: "Security and data ownership work differently in custom and off-the-shelf software.", credit: "Sasun Bughdaryan, Unsplash License (unsplash.com/photos/QP7RBa5r8HM)" } },
    { id: "when-to-switch", toc: "When to switch to custom software", title: "When Should You Switch from Off-the-Shelf to Custom Software?", md: S_SWITCH },
    { id: "how-to-choose", toc: "How to choose (with checklist)", title: "How to Choose the Right Software for Your Business", md: S_HOW_TO_CHOOSE,
      image: { src: "/assets/guides/custom-software-vs-off-the-shelf/choosing-a-partner.webp", alt: "Team with laptops around a conference table in a bright office, discussing a software decision", caption: "Involve the people who will use the software in the decision.", credit: "Ngital, Unsplash License (unsplash.com/photos/RdEFWm0N84o)" } },
    { id: "clickmasters", toc: "Working with ClickMasters", title: "Why Consider Custom Software Development with ClickMasters?", md: S_CLICKMASTERS },
  ],
  faqs: [
    { q: "What is the main difference between custom and off-the-shelf software?", a: ["Custom software is built for one organisation's processes and requirements, and its ownership is set by the development contract. Off-the-shelf software is a ready-made product sold to many customers, which you configure and use under the vendor's licence or subscription terms."] },
    { q: "Is custom software better than ready-made software?", a: ["Not in general. Custom software is better when your processes are distinctive, integrations are essential or packaged tools force costly workarounds. Ready-made software is better when a mature product meets your essential requirements, because it is usually quicker to adopt and carries less delivery risk."] },
    { q: "Is custom software more expensive?", a: ["It usually costs more at the start, because design and development are paid for up front. Over several years the comparison depends on user numbers, subscription increases, integration costs and the staff time lost to workarounds. Compare total cost of ownership over the same period rather than the build price against a monthly fee."] },
    { q: "How long does custom software development take?", a: ["It depends on scope, integrations, data migration and how quickly decisions are made. A focused first release that solves the most valuable problem can be delivered much sooner than a complete platform, and further features can follow in stages. A realistic timeline should come after discovery, not before it."] },
    { q: "Can off-the-shelf software be customised?", a: ["Yes, within limits. Most products offer configuration such as custom fields, workflow rules, templates and permissions, and many support add-ons or API integrations. Changes beyond what the vendor allows are usually not possible, or rely on extensions that need maintaining as the product changes."] },
    { q: "Who owns custom-developed software?", a: ["Ownership of source code and intellectual property is determined by the contract with the developer, so agree it in writing before work starts. Also make sure you will receive repository access, documentation and deployment details, so the system can be maintained by another team if necessary."] },
    { q: "Is custom software suitable for small businesses?", a: ["Sometimes. Most small businesses are well served by mainstream products. Custom software makes sense when one specific process costs significant time or money and no product handles it properly, and the solution is often a small, focused application or integration rather than a large system."] },
    { q: "Can custom software integrate with existing systems?", a: ["Usually, yes, provided the existing systems offer an API, data exports or another supported integration method. Integration options should be confirmed during discovery, because the capabilities of the systems you already use set the limits of what any new software can connect to."] },
    { q: "Which software option is better for a growing business?", a: ["Start with products while they fit, and review the decision as you grow. Custom software becomes more attractive when per-user costs rise, systems stop sharing data reliably, reporting depends on spreadsheets, or the processes that set you apart are constrained. A hybrid approach, keeping commodity products and building the differentiating layer, often suits growing businesses best."] },
    { q: "How do I calculate the total cost of software ownership?", a: ["Choose a comparison period, then add every cost for each option over that period: development or licences, setup, integrations, hosting, user fees, training, maintenance, security updates, upgrades, data migration and exit costs. Add the cost of staff time spent on workarounds, and recalculate at your expected future size, not just today's."] },
  ],
  relatedServices: [
    { label: "Software development services", href: "/services/software-development", text: "Every type of software we build, and how to choose the right service." },
    { label: "Custom software development", href: "/services/software-development/custom-software-development", text: "Bespoke systems designed around how your business works." },
    { label: "Web application development", href: "/services/software-development/web-application-development", text: "Portals, internal tools and dashboards that run in the browser." },
    { label: "MVP and SaaS development", href: "/services/software-development/mvp-saas-development", text: "A focused first release of a product you plan to sell, built to grow." },
  ],
  related: [
    {
      label: "Related guides",
      links: [
        { label: "How to Write a Software Requirements Specification (SRS)", href: "/resources/guides/software-requirements-specification-guide" },
        { label: "How to Budget for a Software Project", href: "/resources/guides/how-to-budget-a-software-project" },
        { label: "How to Build a SaaS MVP", href: "/resources/guides/how-to-build-a-saas-mvp" },
        { label: "Monolith vs Microservices: How to Choose", href: "/resources/guides/monolith-vs-microservices" },
      ],
    },
    {
      label: "Tools and examples",
      links: [
        { label: "Software development cost calculator", href: "/resources/free-tools/software-development-cost-calculator" },
        { label: "Case study: replacing spreadsheets with software", href: "/resources/case-studies/replace-spreadsheets-with-software" },
      ],
    },
    {
      label: "Further reading",
      links: [
        { label: "Why UK businesses are investing in custom software development", href: "/resources/blog/why-uk-businesses-invest-in-custom-software-development" },
        { label: "What disconnected business systems really cost", href: "/resources/blog/hidden-cost-of-disconnected-business-systems" },
      ],
    },
  ],
  references:
    "**References:** [NCSC: The cloud security principles](https://www.ncsc.gov.uk/collection/cloud/the-cloud-security-principles) · [ICO: Data protection impact assessments](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/) · [GOV.UK: Software Security Code of Practice](https://www.gov.uk/government/publications/software-security-code-of-practice)",
  footnotes: [],
  cta: {
    text: "Not sure whether to build or buy? Tell us about your processes, systems and goals, and we will give you an honest view of the options, including when an existing product would serve you better",
    href: "/contact",
    link: { anchor: "how our bespoke software projects work", href: "/services/software-development/custom-software-development" },
  },
};
