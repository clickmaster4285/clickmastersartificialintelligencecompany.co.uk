/*
 * /resources/case-studies/offline-inspection-app (inventory D33).
 * Rewritten 5 Dec 2026 as a long-form illustrative case study.
 *
 * Content integrity: this is an ILLUSTRATIVE scenario (classification "illustrative" in
 * ./entries.ts): a conceptual offline-first inspection app. No client, industry engagement,
 * duration, team size, test results or commercial outcome is claimed. Features are proposed
 * capabilities; technologies are named only as examples. The phone visual is a labelled
 * wireframe, not a screenshot.
 *
 * The downloadable Word document is generated from this file: npm run case-study:docx
 * Re-run it after editing, or the download will drift from the page.
 */
import type { Article } from "./articles";

export const OFFLINE_INSPECTION_APP: Article = {
  crumb: "Offline Inspection App",
  industryLabel: "Facilities, housing, construction and field services",
  banner:
    "Conceptual solution. This page shows how ClickMasters would design and build an offline-first inspection app. It does not describe a specific client engagement; features are proposed capabilities, technologies are examples, and no results are claimed.",
  title: "Developing an Offline Inspection App for Reliable Field Operations",
  intro:
    "An **offline inspection app** is a mobile application that lets inspectors complete checklists, record observations and capture photographs on a phone or tablet whether or not they have an internet connection. Everything is saved on the device first, then sent to a central system automatically when a connection returns.\n\nField teams need this because inspections rarely happen where signal is strong: in plant rooms and basements, on construction sites, in rural properties and inside steel-framed buildings. An app that stops working when the signal drops forces inspectors back to paper or makes them repeat work. This illustrative case study explains how [mobile app development](/services/softwaredevelopment/mobile-app-development) built on an offline-first architecture keeps inspection workflows moving, and how locally saved records are synchronised reliably and safely once the device is back online.",
  heroLink: { label: "Explore mobile app development", href: "/services/softwaredevelopment/mobile-app-development" },
  mobileToc: true,
  glance: [
    { label: "Type", value: "Illustrative case study (conceptual offline-first solution)" },
    { label: "Users", value: "Field inspectors, supervisors and office administrators" },
    { label: "Core capability", value: "Complete inspections offline; synchronise safely when connected" },
    { label: "Platforms", value: "iOS and Android phones and tablets, with a web dashboard" },
  ],
  sections: [
    {
      title: "Project Overview",
      toc: "Project overview",
      variant: "highlight",
      md: "This conceptual project describes a **mobile inspection application** for an organisation whose inspectors visit properties, sites or assets and record their condition against a checklist. The proposed solution has three parts:\n\n- a **mobile app** for inspectors, with digital checklists and structured forms that work fully offline once assignments are downloaded;\n- a **backend and central database** that receive, validate and store synchronised inspections;\n- a **web dashboard** for supervisors and administrators to assign work, review submissions and produce reports.\n\nThe defining design decision is that the app is **offline-first**: the device's local database is the place where inspectors work, and synchronisation is a background process that happens when it can. Because this is an illustrative scenario, no client, project duration, team size or results are claimed. The capabilities described are what a well-designed solution would provide.",
      diagram: "inspection-phone",
    },
    {
      title: "The Operational Challenge",
      toc: "The operational challenge",
      tone: "problem",
      md: "The challenges below are common to organisations that carry out field inspections. They describe the general use case, not verified facts about a specific client.",
      cards: [
        { icon: "signal", title: "Poor or intermittent connectivity", text: "Basements, plant rooms, rural sites and large buildings often have weak or no mobile signal, so online-only apps fail at the moment they are needed." },
        { icon: "remote", title: "Remote and changing locations", text: "Inspectors move between sites throughout the day and cannot plan their work around where a connection happens to be available." },
        { icon: "paper", title: "Paper-based inspection records", text: "Paper forms get damaged, lost or filled in inconsistently, and someone must later type them into a system." },
        { icon: "entry", title: "Repeated manual data entry", text: "Information is written on site, then re-keyed in the office, doubling the effort and introducing transcription errors." },
        { icon: "camera", title: "Photos and notes kept separately", text: "Photographs live in a phone's camera roll and notes in a notebook, so matching evidence to the right inspection item takes time." },
        { icon: "hours", title: "Delayed reporting", text: "Results reach the office days after the visit, delaying follow-up work and reports for clients or residents." },
        { icon: "versions", title: "Inconsistent inspection records", text: "Different inspectors use different versions of a form or record the same issue in different ways, making comparison difficult." },
        { icon: "visibility", title: "Limited visibility of progress", text: "Supervisors cannot easily see which inspections are completed, in progress or overdue until paperwork is returned." },
      ],
    },
    {
      title: "The Proposed Solution",
      toc: "The proposed solution",
      md: "The proposed solution is a custom offline-first inspection app with a supporting backend and dashboard. The capabilities below are proposed for this scenario and would be confirmed against each organisation's own inspection processes.",
      cards: [
        { icon: "validation", title: "User authentication", text: "Inspectors sign in once while online; a secure session then allows offline work for an agreed period before re-authentication is required." },
        { icon: "sop", title: "Assigned inspection lists", text: "Each inspector sees only the inspections assigned to them, with addresses, due dates and priorities." },
        { icon: "download", title: "Downloadable inspection tasks", text: "Assignments, forms and reference data such as previous findings are downloaded to the device before going on site." },
        { icon: "form", title: "Digital inspection forms", text: "Structured forms replace paper, with required fields, sensible defaults and validation so records are complete." },
        { icon: "workflow", title: "Configurable checklists", text: "Administrators create and version checklist templates in the dashboard, without needing an app update." },
        { icon: "rules", title: "Pass/fail and conditional responses", text: "Answers can reveal follow-up questions; a fail can require a severity, a note and a photograph." },
        { icon: "chat", title: "Notes and observations", text: "Free-text notes attached to the specific checklist item they relate to, so context is never lost." },
        { icon: "camera", title: "Photo attachments", text: "Photographs taken in the app, linked to the item, compressed sensibly and stored securely until they synchronise." },
        { icon: "location", title: "GPS and location capture", text: "Where appropriate and agreed, location and time are recorded with the inspection to confirm where it was carried out." },
        { icon: "versions", title: "Draft and completed records", text: "Inspections can be paused as drafts and resumed later; completion is a deliberate step with a final check." },
        { icon: "status", title: "Submission status", text: "Each inspection shows a clear status, from downloaded to synced, so inspectors know what has reached the office." },
        { icon: "roles", title: "Supervisor review", text: "Supervisors review submitted inspections in the dashboard, request changes or approve them." },
        { icon: "dashboard", title: "Reporting dashboard", text: "Progress, overdue work, common failures and inspection history across teams, sites and periods." },
        { icon: "database", title: "Centralised data management", text: "All inspections, photos and history held in one central database, ready for reports and integration with other systems." },
      ],
    },
    {
      title: "Offline-First Application Architecture",
      toc: "Offline-first architecture",
      md: "In an offline-first app, the device is not a thin window onto a server. It holds its own database, and the app reads from and writes to that database at all times. The network is used to **exchange changes**, not to make every screen work. The diagram shows how an inspection moves from the inspector to the supervisor's reports.",
      flows: [
        { title: "On the device (works without a connection)", numbered: true, steps: [
          { title: "Inspector", text: "Signs in and opens the day's assigned inspections" },
          { title: "Mobile inspection app", text: "Reads and writes only to on-device storage, so every screen works offline" },
          { title: "Local database", text: "Encrypted storage holding assignments, forms, reference data and responses" },
          { title: "Offline inspection records", text: "Answers, notes and photos saved instantly as the inspector works" },
          { title: "Pending sync queue", text: "Each change is queued in persistent storage until confirmed by the server" },
        ] },
        { title: "When connectivity returns", numbered: true, steps: [
          { title: "Connectivity restored", text: "The app detects a usable connection and starts background synchronisation" },
          { title: "API / backend", text: "Validates each record, checks permissions and versions, and handles conflicts" },
          { title: "Central database", text: "Stores accepted inspections and attachments; returns confirmation to the device" },
          { title: "Supervisor dashboard", text: "Synced inspections appear for review, approval or follow-up" },
          { title: "Inspection reports", text: "Reports and exports produced from the central, validated data" },
        ] },
      ],
      flowCaption: "Offline-first inspection architecture: inspectors work against the local database; the sync queue moves changes to the backend when a connection is available.",
      after:
        "### How the architecture works, step by step\n\n1. **Download.** While online, the app downloads the inspector's authorised assignments and the reference data they need: checklist templates, previous findings, asset details and location information.\n2. **Store securely.** That information is written to an encrypted local database on the device.\n3. **Work offline.** Inspectors open and complete downloaded tasks with no connection at all. The app never waits for the network to display a screen or save an answer.\n4. **Save locally.** Checklist responses, notes and permitted attachments are saved to the local database as they are entered, so nothing is lost if the app is closed or the battery runs out.\n5. **Queue changes.** Each change is also added to a **persistent synchronisation queue** that survives restarts.\n6. **Detect connectivity.** The app monitors network status and checks that the backend is actually reachable, not merely that the phone reports a signal.\n7. **Synchronise in the background.** Pending records are sent to the backend in order, without blocking the inspector.\n8. **Validate on the server.** The backend checks that the user is allowed to submit this inspection, that the data is valid and that the record has not been changed elsewhere.\n9. **Confirm.** When the server confirms a record, the local status changes to synced and the item leaves the queue.\n10. **Handle problems safely.** Conflicting or invalid changes are never silently discarded. They are flagged for review with the inspector's original data preserved.\n\n### Example technologies\n\nThe specific stack would be chosen per project. As examples only: a cross-platform framework such as [Flutter](/technologies/flutter) or React Native for the app, SQLite for on-device storage, a backend API built with a framework such as [Node.js](/technologies/nodejs) or Laravel, PostgreSQL as the central database and object storage for photographs, hosted on a managed cloud platform. Our [mobile app development](/services/softwaredevelopment/mobile-app-development#native-heading) page compares native and cross-platform approaches.",
    },
    {
      title: "Synchronisation and Data Reliability",
      toc: "Synchronisation",
      md: "Synchronisation is the hardest part of an offline-first app, and the part that decides whether inspectors trust it. A reliable design covers the following:\n\n| Concern | How it is handled |\n|---|---|\n| Background synchronisation | Sync runs automatically when a connection is available, without interrupting the inspector |\n| Retry handling | Failed attempts are retried with increasing intervals, and continue after the app restarts |\n| Pending and completed states | Every record shows whether it is waiting, in progress or confirmed by the server |\n| Duplicate prevention | Each record and attachment carries a unique identifier created on the device, so a repeated upload updates rather than duplicates |\n| Interrupted upload recovery | Large photos are uploaded in parts or resumed, and a record is only marked as synced when every part has been confirmed |\n| Data validation | The server re-validates everything, because device data cannot be assumed correct |\n| Record versioning | Each record has a version number, so the server can tell whether it is being updated from the latest version |\n| Conflict detection and resolution | Clashing changes are detected and resolved by agreed rules, or flagged for a person to decide |\n| Error reporting | Problems are shown clearly to the inspector and logged centrally for support staff |\n| Attachment safety | Photos are stored on the device until the server confirms receipt, and only then cleaned up |\n\n> **Why caching screens is not enough:** many apps that claim offline support simply remember the last screens they showed. That lets an inspector read information but not reliably create or change it. An inspection app must store new data locally, keep it safe across restarts, queue it for upload and reconcile it with the server. That requires a local database and a deliberate synchronisation design, not just a cache.\n\n### What works offline, and what needs the server\n\n| Can be completed offline | Requires a connection or server confirmation |\n|---|---|\n| Opening downloaded assignments and reference data | Downloading new or reassigned inspections |\n| Completing checklists, notes and conditional questions | Final acceptance of a submitted inspection |\n| Capturing photographs and location | Supervisor review and approval |\n| Saving drafts and marking inspections complete | Checking for changes made by other users |\n| Viewing inspections already on the device | Searching the full inspection history across the organisation |\n| Queuing records for submission | First sign-in and renewing an expired session |",
    },
    {
      title: "Conflict Handling",
      toc: "Conflict handling",
      md: "Conflicts occur when the same record is changed in two places before either change reaches the server, for example when an inspector edits an inspection offline while an administrator reassigns or updates it in the office.\n\nThe proposed approach keeps conflicts rare by design and handles the rest safely:\n\n- **Clear ownership.** An inspection is assigned to one inspector at a time, so two people rarely edit the same record.\n- **Field-level changes.** Changes are recorded per field or checklist item, so edits to different parts of the same inspection can be merged automatically.\n- **Agreed rules for true conflicts.** For example, an inspector's on-site observations take priority over office edits to the same item, while administrative fields such as due dates are owned by the office.\n- **Human decision when rules cannot decide.** Unresolvable conflicts are flagged in the dashboard, with both versions visible, for a supervisor to resolve.\n- **No silent loss.** The inspector's original submission is always preserved, so evidence captured on site is never overwritten without trace.\n- **Assignment changes.** If an inspection is cancelled or reassigned while an inspector is offline, the work they did is still received and flagged, rather than rejected.",
    },
    {
      title: "Inspection Workflow",
      toc: "Inspection workflow",
      md: "The workflow below follows one inspection from sign-in to supervisor review. The status labels are illustrative states that a solution like this would show to inspectors and supervisors.",
      steps: [
        { title: "Inspector signs in", text: "While online, the inspector signs in securely. Their session allows offline work for an agreed period." },
        { title: "Assigned inspections are downloaded", text: "Assignments, checklists and reference data are stored on the device. Status: Downloaded." },
        { title: "Inspector opens an inspection", text: "On site, the inspector opens the inspection, with or without a connection. Status: In Progress." },
        { title: "Checklist and form data are completed", text: "Answers, conditional questions and readings are entered, with validation guiding complete records." },
        { title: "Notes and photo evidence are captured", text: "Notes and photos are attached to the relevant items; location is recorded where agreed." },
        { title: "Data is saved locally", text: "Every entry is saved to the local database immediately. Status: Saved Offline." },
        { title: "Inspection is marked as pending synchronisation", text: "When the inspector completes the inspection, it joins the sync queue. Status: Pending Sync." },
        { title: "Connectivity becomes available", text: "The app detects a working connection and begins background synchronisation. Status: Synchronising." },
        { title: "Records and attachments synchronise", text: "The server validates and confirms the inspection and all photos. Status: Synced." },
        { title: "Supervisor reviews the submitted inspection", text: "The inspection appears in the dashboard; failures or conflicts are highlighted. Status: Requires Review, where needed." },
      ],
      after:
        "| Status | Meaning | Where it appears |\n|---|---|---|\n| Downloaded | Assignment stored on the device, not yet started | Inspector's list |\n| In Progress | Inspection opened and partly completed | Inspector's list |\n| Saved Offline | Latest changes saved on the device | Inspection screen |\n| Pending Sync | Completed and waiting for a connection | Inspector's list and sync panel |\n| Synchronising | Currently uploading to the server | Sync panel |\n| Synced | Confirmed by the server, including all attachments | Inspector's list and dashboard |\n| Requires Review | Flagged for a supervisor: a failure, a conflict or a validation issue | Dashboard |",
    },
    {
      title: "Technical Capabilities",
      toc: "Technical capabilities",
      md: "The table explains each capability in plain English and the business value it provides.\n\n| Capability | What it means | Business value |\n|---|---|---|\n| Offline-first mobile architecture | The app works from its own database and syncs in the background | Inspections continue regardless of signal |\n| Local data persistence | Every answer and photo is saved on the device instantly | No lost work if the app closes or the battery dies |\n| Secure data storage | Local data is encrypted and tied to the signed-in user | Information stays protected if a device is lost |\n| Background synchronisation | Records upload automatically when a connection returns | Results reach the office without inspector effort |\n| API and backend integration | A secure API receives, validates and stores inspections | One reliable route into central systems |\n| Digital inspection forms | Structured, validated forms built from templates | Complete, consistent records from every inspector |\n| Image and attachment handling | Photos captured, compressed, linked to items and uploaded reliably | Clear evidence attached to the right finding |\n| User roles and permissions | Inspectors, supervisors and administrators see and do different things | Each person has the access they need, and no more |\n| Inspection history | Previous inspections available for comparison | Inspectors see what changed since the last visit |\n| Centralised reporting | Dashboards and exports from validated central data | Faster, more consistent reporting to clients and managers |\n| Responsive and accessible UX | Large touch targets, readable text, works with gloves and in bright light | Easier, faster and safer use on site |\n| Error handling and recovery | Clear messages, automatic retries and recoverable failures | Problems are fixed without lost data or repeated visits |\n\nWhere inspection data needs to reach other systems, such as asset registers, job management or housing management software, the backend integrates through APIs. Careful [database design](/services/enterprise-cloud/database-design) underpins both the central reporting and the integrations.",
    },
    {
      title: "Security and Data Protection",
      toc: "Security",
      md: "Inspection data can include addresses, photographs of homes and workplaces and information about people, so security is designed for both the device and the server. The measures below are proposed for this scenario; formal compliance would depend on each organisation's own policies and assessments.",
      cards: [
        { icon: "validation", title: "Secure authentication", text: "Sign-in through the organisation's identity provider where possible, with multi-factor authentication and secure token storage." },
        { icon: "permissions", title: "Authorised access to assignments", text: "The server sends a device only the inspections and reference data that user is assigned, never the whole dataset." },
        { icon: "roles", title: "Role-based permissions", text: "Inspectors, supervisors and administrators have different rights, enforced by the server for every request." },
        { icon: "shield", title: "Secure transmission", text: "All communication with the backend is encrypted in transit, with certificate checks." },
        { icon: "privacy", title: "Protected local storage", text: "The local database and photos are encrypted and stored in the app's private storage, not the shared camera roll." },
        { icon: "hours", title: "Session management", text: "Offline sessions expire after an agreed period; access can be revoked and local data removed when the device next connects." },
        { icon: "audit", title: "Audit trails", text: "Who created, changed, submitted and approved each inspection, and when, recorded centrally." },
        { icon: "retention", title: "Retention and deletion", text: "Synced data removed from devices after an agreed period, and central retention aligned with the organisation's policies." },
      ],
      after:
        "The National Cyber Security Centre's [device security guidance](https://www.ncsc.gov.uk/collection/device-security-guidance) is a useful reference for managing the phones and tablets inspectors use, and our [mobile app development](/services/softwaredevelopment/mobile-app-development#security-heading) page describes our wider approach to mobile security.",
    },
    {
      title: "Potential Business Benefits",
      toc: "Potential benefits",
      md: "Because this is an illustrative scenario, the outcomes below are **potential benefits, not measured results**. Their extent would depend on each organisation's inspection volumes, locations and adoption. A baseline recorded before launch would allow actual changes to be measured.\n\n- **Reduced dependence on continuous internet access.** Inspections can be completed wherever the inspector is, not only where there is signal.\n- **Fewer interruptions during field inspections.** No waiting for pages to load or re-entering answers after a failed upload.\n- **Less reliance on paper-based workflows.** Records are captured digitally once, removing transcription from the process.\n- **More structured inspection records.** Templates and validation produce consistent, comparable data.\n- **Better visibility of pending submissions.** Supervisors can see what is completed, waiting to sync or overdue.\n- **More consistent reporting.** Reports are produced from the same validated data, in the same format, every time.\n- **Improved coordination.** Inspectors and supervisors share one view of each inspection and its status.\n- **A more scalable inspection process.** New inspectors, sites and inspection types can be added through configuration rather than new paperwork.",
    },
    {
      title: "Development and Implementation Process",
      toc: "Development process",
      md: "An offline inspection app is delivered in phases, with field testing by real inspectors before full rollout. Timescales depend on the number of inspection types, integrations and devices, so they are agreed after discovery.",
      steps: [
        { title: "Requirements and field workflow discovery", text: "Shadow inspectors on site, review current forms and agree the inspection types, users, reports and integrations in scope." },
        { title: "Offline capability planning", text: "Decide exactly what must work offline, what needs the server, how long devices may stay offline and the conflict rules." },
        { title: "Data model and architecture design", text: "Design the local and central data models, the sync protocol, the API and the hosting environment." },
        { title: "Mobile UI/UX design", text: "Prototype the inspection screens and test them on real devices in realistic conditions: gloves, bright light, one hand." },
        { title: "Local storage implementation", text: "Build encrypted on-device storage, the form engine and immediate saving of every entry." },
        { title: "Backend and API integration", text: "Build the API, central database, dashboard and integrations with existing business systems." },
        { title: "Synchronisation development", text: "Implement the sync queue, retries, resumable uploads, versioning and conflict handling." },
        { title: "Security implementation", text: "Add authentication, permissions, encryption, session expiry, remote revocation and audit logging." },
        { title: "Offline and network-transition testing", text: "Test every important journey with no signal, weak signal and changing networks, plus security and device testing." },
        { title: "Deployment planning and ongoing improvements", text: "Pilot with a small team, then roll out with training, app store or managed distribution, monitoring and planned updates." },
      ],
    },
    {
      title: "Testing Scenarios",
      toc: "Testing scenarios",
      md: "Offline-first apps fail in ways that ordinary testing does not reveal, so the test plan deliberately breaks connectivity. The scenarios below would form part of the test plan for a project like this; they describe what would be tested, not results that have been achieved.\n\n| Scenario | What should happen |\n|---|---|\n| Start an inspection online and continue offline | Work continues without interruption; nothing entered is lost |\n| Save multiple checklist responses with no connection | Every response is saved locally and visible after reopening |\n| Capture photographs while offline | Photos are stored in the app's protected storage and linked to the right item |\n| Close and reopen the app, or restart the device | All saved work and queued changes remain available |\n| Restore connectivity | Pending records synchronise automatically and statuses update to synced |\n| Interrupt an upload part-way | The upload resumes or retries; the record is not marked synced until complete |\n| Submit the same record more than once | The server recognises the record and does not create a duplicate |\n| Simulate conflicting updates | The conflict is detected and resolved by rule or flagged, with no data silently lost |\n| Open an expired or cancelled assignment | The inspector is informed clearly; any work done is preserved and flagged |\n| Verify permissions and data access | Users can download and submit only the inspections they are authorised for |\n| Low storage or low battery | The app warns early and protects saved work |\n\nAutomated tests cover the sync logic and API, while field tests on real devices in real locations confirm that the app behaves as expected where it will actually be used.",
    },
  ],
  faqs: [
    {
      q: "What is an offline inspection app?",
      a: [
        "An offline inspection app is a mobile application that lets inspectors complete checklists, record notes and capture photos without an internet connection. Data is saved on the device and synchronised with a central system automatically when a connection is available.",
      ],
    },
    {
      q: "Can an inspection app work without an internet connection?",
      a: [
        "Yes, if it is designed offline-first. Assignments and reference data are downloaded in advance, and the app saves everything to an on-device database. Some actions, such as downloading new assignments, supervisor approval and searching the full history, still need a connection.",
      ],
    },
    {
      q: "How does offline data synchronisation work?",
      a: [
        "Each change made offline is saved locally and added to a persistent queue. When the app detects a working connection, it sends queued changes to the backend, which validates them and confirms receipt. Only then is the record marked as synced. Failed uploads are retried automatically.",
      ],
    },
    {
      q: "How are inspection records stored on a mobile device?",
      a: [
        "Records are stored in an encrypted local database within the app's private storage, and photos are kept in protected app storage rather than the shared camera roll. Synced data can be removed from the device after an agreed period.",
      ],
    },
    {
      q: "Can inspectors capture photographs and notes offline?",
      a: [
        "Yes. Photos and notes are captured in the app, linked to the relevant checklist item and saved locally. They are uploaded with the inspection when a connection returns, and kept on the device until the server confirms receipt.",
      ],
    },
    {
      q: "What happens when two users update the same inspection?",
      a: [
        "Good design makes this rare by assigning each inspection to one person. When it does happen, changes to different fields are merged automatically, agreed rules resolve clashes, and anything the rules cannot decide is flagged for a supervisor with both versions preserved.",
      ],
    },
    {
      q: "Can an offline inspection app integrate with existing business systems?",
      a: [
        "Yes. The backend can exchange data with asset registers, job management, housing management, CRM or ERP systems through their APIs, for example to receive inspection assignments and send back results and follow-up jobs.",
      ],
    },
    {
      q: "How long does it take to develop a custom inspection app?",
      a: [
        "It depends on the number of inspection types, the complexity of the forms, the integrations required and the devices to support. A pilot covering one or two inspection types is much quicker than a full rollout. A realistic timeline is agreed after discovery.",
      ],
    },
    {
      q: "Can inspection forms and workflows be customised?",
      a: [
        "Yes. In the proposed design, administrators manage checklist templates, conditional questions and review steps in the web dashboard, and updated templates are delivered to devices on their next sync without an app store update.",
      ],
    },
    {
      q: "How can businesses protect offline inspection data?",
      a: [
        "By encrypting data on the device, using secure sign-in with session expiry, sending each user only the data they are authorised to see, encrypting all communication with the server, recording audit trails and being able to revoke access and remove local data from lost or retired devices.",
      ],
    },
  ],
  download: {
    href: "/resources/case-studies/files/offline-inspection-app.docx",
    fileName: "ClickMasters-Offline-Inspection-App-Case-Study.docx",
    label: "Download Case Study",
    format: "docx",
    text: "Get the full case study as an editable Word document, including the offline-first architecture, sync design, workflow and testing scenarios, to share with your team.",
  },
  related: [
    {
      label: "Related case studies",
      links: [
        { label: "Building a Custom Customer Portal", href: "/resources/case-studies/customer-portal-development" },
        { label: "From Spreadsheets to Custom Software", href: "/resources/case-studies/replace-spreadsheets-with-software" },
        { label: "Digitising Paper Forms into Online Workflows", href: "/resources/case-studies/digitise-paper-forms" },
        { label: "Field Service Management Software", href: "/resources/case-studies/field-service-management-software" },
        { label: "Delivery Driver App with Proof of Delivery", href: "/resources/case-studies/delivery-driver-app" },
      ],
    },
    {
      label: "Related services",
      links: [
        { label: "Mobile app development", href: "/services/softwaredevelopment/mobile-app-development" },
        { label: "Custom software development", href: "/services/softwaredevelopment/custom-software-development" },
        { label: "Database design", href: "/services/enterprise-cloud/database-design" },
        { label: "Cloud and DevOps", href: "/services/enterprise-cloud/cloud-devops" },
        { label: "Enterprise and cloud solutions", href: "/services/enterprise-cloud" },
        { label: "Hire Flutter developers", href: "/hire/flutter-developers" },
      ],
    },
  ],
  cta: {
    text: "Planning a mobile app for field inspections? Tell us how your inspectors work today, where connectivity is a problem and which systems need the results, and we will help you plan a custom offline-first mobile application for your field workflows",
    href: "/contact",
  },
};
