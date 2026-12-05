/*
 * /resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows (inventory A81).
 * Rewritten 5 Dec 2026 as a long-form illustrative case study.
 *
 * Content integrity: this is an ILLUSTRATIVE scenario (classification "illustrative" in
 * ./entries.ts): a conceptual AI customer support implementation. No client, company
 * size, deployment, quote, resolution rate, response time, cost saving or ROI is claimed.
 * Benefits are written as potential outcomes with how to measure them.
 *
 * The downloadable Word document is generated from this file: npm run case-study:docx
 * Re-run it after editing, or the download will drift from the page.
 */
import type { Article } from "./articles";

export const AI_CHATBOTS_SUPPORT: Article = {
  crumb: "AI Chatbots and Agents in Support",
  industryLabel: "B2B and B2C service businesses",
  banner:
    "Conceptual AI customer support implementation. This page shows how ClickMasters would design and deliver AI chatbots and intelligent agents for customer support workflows. It does not describe a specific client engagement, and it reports no measured results.",
  title: "How AI Chatbots and Intelligent Agents Transform Customer Support and Business Workflows",
  intro:
    "Customers expect quick, accurate answers at any hour, and they rarely care which department or system holds the information. Behind the scenes, however, most support teams still answer enquiries by switching between a shared inbox, a helpdesk, a CRM and an order system, re-keying the same details many times a day.\n\nThis illustrative case study shows how **AI customer support automation** could change that without handing control to a machine. It follows a conceptual implementation in which an AI chatbot answers routine questions from approved knowledge, an intelligent AI agent prepares and routes complex cases using approved CRM and helpdesk actions, and people stay firmly in charge of complaints, refunds and any decision that changes a customer's position.",
  mobileToc: true,
  glance: [
    { label: "Type", value: "Illustrative case study (conceptual AI customer support implementation)" },
    { label: "Channels", value: "Website chat, customer portal, email and approved messaging channels" },
    { label: "Core capability", value: "Grounded answers, case preparation, approved actions and human handover" },
    { label: "Delivery", value: "Workflow analysis, prioritised use cases, evaluated pilot" },
  ],
  sections: [
    {
      title: "Executive Summary",
      toc: "Executive summary",
      variant: "highlight",
      md: "In this scenario, a service business receives customer enquiries through website chat, a customer portal, email and a contact form. Routine questions about orders, bookings and policies are mixed in the same queue as complaints and urgent problems, and staff spend much of their day looking up the same records in several systems.\n\nThe proposed solution combines three layers. An **AI chatbot** handles the conversation: it understands the enquiry, answers common questions from approved knowledge and collects the details needed for anything else. An **intelligent AI agent** handles cases that need investigation: it reads customer context from the CRM and helpdesk, prepares a case summary, creates or updates tickets and routes them, using only a short list of approved actions. **People** handle anything sensitive, uncertain or consequential, and receive the full conversation and context when they take over.\n\nThe design principles are simple: answers come from approved sources, actions are limited and logged, consequential steps need human approval, and every route can be explained. Because this is a conceptual implementation, no resolution rates, response times, cost savings or return on investment are claimed. The case study explains the potential outcomes and how to measure them.",
    },
    {
      title: "The Business Challenge",
      toc: "The business challenge",
      tone: "problem",
      md: "The business in this scenario has a capable support team and the right core systems: a helpdesk, a CRM and an order or booking system. The difficulty is the work between those systems, and a chat widget that was added to the website without being connected to any of them.",
      cards: [
        { icon: "inbox", title: "One queue for everything", text: "Order-status questions, invoice requests, complaints and sales enquiries all arrive in the same inbox, so urgent issues wait behind routine ones." },
        { icon: "entry", title: "Repeated manual lookups", text: "Agents search the CRM, the order system and past tickets for every enquiry, re-keying order numbers and email addresses many times a day." },
        { icon: "chat", title: "A disconnected chat widget", text: "The website chatbot gives generic answers. It cannot identify the customer or see an order, so it either guesses or tells people to send an email." },
        { icon: "rules", title: "No agreed rules for automation", text: "Nobody has written down which requests may be answered automatically and which must always go to a person." },
        { icon: "visibility", title: "Limited visibility and reporting", text: "Managers cannot easily see enquiry volumes by type, where cases wait, or why a particular reply was sent." },
        { icon: "hours", title: "Out-of-hours gaps", text: "Customers who write in the evening or at weekends receive nothing until the team returns, even for questions with simple, documented answers." },
      ],
    },
    {
      title: "Why Traditional Customer Support Workflows Become Difficult to Scale",
      toc: "Why support does not scale",
      md: "Traditional support workflows scale by adding people. That works up to a point, but several structural problems grow faster than headcount:\n\n- **Volume grows unevenly.** Peaks after a product launch, a delivery delay or a billing run arrive faster than new staff can be recruited and trained.\n- **Channels multiply.** Each new channel, whether chat, portal or messaging, tends to become its own inbox with its own habits.\n- **Knowledge is held by people.** Experienced agents know which answer applies in which situation. New starters must learn it by asking.\n- **Context switching is costly.** Every enquiry needs several systems. Time is lost moving between screens rather than helping customers.\n- **Consistency is hard to maintain.** Two agents may give different answers to the same question, and neither is wrong according to the documents they found.\n- **Simple automation is brittle.** Keyword rules and decision-tree bots break as soon as customers phrase things differently from what was expected.\n\nThe goal is not to remove people from support. It is to let software handle the repetitive retrieval, classification and preparation, so people can spend their time on the conversations that need judgement and empathy.",
    },
    {
      title: "Common Customer Enquiry Management Problems",
      toc: "Enquiry management problems",
      md: "A review of the scenario's enquiry log shows that a handful of enquiry types account for most of the routine workload, while a smaller number of cases need careful human handling. The table summarises the typical problems behind each.\n\n| Enquiry type | Typical problem today | What good looks like |\n|---|---|---|\n| Order or service status | Agent looks up the order and copies the status into a reply | Identified customers see status instantly, from the system of record |\n| Invoice or document copies | Requests wait in the queue for a simple attachment | Verified customers receive the right document, with checks on account match |\n| Product and policy questions | Answers vary between agents and documents | Consistent answers from approved, current content, with links |\n| Booking changes | Back-and-forth emails to agree a new time | Available slots offered; change confirmed by the customer and recorded |\n| Delivery or service problems | Cases arrive without the details needed to investigate | Case prepared with order, delivery and message history before a person picks it up |\n| Complaints | Sit behind routine questions; may receive an automated reply | Recognised early and sent straight to a person, with no automated answer |\n| Sales enquiries | Lost in the support queue | Routed to the account owner with a summary |",
    },
    {
      title: "The Proposed AI-Powered Solution",
      toc: "The proposed solution",
      md: "The proposed solution treats every channel as an entry point into one case, and divides the work between a chatbot, an agent and people according to risk.\n\n- **The AI chatbot** is the front door. It handles conversation, answers routine questions from approved knowledge and collects structured details.\n- **The intelligent AI agent** works behind the chatbot on cases that need investigation. It reads customer context, prepares case briefs, creates or updates tickets and routes them, using only approved tools.\n- **Business rules** decide what may happen automatically, what needs confirmation and what must always go to a person.\n- **The existing helpdesk and CRM** remain the systems of record, so the automation never becomes a second inbox.\n- **Human agents** handle exceptions and sensitive cases, approve consequential actions and improve the system through feedback.\n\nThis is a custom design rather than an off-the-shelf widget because its value depends on the business's own systems, rules and enquiry types. It is the kind of work delivered through our [AI automation services](/services/aiservices/ai-automation).",
    },
    {
      title: "AI Chatbot vs Intelligent AI Agent",
      toc: "Chatbot vs AI agent",
      md: "The terms are often used interchangeably, but they describe different levels of capability and risk. Choosing the right one for each task is one of the most important design decisions.\n\n| | Rule-based chatbot | AI conversational chatbot | Intelligent AI agent | Traditional workflow automation |\n|---|---|---|---|---|\n| How it works | Fixed decision trees and keyword matching | A language model understands free text and answers from supplied knowledge | A language model plans steps and calls approved tools to complete a task | Predefined triggers and steps between systems |\n| Handles varied phrasing | Poorly | Well | Well | Not applicable |\n| Takes actions in systems | Rarely | Usually no, or read-only lookups | Yes, through a limited set of approved tools | Yes, along fixed paths |\n| Adapts to the situation | No | In conversation only | Chooses steps based on what it finds | No |\n| Best suited to | Simple menus and form-filling | FAQs, guidance and information collection | Investigating cases, preparing work and approved updates | Reliable, repeatable hand-offs between systems |\n| Main risk | Frustrating dead ends | Confident but wrong answers if not grounded | Unwanted actions if tools and approvals are not controlled | Breaks when inputs vary |\n\nIn practice, the strongest designs combine them. The chatbot handles conversation, conventional workflow automation handles fixed hand-offs, and an agent is used only where the path genuinely depends on what it discovers. Not every chatbot needs to be an agent, and an agent should never be given more autonomy than the task requires. Our [AI agent development](/services/aiservices/ai-agent-development#autonomy-heading) page explains how levels of autonomy are chosen.",
    },
    {
      title: "How the Customer Support System Works",
      toc: "How the system works",
      md: "The diagram below follows a single enquiry from first message to resolution. Most routine enquiries end at the knowledge retrieval step; only cases that need investigation or action reach the agent, and anything uncertain or sensitive is handed to a person.",
      diagram: "support-workflow",
      after:
        "1. **Customer interaction.** A customer writes through website chat, the customer portal, email or another approved channel. The original message is stored unchanged.\n2. **Chatbot conversation.** The chatbot identifies the intent, asks for missing details such as an order number, and verifies the customer where account information is involved.\n3. **Knowledge and context.** Routine questions are answered from approved knowledge, with links. Account questions use read-only lookups.\n4. **Agent investigation.** Where a case needs more, the agent gathers context from the CRM and helpdesk and prepares a case brief.\n5. **Approved action.** The agent creates or updates the ticket, routes it and starts any authorised workflow steps, asking for confirmation where required.\n6. **Human handover.** Low confidence, sensitive topics and consequential actions go to a person with the full context attached.\n7. **Resolution and follow-up.** Actions are recorded, systems updated and the customer informed. Outcomes feed reporting and quality evaluation.",
    },
    {
      title: "AI-Powered Customer Enquiry Classification",
      toc: "Enquiry classification",
      md: "Classification decides where an enquiry goes, so it uses a short list of labels that the support manager can explain and own, rather than dozens of fine-grained categories.\n\n| Label | Typical route |\n|---|---|\n| Order or service status | Read-only lookup; the chatbot may reply to a verified customer |\n| Document request | Attach the document from the system of record if the account match is strong |\n| Product or policy question | Answer from approved knowledge, or hand over |\n| Booking change | Offer available slots; confirm with the customer before changing |\n| Delivery or service problem | Agent prepares a brief; a person responds |\n| Complaint | Human queue immediately; no automated reply |\n| Sales enquiry | Route to the account owner with a summary |\n| Other or low confidence | Human queue, with the attempted label visible |\n\nThe language model returns a label and a confidence score in a fixed format that is validated before use. Below an agreed threshold, the case is treated as \"other\" and goes to a person, whatever the model's best guess. Agents can correct labels, and those corrections are reviewed to improve the taxonomy and the evaluation set. For a fuller explanation, see our article on [AI-powered customer enquiry management](/resources/blog/ai-powered-customer-enquiry-management).",
    },
    {
      title: "Intent Detection and Context Understanding",
      toc: "Intent and context",
      md: "Customers rarely state their intent in a tidy way. A single message may say that an order is late, ask for an invoice and mention that the customer is unhappy. Intent detection identifies each part, and context understanding decides what matters most.\n\n- **Multiple intents** are recognised and handled in order of priority. A complaint or a safety concern always takes precedence over a routine request in the same message.\n- **Entities are extracted**: order numbers, dates, product names, locations and contact details, validated against expected formats before use.\n- **Sentiment and urgency signals**, such as frustration, distress or a reference to a vulnerable situation, increase the priority and route the case to a person.\n- **Customer identity** is established through a signed-in session or verification steps, never assumed from a name typed into the chat.\n- **Conversation context** carries forward, so the customer does not have to repeat an order number they gave two messages earlier.\n\nWhen the chatbot is unsure what the customer means, it asks a short clarifying question rather than guessing.",
    },
    {
      title: "Knowledge Base Integration",
      toc: "Knowledge base",
      md: "A chatbot is only as reliable as the knowledge behind it. Rather than relying on what a language model learned during training, the chatbot retrieves passages from approved help articles, policies and product content and answers from those, a technique known as retrieval-augmented generation. Our [RAG development](/services/aiservices/rag-development) page and the [RAG internal knowledge assistant](/resources/case-studies/rag-internal-knowledge-assistant) case study explain the technique in depth.\n\n- **Approved sources only.** The help centre, published policies and approved product content, each with a named owner.\n- **Current versions.** Superseded content is excluded so the chatbot does not quote last year's returns policy.\n- **Answers with links**, so customers and agents can read the source.\n- **Honest gaps.** If the knowledge base does not cover a question, the chatbot says so and offers to pass the enquiry to the team.\n- **Gap reporting.** Unanswered and poorly rated questions are reported to content owners, who improve the articles rather than the prompts.\n\nRetrieval reduces the risk of invented answers but does not remove it entirely, which is why grounding is combined with evaluation, feedback and human review.",
    },
    {
      title: "CRM and Helpdesk Integration",
      toc: "CRM and helpdesk",
      md: "The automation reads from and, in carefully limited cases, writes to the business's existing systems. It does not replace them. Typical integrations include helpdesks such as Zendesk, Freshdesk or Microsoft Dynamics 365 Customer Service, CRMs such as HubSpot or Salesforce, and order, booking or ERP systems, all through their official APIs. Where custom connections are needed, they follow the same patterns as our [ERP and CRM development](/services/enterprise-cloud/erp-crm-development) work.\n\n**Read, on every relevant case:** matched account and owner, open orders or bookings, recent tickets and their status. If more than one account matches, the workflow stops and asks a person rather than choosing.\n\n**Write, within approved limits:** create a ticket, add an internal note, set a category and priority, assign a queue, or create a task for an account owner. Changes to a customer's commercial position, such as credits, refunds or contract changes, always require human approval.\n\nField mappings are explicit and tested: a \"customer reference\" in one system is not assumed to match an \"account code\" in another until it has been proven. Credentials are scoped to the specific operations required and held in a secrets vault.",
    },
    {
      title: "Automated Ticket Creation and Routing",
      toc: "Ticket creation and routing",
      md: "Every enquiry that is not fully resolved in the conversation becomes a well-formed ticket in the helpdesk the team already uses.\n\n- **Structured tickets.** The ticket includes the original message, the conversation transcript, the classification, extracted details, matched account and any retrieved records.\n- **Rules-based routing.** Routing is determined by explicit business rules applied to the classification, not by another model. Complaints go to a named queue; sales enquiries go to the account owner; delivery problems create linked tasks for operations and customer service.\n- **Priority and service levels.** Urgency signals and customer tier set the priority, so the right cases are seen first.\n- **De-duplication.** A customer who writes twice about the same issue is added to the existing ticket rather than opening a new one.\n- **Reliable failure handling.** Failed API calls are retried where safe; otherwise the case appears on an exception list with an owner, so nothing is silently lost.",
    },
    {
      title: "Intelligent Workflow Orchestration",
      toc: "Workflow orchestration",
      md: "Orchestration is the layer that coordinates the chatbot, the agent, business rules and people for each case. It decides which step comes next, keeps track of where every case is, and ensures that the same rules apply regardless of the channel the customer used.\n\nA practical orchestration design in this scenario:\n\n- uses **conventional workflow automation** for fixed, predictable steps such as acknowledging an enquiry, creating a ticket or sending a notification;\n- invokes the **AI agent** only when the next step depends on what is found, such as comparing an order with a delivery record;\n- pauses for **human approval** at defined points and resumes when a decision is recorded;\n- records the **state of each case**, so a workflow interrupted by a system outage can resume safely rather than starting again;\n- exposes **status** to customers and staff, so both can see what is happening.\n\nThis combination is what turns isolated automations into [AI-powered business workflows](/resources/blog/intelligent-business-process-automation) that the business can trust and audit.",
    },
    {
      title: "AI Agent Tool Usage and Approved Actions",
      toc: "Approved agent actions",
      md: "An AI agent acts through **tools**: defined functions that call a specific API with specific parameters. The language model proposes a tool call; the application validates it, checks permissions and executes it. The agent cannot do anything for which it has not been given a tool.\n\n| Tool | Access | Approval |\n|---|---|---|\n| Look up customer account and owner | Read | None; logged |\n| Read order, booking or delivery status | Read | None; logged |\n| Search approved knowledge | Read | None; logged |\n| Create or update a helpdesk ticket | Write | Automatic within agreed rules |\n| Add an internal note or task | Write | Automatic within agreed rules |\n| Offer and hold an appointment slot | Write | Customer confirms in the conversation |\n| Update customer contact details | Write | Customer verifies; agent confirms in CRM |\n| Prepare a refund or credit request | Draft only | Human approval required before anything is posted |\n| Send a non-template email to a customer | Draft only | Human review required |\n\nSeparate credentials are used for the chatbot and the agent, each with the minimum permissions needed. Every tool call is validated against a schema and logged with its inputs, outputs and the case it belongs to. Actions that move money, change contracts or make commitments on the business's behalf are never executed autonomously.",
    },
    {
      title: "Human Escalation and Agent Handover",
      toc: "Human escalation",
      md: "Escalation is a designed part of the workflow, not a failure. The goal is that no customer is left in a loop with a bot, and no person has to start a case from scratch.\n\n**Escalation is mandatory for** complaints, refunds and cancellations, unmatched or unverified customers, low classification confidence, signs of distress or vulnerability, legal or safety concerns, any request that would change a customer's position, and any case where a connected system is unavailable. Customers can also ask for a person at any time.",
      steps: [
        { title: "Detect", text: "The workflow recognises an escalation trigger: low confidence, a sensitive topic, a consequential action, a failed lookup or a direct request for a person." },
        { title: "Acknowledge", text: "The customer is told honestly that their enquiry is being passed to the team, with a reference number and realistic timing, rather than being given a vague promise." },
        { title: "Package the context", text: "The handover includes the original message, the full conversation, the classification and confidence, retrieved records, any draft reply and the reason for escalation." },
        { title: "Route to the right person", text: "Rules send the case to the right queue or named owner, with priority set by urgency and customer tier." },
        { title: "Human decides", text: "The support agent approves, edits or rejects the draft, takes over the live conversation where needed, and records the decision on the case." },
        { title: "Learn", text: "Corrections and outcomes feed the evaluation set, the taxonomy and the knowledge base, so similar cases are handled better in future." },
      ],
    },
    {
      title: "Conversation History and Context Management",
      toc: "Conversation context",
      md: "Good support depends on context, but context must be managed deliberately: language models have limited context windows, and personal data should only be kept for as long as it is needed.\n\n- **Within a conversation**, recent messages and extracted details are carried forward, and longer conversations are summarised so the essential facts are not lost.\n- **Across conversations**, the helpdesk and CRM remain the memory. The chatbot reads recent tickets for a verified customer rather than storing its own long-term profile.\n- **For handover**, the full transcript and a concise summary travel with the case, so the person taking over can read the summary first and the detail if needed.\n- **Prompts and context are assembled per request**: system instructions, the relevant knowledge passages, the case details and only the conversation history that is needed.\n- **Retention rules** define how long transcripts and logs are kept, and personal data is minimised in what is sent to the model.",
    },
    {
      title: "Security, Privacy and Governance",
      toc: "Security and governance",
      md: "A customer-facing AI system processes personal data and can affect customer outcomes, so security and governance are designed in from the start. The [ICO's guidance on AI and data protection](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/) and the NCSC's [guidelines for secure AI system development](https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development) provide useful reference points for UK organisations.",
      cards: [
        { icon: "shield", title: "Untrusted input", text: "Customer messages are treated as data, not instructions. They cannot change the system's rules or persuade it to call a tool outside its list, in line with the OWASP Top 10 for LLM applications." },
        { icon: "validation", title: "Authentication and authorisation", text: "Customers are verified before account information is shared. Staff use single sign-on, and administrative functions are restricted by role." },
        { icon: "roles", title: "Least-privilege permissions", text: "The chatbot and the agent use separate credentials, each limited to the specific read or write operations they need." },
        { icon: "privacy", title: "Data privacy", text: "A data protection impact assessment, personal data minimised in prompts, and model providers chosen with terms that exclude customer data from training." },
        { icon: "audit", title: "Conversation and action logging", text: "Conversations, classifications, tool calls and approvals are logged with the case, with access to logs restricted." },
        { icon: "retention", title: "Retention and deletion", text: "Defined retention periods for transcripts and logs, and processes to handle data subject requests." },
        { icon: "versions", title: "Change control", text: "Prompts, labels, rules and tool lists are versioned and reviewed, so every change can be traced and reversed." },
        { icon: "pause", title: "Kill switch", text: "Automatic replies or agent actions can be paused instantly without stopping the human queue." },
      ],
    },
    {
      title: "Implementation Architecture",
      toc: "Architecture",
      md: "The table summarises the components of the conceptual architecture. Specific products and models are chosen after assessing the business's existing systems, data-handling requirements and support volumes.\n\n| Layer | Role in this scenario | Why it matters |\n|---|---|---|\n| Channels | Website chat, customer portal, email and approved messaging channels | Every channel feeds the same case and the same rules |\n| Conversation service | Manages sessions, identity verification and the chat interface | Consistent experience and secure access to account data |\n| LLM integration | Intent detection, classification, extraction and answer drafting | Understands natural language; outputs validated against schemas |\n| Retrieval (RAG) | Searches approved knowledge for each question | Grounds answers in current, owned content |\n| Orchestration and rules | Decides the next step, applies thresholds and approval points | Keeps automation predictable and explainable |\n| Agent and tools | Investigates cases using approved read and write tools | Takes useful action within strict limits |\n| Integrations | Helpdesk, CRM, order or booking and notification APIs | Existing systems remain the record |\n| Human workspace | Escalation queue and approval actions inside the helpdesk | People decide where judgement is needed |\n| Observability | Logs, evaluation runs, quality, cost and latency dashboards | Problems are visible before customers notice |\n\n### Technology options\n\nPython or Node.js services are common choices for orchestration and integrations, with a React-based chat interface where a custom front end is needed, hosted on a managed cloud platform such as AWS. Language models are selected per task based on measured quality, latency, cost and data-processing terms; smaller, faster models often suit classification, while answer drafting may justify a more capable one. Where generated content goes beyond support replies, our [generative AI development](/services/aiservices/generative-ai-development) work covers the wider options.",
    },
    {
      title: "Implementation Roadmap",
      toc: "Implementation roadmap",
      md: "AI customer support automation is delivered in stages, starting with the enquiry types where the benefit is clearest and the risk is lowest. Durations depend on the number of channels, the state of the knowledge base and the integrations required, so they are agreed after discovery.",
      steps: [
        { title: "Business requirements discovery", text: "Agree goals, success measures and boundaries: what the system should do, what it must never do, and who owns each decision." },
        { title: "Customer support workflow analysis", text: "Map current channels, queues, systems and hand-offs. Review a sample of real enquiries to understand volumes, types and pain points." },
        { title: "Use-case prioritisation", text: "Rank enquiry types by volume, value and risk. Start with high-volume, low-risk cases such as status questions; keep sensitive types human." },
        { title: "Knowledge source preparation", text: "Audit help articles and policies, remove outdated content, fill gaps for priority topics and assign owners." },
        { title: "Chatbot and agent architecture", text: "Design the conversation flows, taxonomy, tools, permissions, approval points and data flows. Complete the data protection impact assessment." },
        { title: "LLM and retrieval integration", text: "Select models, build retrieval over approved knowledge and define prompts and output schemas for classification and answers." },
        { title: "CRM and helpdesk API integration", text: "Connect read and write operations through official APIs, with explicit field mappings, scoped credentials and error handling." },
        { title: "Workflow automation", text: "Implement routing rules, ticket creation, notifications and case state tracking, using conventional automation for fixed steps." },
        { title: "Human escalation design", text: "Define triggers, handover content and queues, and design the approval and takeover experience with the support team." },
        { title: "Security and permission controls", text: "Implement verification, least-privilege credentials, logging, retention and the kill switch; test for prompt injection and data exposure." },
        { title: "Testing and evaluation", text: "Run a test set of real enquiries to measure classification, answer grounding, tool use and escalation. Fix weaknesses before any customer sees the system." },
        { title: "Pilot implementation", text: "Launch on one channel and a few enquiry types, often with agents reviewing drafts first, then increase automation as confidence is earned." },
        { title: "Monitoring and optimisation", text: "Review quality, escalations, customer feedback, cost and latency regularly. Expand use cases one at a time, re-running evaluation after every change." },
      ],
    },
    {
      title: "Business Use Cases",
      toc: "Business use cases",
      md: "The examples below show how the chatbot, the agent and people would share the work in common support scenarios. Each card shows a typical customer message, how the workflow handles it, and where a person stays involved.",
      cards: [
        { icon: "faq", title: "Frequently asked questions", example: "What is your returns policy for opened items?", text: "The chatbot retrieves the current returns policy, answers in plain English and links to the source.", note: "Not covered by the knowledge base, or the customer disagrees: handed to the team." },
        { icon: "sales", title: "Product and service enquiries", example: "Does the premium plan include phone support?", text: "The chatbot answers from approved product content; for pricing or tailored needs, the agent creates a sales enquiry with a summary for the account owner.", note: "Quotes, discounts and commitments are made by people." },
        { icon: "calendar", title: "Appointment and booking enquiries", example: "Can I move my appointment to next week?", text: "After verifying the customer, the agent reads available slots, offers options and holds the chosen slot once the customer confirms.", note: "Cancellations with fees, or no suitable slots: routed to staff." },
        { icon: "ticket", title: "Support ticket creation", example: "My account keeps logging me out.", text: "The chatbot collects device, account and error details, checks known-issue articles, and the agent creates a complete ticket in the right queue.", note: "A support engineer investigates and replies." },
        { icon: "onboarding", title: "Customer onboarding", example: "What do I need to do to set up my account?", text: "The chatbot guides the customer through documented steps, checks progress where an API allows, and sends links to the right forms.", note: "Identity checks, credit decisions and contract questions stay with staff." },
        { icon: "status", title: "Order and service status", example: "Where is my order 48213?", text: "For a verified customer, a read-only lookup returns status and expected delivery from the order system.", note: "Late or missing orders: the agent prepares a case brief for operations." },
        { icon: "complaint", title: "Complaint classification and routing", example: "This is the third time my delivery has been wrong.", text: "The chatbot recognises a complaint, acknowledges it with empathy and a reference, and the case goes straight to the complaints queue with full context.", note: "Always handled by a person; no automated resolution is attempted." },
        { icon: "crm", title: "CRM record updates", example: "Please update our billing email address.", text: "After verification, the agent prepares the change; it is applied to the CRM once confirmed and logged on the account.", note: "Changes to legal entities, bank details or credit terms need staff approval." },
        { icon: "it", title: "Internal support requests", example: "How do I reset my VPN access?", text: "The same pattern serves staff: answers from internal IT articles and tickets created in the service desk with the details already captured.", note: "Access changes are approved by IT." },
        { icon: "notify", title: "Follow-up and notification workflows", example: "Has anyone looked at my case yet?", text: "Workflow automation sends status updates when a ticket changes, and the chatbot can report the current status of an open case.", note: "Reminders for cases waiting on staff go to the case owner and their manager." },
      ],
    },
    {
      title: "Potential Business Benefits",
      toc: "Potential benefits",
      md: "Because this is an illustrative scenario, the outcomes below are **potential benefits, not verified results**. Their size in a real implementation depends on enquiry volumes and mix, knowledge base quality, integration depth and adoption. A baseline is recorded before the pilot, so changes can be measured rather than assumed.\n\n| Area | Potential benefit | How to measure it |\n|---|---|---|\n| Customer experience | Routine questions answered at any time, from the system of record | Customer satisfaction and effort scores by enquiry type |\n| Agent productivity | Less manual lookup and re-keying; cases arrive prepared | Handling time per case type, before and after |\n| Prioritisation | Complaints and urgent issues reach people sooner | Time to first human response for priority cases |\n| Consistency | The same answer to the same question, from the same source | Quality reviews of a sample of answers |\n| Visibility | Clear data on enquiry types, routes and waiting points | Completeness and use of reporting dashboards |\n| Governance | A record of what was said, by whom and what was approved | Audit log completeness and review findings |\n| Scalability | Peaks absorbed without the same proportional increase in workload | Queue sizes and backlog during busy periods |\n\nWhen should a business consider this? An **AI chatbot** is worth considering when a large share of enquiries are routine questions with documented answers. An **intelligent AI agent** becomes worthwhile when cases need information from several systems before a person can act, and the business can define clear rules for what the agent may do.",
    },
    {
      title: "Challenges and Risk Management",
      toc: "Challenges and risks",
      md: "A credible implementation plans for the risks openly rather than discovering them in front of customers.\n\n| Risk | Why it matters | How it is managed |\n|---|---|---|\n| Incorrect answers | A confident wrong answer damages trust | Retrieval from approved content, links to sources, evaluation and refusal when evidence is weak |\n| Unwanted actions | An agent could change records it should not | Limited tools, least-privilege credentials, schema validation and human approval for consequential actions |\n| Prompt injection | Customers may try to manipulate the system | Messages treated as data, strict tool lists, output validation and security testing |\n| Misclassification | Sensitive cases could be handled automatically | Conservative thresholds, complaints and low-confidence cases always to people, label corrections reviewed |\n| Customer frustration | Being stuck with a bot is worse than waiting | Easy access to a person at any point, and honest acknowledgement on handover |\n| Data protection | Personal data flows through models and logs | Impact assessment, data minimisation, supplier terms, defined retention |\n| Integration failures | A system outage could lose cases | Retries, exception queues with owners, resumable workflow state |\n| Model and cost drift | Behaviour and costs change as models and volumes change | Version control, scheduled evaluation runs, cost and latency monitoring |\n| Team adoption | Agents may distrust or work around the system | Involving the support team in design, starting with drafts they review, and acting on their feedback |",
    },
  ],
  faqs: [
    {
      q: "What is the difference between an AI chatbot and an AI agent?",
      a: [
        "An AI chatbot holds a conversation: it understands questions and answers them, ideally from approved knowledge. An AI agent can also take steps to complete a task, such as reading a CRM record or creating a ticket, using a limited set of tools it has been given. Many support systems use both, with the agent working behind the chatbot on cases that need action.",
      ],
    },
    {
      q: "Can an AI chatbot connect to our CRM and helpdesk?",
      a: [
        "Yes, in most cases. Popular helpdesks and CRMs provide APIs that allow customer lookups, ticket creation and updates. Access is limited to the specific operations required, and changes to a customer's commercial position require human approval.",
      ],
    },
    {
      q: "Will AI replace our customer support team?",
      a: [
        "That is not the aim of this design. The automation handles routine answers, information gathering and case preparation, so the support team can focus on complaints, complex problems and conversations that need judgement and empathy. People remain responsible for consequential decisions.",
      ],
    },
    {
      q: "How do customers reach a human?",
      a: [
        "Customers can ask for a person at any time, and the workflow escalates automatically for complaints, sensitive topics, low confidence or consequential requests. The person receives the full conversation and context, so the customer does not need to repeat themselves.",
      ],
    },
    {
      q: "How do you stop an AI chatbot from giving wrong answers?",
      a: [
        "No AI system can guarantee perfect answers, but the risk is reduced by answering only from approved, current knowledge, linking to sources, declining to answer when the evidence is weak, testing against real enquiries before launch and reviewing quality continuously after it.",
      ],
    },
    {
      q: "Is customer data safe with an AI chatbot?",
      a: [
        "It can be, with the right design: customer verification before account data is shared, least-privilege access, personal data minimised in what is sent to the model, model providers with appropriate data-processing terms, restricted logs and defined retention periods. A data protection impact assessment is completed before launch.",
      ],
    },
    {
      q: "Which channels can an AI support assistant work on?",
      a: [
        "Website chat and customer portals are the most common starting points, followed by email. Approved messaging channels can be added where the business already uses them. Each channel feeds the same case and the same rules.",
      ],
    },
    {
      q: "How long does it take to implement AI customer support automation?",
      a: [
        "It depends on the number of channels, the state of the knowledge base and the systems to be integrated. A focused pilot on one channel and a few enquiry types is much quicker than a full rollout. A realistic timeline is agreed after discovery and workflow analysis.",
      ],
    },
    {
      q: "Is this case study based on a real client?",
      a: [
        "No. This is an illustrative case study, a conceptual AI customer support implementation that shows how ClickMasters approaches this type of project. It does not describe a specific client, and the benefits described are potential outcomes rather than verified results.",
      ],
    },
  ],
  download: {
    href: "/resources/case-studies/files/ai-chatbots-and-intelligent-agents-support-workflows.docx",
    fileName: "ClickMasters-AI-Chatbots-and-Intelligent-Agents-Case-Study.docx",
    label: "Download Case Study",
    format: "docx",
    text: "Get the full case study as an editable Word document, including the support workflow, chatbot vs agent comparison, roadmap and use cases, to share with your team.",
  },
  related: [
    {
      label: "Related case studies",
      links: [
        { label: "RAG Internal Knowledge Assistant", href: "/resources/case-studies/rag-internal-knowledge-assistant" },
        { label: "Building a Custom Customer Portal", href: "/resources/case-studies/customer-portal-development" },
        { label: "AI Customer Service Chatbot with Human Hand-off", href: "/resources/case-studies/ai-customer-service-chatbot" },
      ],
    },
    {
      label: "Related reading",
      links: [
        { label: "AI chatbots for customer support", href: "/resources/blog/ai-chatbots-for-customer-support" },
        { label: "AI agents for business operations", href: "/resources/blog/ai-agents-for-business-operations" },
        { label: "Agentic AI for enterprise workflows", href: "/resources/blog/agentic-ai-for-enterprise-workflows" },
        { label: "AI-powered customer enquiry management", href: "/resources/blog/ai-powered-customer-enquiry-management" },
      ],
    },
    {
      label: "Services",
      links: [
        { label: "AI automation services", href: "/services/aiservices/ai-automation" },
        { label: "Intelligent AI agent development", href: "/services/aiservices/ai-agent-development" },
        { label: "AI development services", href: "/services/aiservices" },
        { label: "RAG development", href: "/services/aiservices/rag-development" },
      ],
    },
  ],
  cta: {
    text: "Thinking about AI for your customer support? Tell us about your channels, systems and enquiry types, and we will give you an honest view of where a chatbot, an AI agent or simpler automation would help most",
    href: "/contact",
  },
};
