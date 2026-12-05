/*
 * /resources/case-studies/document-management-system (inventory H73).
 * Moved out of ./articles.ts and rewritten 5 Dec 2026 as a long-form illustrative case study.
 *
 * Content integrity: this is an ILLUSTRATIVE scenario (classification "illustrative" in
 * ./entries.ts): a conceptual document management system. No client, deployment, document
 * volume, user count, duration or business result is claimed. Modules are proposed
 * capabilities, not a verified implementation; technologies are examples only. No AI feature,
 * integration, real-time co-editing or regulatory compliance is claimed as implemented.
 * Wireframes on the page use clearly fictional placeholder documents only.
 *
 * The downloadable Word document is generated from this file: npm run case-study:docx
 * Re-run it after editing, or the download will drift from the page.
 */
import type { Article } from "./articles";

export const DOCUMENT_MANAGEMENT: Article = {
  crumb: "Document Management System",
  industryLabel: "Professional services, enterprises and operations teams",
  banner:
    "Illustrative Case Study — Conceptual Document Management System. This page shows how ClickMasters would approach custom document management system development. It does not describe a real client or live deployment; modules are proposed capabilities, technologies are examples, and no results are claimed. It is not legal or compliance advice.",
  title: "Building a Custom Document Management System for Secure Business Workflows",
  intro:
    "A **document management system (DMS)** is software that captures, organises, secures and controls business documents throughout their lifecycle: from the moment a document is created or received, through review, approval and everyday use, to archiving or disposal. It is much more than file storage. A shared drive holds files; a DMS knows what each document is, who owns it, which version is current and approved, who may see or change it, and what has happened to it over time.\n\nThat control comes from a few connected capabilities: **metadata** that classifies documents, **permissions** enforced on every action, **version history** that keeps earlier revisions identifiable, **search** that respects access rights, **approval workflows** that route documents to the right people, and **audit trails** that record activity. This illustrative case study explains how our [custom software development](/services/softwaredevelopment/custom-software-development) team would approach **document management system development** for enterprises, professional services firms, operations, legal and administrative teams, and any organisation managing contracts, policies, procedures, reports and internal records, particularly where specialised workflows mean an off-the-shelf product is not a good fit.",
  heroLink: { label: "Explore custom software development", href: "/services/softwaredevelopment/custom-software-development" },
  mobileToc: true,
  glance: [
    { label: "Type", value: "Illustrative case study (conceptual document management system)" },
    { label: "Suited to", value: "Enterprises, professional services, legal, operations and administrative teams" },
    { label: "Core capabilities", value: "Repository, metadata, search, versions, approvals, permissions, audit, retention" },
    { label: "Design priorities", value: "Permissions enforced on every operation, one current approved version, full activity history" },
  ],
  sections: [
    {
      title: "Project Overview",
      toc: "Project overview",
      variant: "highlight",
      md: "This conceptual project describes a **custom document management platform** designed to centralise and control an organisation's business documents. The proposed platform would provide:\n\n- a **central document repository** replacing scattered drives, inboxes and personal folders;\n- **document upload and capture**, including scanned documents where needed;\n- **folder and category organisation**, backed by structured metadata rather than folder habits alone;\n- **metadata and document classification** by type, department, owner and sensitivity;\n- **search and retrieval** that only returns documents the user is allowed to see;\n- **version history** with a clearly identified current approved version;\n- **access permissions** by role, department and, where required, individual document;\n- **review and approval workflows** with comments, decisions and timestamps;\n- **document activity history** for uploads, changes, approvals and access;\n- **archive and retention management** based on the organisation's own rules.\n\nBecause this is an illustrative case study, no client, deployment, document volume, number of users, project duration or business outcome is claimed. Every capability below is a **proposed capability**, described so an organisation can judge whether a custom DMS suits its workflows.",
      diagram: "dms-dashboard",
    },
    {
      title: "Common Document Management Challenges",
      toc: "Business challenges",
      tone: "problem",
      md: "These are common problems organisations face when documents outgrow shared drives and email. They describe typical challenges, not verified facts about a specific client.",
      cards: [
        { icon: "scattered", title: "Documents scattered across locations", text: "Files sit in network drives, cloud folders, email attachments and personal desktops, with no single place to look." },
        { icon: "documents", title: "Unstructured folder structures", text: "Every team, and often every person, organises folders differently, so documents are hard to find and easy to misfile." },
        { icon: "versions", title: "Duplicate or outdated files", text: "Multiple copies circulate, and outdated versions keep being reused long after they were replaced." },
        { icon: "validation", title: "Unclear latest approved version", text: "File names such as “final_v3_revised” cannot reliably tell people which version is current and approved." },
        { icon: "manual", title: "Manual review and approval", text: "Approvals happen by email or in person, with no clear record of who approved what, and when." },
        { icon: "roles", title: "Unclear document ownership", text: "Nobody is clearly responsible for keeping a document accurate, reviewing it or deciding when it should be retired." },
        { icon: "permissions", title: "Inconsistent access permissions", text: "Sensitive documents are open to everyone, while others are locked away from the people who need them." },
        { icon: "search", title: "Time-consuming searches", text: "Search finds file names rather than content or context, so people ask colleagues or recreate documents instead." },
        { icon: "visibility", title: "Limited activity visibility", text: "There is no reliable record of who opened, changed, shared or downloaded a document." },
        { icon: "inbox", title: "Email-based document sharing", text: "Attachments create uncontrolled copies outside the repository, often with different content from the original." },
        { icon: "audit", title: "Difficult revision tracking", text: "It is hard to see what changed between versions, who changed it and why." },
        { icon: "retention", title: "Inconsistent retention and archiving", text: "Old documents are kept indefinitely or deleted ad hoc, with no consistent retention or archiving practice." },
      ],
    },
    {
      title: "The Proposed Document Management Platform",
      toc: "Proposed solution",
      md: "The proposed platform addresses these challenges with nine connected modules. They are **proposed capabilities** for this scenario, not a description of verified, implemented software; in a real project, the scope of each module would be agreed during discovery.",
      cards: [
        { icon: "documents", title: "1. Document repository", text: "Centralised storage, folder and category organisation, uploads and downloads, document previews, document ownership and document status." },
        { icon: "form", title: "2. Document classification", text: "Document types, categories, tags, metadata fields, department classification, ownership and sensitivity labels where required." },
        { icon: "search", title: "3. Document search", text: "Keyword search, metadata, type, date and department filters, full-text search where supported, and results filtered by permissions." },
        { icon: "versions", title: "4. Version control", text: "Version history, revision records, change descriptions, access to previous versions, controlled replacement, comparison where supported and restoration where appropriate." },
        { icon: "workflow", title: "5. Review and approval", text: "Submission, reviewer assignment, approval stages, comments, rejection and resubmission, approval timestamps and published status." },
        { icon: "roles", title: "6. User and permission management", text: "User accounts, departments, roles, permission groups, and separate view, download, edit, approval and administrative permissions." },
        { icon: "audit", title: "7. Audit and activity management", text: "Upload, modification and approval history, access events where appropriate, user activity and status changes." },
        { icon: "retention", title: "8. Archive and retention", text: "Archived status, retention rules, review dates, controlled disposal and retrieval of archived records." },
        { icon: "dashboard", title: "9. Reporting dashboard", text: "Document counts, pending approvals, recently updated documents, documents awaiting review, and department and user activity summaries." },
      ],
      after:
        "### Build, configure or buy?\n\nEstablished document management and collaboration platforms are the right answer for many organisations, especially where requirements are mostly standard. A **custom document management system** is worth considering when documents must be tied closely to the organisation's own records (clients, projects, assets or cases), when review and approval workflows are specific to the business, or when several existing systems need to share one controlled document layer. A hybrid, where files stay in an existing platform and a custom layer adds metadata, workflow and search, can also be appropriate. A short assessment of these options should come before any build.",
    },
    {
      title: "Document Lifecycle Management",
      toc: "Document lifecycle",
      md: "Every controlled document moves through a lifecycle. A DMS makes that lifecycle explicit, so each stage has an owner, a status and a record. A typical lifecycle has twelve steps:\n\n1. **Create or receive** a document, internally or from a client, supplier or partner.\n2. **Upload or capture** it into the repository, including scanning paper originals where needed.\n3. **Classify** it using metadata: type, department, owner, sensitivity and related records.\n4. **Assign ownership and permissions**, usually inherited from its type and department.\n5. **Store** it in the central repository with its first version recorded.\n6. **Submit for review** where the document type requires it.\n7. **Route through approval** to the right reviewers and approvers.\n8. **Publish** the approved version, which becomes the current version for everyone else.\n9. **Make it available** to authorised users through search, links and integrations.\n10. **Track revisions and changes**, each creating a new, attributed version.\n11. **Review periodically** where a review date applies, such as for policies and procedures.\n12. **Archive or dispose** of it according to approved retention rules.",
      diagram: "dms-lifecycle",
      after:
        "**Different document types follow different workflows.** A signed contract may be captured, classified and locked with no review stage; a policy may need multi-stage approval and an annual review; a working report may never need formal approval at all. The lifecycle is therefore configured per document type, rather than forcing every document through the same steps.",
    },
    {
      title: "Document Approval Workflow",
      toc: "Approval workflow",
      md: "The example below shows how a controlled document, such as a policy or procedure, could move from draft to published version. Routing, reminders and notifications are automated; **the approval decision itself always remains a human judgement** made by an authorised approver.",
      diagram: "dms-approval",
      after:
        "### Exception paths\n\n- **Rejected documents** return to the owner with the reviewer's comments, and the draft cannot be published.\n- **Requested changes** are made in a new revision, so the reviewed and revised versions both remain on record.\n- **Missing information** prevents submission: required metadata or attachments are checked before a document can enter the workflow.\n- **Overdue approvals** trigger reminders and, where configured, escalation to a nominated deputy or manager.\n- **Only authorised approvers can publish** controlled documents; the system checks this on the server for every approval action, not just in the user interface.\n\nWhere a workflow needs more than rules, such as summarising long documents for reviewers, our [AI automation](/services/aiservices/ai-automation) work can add assistance, but decisions stay with people.",
    },
    {
      title: "Document Version Control",
      toc: "Version control",
      md: "Version history matters because the question is rarely just “what does this document say?” but “what did it say when this decision was made, and who changed it?” In the proposed design:\n\n- **A new revision** is created whenever a document is replaced or edited; the previous file is never overwritten.\n- **Earlier versions remain identifiable** by number, date, author and change description.\n- **The current approved version is distinguished** clearly from drafts and superseded versions, and is the default version people see and download.\n- **Changes are attributed** to the user who uploaded or approved them, with timestamps.\n- **Previous versions can be retrieved** by authorised users, and restored as a new version where appropriate, so history is preserved even when rolling back.\n- **Concurrent or conflicting updates** are handled with check-out or locking while a document is being revised, or by detecting that a newer version exists before an upload is accepted, so one person's changes do not silently replace another's.\n\nReal-time collaborative co-editing is a different capability, usually provided by office or collaboration tools; it is not assumed in this scenario.",
      diagram: "dms-versions",
    },
    {
      title: "System Architecture",
      toc: "System architecture",
      md: "The proposed architecture keeps the files themselves, the information about them, the search index and the workflow records in separate, purpose-built layers, all behind one API that enforces permissions.",
      diagram: "dms-architecture",
      after:
        "### Four kinds of data, stored differently\n\n| Data | What it is | Where it lives |\n|---|---|---|\n| Document metadata | Title, type, owner, department, status, version numbers, permissions, retention category | A relational database with enforced relationships |\n| File content | The actual PDF, Word, spreadsheet or image files, including every version | Encrypted file or object storage, never served directly |\n| Search index | Extracted text and metadata, organised so documents can be found quickly | A search engine or database full-text index, updated when documents change |\n| Workflow records | Submissions, reviewers, comments, decisions, timestamps and reminders | The database, linked to the document version they relate to |\n\n**Supporting capabilities** include a notification service, background processing for heavy tasks, file validation, document preview generation, search indexing, backup and recovery, and connectors for external integrations.\n\n**Technology choices are examples only.** A platform like this could use a relational database such as PostgreSQL, object storage such as Amazon S3 or Azure Blob Storage, a search engine such as OpenSearch or the database's own full-text search, and a web application built with a framework such as React or Next.js, but the right stack depends on the organisation's existing systems, hosting requirements and scale. Our [database design](/services/enterprise-cloud/database-design) service covers the metadata model, and hosting and backup would be handled through our [cloud and DevOps](/services/enterprise-cloud/cloud-devops) practice.",
    },
    {
      title: "Security and Access Control",
      toc: "Security and access",
      variant: "highlight",
      md: "Documents often contain the organisation's most sensitive information, so access control is the core of the design, not an add-on. **Hiding a document or link in the interface is not security.** The backend must check permissions on every document operation, because anyone with a direct link or API access could otherwise bypass the screen.",
      cards: [
        { icon: "key", title: "Secure authentication", text: "Single sign-on with the organisation's identity provider where available, and multi-factor authentication." },
        { icon: "roles", title: "Role-based access control", text: "Roles such as viewer, contributor, reviewer, approver and administrator, each with defined permissions." },
        { icon: "hr", title: "Department-based permissions", text: "Access granted by department or team, so new staff inherit the right access when they join." },
        { icon: "permissions", title: "Document-level permissions", text: "Restricted documents and folders with their own access lists where required." },
        { icon: "shield", title: "Least-privilege access", text: "Users receive only the access their role needs; broader access is granted deliberately." },
        { icon: "validation", title: "Secure upload validation", text: "File type and size checks, content inspection and malware scanning before a file is accepted." },
        { icon: "download", title: "Authorised downloads", text: "Files served only through short-lived, permission-checked links, never as public URLs." },
        { icon: "privacy", title: "Encryption in transit and at rest", text: "Encrypted connections, and encrypted storage for files, database and backups." },
        { icon: "integrations", title: "Secure document sharing", text: "Internal and external sharing with expiry dates, permissions and a record of who received what." },
        { icon: "quota", title: "Session management", text: "Session time-outs and central revocation when a user leaves or a device is lost." },
        { icon: "audit", title: "Audit logging", text: "Protected records of uploads, views, downloads, changes, approvals and permission changes." },
        { icon: "retention", title: "Backup, retention and disposal", text: "Tested backups, retention rules and controlled, recorded disposal." },
      ],
      after:
        "### Permissions must apply everywhere\n\nThe same permission check should apply consistently to every route a document can take:\n\n| Operation | What must be enforced |\n|---|---|\n| Search results | Documents the user cannot open never appear, not even as titles or snippets |\n| Document previews | Previews and thumbnails follow the same rules as the original file |\n| Downloads | Every download is authorised and logged |\n| Version history | Access to earlier versions is checked, not assumed from the current version |\n| Approval actions | Only assigned, authorised approvers can approve or publish |\n| Shared links | Links expire, can be revoked and still check permissions |\n| API requests | Integrations use scoped credentials and the same rules as people |\n\nThese controls support an organisation's security and data protection obligations, but they do not by themselves demonstrate compliance with UK GDPR or any standard or certification; that requires assessment of the organisation's own processes.",
    },
    {
      title: "Search, Indexing and Document Retrieval",
      toc: "Search and indexing",
      md: "Good search is what makes people actually use a DMS. The proposed design combines several approaches:\n\n- **Metadata-based search** by title, type, owner, client, project or reference number.\n- **Full-text search where supported**, searching inside documents whose text can be extracted.\n- **Categories and tags** for browsing and refining results.\n- **Department, date and status filters**, such as “approved policies updated this year”.\n- **Search relevance** tuned so exact references, titles and current approved versions rank highly.\n- **Permission-aware results**, filtered on the server before anything is returned.\n- **Index update handling**, so new and changed documents are indexed in the background after upload.\n- **Re-indexing and error recovery**, with failed extractions retried and reported rather than silently skipped.\n\n### OCR is an optional, separate capability\n\nScanned documents are images, so their text cannot be searched until it is recognised. **Optical character recognition (OCR)**, **text extraction** from digital files and **full-text indexing** are three separate processing steps. None is automatically available in every DMS; each is added where it is needed, and OCR accuracy varies with scan quality, so OCR text is treated as best-effort for search rather than as an authoritative copy of the document.",
      diagram: "dms-search",
    },
    {
      title: "Document Processing and Automation",
      toc: "Processing and automation",
      md: "Automation removes repetitive handling while keeping people in control of decisions. Possible automation features include:\n\n- **file type validation** and size checks on upload;\n- **metadata assignment** from the upload location, template or form;\n- **document classification** using rules, such as file name patterns or source system;\n- **approval routing** to reviewers based on document type and department;\n- **review reminders** and **scheduled review reminders** for documents with review dates;\n- **notification triggers** when documents are published, rejected or about to expire;\n- **document conversion**, for example generating PDF renditions for preview and publishing;\n- **OCR and text extraction** for search, where required;\n- **duplicate detection** using file fingerprints before a second copy is stored;\n- **template-based document generation** from approved templates and record data.",
      flows: [
        {
          title: "Upload processing pipeline",
          steps: [
            { title: "1. Upload received", text: "File, metadata and target location submitted" },
            { title: "2. Validate and scan", text: "Type, size and malware checks; duplicates flagged" },
            { title: "3. Store and record", text: "File stored encrypted; version and metadata recorded" },
            { title: "4. Extract and index", text: "Text extracted (OCR where enabled) and search index updated" },
            { title: "5. Route and notify", text: "Workflow started where required; owners notified" },
          ],
        },
      ],
      flowCaption: "A rule-based upload pipeline. Heavy steps such as OCR and indexing run in the background so uploads stay fast.",
      after:
        "### Rule-based automation versus AI-assisted processing\n\n| | Rule-based automation | AI-assisted processing (optional) |\n|---|---|---|\n| How it works | Explicit, predictable rules defined by the organisation | Models suggest classifications, extract fields or summarise content |\n| Typical uses | Validation, routing, reminders, naming, retention | Suggesting document types, extracting key dates, summarising long documents |\n| Behaviour | Same input, same result | Probabilistic; needs confidence thresholds and human review |\n| In this scenario | Proposed core capability | A possible later extension, not assumed or implemented |\n\nAI-assisted classification or extraction can be valuable, but it should be evaluated on the organisation's own documents and kept under human review. Related work on searching document collections by meaning is described in our [RAG development](/services/aiservices/rag-development) service and the [RAG internal knowledge assistant](/resources/case-studies/rag-internal-knowledge-assistant) case study.",
    },
    {
      title: "Business System Integrations",
      toc: "Integrations",
      md: "Documents rarely live alone. A DMS becomes more useful when other business systems can reference and file documents directly. Possible integrations, **not implemented features**, include:\n\n| System | Possible integration |\n|---|---|\n| ERP systems | Purchase orders, invoices and supplier documents filed against ERP records |\n| CRM platforms | Proposals and contracts linked to client and opportunity records |\n| HR software | Employee documents stored with restricted, HR-only access |\n| Accounting systems | Invoices and receipts attached to transactions |\n| Project management platforms | Project documents linked to projects and tasks |\n| Email systems | Selected emails and attachments filed into the repository |\n| E-signature services | Documents sent for signature, with signed copies returned and locked |\n| Cloud storage | Controlled import from, or synchronisation with, existing cloud folders |\n| Internal business applications | Documents attached to cases, assets or records through the DMS API |\n\n**API-based integration with controlled document references** means other systems store a reference to the document in the DMS rather than their own copy. The DMS remains the single source of the file, its versions and its permissions, which reduces duplicate uploads and keeps workflows connected. Each integration uses scoped credentials and the same permission rules as people. Our [ERP and CRM development](/services/enterprise-cloud/erp-crm-development) team can connect the DMS to operational systems.",
      diagram: "dms-integrations",
    },
    {
      title: "Data Governance and Retention",
      toc: "Governance and retention",
      md: "Technology enforces governance, but the organisation defines it. A DMS project should agree:\n\n- **Document ownership:** a named owner, or owning role, for every document type and important document.\n- **Classification standards:** an agreed taxonomy of document types, categories and departments.\n- **Metadata consistency:** required fields, controlled lists and validation, so search and reporting work reliably.\n- **Document sensitivity:** labels such as internal, confidential or restricted, each with access and sharing rules.\n- **Retention schedules:** how long each document type is kept, and from which trigger event.\n- **Review dates:** when owners must confirm a document is still accurate.\n- **Archive policies:** when documents move to archived status, and who can still access them.\n- **Controlled disposal:** owner confirmation before deletion, legal holds that suspend disposal, and a record of what was disposed of, when and why.\n- **Backup and recovery:** tested restores, with retention rules reflected in backup handling.\n- **Data export:** the ability to export documents and metadata in usable formats, avoiding lock-in.\n- **Auditability:** governance actions themselves recorded and reviewable.\n\n> **Retention periods are an organisational decision.** Retention and disposal policies should be defined according to the organisation's legal, contractual, operational and regulatory requirements, with appropriate advice. The system enforces whatever schedule is adopted; it does not decide it.",
    },
    {
      title: "Potential Business Benefits",
      toc: "Business benefits",
      md: "The benefits below are **potential benefits** of a well-implemented document management system, not measured results. Actual effects should be measured against the organisation's own baseline.\n\n- **More organised document storage** in one controlled repository.\n- **Easier document retrieval** through metadata, filters and full-text search.\n- **Better visibility of current versions**, with approved versions clearly identified.\n- **More controlled approval workflows** with recorded decisions.\n- **Reduced reliance on email-based document handling** and uncontrolled attachments.\n- **Clearer document ownership** and accountability.\n- **More consistent access permissions** across teams and departments.\n- **Improved revision traceability** for every change.\n- **Better administrative oversight** through dashboards and activity history.\n- **More structured document governance**, including retention and disposal.",
    },
    {
      title: "Development and Implementation Roadmap",
      toc: "Implementation roadmap",
      md: "Document workflows should be **mapped before they are automated**. Automating an unclear or inconsistent process simply makes the confusion faster; mapping first reveals where steps can be simplified, which document types really need approval and where ownership is missing.",
      steps: [
        { title: "Document workflow discovery", text: "Map how documents are created, shared, reviewed, approved and stored today." },
        { title: "Existing repository and process assessment", text: "Review current drives, systems, volumes, duplicates and sensitive content." },
        { title: "Document taxonomy and metadata design", text: "Agree document types, categories, required metadata and sensitivity labels." },
        { title: "Permission and role modelling", text: "Define roles, departments, groups and restricted areas." },
        { title: "Database and storage architecture", text: "Design the metadata model, file storage, search index and workflow records." },
        { title: "User interface and UX design", text: "Design upload, search and approval screens that are faster than saving to a drive." },
        { title: "Document upload and retrieval development", text: "Build the repository, uploads, previews and downloads." },
        { title: "Version control implementation", text: "Add revisions, locking, history and restoration." },
        { title: "Approval workflow development", text: "Build configurable review stages, decisions, reminders and notifications." },
        { title: "Search and indexing implementation", text: "Add metadata search, filters and, where required, text extraction and OCR." },
        { title: "Integration development", text: "Connect agreed business systems through the DMS API." },
        { title: "Security and functional testing", text: "Test permissions on every operation, workflows and failure scenarios." },
        { title: "Data migration planning", text: "Map existing files to metadata, preserve dates and authorship, migrate in stages." },
        { title: "Deployment and ongoing maintenance", text: "Release, train users, monitor and improve." },
      ],
    },
    {
      title: "Testing and Quality Assurance",
      toc: "Testing and QA",
      md: "The scenarios below form a **proposed test plan** for this kind of platform. They are not results: no tests have been run for this illustrative case study.\n\n| Test scenario | What is checked |\n|---|---|\n| Upload an authorised document | File stored, metadata saved, first version recorded |\n| Reject unsupported file types | Disallowed types and oversized files refused with a clear message |\n| Prevent unauthorised downloads | Direct links and API calls refused without permission |\n| Search using metadata | Filters by type, department, date and status return correct results |\n| Verify full-text search where supported | Text inside indexed documents is found |\n| Create a new document revision | New version created; previous version preserved |\n| Retrieve an earlier version | Authorised users can open earlier versions |\n| Submit a document for approval | Required fields checked; reviewers assigned and notified |\n| Reject and return for revision | Document returns to owner with comments; cannot be published |\n| Publish an approved document | Approved version becomes current and is visible to authorised users |\n| Unauthorised approval attempt | Users without approval rights cannot approve, even via the API |\n| Verify audit history | Uploads, changes, approvals and downloads are recorded accurately |\n| Retention and archive behaviour | Documents archive and enter disposal review on schedule; legal holds respected |\n| Deleted or expired document access | Expired links and disposed documents cannot be accessed |\n| Large file uploads | Large files upload reliably within agreed limits |\n| Interrupted uploads | Partial uploads are not stored as valid versions and can be resumed or retried |\n| Backup and recovery | Files, metadata and versions restore consistently together |\n| Permission-aware search | Search results, snippets and previews never reveal restricted documents |\n\nAlongside these, performance testing at realistic document volumes, accessibility checks and independent security testing would be planned before go-live.",
    },
  ],
  faqs: [
    {
      q: "What is a document management system?",
      a: [
        "A document management system (DMS) is software for capturing, organising, securing and controlling documents throughout their lifecycle. It typically provides a central repository, metadata and classification, search, version history, permissions, review and approval workflows, audit trails and retention management.",
      ],
    },
    {
      q: "What is the difference between document management and file storage?",
      a: [
        "File storage keeps files in folders. Document management adds control: it knows what each document is, who owns it, which version is current and approved, who may view, edit or approve it, and what has happened to it. It also enforces workflows and retention rules, so documents are managed rather than just kept.",
      ],
    },
    {
      q: "What features should custom document management software include?",
      a: [
        "Most organisations need a central repository, metadata and classification, permission-aware search, version control, review and approval workflows, role-based permissions, audit history, archive and retention management, and reporting. Full-text search, OCR, e-signature, integrations with ERP or CRM systems and template-based document generation are added depending on requirements.",
      ],
    },
    {
      q: "How does document version control work?",
      a: [
        "Each time a document is replaced or edited, the system creates a new version instead of overwriting the old one. Every version records who created it, when and why. The current approved version is clearly marked, earlier versions can be retrieved by authorised users, and locking or conflict checks stop one person's changes silently overwriting another's.",
      ],
    },
    {
      q: "Can a DMS automate document approval workflows?",
      a: [
        "Yes. A DMS can route documents to the right reviewers, enforce approval stages, collect comments, send reminders for overdue reviews, publish the approved version and record every decision. The approval decision itself should still be made by an authorised person; automation handles the routing and record-keeping.",
      ],
    },
    {
      q: "How does role-based access protect business documents?",
      a: [
        "Role-based access gives each user permissions based on their role and department, such as viewer, contributor, reviewer or approver, with stricter controls for restricted documents. The important part is that permissions are enforced on the server for every operation, including search results, previews, downloads, version history, shared links and API requests, not just hidden in the interface.",
      ],
    },
    {
      q: "Can a document management system integrate with ERP and CRM software?",
      a: [
        "Often, yes. Through APIs, ERP and CRM systems can attach documents to records, such as contracts to clients or invoices to suppliers, while the DMS keeps the single controlled copy, its versions and permissions. Each integration depends on what the other system supports and should be assessed individually.",
      ],
    },
    {
      q: "Can scanned documents be searched using OCR?",
      a: [
        "Yes, if OCR is included. Optical character recognition converts the text in scanned images into searchable text, which is then indexed. OCR is a separate capability rather than a standard part of every DMS, and its accuracy depends on scan quality, so the recognised text is best treated as an aid to search.",
      ],
    },
    {
      q: "How long does it take to develop a custom document management system?",
      a: [
        "It depends on the number of document types and workflows, permission complexity, search and OCR requirements, integrations, data migration and how the platform is released. A focused first release with a repository, metadata, search and permissions is much smaller than a full platform with multi-stage approvals, retention and several integrations. A realistic timeline can only be given after discovery.",
      ],
    },
    {
      q: "How much does custom document management software cost?",
      a: [
        "There is no fixed price. Cost depends on scope, workflows, permission model, search and processing features, integrations, migration, hosting, security requirements and ongoing support. Comparing a custom build with configuring an existing platform is a sensible first step. We can provide an estimate once requirements are understood; [contact us](/contact) to discuss your documents and workflows.",
      ],
    },
  ],
  download: {
    href: "/resources/case-studies/files/document-management-system.docx",
    fileName: "ClickMasters-Document-Management-System-Case-Study.docx",
    label: "Download Case Study",
    format: "docx",
    text: "Get the full case study as an editable Word document, including the DMS modules, document lifecycle, approval workflow, version control, architecture, security, search, integrations, governance and test plan, to share with your team.",
  },
  related: [
    {
      label: "Related case studies",
      links: [
        { label: "RAG Internal Knowledge Assistant", href: "/resources/case-studies/rag-internal-knowledge-assistant" },
        { label: "Replacing Spreadsheets with Custom Software", href: "/resources/case-studies/replace-spreadsheets-with-software" },
        { label: "Customer Portal Development", href: "/resources/case-studies/customer-portal-development" },
        { label: "Clinic Management Software", href: "/resources/case-studies/clinic-management-software" },
      ],
    },
    {
      label: "Related services",
      links: [
        { label: "Custom software development", href: "/services/softwaredevelopment/custom-software-development" },
        { label: "Web application development", href: "/services/softwaredevelopment/web-application-development" },
        { label: "Enterprise cloud", href: "/services/enterprise-cloud" },
        { label: "Database design", href: "/services/enterprise-cloud/database-design" },
        { label: "ERP and CRM development", href: "/services/enterprise-cloud/erp-crm-development" },
        { label: "Cloud and DevOps", href: "/services/enterprise-cloud/cloud-devops" },
        { label: "AI automation", href: "/services/aiservices/ai-automation" },
      ],
    },
  ],
  cta: {
    text: "Considering custom document management software? Talk to us about centralised document management, secure access and permissions, controlled approval workflows, version management, enterprise system integrations and automation built around your business processes",
    href: "/contact",
  },
};
