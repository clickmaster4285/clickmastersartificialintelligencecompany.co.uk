/*
 * Supporting articles for the AI Automation service (5 Dec 2026).
 * Commentary for business decision-makers. No invented statistics, clients,
 * testimonials or authors. British English. Images: Unsplash License.
 * FAQ answers are visible in the article body. FAQPage JSON-LD is not added by
 * default: Google currently shows FAQ rich results only for well-known government
 * and health sites. Exception (Dec 2026 SEO task): the chatbot and intelligent
 * process automation posts set `faqSchemaSection: "questions"`, which builds the
 * schema from their visible "Questions People Ask" section.
 */

import type { BlogArticleRecord } from "./articles";

const IMG = "/assets/blog";
const AUTO = "/services/aiservices/ai-automation";

export const AI_AUTOMATION_CLUSTER: BlogArticleRecord[] = [
  {
    slug: "ai-chatbots-for-customer-support",
    // SEO audit (seo-reports/ai-chatbots-customer-support-blog, 11 Dec 2026): title, snippet,
    // definition-first intro, expanded coverage and FAQs. No statistics, prices or timelines are
    // stated: the site publishes none for chatbots, so the cost and implementation sections give
    // drivers and stages only. Owner to add a named author when one is agreed (audit section 6).
    title: "AI Chatbots for Customer Support: How They Work and How to Get Them Right",
    seoTitle: "AI Chatbots for Customer Support: A UK Buyer's Guide",
    absoluteTitle: true,
    excerpt:
      "What to expect from an AI chatbot development company: grounded answers, a clear hand-off, and a support workflow rather than a widget.",
    metaDescription:
      "How AI chatbots for customer support work: use cases, cost drivers, agent hand-off, UK GDPR and the questions to ask a chatbot developer before you buy.",
    about: [
      { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
      { name: "Customer service", sameAs: "https://en.wikipedia.org/wiki/Customer_service" },
    ],
    categoryId: "ai-trends",
    typeLabel: "Guide",
    published: "2026-12-05",
    updated: "2026-12-11",
    image: {
      src: `${IMG}/ai-chatbots-for-customer-support.webp`,
      alt: "Hands typing on a laptop, with a desktop monitor in the background",
      credit: "Unsplash License (images.unsplash.com/photo-1486312338219-ce68d2c6f44d)",
    },
    intro:
      "An AI chatbot for customer support is a conversational assistant that answers customer questions automatically, using your approved help content and, where you allow it, live data from systems such as your CRM or order platform. A good one handles routine questions at any hour, says when it cannot answer, and hands complex cases to a person with the full context.\n\nA customer support chatbot is easy to show off and easy to get wrong. A polished prototype answers a handful of tidy questions. The live inbox does not. Customers write in half sentences, mix an order number with a complaint, and expect the answer to match their account, not a generic help article. An AI chatbot development company is useful when it treats the chatbot as one part of customer support automation, not as a product you drop onto a website and hope for the best.",
    summary: [
      "A support chatbot should answer from approved knowledge and hand over when it cannot, with the conversation and context intact.",
      "The buying decision is about grounding, escalation, evaluation and integration, not about which model is newest.",
      "Chatbots that take actions, such as changing an order, need the same permission and approval design as any other workflow.",
      "Complaints, refunds and vulnerable customers belong with people, even when a bot opened the conversation.",
    ],
    faqSchemaSection: "questions",
    mobileToc: true,
    sections: [
      {
        // Final 22-page SEO task (Dec 2026): definition block directly under "In brief".
        id: "what-is-an-ai-support-chatbot",
        title: "What Is an AI Chatbot for Customer Support?",
        md: `An AI chatbot for customer support is software that answers customer questions in natural language, using a language model grounded in your own help content, order data and policies. Unlike scripted customer support bots, which follow fixed menus, it can handle questions phrased in ways nobody planned for, and it should hand over to a person when it is unsure or the matter is sensitive. The same technology is often described as an AI chatbot for customer service.`,
      },
      {
        id: "what-the-search-is-really-for",
        title: "What People Are Looking For",
        md: `Searchers comparing an AI chatbot development company are usually trying to solve a service problem: the same questions arrive all day, agents spend time finding the answer, and customers wait. The chatbot is a possible interface. It is not, by itself, the operating model.

A useful first distinction is between three different jobs:

- **Answering** from published help content, in the customer's words.
- **Looking up** something specific, such as an order status, from a system of record.
- **Doing** something, such as changing an address or raising a return.

The first job is a grounded conversational assistant. The second is an integration with a strict query. The third is a workflow with permissions. Many disappointing projects blur the three, then discover that a fluent answer is not the same as a safe action.`,
      },
      {
        id: "how-ai-chatbots-work",
        title: "How AI Customer Support Chatbots Work",
        md: `Behind the chat window, a well-built AI customer support chatbot follows the same five steps for every message:

1. **Understand the message.** A language model works out what the customer is asking, including the intent behind a half sentence, and whether the message mixes several requests.
2. **Find the approved answer.** Retrieval searches your help articles, policies and product facts for the passages that answer the question. This grounding step, often called retrieval-augmented generation, is what keeps the bot from inventing policy.
3. **Look up the customer's own data, if allowed.** For questions such as "where is my order?", the bot confirms who the customer is and reads the record through a narrow, read-only connection to the order system or CRM.
4. **Check confidence before replying.** If the sources do not support an answer, or the topic is on the list your team keeps for people, the bot does not improvise. It says so.
5. **Answer or hand over.** The bot replies in plain language, ideally with a link to the source, or passes the conversation to an agent with the transcript, the identified account and the reason it stopped.

Steps 2 and 4 are where most of the engineering effort goes. A model that writes fluent sentences is easy to obtain. A model that only says what your sources support, and knows when to stop, has to be designed and tested.`,
      },
      {
        id: "benefits",
        title: "Benefits of AI Chatbots for Customer Service",
        md: `The benefits depend on how much of your contact volume is routine, how good your help content is and how well the bot is integrated. In a support team where those conditions hold, an AI chatbot for customer service can deliver:

- **Answers outside office hours.** Routine questions about orders, policies and how-to steps can be answered at any time, without waiting for the team to start work.
- **Faster first responses.** Customers get an immediate reply or an immediate, well-routed hand-off instead of sitting in a shared queue.
- **Agent time back for difficult cases.** When repetitive explanation moves to the bot, agents spend more of the day on complaints, exceptions and relationship repair.
- **Consistent answers.** Every customer gets the answer from the same approved source, rather than whichever article an agent happened to find.
- **Better tickets.** Even when the bot cannot resolve a question, it can collect the order number, the product and a summary, so the agent starts with the facts.
- **Insight into demand.** Grouped conversation topics show which questions keep arriving, which help articles are missing and which processes create contact in the first place.

These are not guaranteed. Measure your own baseline before launch, and judge the bot against it (see [how to measure chatbot success](#chatbot-kpis)).`,
      },
      {
        id: "rule-based-vs-ai-chatbots",
        title: "Rule-Based vs AI Chatbots",
        md: `Not every support bot needs a language model. The two approaches suit different problems:

| | Rule-based chatbot | AI (LLM) chatbot |
| --- | --- | --- |
| How answers are produced | Pre-written replies chosen by menus, buttons or keywords | Generated from your approved content, retrieved for each question |
| Setup effort | Every path is written by hand | Content, grounding, guardrails and an evaluation set |
| Messy or unexpected questions | Falls back to "I did not understand" | Can interpret varied wording, typos and mixed requests |
| Main risk | Frustrating dead ends | Confident wrong answers if grounding and refusal are weak |
| Best for | A small, stable set of questions and guided flows | Large, changing knowledge and free-text questions |

Many good support bots combine both: fixed, tested flows for sensitive steps such as identity checks or returns, and an AI layer for open questions.`,
      },
      {
        id: "support-chatbot-requirements",
        title: "What a Support Chatbot Needs Before It Talks to Customers",
        md: `### Approved knowledge, not the open web
Answers should come from content you control: help articles, policies, product facts and, where appropriate, the customer's own record. When policies change often, retrieval over that content is usually a better fit than trying to train the wording into a model. Our [RAG development](/services/aiservices/rag-development) work is the specialist version of that grounding problem. [Generative AI development](/services/aiservices/generative-ai-development) covers the drafting and conversational layer around it.

### A refusal that is designed, not accidental
The assistant should say when it does not know, and it should say so before it invents a policy. That behaviour has to be tested. A polite hallucination is worse than a short "I will pass this to the team", because the customer may act on it.

### Hand-off with the work already done
Escalation should carry the transcript, the question the bot thought it was answering, any account it identified, and why it stopped. Agents should not start again from a blank ticket. That hand-off is part of [customer support automation](${AUTO}), not an afterthought on the chat widget.

### An evaluation set from real contacts
Before launch, collect a set of real questions, with the answer a senior agent would accept, including questions the bot must refuse. Re-run that set when the content, the prompt or the model changes. Without it, quality is a matter of opinion.`,
      },
      {
        id: "customer-support-chatbot-use-cases",
        title: "Where a Chatbot Helps, and Where It Should Not Start",
        md: `**Order and account status.** A customer asks where a delivery is. The bot identifies the account, reads the status from the order system and quotes that status. It does not guess from a previous conversation.

**Policy and how-to questions.** Returns windows, opening hours, plan limits, password resets. These suit a bot when the source article is current and the answer does not depend on an exception.

**Triage before a person.** The bot collects the product, the account and a short description, then routes the conversation. It is not trying to close a complaint.

**Drafting for the agent, not for the customer.** In many teams the safer first version never sends a customer-facing answer on its own. It suggests a reply inside the help desk. A person sends it. That is still a chatbot integration; it is just aimed at the agent.

Leave these with people from the first message, or hand them over as soon as they appear: complaints, refunds above an agreed limit, legal threats, health or vulnerability, and anything the confidence check cannot support. The [ICO's guidance on AI and data protection](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/) is a useful reference for the data questions underneath those choices, including fairness, accuracy and limited purpose.

### Examples by industry
- **E-commerce:** order tracking, delivery options, returns and stock questions, with refunds and disputes handed to people. See [AI and software for e-commerce](/industries/ecommerce).
- **SaaS and enterprise software:** plan limits, how-to questions answered from product documentation, and triage of bug reports before they reach the support engineers. See [enterprise and SaaS software](/industries/enterprise-saas).
- **Real estate:** viewing requests, property questions answered from listing data, and enquiry qualification for negotiators. See [real estate software](/industries/real-estate).
- **Education and training:** course, enrolment and deadline questions for learners, with wellbeing and appeals routed to staff. See [EdTech software development](/industries/edtech).`,
      },
      {
        id: "off-the-shelf-vs-custom-chatbot",
        title: "Off-the-Shelf Help-Desk AI vs a Custom Chatbot",
        md: `Most help-desk platforms now offer an AI assistant as an add-on. For many teams that is the right starting point. A custom build earns its place when the add-on cannot reach your data or follow your rules.

| | Help-desk AI add-on | Custom chatbot |
| --- | --- | --- |
| Cost model | Subscription, often per agent seat or per automated resolution | Build cost, then hosting, model usage and support |
| Data control | Data processed within the vendor's platform, under its terms | Hosting, model provider and retention chosen to fit your policies |
| Integrations | The vendor's own connectors | Any system with an API, including in-house systems |
| Escalation control | Configurable within the platform's options | Designed around your teams, rules and help desk |
| Time to launch | Usually faster, if your content is ready | Longer, because integration and evaluation are built for you |

Check first whether the software you already pay for can do the job well enough. Build only the gap. Our article on [custom AI software vs off-the-shelf AI tools](/resources/blog/custom-ai-software-vs-off-the-shelf-ai-tools) covers the same decision more broadly.`,
      },
      {
        id: "chatbot-integration",
        title: "Integration Is the Product",
        md: `A chatbot that cannot see the help centre, the CRM or the order system can only talk in generalities. The integration work is ordinary and important:

- identity, so the bot does not discuss one customer's order with another;
- read-only tools for status, and a separate, narrower permission for any write;
- field mapping, so "order number" means the same thing in chat, CRM and fulfilment;
- an audit trail of what was retrieved, what was said and what was handed over.

Messages typed by customers are untrusted input. They must not be able to change the bot's instructions or talk it into a tool it should not call. The [OWASP Top 10 for Large Language Model Applications](https://genai.owasp.org/llm-top-10/) names this class of failure plainly. Treat it as a design constraint, not as a theoretical risk.

If the conversation needs to branch into unpredictable investigation, that is closer to an agent than to a scripted chat flow. [AI agents for business operations](/resources/blog/ai-agents-for-business-operations) looks at that distinction, and our [AI agent development](/services/aiservices/ai-agent-development) page describes how agents are built with approvals. Classification of the wider inbox, including email that never touches the bot, is covered in [AI-powered customer enquiry management](/resources/blog/ai-powered-customer-enquiry-management) and relies on [natural language processing](/services/aiservices/nlp-development).`,
      },
      {
        id: "ai-chatbot-cost-uk",
        title: "What Does an AI Customer Support Chatbot Cost?",
        md: `There is no standard price, because two very different things are sold under the same name.

**Help-desk add-ons and chatbot platforms** are usually priced as a subscription: per agent seat, per conversation or per automated resolution. Costs are predictable at low volume and grow with usage. Read the definition of a "resolution" carefully, because it decides what you pay for.

**A custom AI chatbot** is a software project. What drives the cost:

- the number and condition of knowledge sources, and who will keep them current;
- the number of systems the bot must read from or write to, and the state of their APIs;
- identity checks and the permission design for any action;
- the evaluation set, testing depth and the hand-off design inside your help desk;
- the channels involved, such as website chat, customer portal or messaging apps;
- hosting, model usage per conversation, monitoring and ongoing improvement.

A phased approach controls the spend: one channel and a narrow set of questions first, measured against a baseline, then expansion. For a custom build we scope the first phase and then provide a fixed-price or time-and-materials estimate with milestones, with model usage and hosting estimated separately.`,
      },
      {
        id: "how-to-implement-a-support-chatbot",
        title: "How to Implement a Support Chatbot: Step by Step",
        md: `1. **Discovery.** Collect a few weeks of real conversations and tickets. Group them by topic and decide which the bot should answer, which it should only triage and which stay with people.
2. **Knowledge audit.** Check that the help content for the chosen topics is current, consistent and owned by someone. Fix gaps before the bot starts answering from them.
3. **Evaluation set.** Write down real questions with the answer a senior agent would accept, including the ones the bot must refuse.
4. **Build and integrate.** Set up retrieval, guardrails, identity checks, read-only lookups and the hand-off into your help desk.
5. **Pilot on one channel.** Start with one channel and a limited set of topics, or with suggested replies for agents only, and review conversations every day at first.
6. **Measure against the baseline.** Compare quality, hand-off and repeat-contact figures with the period before launch.
7. **Expand.** Add topics, channels or approved actions one at a time, re-running the evaluation set at each change.

How long this takes depends mainly on the state of your content, the number of integrations and the level of testing the risk requires. Starting with one well-understood set of questions is the fastest route to a bot your team trusts.`,
      },
      {
        id: "chatbot-kpis",
        title: "How to Measure Chatbot Success",
        md: `Agree these measures, and record a baseline for each, before the bot goes live:

| KPI | What it measures | Why it matters |
| --- | --- | --- |
| Resolution rate | Conversations closed without a person, where the customer did not come back | Shows real workload removed, not just conversations ended |
| Correct answer rate | Answers that match the approved answer on the evaluation set | The core quality measure |
| Correct refusal rate | Questions the bot should refuse, and did | Shows the bot knows its limits |
| Hand-off rate | Conversations passed to an agent | Too low can hide poor answers; too high limits the value |
| Repeat contact rate | Customers who contact you again about the same issue | Catches answers that sounded fine but did not help |
| Customer satisfaction after bot | Rating given at the end of a bot conversation | The customer's view, compared with agent-handled contacts |
| First response time | Time until the customer gets a useful reply | Usually the first visible improvement |

Track containment only alongside quality. A bot that closes conversations by giving weak answers will look efficient and create repeat contacts.`,
      },
      {
        id: "uk-gdpr-chatbots",
        title: "UK GDPR and Data Protection for Support Chatbots",
        md: `A support chatbot processes personal data from the first message: names, order numbers, addresses and whatever else a customer chooses to type. UK data protection law applies to that processing as it does to any other. The main points to settle before launch:

- **Lawful basis and purpose.** Identify the lawful basis for processing conversation data and use it only for the purposes you have stated.
- **Transparency.** Tell customers they are talking to an automated assistant, and how to reach a person.
- **Data minimisation.** Let the bot see only the fields it needs to answer, and avoid sending more personal data to a model than the task requires.
- **Retention.** Set how long transcripts are kept, by whom, and whether they may be used to improve the system.
- **Processors and transfers.** Check where the model provider and hosting process data, and put the right contracts in place.
- **Impact assessment.** Where processing is likely to be high risk, for example because vulnerable customers or special category data are involved, a data protection impact assessment is expected.

The [ICO's guidance on AI and data protection](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/) is the reference point. This section is general information, not legal advice; confirm the position for your organisation with your data protection lead.`,
      },
      {
        id: "chatbot-mistakes",
        title: "Seven Mistakes That Make Support Chatbots Fail",
        md: `1. **Launching on stale help content.** The bot repeats out-of-date policy with complete confidence.
2. **No evaluation set.** Nobody can say whether a change to the prompt or the model made answers better or worse.
3. **Hiding the way to a person.** Customers who cannot reach an agent leave the conversation angry, or leave altogether.
4. **A hand-off without context.** The agent asks the customer to repeat everything the bot already collected.
5. **Measuring containment alone.** Conversations end, but the same customers come back.
6. **Giving the bot write access too early.** Actions such as refunds or address changes are allowed before read-only answers have been proven.
7. **No owner after launch.** Content, prompts and integrations drift while nobody reviews the conversations.`,
      },
      {
        id: "brief-a-chatbot-development-company",
        title: "How to Brief an AI Chatbot Development Company",
        md: `Ask for a map of the conversations you actually receive, not a feature list. A serious supplier will want examples, the systems that hold the truth, the actions that must stay human, and how you will know the bot is wrong.

Questions worth putting in the brief:

- Which content is approved, who owns it, and how often it changes?
- Which lookups are allowed, and which actions are forbidden?
- What does hand-off look like inside the help desk the team already uses?
- How will accuracy and refusal be measured before and after launch?
- Where is conversation data processed, and what are the retention terms?

If the answer is a subscription widget with no evaluation set and no named escalation path, you are buying a channel, not a support process. [Preparing the organisation for AI adoption](/resources/guides/how-to-prepare-for-ai-adoption) is a practical companion to that conversation.`,
      },
      {
        id: "chatbot-support-workflow-example",
        title: "A Worked Example: Chatbot and Agents in a Support Workflow",
        md: `Our case study on [AI chatbots and intelligent agents in support workflows](/resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows) walks through how these pieces fit together for a service business that receives enquiries by website chat, customer portal, email and contact form:

- a chatbot answers routine questions from approved knowledge;
- enquiries are classified so complaints and urgent problems are not left behind routine questions;
- unresolved conversations become well-formed tickets in the help desk the team already uses;
- escalation passes the full conversation and context to a person, so the customer never has to repeat themselves.

It also sets out the risks a credible implementation plans for, and how the work is delivered in stages.`,
      },
      {
        id: "questions",
        title: "Questions People Ask",
        md: `### Do we need a custom chatbot, or will a help-desk add-on do?
Use the add-on when your questions are answered by articles you already maintain and you do not need account-specific lookups or tight control of escalation. Build a custom integration when answers must come from your records, when identity matters, or when the bot has to sit inside a workflow you already run.

### Will a chatbot replace our support team?
It can take repetitive explanation off the team. It does not replace judgement, relationship repair or the cases you have decided are human. Plan for agents to handle a higher proportion of difficult contacts, and for someone to own the knowledge the bot relies on.

### How is this different from an AI agent?
A chatbot conducts a conversation and, if you allow it, calls a small number of defined tools. An agent plans steps and chooses among tools to complete a task. Many support systems are a chatbot in front and a tightly permissioned workflow behind. The name matters less than what the system is allowed to do without a person.

### What should we measure?
Track containment only alongside quality. A bot that closes conversations by giving weak answers will look efficient and create repeat contacts. Useful measures include correct answers on the evaluation set, correct refusals, hand-off rate, and whether agents have to redo work the bot already did. Decide the baseline before you switch anything on.

### Can AI chatbots handle customer service on their own?
No, not completely. They can resolve routine, well-documented questions on their own, but complaints, exceptions, vulnerable customers and anything the sources do not cover should reach a person. The best results come from a bot and a team working together, with a hand-off that carries the full context.

### What is the best AI chatbot for customer service?
There is no single best product. The right choice depends on the help desk you already use, where your answers live, which systems the bot must read from, how much control you need over escalation and data, and your budget. Shortlist options against those criteria and test each on your own real questions.

### How much does an AI customer service chatbot cost in the UK?
Platform add-ons are usually priced per agent seat, per conversation or per automated resolution. A custom chatbot is priced as a project, driven by the number of knowledge sources and integrations, the identity and permission design, testing depth, and hosting and model usage. For a custom build we provide a fixed-price or time-and-materials estimate once the first phase is scoped.

### How long does it take to build and launch a support chatbot?
It depends mainly on the state of your help content, the number of systems to integrate and the testing the risk requires. Starting with one channel and a narrow set of well-documented questions is the fastest route to a reliable first version, which can then be expanded topic by topic.

### Are AI chatbots GDPR compliant?
A chatbot is not compliant or non-compliant in itself; the way you deploy it is. Under UK GDPR you need a lawful basis, clear information that customers are talking to a bot, data minimisation, defined retention, suitable processor contracts and, for high-risk processing, an impact assessment.

### What is the difference between a chatbot and live chat?
Live chat connects a customer to a person in real time. A chatbot answers automatically. Many support teams use both in one window: the bot answers routine questions and collects details, then hands the conversation to a live agent when needed.

### Can a chatbot integrate with Zendesk, Freshdesk, HubSpot or Salesforce?
Help desks and CRMs like these publish APIs, so a chatbot can usually read records, create tickets and hand conversations over through them. What is possible depends on your plan, your configuration and the permissions you grant, and should be confirmed during discovery.`,
      },
    ],
    cta: {
      text: "If you are deciding whether a support chatbot belongs in the service team at all, start from the process it would have to join.",
      link: { anchor: "how that process is designed", href: AUTO },
    },
    relatedServices: [
      { label: "AI automation", href: AUTO, text: "Workflows that classify, route and hand over support work." },
      { label: "Generative AI development", href: "/services/aiservices/generative-ai-development", text: "Conversational drafting grounded in your content and tone." },
      { label: "RAG development", href: "/services/aiservices/rag-development", text: "Answers drawn from approved documents, with sources." },
    ],
    relatedGuides: [
      { label: "How to prepare your business for AI adoption", href: "/resources/guides/how-to-prepare-for-ai-adoption" },
      { label: "How to build a RAG application", href: "/resources/guides/how-to-build-a-rag-application" },
    ],
  },
  {
    slug: "ai-agents-for-business-operations",
    title: "AI Agents for Business Operations",
    seoTitle: "AI Agents for Business Operations",
    excerpt:
      "How an AI agent development company should scope operations agents: allowed tools, human approval, and when a fixed workflow is safer.",
    categoryId: "ai-trends",
    typeLabel: "Analysis",
    published: "2026-12-05",
    image: {
      src: `${IMG}/ai-agents-for-business-operations.webp`,
      alt: "Two colleagues at a desk with laptops, one gesturing towards the screen",
      credit: "Unsplash License (images.unsplash.com/photo-1553877522-43269d4ea984)",
    },
    intro:
      "Operations teams are being offered AI agents as if the missing ingredient in the business were autonomy. Sometimes it is. More often the work is a repeatable path that was never written down: check the order, compare it with the stock record, draft the customer update, wait for a person if the two do not match. An AI agent development company earns its place when it can tell those situations apart, and when it designs the agent as a worker with a job description, a set of tools and a manager, not as a general intelligence pointed at the company.",
    summary: [
      "An operations agent is justified when the steps vary and cannot be scripted completely in advance.",
      "Stable, high-volume work is usually safer as a fixed workflow with AI only at the steps that need interpretation.",
      "The design that matters is the tool list, the permission on each tool, and the actions that wait for a person.",
      "Evaluation uses real cases and a record of every tool call, not a single impressive trial run.",
    ],
    mobileToc: true,
    sections: [
      {
        id: "agent-versus-workflow",
        title: "An Agent Is a Way of Working, Not a Synonym for AI",
        toc: "Agent versus workflow",
        md: `In this context an AI agent is software that uses a language model to decide the next step, then calls tools it has been given, such as "read this order", "search this policy" or "draft this email". It can try more than one step. That flexibility is the point, and it is also the risk.

A workflow, by contrast, follows a path you designed. Rules handle the certain steps. A model may classify a document or draft a sentence at a known point. You can test the path. You can draw it.

Use an agent when a person today has to look in several places and the order of looking depends on what they find. Failed deliveries, mismatched invoices, supplier queries and "where is my order" cases that are not a simple status lookup are typical. Use a workflow when the happy path is stable and the exceptions are known. [Intelligent AI automation](${AUTO}) is how we describe that second pattern: rules for the backbone, models where the input is messy, people for the rest.

Our [AI agent development](/services/aiservices/ai-agent-development) page sets out how an agent is specified, tooled and constrained. This article is about where that pattern belongs in day-to-day operations.`,
      },
      {
        id: "operations-use-cases",
        title: "Operations Work Where an Agent Can Help",
        toc: "Operations use cases",
        md: `### Order exceptions
A payment has been taken and the warehouse has rejected the line. An agent can read the order, the stock position and the last customer message, then propose a split shipment, a substitution or a refund for a person to approve. It should not issue the refund itself unless the amount, the reason and the customer type are inside limits you have already set.

### Supplier and invoice queries
A supplier email refers to a purchase order in the body of the message, not in a structured field. An agent can find the order, compare the amounts and draft a reply. Posting to the ledger stays behind an approval. Extraction and matching of routine invoices is often a workflow, not an agent. The agent is for the ones that do not match.

### Internal requests
"Book a repair", "chase this credit", "update this account after a merger." These wander. An agent can collect the missing fields and open the right task. It should stop when a policy or a permission says a person decides.

### Handover between teams
Operations, finance and customer service each see a slice of the same case. An agent can assemble the slice into a short brief. The brief is a draft. The teams remain accountable for the decision.

None of these require the agent to "run the department". They require a short list of tools and a clear stop condition.`,
      },
      {
        id: "tools-and-permissions",
        title: "Tools, Permissions and the Audit Trail",
        toc: "Tools and permissions",
        md: `Write the agent's job the way you would write a role. What it may read. What it may draft. What it may change. What it must never do, even if a message asks it to.

Practical controls:

- one credential per integration, with the minimum access that job needs;
- read tools and write tools separated, with writes either blocked or queued for approval;
- a schema for the agent's final output, so "I think we should refund" cannot become a free-text instruction to the finance system;
- a log of each tool call, the inputs, the output and the human decision;
- a timeout and a fallback queue when the agent loops, contradicts itself or calls a tool that fails.

The [NCSC guidelines for secure AI system development](https://www.ncsc.gov.uk/files/Guidelines-for-secure-AI-system-development.pdf) are written for builders and are worth sharing with whoever will operate the agent. They cover design, development, deployment and operation, which is the right span: an agent that was safe in a pilot can become unsafe when someone later adds a tool.

Enterprise scale, several agents and cross-department orchestration raise a different set of questions. Those are discussed in [agentic AI for enterprise workflows](/resources/blog/agentic-ai-for-enterprise-workflows), rather than repeated here.`,
      },
      {
        id: "what-to-ask",
        title: "What to Ask an AI Agent Development Company",
        toc: "What to ask",
        md: `A credible proposal names the cases, the tools and the stop rules before it names a framework. Ask to see:

1. Ten real cases, including ones the agent must refuse or escalate.
2. The tool list, and what each tool can change.
3. How a wrong tool call is detected and reversed.
4. Who reviews the log, and how often the evaluation set is re-run.
5. What happens when a connected system is down or its API changes.

Be wary of a pilot that "has access to everything" in the name of learning. Access is cheap to grant and expensive to unwind. Start with read-only tools and drafts. Add a write only when the evaluation set shows the agent is right often enough for the risk of that write.

Where the operations work is really a stable integration between CRM, ERP and email, say so and automate that path. Agents are the wrong default. The glossary entry on [what an AI agent is](/resources/glossary#ai-agent) is a short definition if you need shared language with a non-technical sponsor.`,
      },
      {
        id: "questions",
        title: "Questions People Ask",
        toc: "Questions",
        md: `### Are AI agents ready for unsupervised operations work?
Some narrow tasks can run with limited supervision once you have measured them. Unsupervised access to payments, customer communications or personal data is a governance decision, not a technical milestone. Most operations teams should start with proposals and approvals.

### Do we have to replace our CRM or ERP?
No. An agent should call the systems you have, through their APIs, and write back only the fields you allow. Replacing the system of record is a separate project. If the record itself is the problem, fix that before you ask an agent to reason over it.

### How is this different from robotic process automation?
RPA drives screens as a person would, which can be necessary for old systems with no API, and is brittle when the screen changes. An agent decides steps and calls tools. Neither removes the need for exception handling. A stable screen-level task is not improved by making it autonomous.

### What does success look like without a vanity metric?
Agree a baseline on a defined case type: how long it takes now, how often it is reworked, and what a wrong action costs. After a pilot, compare the same case type. Do not publish a percentage saving you have not measured on your own work.`,
      },
    ],
    cta: {
      text: "If an operations task keeps escaping the checklist, it may be an agent problem. If it follows the same steps every time, it probably is not.",
      link: { anchor: "where an agent sits inside a workflow", href: AUTO },
    },
    relatedServices: [
      { label: "AI agent development", href: "/services/aiservices/ai-agent-development", text: "Agents with a defined tool list, permissions and approvals." },
      { label: "AI automation", href: AUTO, text: "Fixed workflows for the steps that should not be autonomous." },
      { label: "ERP and CRM development", href: "/services/enterprise-cloud/erp-crm-development", text: "The systems of record an agent should call, not replace." },
    ],
    relatedGuides: [
      { label: "How to prepare your business for AI adoption", href: "/resources/guides/how-to-prepare-for-ai-adoption" },
    ],
  },

  {
    slug: "agentic-ai-for-enterprise-workflows",
    title: "Agentic AI for Enterprise Workflows",
    seoTitle: "Agentic AI for Enterprise Workflows",
    excerpt:
      "What to ask an agentic AI development company before agents run enterprise workflows: orchestration, audit, permissions and human control.",
    categoryId: "ai-trends",
    typeLabel: "Analysis",
    published: "2026-12-05",
    image: {
      src: `${IMG}/agentic-ai-for-enterprise-workflows.webp`,
      alt: "A modern office corridor with glass meeting rooms and a staff kitchen",
      credit: "Unsplash License (images.unsplash.com/photo-1497366216548-37526070297c)",
    },
    intro:
      "Agentic AI is being sold to enterprises as a workforce you can deploy across departments. The phrase is broader than a single agent. It usually means systems that plan, call tools and sometimes delegate to other agents, with less of the path fixed in advance. That can suit messy, cross-system work. It is a poor way to run a payroll approval or a refund policy you can already write as rules. An agentic AI development company should be able to say which of your workflows are in the first group, and should be equally willing to leave the second group alone.",
    summary: [
      "Agentic AI describes systems that plan and act with some autonomy. It is not a separate product from AI agents.",
      "Enterprise risk sits in permissions, shared connectors, change control and the audit trail, not in the choice of model alone.",
      "Orchestration of many workflows is an operating capability. Autonomy is a setting you grant per action.",
      "A separate service page is not required to make that distinction. The controls are the same as for any agent that can change a record.",
    ],
    mobileToc: true,
    sections: [
      {
        id: "terms",
        title: "Agentic AI, Agents and Workflows",
        toc: "Terms",
        md: `Teams lose time arguing about labels. For a buying decision, three are enough.

An **AI agent** is a piece of software that uses a model and a set of tools to complete a task. **Agentic AI** is the wider pattern: planning, tool use and, sometimes, several agents handing work to each other. A **workflow** is a path you designed, which may include a model at specific steps and may call an agent for the step you cannot script.

If a supplier's proposal would not change when you swap the words, the words are not doing any work. What should change the design is the action's reversibility, the data it can see, and who is accountable when it is wrong. [AI agents for business operations](/resources/blog/ai-agents-for-business-operations) stays with single operational jobs. This piece is about the enterprise questions that appear once more than one team, system and agent are involved.

The commercial home for the workflow side is [automated business workflows](${AUTO}). The commercial home for specifying an agent is [AI agent development](/services/aiservices/ai-agent-development). They overlap on purpose. Building a second "agentic AI" service beside them would split the same intent across two pages.`,
      },
      {
        id: "where-it-fits",
        title: "Enterprise Work That Can Justify the Pattern",
        toc: "Where it fits",
        md: `### Case assembly across systems
A complaint, a claim or a supplier dispute is spread across email, a CRM, a finance system and a document store. An agentic workflow can collect the relevant records, note what is missing and draft a case summary. A person decides. The value is the assembly, not the decision.

### Exception paths that fork
A failed onboarding check might need a document chase, a sanctions look-up or a referral to compliance, depending on the failure. If you can list every fork, draw a workflow. If experienced staff still investigate, an agent with a short tool list can prepare the investigation. It should not close the case.

### Coordination, not a swarm
Several specialised steps, such as "read the contract", "check the price book" and "draft the customer note", can be separate functions with their own instructions. That is coordination. It is not improved by letting agents invent new colleagues. Keep the roster small enough that you can test each one.

### What should stay scripted
Month-end checklists, access provisioning against a joiner-mover-leaver policy, and any payment run. These want determinism, dual control and an audit trail a regulator or an auditor can follow. A model can still read an unstructured attachment at a defined step. It should not choose the control framework.`,
      },
      {
        id: "operating-model",
        title: "The Operating Model Enterprises Actually Need",
        toc: "Operating model",
        md: `One agent in a pilot can live in a notebook. Several workflows in production need the same discipline as any other integration platform.

- **Shared connectors.** Each system is integrated once, with owned credentials, rather than every experiment growing its own password.
- **Versioning.** Prompts, tool lists and approval rules are changes. They should be reviewed and reversible.
- **Least privilege, per workflow.** The agent that drafts a case summary does not also hold the right to pay a supplier.
- **Human accountability.** Name the role that approves each class of action. "The AI approved it" is not an accountable role.
- **Observability.** Throughput, tool failures, escalation rates and cost per run, visible to the people who own the process.
- **Kill switch.** A way to pause a workflow when a connected system misbehaves, without hunting through a chat log.

The [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) is a useful structure for that conversation. It is a voluntary framework, not a UK certification, and it does not replace legal advice. It does force a team to talk about governance, mapping, measurement and management rather than only about models.

Where an automated step could have a legal or similarly significant effect on a person, UK GDPR expects safeguards, including meaningful human involvement. The [ICO explains automated decision-making and profiling](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making-and-profiling/) in terms a project sponsor can read. Your data protection adviser should say which of your workflows are in scope. Building an agent does not settle that question.`,
      },
      {
        id: "buying",
        title: "How to Read a Proposal",
        toc: "Reading a proposal",
        md: `Look for a process map with three colours: rules, model, person. Look for the systems, the data leaving your environment, and the evaluation set. Look for what the supplier will refuse to automate.

Treat these as warnings:

- a platform licence offered before anyone has watched the work;
- "access to all company data" as a starting point;
- success defined only as the number of tasks the agent touched;
- no named owner for exceptions after go-live;
- fine-tuning presented as the default. Most enterprise workflow problems are permissions, retrieval and process design. [LLM fine-tuning](/services/aiservices/llm-development-fine-tuning) is a specific technique for when the model's behaviour itself must change, not a substitute for a workflow.

The wider [AI services](/services/aiservices) catalogue separates consulting, automation, agents, retrieval and models so that a workflow is not forced into the wrong shape. Use that separation when you brief suppliers. Ask which page of their own offer the work sits on, and why.`,
      },
      {
        id: "questions",
        title: "Questions People Ask",
        toc: "Questions",
        md: `### Is agentic AI different enough to need its own platform?
Sometimes you will buy an orchestration tool. Sometimes you will extend the integration layer you already have. The decision follows from how many workflows you expect, who will change them, and the audit standard you have to meet. It does not follow from the adjective in a sales deck.

### Can several agents be safer than one general agent?
Yes, if each has a narrow tool list and a test set. A single agent with every credential is simpler to show off and harder to govern. Narrow agents still need an owner and a log.

### How do we stop a pilot becoming shadow IT?
Give the pilot a system boundary, an expiry and a data boundary on day one. Record the tools it may call. If it proves itself, promote it into the shared connector and approval model. If it does not, switch it off. A pilot with production credentials and no expiry is already a production system.

### Will this disrupt roles?
It will change the shape of some jobs: less gathering, more checking and deciding. That is an operating-model conversation with the people who do the work. It is not a headcount forecast you can take from a vendor.`,
      },
    ],
    cta: {
      text: "Enterprise workflows need a map of what is automatic, what is assisted and what stays with a named person.",
      link: { anchor: "enterprise automation with people still accountable", href: AUTO },
    },
    relatedServices: [
      { label: "AI services", href: "/services/aiservices", text: "The pillar that holds automation, agents, retrieval and models apart." },
      { label: "AI agent development", href: "/services/aiservices/ai-agent-development", text: "How an individual agent is specified and constrained." },
      { label: "AI automation", href: AUTO, text: "Orchestrated workflows with rules, AI steps and approvals." },
    ],
    relatedGuides: [
      { label: "How to prepare your business for AI adoption", href: "/resources/guides/how-to-prepare-for-ai-adoption" },
    ],
  },

  {
    slug: "ai-powered-customer-enquiry-management",
    title: "AI-Powered Customer Enquiry Management",
    seoTitle: "AI-Powered Customer Enquiry Management",
    excerpt:
      "AI customer support automation for inboxes and tickets: classifying enquiries, adding CRM context and keeping a person on sensitive cases.",
    categoryId: "ai-trends",
    typeLabel: "Analysis",
    published: "2026-12-05",
    image: {
      src: `${IMG}/ai-powered-customer-enquiry-management.webp`,
      alt: "A headset with a microphone in front of an open laptop",
      credit: "Unsplash License (images.unsplash.com/photo-1553775282-20af80779df7)",
    },
    intro:
      "Most service teams do not have a chatbot problem first. They have an enquiry problem. Messages arrive by email, web form, chat and the odd forwarded spreadsheet, and they sit in a shared queue until someone works out what they are. AI customer support automation is the discipline of doing that sorting, enrichment and routing properly, whether or not a customer ever sees a bot. The model reads the messy part. The workflow does the reliable part. A person takes the cases the business has decided are theirs.",
    summary: [
      "Enquiry management is classification, context and routing. It is a different job from answering the customer in a chat window.",
      "Categories should match how the team actually works, not a generic taxonomy from a product brochure.",
      "CRM and order context should be attached before an agent opens the case, and only from records the agent is allowed to see.",
      "Sensitive categories, low confidence and anything that would change a customer's position go to people.",
    ],
    mobileToc: true,
    sections: [
      {
        id: "front-door-and-back-office",
        title: "The Inbox and the Chat Window Are Different Problems",
        toc: "Inbox and chat window",
        md: `A chatbot is a front door. Enquiry management is what happens to work once it exists as a case. You can improve the second without building the first, and you should if the pain is a shared mailbox rather than the website widget.

A practical pipeline looks like this:

1. A message arrives and is stored as it was received.
2. The system identifies the customer if it can, without guessing across similar names.
3. A model classifies intent, product and urgency against labels your team defined.
4. Rules apply policy: complaints to a named queue, VIP accounts to their owner, spam to a holding area.
5. The case is enriched from the CRM and the order system.
6. A reply may be drafted. It is not sent unless the category and the confidence are inside the rules.
7. Everything uncertain is queued for a person, with the classification shown so they can correct it.

That pipeline is [AI automation services](${AUTO}) applied to support. The language understanding is the sort of work covered by [NLP development](/services/aiservices/nlp-development). The customer-facing conversation, if you add one later, is discussed in [AI chatbots for customer support](/resources/blog/ai-chatbots-for-customer-support).`,
      },
      {
        id: "classification",
        title: "Classification That Matches the Operation",
        toc: "Classification",
        md: `Start from the queues you wish you had, not from fifty labels. Most teams can run on a short list: order status, delivery problem, invoice or account query, product question, complaint, sales enquiry, and other. "Other" is a feature. It is where the model admits uncertainty.

For each label, write the routing rule and whether a draft reply is allowed. A delivery problem might attach the consignment and draft a holding reply. A complaint might attach the account history and draft nothing, because the first response should be a person's.

Test the classifier on a few hundred real messages, marked up by agents, including the awkward ones: two requests in one email, sarcasm, a customer who writes in a second language, an internal forward with the real request buried at the bottom. Measure agreement with the agents. Then decide the confidence threshold below which a human sees it anyway.

Do not hide the label. Agents should be able to correct it in one click, and those corrections should be the next training examples for the threshold, not a silent failure.`,
      },
      {
        id: "crm-and-routing",
        title: "CRM Context and Routing",
        toc: "CRM and routing",
        md: `Routing without context just moves the queue. The useful attachment is small and specific: who the customer is, the open orders, the products they hold, the last three cases, and the owner. Pull it through the CRM's API at the moment of classification, and show its source. If the match is ambiguous, do not pick the closest name. Send it to a person as unmatched.

Write rules in the open:

- known complaint categories bypass drafting;
- accounts flagged as vulnerable, or any message that appears to be, go to a trained queue;
- refunds and cancellations above a limit are tasks, not automatic actions;
- sales enquiries can be routed to the right owner with a summary, and still wait for a human first contact.

Where the CRM itself does not reflect the service process, automation will expose that. Fixing the CRM is [ERP and CRM development](/services/enterprise-cloud/erp-crm-development) or, for a system built around your own process, [custom CRM software](/solutions/crm-software). An enquiry model cannot compensate for three competing definitions of a customer.

Personal data in tickets is still personal data. Purpose, retention and access need an owner. The [ICO's AI and data protection guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/) sets out the questions, including accuracy and the right to human review where automated processing has a significant effect.`,
      },
      {
        id: "drafts-and-people",
        title: "Drafts, People and the Cases You Do Not Automate",
        toc: "Drafts and people",
        md: `A drafted reply saves time when it is based on the retrieved facts and written in the team's voice, and when the agent is expected to edit it. It creates risk when agents start sending drafts they have not read because the queue is long. The interface should make the source of each factual sentence obvious: this date came from the order system, this sentence is a suggestion.

Some categories should never receive an automatic send. Complaints, distress, legal language, requests for erasure, and anything about a child. The classifier's job there is to recognise and route, quickly, to a person with the authority to respond.

Someone has to own the taxonomy. Categories drift as the business changes. A quarterly review of "other", of corrected labels and of drafts that agents rewrote from scratch will tell you whether the system is still describing the work.`,
      },
      {
        id: "questions",
        title: "Questions People Ask",
        toc: "Questions",
        md: `### Is this the same as a chatbot?
No. Enquiry management can run entirely inside the help desk and the shared inbox. A chatbot is an optional front door that should feed the same pipeline, not a second process with a second set of rules.

### Can the model reply to customers on its own?
Only for categories you have tested, with facts taken from systems of record, inside limits you have written down. Even then, keep a sample for review. Automatic send is a privilege a category earns. It is not the default.

### What if we already have routing rules in the help desk?
Keep them. Use the model where the rules fail, which is usually free text that does not contain the keyword someone thought of in 2019. Rules remain the right tool for a known address, a known product code or a VIP flag.

### How do we avoid a long, brittle list of intents?
Prefer a few operational labels tied to queues. Split a label only when two kinds of message need different people or different systems. A long intent catalogue looks thorough and becomes unmaintainable.`,
      },
    ],
    cta: {
      text: "Enquiry handling improves when classification, CRM context and human escalation are designed together.",
      link: { anchor: "enquiry routing inside a support workflow", href: AUTO },
    },
    relatedServices: [
      { label: "AI automation", href: AUTO, text: "Classification, enrichment and routing with a person on the exceptions." },
      { label: "NLP development", href: "/services/aiservices/nlp-development", text: "Intent and language handling for unstructured customer messages." },
      { label: "ERP and CRM development", href: "/services/enterprise-cloud/erp-crm-development", text: "Customer and order records the workflow can trust." },
    ],
    relatedGuides: [
      { label: "REST API design guide", href: "/resources/guides/rest-api-design-guide" },
    ],
  },

  {
    slug: "intelligent-business-process-automation",
    title: "Intelligent Business Process Automation",
    seoTitle: "Intelligent Business Process Automation",
    excerpt:
      "Business workflow automation for UK teams: where rules are enough, where a model helps with documents, and how to choose a first process.",
    categoryId: "ai-trends",
    typeLabel: "Analysis",
    published: "2026-12-05",
    image: {
      src: `${IMG}/intelligent-business-process-automation.webp`,
      alt: "Two people marking up a hand-drawn process diagram beside open laptops",
      credit: "Unsplash License (images.unsplash.com/photo-1454165804606-c3d57bc86b40)",
    },
    intro:
      "Business workflow automation has a long history, and most of it is not artificial intelligence. Approvals, status changes, file moves and simple if-this-then-that integrations have been saving time for years. Intelligent process automation is the point at which a step in that chain cannot be written as a rule, because the input is a document, an email or a judgement call. The useful question is not whether to adopt AI. It is which step, if any, is actually that kind of step.",
    summary: [
      "Most of a reliable automated process is still rules, integration and exception handling.",
      "Intelligent process automation adds models for unstructured inputs, with validation around them.",
      "The first process should be frequent, stable and painful, with systems you can connect to.",
      "Benefits are specific to the process you measure. They are not a standard percentage.",
    ],
    faqSchemaSection: "questions",
    mobileToc: true,
    sections: [
      {
        // Final 22-page SEO task (Dec 2026): definition block directly under "In brief".
        id: "what-is-ibpa",
        title: "What Is Intelligent Business Process Automation?",
        toc: "What is IBPA?",
        md: `Intelligent business process automation (IBPA) is the use of AI alongside conventional workflow automation, so that a process can handle inputs that rules alone cannot, such as free-text emails, scanned documents and exceptions. Rules and RPA carry out the fixed steps; AI reads, classifies or extracts; people approve the cases that need judgement.`,
      },
      {
        id: "the-stack",
        title: "Rules, RPA, Intelligent Automation and Agents",
        toc: "The stack",
        md: `It helps to keep the stack in one picture.

| Approach | Use it when | Be careful when |
| --- | --- | --- |
| Rule-based workflow | The trigger and the action are clear, and the data is already structured | The input is free text or a varied document |
| Robotic process automation | A necessary system has no API, and the screen is stable | Screens change, or the task needs interpretation |
| Intelligent process automation | Some steps are rules and some must read unstructured inputs | The model step has no check, threshold or fallback |
| AI agent | The path depends on what is found and cannot be fully drawn | The path could have been drawn, and you have given up testability |

[Business process automation](${AUTO}) at ClickMasters is deliberately this mix. We do not put a model on a step a rule can do, and we do not rename a plain integration as AI. This article is about the mixed pattern, and how to choose it.

If a step is a prediction from historical data, such as which customers might leave, that is a different discipline again. It belongs with [machine learning](/services/aiservices/machine-learning), and it still needs a person to decide what the business does with the score.`,
      },
      {
        id: "choosing",
        title: "Choosing the First Process",
        toc: "Choosing a process",
        md: `Walk one process with the people who run it, including the workarounds. Then score it, honestly, on four things.

**Value.** How often it happens, how long it takes, and what a delay or an error costs in rework or in a customer waiting. You do not need a false-precise business case. You need enough to compare candidates.

**Stability.** If the steps change every month, you will automate yesterday's process. Stabilise it, or pick another.

**Risk.** What happens if the automation is wrong? A mis-filed internal report is not a mis-sent refund. High-impact and hard-to-reverse actions need a person, even when the rest of the process is automatic.

**Feasibility.** Can you reach the systems through an API, a database or a file, and is the data good enough to act on? A beautiful model on top of three conflicting customer lists will fail in a way the model cannot fix. [Custom software versus off-the-shelf](/resources/guides/custom-software-vs-off-the-shelf-software) is the right side question if the underlying system is the real constraint.

Good first candidates are often dull: invoice capture with a mismatch queue, a shared inbox that needs sorting, a weekly report assembled by hand from exports, onboarding documents checked for completeness. Glamorous end-to-end autonomy is a poor first candidate.`,
      },
      {
        id: "what-intelligent-adds",
        title: "What the Intelligent Step Actually Adds",
        toc: "The intelligent step",
        md: `On a well-chosen process the model does one of a few jobs.

- **Classify.** What kind of request is this, and which queue owns it?
- **Extract.** What are the supplier, the date and the total on this invoice, whatever the layout?
- **Match.** Does this document belong to this order, or is the model unsure?
- **Draft.** A summary or a reply, for a person to send.
- **Decide a route, not an outcome.** Low confidence, missing fields and policy exceptions leave the automatic path.

Each of those jobs should return structured data that your rules can check. "The model seemed happy" is not a control. A threshold, a schema and a sample review are controls.

Around that step, the engineering is familiar: triggers, validation, idempotent writes so a retry does not create a duplicate, a visible exception list, and a log. The [REST API design guide](/resources/guides/rest-api-design-guide) is relevant if you are integrating systems yourself and want the contracts to survive the first change of plan.

Security follows the same shape as any integration that handles personal or commercial data. The [NCSC guidelines for secure AI system development](https://www.ncsc.gov.uk/files/Guidelines-for-secure-AI-system-development.pdf) are a sound checklist for the model step in particular: what it may see, what it must not be allowed to change, and how you will know it has failed.`,
      },
      {
        id: "benefits-and-governance",
        title: "Benefits You Can Defend, and Governance You Should Not Skip",
        toc: "Benefits and governance",
        md: `Describe benefits as changes in the work, and measure them on the process you automated.

- People spend less time re-keying and more time on the exceptions.
- Common cases move without waiting for someone to notice the inbox.
- Errors that came from copying are replaced by validation errors you can see.
- There is a record of what happened, including the model output and the human decision.

The size of each benefit depends on volume, stability and data quality. A supplier who opens with a percentage saving, before seeing the process, is guessing. Ask them to measure the baseline with you instead.

Governance is part of the design, not a policy document written afterwards. Name the process owner. Limit each integration's credentials. Keep personal data for a defined period. Separate duties on payments and on anything that affects an individual. Review exceptions, because that queue is where the process tells you it was wrong.

If several workflows are coming, invest in shared connectors and monitoring early. A pile of one-off automations becomes its own legacy. That operating picture is set out on the automation service page, and the [case study on chatbots and agents](/resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows) shows how the pieces fit together.`,
      },
      {
        id: "questions",
        title: "Questions People Ask",
        toc: "Questions",
        md: `### Is intelligent process automation just RPA with a new name?
No. RPA is a way of driving interfaces. Intelligent process automation is an end-to-end process that may include rules, integrations, a model and a person. RPA might be one tactic inside it, usually the last resort when there is no API.

### Do small businesses benefit, or is this an enterprise topic?
A small team with one painful, frequent process often sees the point faster than a large programme. Check first whether the software you already pay for can automate that one process. Build only the gap.

### How long should the first workflow take?
Long enough to map the real steps, connect the systems and test the ugly cases. A single, well-understood process is the fastest route to something you can trust. A programme that automates ten processes at once mostly automates the discovery you skipped.

### What should we refuse to automate?
Anything you cannot explain, anything whose failure you could not detect, and any decision about a person that your advisers say needs meaningful human involvement. Automation makes a process consistent. It does not make a bad process acceptable.`,
      },
    ],
    cta: {
      text: "The right first automation is usually a process your team can already describe, including the point where they want a person to look.",
      link: { anchor: "how we scope that first workflow", href: AUTO },
    },
    relatedServices: [
      { label: "AI automation", href: AUTO, text: "Rules, document and language steps, approvals and exception queues." },
      { label: "Machine learning", href: "/services/aiservices/machine-learning", text: "Prediction and scoring, when the job is not a workflow step." },
      { label: "Custom software development", href: "/services/software-development/custom-software-development", text: "Integrations and tools when a platform's own automation is not enough." },
    ],
    relatedGuides: [
      { label: "Custom software vs off-the-shelf software", href: "/resources/guides/custom-software-vs-off-the-shelf-software" },
      { label: "REST API design guide", href: "/resources/guides/rest-api-design-guide" },
    ],
  },
];
