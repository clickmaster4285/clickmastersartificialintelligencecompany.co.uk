/*
 * /resources/case-studies/on-premise-to-aws-migration (inventory G62).
 * Moved out of ./articles.ts and rewritten 5 Dec 2026 as a long-form illustrative case study.
 *
 * Content integrity: this is an ILLUSTRATIVE scenario (classification "illustrative" in
 * ./entries.ts): a conceptual on-premises to AWS migration. No client, completed migration,
 * server or workload count, duration, downtime, cost saving or performance result is claimed.
 * The architecture is recommended, not a verified implementation; AWS services named are
 * examples of possible options only. No compliance or certification is claimed.
 *
 * The downloadable Word document is generated from this file: npm run case-study:docx
 * Re-run it after editing, or the download will drift from the page.
 */
import type { Article } from "./articles";

export const ON_PREMISE_TO_AWS: Article = {
  crumb: "On-Premises to AWS Migration",
  industryLabel: "Any (organisations running their own servers)",
  banner:
    "Illustrative Case Study — Conceptual On-Premises to AWS Migration. This page shows how ClickMasters would plan and run a migration from on-premises infrastructure to AWS. It does not describe a real client or completed migration; the architecture is recommended rather than a verified implementation, AWS services are named as examples only, and no timelines, downtime, savings or results are claimed.",
  title: "Modernising On-Premises Infrastructure Through AWS Cloud Migration",
  intro:
    "**On-premises to AWS migration** is the process of moving applications, databases and infrastructure from servers an organisation owns and runs itself, in an office comms room, a co-location rack or a private data centre, into Amazon Web Services. Organisations consider it when hardware is ageing, capacity is hard to plan, backups and disaster recovery are fragile, or teams spend more time maintaining servers than improving the systems the business depends on.\n\nA successful migration is much more than copying servers. Applications depend on each other, on databases, file shares, scheduled jobs and network rules; data must arrive complete and consistent; and the new environment needs identity, networking, security, monitoring and backup designed in from the start. This illustrative case study shows how our [AWS cloud development and migration](/technologies/aws-cloud) team would assess, plan and execute a staged migration, treating infrastructure, applications, databases, security, networking and operations as one programme rather than separate tasks.",
  heroLink: { label: "Explore AWS cloud development and migration", href: "/technologies/aws-cloud" },
  mobileToc: true,
  glance: [
    { label: "Type", value: "Illustrative case study (conceptual on-premises to AWS migration)" },
    { label: "Suited to", value: "UK organisations running business applications on their own servers or in a private data centre" },
    { label: "Approach", value: "Assess, choose a strategy per workload (the 7 Rs), build foundations, migrate in waves" },
    { label: "Design priorities", value: "Dependency mapping, secure landing zone, validated data, rehearsed cutover and rollback" },
  ],
  sections: [
    {
      title: "Project Overview",
      toc: "Project overview",
      variant: "highlight",
      md: "This conceptual project describes an organisation that runs its business applications and workloads on its own on-premises infrastructure and plans to move **appropriate** systems to AWS. Not every workload has to move, and not every workload should move in the same way. The programme covers:\n\n- **existing infrastructure assessment**: servers, storage, network and backups as they are today;\n- **workload discovery**: what runs where, who uses it and how critical it is;\n- **application dependencies**: which systems talk to which, and what breaks if one moves alone;\n- the **target AWS environment**: accounts, networking, security and operations;\n- **migration strategy selection** for each workload, from retiring it to re-architecting it;\n- **data transfer**, including database migration and final synchronisation;\n- **application validation** against agreed functional and performance checks;\n- **cutover planning** with rollback criteria;\n- **post-migration operations**: monitoring, backup, security and cost management.\n\nBecause this is an illustrative case study, no client, completed migration, server or workload count, project duration, downtime or cost saving is claimed. The architecture below is a **recommended approach**, not a verified implementation, and AWS services are named only as examples of possible options.",
      diagram: "aws-compare",
    },
    {
      title: "Common Infrastructure Challenges Driving Migration",
      toc: "Infrastructure challenges",
      tone: "problem",
      md: "These are common reasons organisations consider leaving on-premises infrastructure. They describe typical migration drivers, not verified facts about a particular client.",
      cards: [
        { icon: "it", title: "Ageing server infrastructure", text: "Servers approach the end of their supported life, and replacing them means a large, infrequent capital decision." },
        { icon: "settings", title: "Hardware maintenance", text: "Disk failures, firmware updates, warranties and spare parts all need attention from people who could be doing other work." },
        { icon: "rules", title: "Limited infrastructure flexibility", text: "Adding a test environment or a new application means buying, racking and configuring hardware first." },
        { icon: "scale", title: "Capacity planning difficulties", text: "Hardware is sized for peak demand years ahead, so it is either underused or running out of headroom." },
        { icon: "integrations", title: "Complex application dependencies", text: "Applications rely on shared databases, file shares, scheduled jobs and hard-coded addresses that are rarely documented." },
        { icon: "manual", title: "Manual server administration", text: "Patching, user changes and configuration are done by hand, so servers drift apart and changes are hard to repeat." },
        { icon: "monitor", title: "Fragmented monitoring", text: "Different tools, or none, watch different servers, so problems are often reported by users before they are seen by IT." },
        { icon: "retention", title: "Backup and disaster recovery limitations", text: "Backups may sit in the same building as the servers, and restores are trusted more often than they are tested." },
        { icon: "workflow", title: "Growing management overhead", text: "Each additional server, licence and network device adds to the time and specialist knowledge needed to keep things running." },
        { icon: "quota", title: "Changing workloads", text: "Seasonal peaks, new products and remote working are hard to support on fixed capacity." },
        { icon: "shield", title: "Inconsistent security controls", text: "Access rules, patch levels and logging differ between servers, making a consistent security baseline hard to maintain." },
      ],
    },
    {
      title: "Migration Readiness Assessment",
      toc: "Readiness assessment",
      md: "The assessment is the most important stage of any migration. Decisions made here, about what moves, in what order and in what form, determine the cost, risk and disruption of everything that follows. Discovery can combine automated tools, which collect server, utilisation and network connection data, with interviews and documentation reviews, because tools cannot tell you which workloads the business actually depends on.\n\nThe checklist below summarises what should be understood about the existing environment before any production workload moves.",
      diagram: "aws-assessment",
      after:
        "### Why dependency mapping matters\n\nInterconnected applications rarely fail loudly when one part moves without the others. Instead, a nightly job stops sending files, a report times out because its database is now across a network link, or an integration silently fails because a firewall rule references an old IP address. **Dependency mapping** records which servers, databases, file shares, services and external systems each application talks to, in which direction and how often. The result is used to group tightly coupled systems into the same **migration wave**, to plan network connectivity between on-premises and AWS while both are running, and to write test cases that prove each dependency still works after the move.",
    },
    {
      title: "AWS Migration Strategy: The 7 Rs",
      toc: "The 7 Rs",
      md: "AWS describes seven common migration strategies, often called the **7 Rs**. They are applied **per workload**, not to the whole estate: one organisation may retire some systems, rehost others quickly and re-architect the few where modernisation clearly pays off. Lifting and shifting everything is rarely the right answer, and neither is rewriting everything.",
      diagram: "aws-7rs",
      after:
        "| Strategy | What changes | Suitable scenario | Important considerations |\n|---|---|---|---|\n| Retire | The workload is switched off | Applications no longer used, or duplicated by another system | Confirm with owners; archive data that must be retained |\n| Retain | Nothing, for now | Workloads with recent hardware investment, strict constraints or no clear benefit from moving | Revisit later; plan connectivity if retained systems serve migrated ones |\n| Rehost | Infrastructure only; servers move largely unchanged | Moving quickly, or applications that cannot easily be changed | Fastest route, but existing inefficiencies move too; right-size afterwards |\n| Relocate | The hosting platform, at hypervisor or container-platform level | Large virtualised or containerised estates moving with minimal change | Depends on compatible platforms; limited architectural benefit on its own |\n| Repurchase | The application is replaced by another product, often SaaS | Commodity functions such as email, CRM or HR | Data migration, user retraining and integration changes |\n| Replatform | Targeted changes, such as moving a database to a managed service | Reducing operational effort without rewriting the application | Test compatibility carefully; modest code or configuration changes |\n| Refactor / re-architect | Application design, to use cloud-native capabilities | Applications that need significant change anyway for scale, agility or resilience | Highest effort and risk; best done after a stable migration |\n\nThe chosen strategy for each workload is recorded in the migration plan with its reasoning, so trade-offs between speed, cost and long-term benefit are explicit rather than assumed.",
    },
    {
      title: "Target AWS Architecture",
      toc: "Target architecture",
      md: "The recommended target environment separates public entry points from private application and data tiers, spreads critical components across more than one Availability Zone, and keeps security, identity, monitoring and backup as shared foundations. The layered view below is a **conceptual architecture**; the exact services depend on the assessment.",
      diagram: "aws-target",
      flows: [
        {
          title: "Migration journey: preparing the move",
          steps: [
            { title: "1. Existing on-premises environment", text: "Servers, databases, storage and network as they run today" },
            { title: "2. Infrastructure and application assessment", text: "Inventory, dependencies, baselines and strategy per workload" },
            { title: "3. Secure migration connectivity", text: "Encrypted network link between on-premises and AWS" },
            { title: "4. AWS landing zone", text: "Accounts, identity, networking, logging and guardrails in place" },
          ],
        },
        {
          title: "Migration journey: moving and running",
          steps: [
            { title: "5. Migration and data transfer", text: "Servers replicated, data copied and kept in sync until cutover" },
            { title: "6. Target AWS workloads", text: "Applications running in the new environment" },
            { title: "7. Application and database validation", text: "Functional, data and performance checks against agreed criteria" },
            { title: "8. Monitoring and operations", text: "Alerts, backups, security reviews and cost management" },
          ],
        },
      ],
      flowCaption: "The migration journey from the existing environment to operating workloads in AWS. Each stage has entry and exit criteria before the next begins.",
      after:
        "### Architecture layers\n\n| Layer | Purpose | Possible AWS options (examples only) |\n|---|---|---|\n| Account structure | Separate production, non-production, security and shared services | AWS Organizations, AWS Control Tower |\n| Virtual Private Cloud | Isolated network per environment | Amazon VPC |\n| Public and private subnets | Only load balancers public; applications and databases private | Subnets across multiple Availability Zones |\n| Routing and connectivity | Links to the office, data centre and users | AWS Site-to-Site VPN, AWS Direct Connect, Transit Gateway |\n| Compute | Run the application tiers | Amazon EC2, Auto Scaling, or containers on Amazon ECS where appropriate |\n| Databases | Managed or self-managed databases | Amazon RDS, Amazon Aurora, or databases on EC2 |\n| Storage | Files, objects and backups | Amazon S3, Amazon EBS, Amazon EFS or Amazon FSx |\n| Security and identity | Who can do what, and how data is protected | IAM, IAM Identity Center, AWS KMS, AWS Secrets Manager |\n| Monitoring and logging | Visibility of health, changes and activity | Amazon CloudWatch, AWS CloudTrail, AWS Config |\n| Backup and disaster recovery | Recover from failure or mistakes | AWS Backup, cross-Region copies where justified |\n\nWhich of these are used, and how, is a design decision made from the assessment, not a fixed template. Wider [enterprise cloud](/services/enterprise-cloud) services cover the full range of options.",
    },
    {
      title: "AWS Landing Zone and Cloud Foundations",
      toc: "Landing zone",
      md: "A **landing zone** is a prepared, secure, multi-account AWS environment that workloads move into. Building it before the first production migration avoids the most common cloud problem: workloads that arrive quickly in a single account with broad permissions, inconsistent networking and no central logging, and are then very hard to tidy up. Foundations are defined as **infrastructure as code**, so they are reviewable, repeatable and documented.",
      diagram: "aws-landing-zone",
      cards: [
        { icon: "tenant", title: "Account organisation", text: "Separate accounts for production, non-production, security tooling, logging and shared services, grouped by policy." },
        { icon: "key", title: "Identity and access management", text: "Single sign-on for people, roles rather than long-lived keys, and multi-factor authentication for privileged access." },
        { icon: "integrations", title: "Network design", text: "Planned address ranges that do not clash with on-premises networks, segmented VPCs and controlled connectivity." },
        { icon: "shield", title: "Security baselines", text: "Default encryption, blocked public storage, threat detection and guardrails that prevent risky configurations." },
        { icon: "monitor", title: "Logging and monitoring", text: "Central, protected logs of account activity and configuration changes, retained to an agreed policy." },
        { icon: "rules", title: "Governance", text: "Policies on allowed Regions, services and configurations, applied consistently across accounts." },
        { icon: "retention", title: "Backup strategy", text: "Backup policies by environment and data type, with copies protected from deletion and regularly restored." },
        { icon: "sales", title: "Resource tagging", text: "Tags for owner, environment, application and cost centre, so cost and responsibility are visible from day one." },
        { icon: "api", title: "Infrastructure provisioning", text: "Environments created from reviewed code, for example with Terraform or AWS CloudFormation, not by hand." },
        { icon: "roles", title: "Operational responsibilities", text: "Clear ownership of patching, monitoring, incident response and cost review, agreed before go-live." },
      ],
    },
    {
      title: "Data and Database Migration",
      toc: "Data migration",
      md: "Database migration requires much more than copying files. The data must arrive complete and consistent, the application must work with the target database, and the switch must happen at a planned moment with a fallback. Key considerations include:\n\n- **Database discovery:** engines, versions, sizes, schemas, stored procedures, jobs and every application that connects.\n- **Data classification:** which data is personal, confidential or regulated, and therefore how it must be handled in transit and in AWS.\n- **Data volume assessment:** total size and daily rate of change, which shape the transfer method and cutover window.\n- **Database and schema compatibility:** whether the same engine is kept (homogeneous) or changed (heterogeneous), and which objects need conversion.\n- **Data transfer planning:** online transfer over the network, or offline transfer for very large volumes where bandwidth is limited.\n- **Backup before migration:** verified, restorable backups taken before any production data is moved.\n- **Replication where appropriate:** continuous replication keeps the target in step while the source remains live, reducing the final cutover window.\n- **Migration downtime planning:** the cutover window agreed with the business, based on measured transfer and validation times.\n- **Final data synchronisation:** writes stopped at the source, last changes applied, then the target confirmed as complete.\n- **Data validation and integrity:** row counts, checksums, key business reports and reconciliation of totals compared between source and target.\n- **Database performance testing:** realistic queries and load run against the target before cutover.",
      flows: [
        {
          title: "Data migration flow",
          steps: [
            { title: "1. Discover and classify", text: "Databases, connections, sensitivity and volumes recorded" },
            { title: "2. Back up and prepare target", text: "Verified backups; target database and schema created" },
            { title: "3. Full load", text: "Initial copy of existing data to AWS" },
            { title: "4. Ongoing replication", text: "Changes captured and applied while the source stays live" },
            { title: "5. Validate and cut over", text: "Final sync, reconciliation checks, then applications switched" },
          ],
        },
      ],
      flowCaption: "A typical database migration flow. Replication is optional and depends on data volume, change rate and the acceptable cutover window.",
      after:
        "**Possible tools, not a verified implementation:** AWS Database Migration Service (AWS DMS) can perform full loads and ongoing change replication for many database engines, and its schema conversion capabilities can help with heterogeneous moves. Native database backup and restore, engine-native replication, or file transfer services such as AWS DataSync for file data may be simpler for some workloads. The right tool is chosen per database after testing. Our [database design](/services/enterprise-cloud/database-design) service covers schema review, conversion and performance tuning.",
    },
    {
      title: "Application Migration and Modernisation",
      toc: "Application migration",
      md: "Each application is checked for everything it needs to run correctly in its new environment:\n\n- **Application dependency analysis:** databases, services, file shares and external systems it calls or is called by.\n- **Operating system compatibility:** supported versions in AWS, and whether an upgrade should happen before, during or after the move.\n- **Runtime compatibility:** language runtimes, frameworks and middleware versions.\n- **Application configuration:** connection strings, hostnames, file paths and IP addresses that will change.\n- **Environment variables and secrets:** credentials moved into a secrets store, not copied into configuration files.\n- **Network access:** ports, firewall rules, internal DNS names and how users reach the application.\n- **Storage dependencies:** local disks, network shares and file uploads that need a new home.\n- **External integrations:** partners, payment providers and SaaS services that allow-list IP addresses or need updated endpoints.\n- **Deployment process:** how releases will be built and deployed in AWS, ideally through an automated pipeline.\n- **Application testing and performance validation:** functional tests and response-time checks against the on-premises baseline.\n\n### Rehosting is not the same as modernising\n\n| | Rehost (lift and shift) | Modernise (replatform or re-architect) |\n|---|---|---|\n| What moves | The server and application largely unchanged | The application, adapted to managed or cloud-native services |\n| Speed and risk | Faster, lower change risk | Slower, more change to test |\n| Operational effort | Similar to today: patching and server management remain | Reduced where managed services take over routine tasks |\n| Use of cloud capabilities | Limited until further work is done | Greater use of scaling, managed databases and automation |\n\nAn application is **not cloud-native simply because it runs on AWS**. A rehosted server still needs patching, still scales by hand and may still be a single point of failure. Rehosting is often a sensible first step; modernisation can follow, workload by workload, once the business is safely in the cloud. Where an application needs a deeper rebuild, our [custom software development](/services/softwaredevelopment/custom-software-development) and [microservices architecture](/services/softwaredevelopment/microservices-architecture) teams can help.",
    },
    {
      title: "Migration Execution Workflow",
      toc: "Execution workflow",
      md: "The migration itself follows a controlled sequence. Each stage has clear exit criteria before the next begins.",
      flows: [
        {
          title: "Plan",
          steps: [
            { title: "1. Discover existing infrastructure", text: "Servers, storage, network, backups and software" },
            { title: "2. Assess workloads and dependencies", text: "Criticality, baselines and dependency maps" },
            { title: "3. Select migration strategies", text: "One of the 7 Rs chosen for each workload" },
            { title: "4. Design the AWS target architecture", text: "Accounts, network, compute, data and operations" },
          ],
        },
        {
          title: "Prepare",
          steps: [
            { title: "5. Prepare the AWS landing zone", text: "Foundations built as code and reviewed" },
            { title: "6. Establish secure connectivity", text: "Encrypted link between on-premises and AWS" },
            { title: "7. Prepare backups and runbooks", text: "Verified backups and step-by-step migration and rollback runbooks" },
            { title: "8. Migrate a pilot workload", text: "A lower-risk workload proves the tools and process" },
          ],
        },
        {
          title: "Migrate and operate",
          steps: [
            { title: "9. Validate applications and data", text: "Functional, data and performance checks" },
            { title: "10. Migrate remaining workloads in waves", text: "Groups of related workloads moved together" },
            { title: "11. Execute production cutover", text: "Final sync, switch-over, smoke tests and sign-off" },
            { title: "12. Monitor and optimise", text: "Stabilise, right-size and improve" },
          ],
        },
      ],
      flowCaption: "The 12-stage migration execution workflow: plan, prepare, then migrate and operate.",
      after:
        "### Why pilots and migration waves matter\n\nA **pilot migration** moves a real but lower-risk workload first. It tests the connectivity, tooling, runbooks, monitoring and team roles end to end, and exposes gaps while the stakes are low. The remaining workloads then move in **migration waves**: groups of applications that depend on each other, sized so each wave can be tested, cut over and stabilised before the next begins. Waves reduce the blast radius of any problem, let lessons from each wave improve the next, and spread the change for users and support teams over manageable steps.",
    },
    {
      title: "Cutover, Downtime and Rollback Planning",
      toc: "Cutover and rollback",
      variant: "highlight",
      md: "Cutover is the moment production use switches from the old environment to AWS. It is planned and rehearsed in detail, because it is where most migration risk is concentrated.\n\n- **Migration window planning:** a window chosen around business cycles, based on rehearsal timings.\n- **Business impact assessment:** which teams, customers and processes are affected, and what manual workarounds exist.\n- **Maintenance window communication:** users, customers and suppliers told in advance, with reminders.\n- **Data synchronisation:** writes paused, final changes applied, reconciliation completed.\n- **DNS and routing changes where relevant:** record lifetimes (TTLs) lowered in advance so the switch takes effect quickly.\n- **Application smoke tests:** a prepared checklist of critical functions run immediately after switch-over.\n- **User acceptance checks:** nominated business users confirm key workflows before sign-off.\n- **Monitoring during cutover:** dashboards and alerts watched closely during and after the switch.\n- **Rollback criteria:** agreed in advance, such as failed smoke tests, data mismatches or unresolved critical errors by a set time.\n- **Recovery procedures:** a written, rehearsed rollback to the on-premises environment, which stays available until AWS is proven.\n- **Stakeholder communication:** a named lead, an agreed channel and go/no-go decision points.",
      diagram: "aws-cutover",
      after:
        "> **Downtime cannot be promised in advance.** The length of any outage depends on the workload's architecture, data volume, transfer strategy, use of replication, application dependencies and business requirements. Some workloads can move with only a brief interruption when replication is used; others need a longer planned window. The realistic figure comes from rehearsals, not assumptions, and zero-downtime claims should only be made where the architecture genuinely supports them.",
    },
    {
      title: "Cloud Security and Governance",
      toc: "Security and governance",
      md: "Security is a continuous responsibility before, during and after migration. Under the AWS shared responsibility model, AWS secures the underlying cloud infrastructure, while the organisation remains responsible for how it configures and uses services, its data, identities, operating systems and applications.",
      cards: [
        { icon: "key", title: "Identity and access management", text: "Central sign-in, role-based access and multi-factor authentication for all administrative access." },
        { icon: "permissions", title: "Least-privilege permissions", text: "People and services get only the permissions they need, reviewed regularly." },
        { icon: "integrations", title: "Network security", text: "Private subnets, security groups and controlled entry points; databases never exposed to the internet." },
        { icon: "shield", title: "Encryption at rest and in transit", text: "Encrypted storage, databases and backups, and encrypted connections including the migration link." },
        { icon: "privacy", title: "Secrets management", text: "Passwords and keys stored in a secrets service and rotated, not kept in code or configuration files." },
        { icon: "monitor", title: "Security monitoring", text: "Threat detection and alerts for suspicious activity and risky configuration changes." },
        { icon: "audit", title: "Logging and audit trails", text: "Protected logs of who did what, and when, across all accounts." },
        { icon: "validation", title: "Vulnerability management", text: "Regular patching and scanning of operating systems, images and dependencies." },
        { icon: "retention", title: "Backup protection", text: "Backups encrypted, separated and protected from accidental or malicious deletion." },
        { icon: "location", title: "Data residency", text: "Regions chosen to meet UK data location needs, such as the London Region, where contracts or policy require it." },
        { icon: "rules", title: "Governance and resource policies", text: "Organisation-wide guardrails on Regions, services and configurations." },
        { icon: "notify", title: "Incident response planning", text: "Documented, tested procedures for investigating and containing security incidents." },
      ],
      after:
        "These controls support an organisation's security and data protection obligations, but they do not by themselves demonstrate compliance with UK GDPR, industry regulations or any certification. That requires appropriate assessment of the organisation's own processes and responsibilities. Ongoing operation of these controls can be supported through our [cloud and DevOps](/services/enterprise-cloud/cloud-devops) practice.",
    },
    {
      title: "Monitoring, Reliability and Disaster Recovery",
      toc: "Monitoring and DR",
      md: "Operating in AWS is different from maintaining the old environment. Instead of watching physical servers and replacing failed parts, the team watches services, applications and costs, and relies on automation, redundancy and tested recovery. Key elements include:\n\n- **Infrastructure monitoring** of compute, storage, database and network health.\n- **Application monitoring** of response times, errors and key business transactions.\n- **Centralised logs** from all accounts and applications, searchable in one place.\n- **Alerting** routed to the right people, with thresholds tuned to avoid noise.\n- **Backup schedules** defined by data type and environment, with automated retention.\n- **Availability requirements** agreed per workload, which drive how many Availability Zones or Regions are used.\n- **Operational runbooks** for common tasks and failure scenarios.\n- **Incident response** with clear roles, escalation and post-incident reviews.\n\n### Recovery objectives\n\n| Term | Meaning | Why it matters |\n|---|---|---|\n| Recovery point objective (RPO) | The maximum acceptable amount of data loss, measured in time | Drives backup frequency and whether replication is needed |\n| Recovery time objective (RTO) | The maximum acceptable time to restore service | Drives architecture: restore from backup, warm standby or multi-site |\n| Disaster recovery testing | Regular, recorded recovery exercises | Proves the objectives can actually be met |\n\nRPO and RTO are business decisions agreed per workload. Tighter objectives cost more, so they should reflect the real impact of downtime and data loss rather than a single standard for everything.",
    },
    {
      title: "Post-Migration Optimisation",
      toc: "Optimisation",
      md: "Migration is the start of cloud operations, not the end. AWS costs do not fall automatically: **cost optimisation requires workload measurement, architecture decisions, ongoing monitoring and governance**. A rehosted environment sized like the old hardware can easily cost more than expected until it is tuned. Our free [cloud hosting cost planner](/resources/free-tools/cloud-hosting-cost-planner) can help build a transparent monthly budget from your own prices.",
      cards: [
        { icon: "scale", title: "Right-sizing compute", text: "Instance sizes adjusted to measured utilisation rather than the old hardware specification." },
        { icon: "database", title: "Storage optimisation", text: "Storage types and lifecycle rules matched to how often data is accessed." },
        { icon: "cache", title: "Database performance", text: "Query, index and instance tuning using real production metrics." },
        { icon: "sales", title: "Resource tagging", text: "Every resource tagged by owner, application and environment." },
        { icon: "reporting", title: "Cost visibility", text: "Budgets, alerts and regular cost reviews by application and team." },
        { icon: "dashboard", title: "Usage monitoring", text: "Idle resources identified; non-production environments scheduled to stop out of hours." },
        { icon: "invoice", title: "Reserved capacity and savings options", text: "Commitment-based pricing such as Savings Plans considered once steady usage is understood." },
        { icon: "quota", title: "Autoscaling where suitable", text: "Capacity that follows demand for workloads with variable load." },
        { icon: "api", title: "Infrastructure as code", text: "All changes made through reviewed code, keeping environments consistent." },
        { icon: "workflow", title: "Operational automation", text: "Patching, backups and routine tasks automated and monitored." },
        { icon: "shield", title: "Security posture reviews", text: "Regular reviews of findings, permissions and configurations." },
      ],
    },
    {
      title: "Potential Business Benefits",
      toc: "Business benefits",
      md: "The benefits below are **potential benefits** of a well-planned migration, not measured results. Actual outcomes depend on the workloads, decisions and operating model, and should be measured against the organisation's own baseline.\n\n- **Greater infrastructure flexibility**, with environments created when needed rather than when hardware arrives.\n- **More adaptable resource provisioning** for growth, peaks and new projects.\n- **Improved infrastructure visibility** through central monitoring, logging and tagging.\n- **Better support for changing workloads**, including scaling where the architecture allows it.\n- **Access to managed cloud services** for databases, storage, backup and security.\n- **More structured backup and recovery options**, with off-site copies and testable recovery.\n- **Reduced dependence on physical hardware management**, freeing time for higher-value work.\n- **Opportunities for application modernisation**, workload by workload.\n- **More consistent infrastructure automation** through infrastructure as code and pipelines.",
    },
    {
      title: "Migration Roadmap",
      toc: "Migration roadmap",
      md: "A practical roadmap for a staged migration:",
      steps: [
        { title: "Discovery and assessment", text: "Inventory, baselines, dependency maps and workload criticality." },
        { title: "Business case and migration planning", text: "Strategy per workload, wave plan, risks, budget and success criteria." },
        { title: "Target architecture design", text: "Accounts, networks, compute, data, security and operations designed and reviewed." },
        { title: "AWS landing zone preparation", text: "Multi-account foundations built as infrastructure as code." },
        { title: "Security and network foundations", text: "Identity, guardrails, logging and secure connectivity to on-premises." },
        { title: "Pilot migration", text: "A lower-risk workload migrated end to end to prove tools, runbooks and roles." },
        { title: "Data and application migration", text: "Remaining workloads moved in planned waves." },
        { title: "Testing and validation", text: "Functional, data, performance and security checks for each wave." },
        { title: "Production cutover", text: "Rehearsed cutover with go/no-go decisions and rollback ready." },
        { title: "Monitoring and optimisation", text: "Stabilise, right-size, review costs and plan modernisation." },
      ],
      after:
        "The old environment should be decommissioned only after an agreed stable period and a successful restore test in AWS, with data securely erased from retired hardware.",
    },
  ],
  faqs: [
    {
      q: "What is on-premises to AWS migration?",
      a: [
        "It is the process of moving applications, databases, files and infrastructure from servers an organisation runs itself into Amazon Web Services. It covers assessment, planning, building the AWS environment, transferring data, testing, cutover and operating the workloads afterwards.",
        "A migration does not have to include everything: some workloads may be retired, replaced or kept on-premises where that makes more sense.",
      ],
    },
    {
      q: "How do businesses migrate on-premises servers to AWS?",
      a: [
        "They start by assessing the existing environment: servers, applications, databases, dependencies, utilisation and requirements. A strategy is chosen for each workload, a secure AWS landing zone is prepared, and connectivity is set up between the two environments.",
        "Servers can then be replicated to AWS using migration tools, such as AWS Application Migration Service for rehosting, or rebuilt in AWS where the application is being replatformed. A pilot workload proves the process, and the rest move in planned waves with testing and a rehearsed cutover.",
      ],
    },
    {
      q: "What are the 7 Rs of AWS migration?",
      a: [
        "They are seven common migration strategies: **retire** (switch off), **retain** (keep for now), **rehost** (move largely unchanged), **relocate** (move at the hypervisor or container-platform level), **repurchase** (replace with another product), **replatform** (make targeted changes such as using a managed database) and **refactor or re-architect** (redesign for cloud-native capabilities).",
        "Each workload gets its own strategy based on business value, technical fit, risk and cost.",
      ],
    },
    {
      q: "What is an AWS landing zone?",
      a: [
        "A landing zone is a prepared, secure, multi-account AWS environment with identity and access management, network design, security baselines, central logging, governance policies, backup arrangements and tagging standards already in place. It gives migrated workloads a well-governed home from day one, rather than leaving security and structure to be fixed after go-live.",
      ],
    },
    {
      q: "Can databases be migrated from on-premises infrastructure to AWS?",
      a: [
        "Yes. Databases can move to managed services such as Amazon RDS or Amazon Aurora, or run on EC2 where more control is needed. Options include native backup and restore, engine-native replication, and AWS Database Migration Service for full loads and ongoing replication.",
        "Success depends on compatibility checks, schema conversion where the engine changes, careful validation of data integrity, performance testing and a planned final synchronisation at cutover.",
      ],
    },
    {
      q: "How long does an AWS cloud migration take?",
      a: [
        "There is no standard duration. It depends on the number and complexity of workloads, dependencies, data volumes, the strategies chosen, the readiness of the target environment, testing requirements and how often the business can accept change. Moving a single straightforward application is very different from migrating a full data centre.",
        "A realistic plan and timeline come from the assessment, and pilot migrations help confirm them before the main waves are scheduled.",
      ],
    },
    {
      q: "Can applications be migrated without rewriting them?",
      a: [
        "Often, yes. Rehosting moves an application with minimal changes, and replatforming makes only targeted adjustments, such as using a managed database. Configuration, connection strings, network access and secrets usually still need updating.",
        "However, an application is not cloud-native just because it runs on AWS. Rewriting may be worthwhile later for applications that need better scalability, resilience or maintainability.",
      ],
    },
    {
      q: "How can businesses minimise downtime during AWS migration?",
      a: [
        "By using replication to keep the target in sync while the source stays live, rehearsing the cutover to measure real timings, lowering DNS record lifetimes in advance, migrating in small waves, preparing smoke tests and rollback criteria, and scheduling the switch for a low-impact window.",
        "The achievable downtime depends on the architecture, data volume and dependencies, so it should be estimated from rehearsals rather than promised in advance.",
      ],
    },
    {
      q: "How do organisations protect data during cloud migration?",
      a: [
        "By classifying data before it moves, encrypting it in transit over secure connections and at rest in AWS, restricting access with least-privilege permissions, keeping verified backups before migration, validating data after transfer, logging all access and changes, and choosing AWS Regions that meet data location requirements.",
        "Old hardware should be securely wiped or destroyed once it is decommissioned.",
      ],
    },
    {
      q: "What happens after applications have migrated to AWS?",
      a: [
        "The environment moves into ongoing operations: monitoring, alerting, patching, backup and disaster recovery testing, security reviews and cost management. Resources are right-sized based on measured usage, and savings options are considered once usage is stable.",
        "Many organisations then plan modernisation for selected workloads, such as moving to managed services or automating deployments. [Contact us](/contact) to discuss your migration.",
      ],
    },
  ],
  download: {
    href: "/resources/case-studies/files/on-premise-to-aws-migration.docx",
    fileName: "ClickMasters-On-Premises-to-AWS-Migration-Case-Study.docx",
    label: "Download Case Study",
    format: "docx",
    text: "Get the full case study as an editable Word document, including the readiness assessment checklist, 7 Rs comparison, target architecture, data migration, cutover and rollback planning, security and optimisation, to share with your team.",
  },
  related: [
    {
      label: "Related case studies",
      links: [
        { label: "Designing a Scalable Multi-Tenant SaaS Architecture", href: "/resources/case-studies/multi-tenant-saas-architecture" },
        { label: "Replacing Spreadsheets with Custom Software", href: "/resources/case-studies/replace-spreadsheets-with-software" },
        { label: "Infrastructure as Code for a Growing Platform", href: "/resources/case-studies/infrastructure-as-code" },
        { label: "Containerising a Legacy Application", href: "/resources/case-studies/containerise-legacy-application" },
        { label: "Application Monitoring and Alerting", href: "/resources/case-studies/application-monitoring" },
      ],
    },
    {
      label: "Free tools",
      links: [
        { label: "Cloud Hosting Cost Planner", href: "/resources/free-tools/cloud-hosting-cost-planner" },
      ],
    },
    {
      label: "Related services",
      links: [
        { label: "AWS cloud development and migration", href: "/technologies/aws-cloud" },
        { label: "Cloud solutions and DevOps", href: "/services/enterprise-cloud/cloud-devops" },
        { label: "Enterprise cloud", href: "/services/enterprise-cloud" },
        { label: "Database design", href: "/services/enterprise-cloud/database-design" },
        { label: "Custom software development", href: "/services/softwaredevelopment/custom-software-development" },
        { label: "Microservices architecture", href: "/services/softwaredevelopment/microservices-architecture" },
      ],
    },
  ],
  cta: {
    text: "Planning a move from on-premises servers to AWS? Talk to us about a migration assessment, a secure landing zone, a strategy for each workload and a cutover plan with rollback built in",
    href: "/contact",
  },
};
