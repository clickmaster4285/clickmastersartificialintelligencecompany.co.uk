/*
 * Guide H86: AI Agent Development Guide for Businesses: Planning, Building and Governance
 * (written 16 Dec 2026 from the owner's brief). Registered in ./articles.ts under the slug
 * "ai-agent-development-guide" and in ./entries.ts as H86 (ai cluster). The planned topic
 * A06 ("How to Build AI Agents for Business Workflows", never written, not linked anywhere)
 * is merged into this guide so the two cannot become duplicates.
 *
 * Differentiation (checked 16 Dec 2026):
 * - Service page /services/ai-services/ai-agent-development: the commercial offer.
 * - Blogs ai-agents-for-business-operations and agentic-ai-for-enterprise-workflows: short
 *   analysis of scoping, buying and operating models. Linked, not repeated.
 * - Case study ai-chatbots-and-intelligent-agents-support-workflows: one scenario. Linked.
 * - This guide is the vendor-neutral development playbook (keyword "AI agent development
 *   guide"): lifecycle, use-case suitability, architecture components, single vs multi-agent,
 *   a 12-step process, integrations and least privilege, governance, security, testing,
 *   illustrative scenarios, mistakes and a staged checklist. Consistent with the service
 *   page (single agent with scoped tools first; multi-agent only when needed).
 * - Planned whitepaper W4 (agents and BPA governance) is a different format; left in place.
 *
 * Sources checked 16 Dec 2026: OWASP LLM01, LLM02:2025, LLM05:2025, LLM06:2025 and the OWASP
 * agentic AI threats and mitigations resource; NCSC secure AI guidelines; DUAA 2025 s.80
 * (Arts 22A-22D, in force 5 Feb 2026). No framework or product is presented as best or as
 * ClickMasters delivery experience. Examples are illustrative. No statistics or guarantees.
 */
import type { GuideArticle } from "./articles";

const AGENTS = "/services/ai-services/ai-agent-development";
const OPS_BLOG = "/resources/blog/ai-agents-for-business-operations";
const AGENTIC_BLOG = "/resources/blog/agentic-ai-for-enterprise-workflows";
const CASE_STUDY = "/resources/case-studies/ai-chatbots-and-intelligent-agents-support-workflows";
const RAG = "/services/ai-services/rag-development";
const AUTOMATION = "/services/ai-services/ai-automation";
const CUSTOM_AI = "/services/ai-services/custom-ai-development";
const AI_HUB = "/services/ai-services";
const AI_DEV = "/services/ai-services/ai-development";

const OWASP_LLM01 = "https://genai.owasp.org/llmrisk/llm01-prompt-injection/";
const OWASP_LLM02 = "https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/";
const OWASP_LLM05 = "https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/";
const OWASP_LLM06 = "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/";
const OWASP_AGENTIC = "https://genai.owasp.org/resource/agentic-ai-threats-and-mitigations/";
const NCSC_AI = "https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development";
const DUAA_S80 = "https://www.legislation.gov.uk/ukpga/2025/18/section/80";

const INTRO = `Businesses are exploring AI agents because many everyday tasks involve more than answering a question. A customer asks where their order is and whether it can be changed; a member of staff needs a report pulled from three systems; an invoice needs checking against a purchase order before someone approves it. These tasks require looking things up, deciding what to do next and taking an action, which is what an agent is designed to do.

A conventional chatbot responds to messages, usually from scripted flows or a knowledge base. An AI agent uses a language model to interpret a goal, decides which approved tools to use, carries out steps and checks the results, within limits you define. That extra capability brings extra responsibility: an agent that can act can also act wrongly.

This **AI agent development guide** explains how agents work, how to choose suitable use cases, the components of an agent architecture, when a multi-agent design is justified, a twelve-step development process, and the governance, security and testing that make agents safe to deploy. If you are planning a project, our [AI agent development services](${AGENTS}) follow the approach set out here.

**In this guide:** 1. What AI agent development is · 2. How agents work · 3. Choosing use cases · 4. Architecture · 5. Single vs multi-agent · 6. The development process · 7. Integrations · 8. Human-in-the-loop and governance · 9. Security · 10. Testing · 11. Use cases · 12. Mistakes · 13. Checklist`;

const S_WHAT = `An AI agent is software that uses a language model to work towards a goal by choosing and using tools. Given an instruction such as "find out why this customer's delivery is late and draft a reply", an agent can look up the order, check the courier status, read the relevant policy and prepare a response, deciding the steps as it goes.

**AI agent development** is the work of designing, building, testing and operating such a system so that it is useful, reliable and controlled.

### The core components

- **Language model (LLM).** Interprets instructions, reasons about what to do next and produces text or structured outputs.
- **Tools.** Defined functions the agent may call, such as "look up order", "search policies" or "create draft ticket". Each tool is ordinary software with its own permissions and validation.
- **Memory and context.** The information the agent has available: the conversation, the current task state and, where appropriate, relevant history.
- **Orchestration.** The control logic that runs the agent loop, passes tool results back to the model, enforces limits and handles errors and approvals.

### Agents, chatbots and traditional automation

| | Chatbot | Traditional automation | AI agent |
|---|---|---|---|
| Main job | Answer questions | Run a fixed sequence of steps | Pursue a goal using tools |
| Path | Scripted or retrieved answers | Predefined | Chosen at run time within limits |
| Actions | Few or none | Yes, fixed | Yes, selected from approved tools |
| Predictability | High | Very high | Lower; needs controls and testing |
| Best for | Common questions | Stable, rule-based processes | Varied requests needing several steps |

Many real systems combine all three: a conversational front end, fixed automation for stable steps, and an agent for the steps that need interpretation and judgement. Fully autonomous AI agents, acting with no human checks, are rarely appropriate for business processes; most production agents work within approvals and limits.`;

const S_HOW = `Most agents follow the same basic lifecycle, repeated until the task is complete or handed to a person.

1. **Receive a request.** From a user, a message, a form or another system.
2. **Understand the objective.** The model interprets what is being asked and what a good outcome looks like, guided by its system instructions.
3. **Gather relevant context.** It retrieves information it needs, such as the customer record, order history or relevant policy.
4. **Select a tool or action.** It chooses from the approved tools, with the parameters it thinks are needed.
5. **Execute an authorised task.** The orchestration layer checks the request is permitted, then runs the tool. The model itself never executes anything directly.
6. **Validate the result.** Tool outputs and proposed actions are checked against rules, schemas and limits.
7. **Return the outcome or request approval.** The agent returns an answer, continues with another step, or pauses for human approval before a consequential action.

The loop is bounded: a maximum number of steps, a time limit and a cost limit stop an agent that is not making progress, and send the task to a person instead.`;

const S_USE_CASES = `Agents add value where requests vary, several systems are involved and the right next step depends on what is found. They add risk and cost where a simple rule would do.

| Use case | Agent suitability | Notes |
|---|---|---|
| Customer enquiry handling | Good for varied requests needing lookups | Keep refunds, cancellations and complaints under human control |
| Internal knowledge retrieval | Often a retrieval assistant is enough | Use an agent only if questions also need actions or several systems |
| Sales and CRM assistance | Good for research, summaries and draft updates | Salesperson confirms record changes and outbound messages |
| Document processing | Mixed | Fixed extraction pipelines are usually better; an agent can handle exceptions |
| IT service desk support | Good for triage, diagnostics and routine requests | Access changes and privileged actions need approval |
| Business reporting | Good for answering ad hoc questions across systems | Figures must come from defined queries, not model estimates |
| Workflow coordination | Possible for multi-step cases with variation | Stable paths belong in conventional workflow automation |

### What should stay rule-based or human-led

- **Rule-based:** stable processes where every case follows the same steps, calculations, routing by known fields, and anything that must be exactly reproducible. These belong with conventional [workflow automation](${AUTOMATION}).
- **Human-led:** decisions with legal or similarly significant effects on people, financial approvals, sensitive conversations, and judgements the organisation is accountable for.
- **Retrieval only:** if the task is answering questions from documents and no actions are needed, a [RAG-based assistant](${RAG}) is usually simpler and safer than an agent.

Our article on [AI agents for business operations](${OPS_BLOG}) looks further at when a fixed workflow is safer than an agent.`;

const S_ARCH = `Enterprise AI agents are built from a set of components around the model. Getting these right matters more than the choice of model.

| Component | Purpose | Design points |
|---|---|---|
| Language model | Interprets goals, plans steps, produces outputs | Choose on accuracy for your tasks, latency, cost, hosting and data terms |
| System instructions | Define role, scope, rules and tone | Clear boundaries: what the agent must and must not do, and when to escalate |
| Tool calling | Lets the model request specific actions with parameters | Small, well-described tools with strict input schemas |
| API integrations | Connect tools to business systems | Least-privilege credentials per tool; read-only where possible |
| Memory and context | Supplies conversation, task state and history | Keep only what is needed; define retention; separate users' data |
| Knowledge retrieval | Provides documents and policies | Permission-aware retrieval with sources |
| Orchestration | Runs the loop, enforces limits, handles errors | Step, time and cost limits; retries; timeouts |
| State management | Tracks progress of multi-step tasks | Resume safely after failures; avoid repeating actions |
| Logging and monitoring | Records reasoning outputs, tool calls and results | Structured logs, dashboards, alerts |
| Human approval | Pauses before consequential actions | Clear approval requests with evidence; timeouts and fallbacks |

### Design principles

- **The model proposes; the system disposes.** The orchestration layer, not the model, decides whether a tool call is allowed.
- **Make actions safe to retry.** A repeated call must not create duplicate records or payments.
- **Prefer reversible actions.** Drafts, suggestions and holds are safer than final changes.
- **Separate instructions from data.** Content retrieved from documents, emails or web pages is data, never instructions.`;

const S_MULTI = `A multi-agent system uses several specialised agents, each with its own instructions and tools, usually coordinated by an orchestrator agent or a fixed workflow.

| Factor | Single agent | Multi-agent system |
|---|---|---|
| Architecture complexity | Lower: one loop, one set of tools | Higher: several agents, hand-offs and a coordinator |
| Coordination | None needed | Agents must share context and avoid conflicts |
| Reliability | Fewer points of failure | More failure modes, including agents misunderstanding each other |
| Testing | Easier to test end to end | Each agent and every hand-off needs testing |
| Maintenance | One set of instructions and tools | Several prompts, tools and interactions to maintain |
| Cost and latency | Lower | Usually higher: more model calls |
| Suitable scenarios | Most business workflows with a clear goal | Genuinely separable sub-tasks needing different tools or permissions |

A single agent with a small set of well-scoped tools is sufficient for many workflows, and it is easier to test, explain and monitor. Multi-agent designs can help when sub-tasks are distinct, need separate permissions, or are too large for one agent to handle reliably. Start with one agent, measure where it struggles, and add structure only where evidence shows it is needed. Our article on [agentic AI for enterprise workflows](${AGENTIC_BLOG}) discusses the operating model questions that come with larger systems.`;

const S_PROCESS = `A practical twelve-step framework for AI agent implementation, from choosing a use case to running AI agent workflows in production:

| Step | What happens | Output |
|---|---|---|
| 1. Define business objectives | Agree the problem, owner and success measures | Objectives and baseline |
| 2. Select a suitable use case | Check that variation and multiple steps justify an agent | Chosen use case with reasons |
| 3. Map the existing workflow | Document steps, systems, decisions and exceptions | Current process map |
| 4. Define responsibilities and boundaries | Decide what the agent does, what it must not do and when it escalates | Agent specification |
| 5. Select model and architecture | Choose model, single or multi-agent design, hosting | Architecture decision record |
| 6. Identify approved tools and APIs | List each tool, its inputs, outputs and permissions | Tool catalogue |
| 7. Design knowledge and context access | Decide retrieval sources, memory and retention | Context design |
| 8. Implement permissions and approvals | Least-privilege credentials, action limits, approval steps | Control design |
| 9. Develop the agent | Build tools, orchestration, instructions and interfaces | Working agent in a test environment |
| 10. Test normal and exceptional scenarios | Functional, tool-call, permission, failure and approval tests | Test results and evaluation scores |
| 11. Deploy with safeguards | Limited rollout, shadow mode or approval of every action at first | Live agent with rollback plan |
| 12. Monitor and improve | Track outcomes, errors, escalations, cost; refine | Monitoring dashboard and backlog |

Steps 3, 4 and 6 are where most problems are prevented. A written agent specification, listing goals, tools, limits, escalation rules and success measures, is the single most useful document in an agent project. Our [AI agent development team](${AGENTS}) usually starts with exactly that specification before any build.`;

const S_INTEGRATIONS = `Agents become useful when they can reach business systems, and risky for the same reason.

| System | Typical agent use | Access guidance |
|---|---|---|
| CRM | Look up accounts, summarise history, draft updates | Read access by default; write access to specific fields, ideally as drafts |
| ERP | Check orders, stock, invoices | Read-only for most tasks; financial changes through existing approval workflows |
| Internal databases | Answer questions, fetch reference data | Read-only views limited to needed tables and columns |
| Document repositories | Retrieve policies, contracts, manuals | Permission-aware retrieval matching the user's access |
| Communication systems | Draft emails, post updates, create tickets | Drafts for review; sending only for low-risk, templated messages |
| Business APIs | Courier tracking, payments, identity checks | Narrow scopes; rate limits; no payment initiation without approval |

### Authentication and permissions

- **Least privilege.** Give each tool only the access it requires for its task, and no more. An agent that only needs to read order status should not hold credentials that can change orders.
- **Act on behalf of the user where appropriate.** If the agent serves an individual, its access should not exceed that person's access.
- **Separate credentials per tool**, stored securely and rotated, so one compromised tool does not expose everything.
- **Validate every tool input** against a strict schema before it reaches the business system.

Where the integration work itself is substantial, our [custom AI development](${CUSTOM_AI}) and wider [AI development services](${AI_DEV}) cover building the connectors and controls an agent depends on.`;

const S_GOVERNANCE = `AI agent governance defines who is responsible, what the agent may do, and what happens when something goes wrong.

| Control | Practical implementation |
|---|---|
| Approval before consequential actions | Refunds, payments, account changes, external commitments and deletions wait for a person |
| Escalation to employees | Clear triggers: low confidence, customer frustration, policy exceptions, repeated failures |
| Restricted tool access | Each agent has an explicit allow-list of tools; nothing else is callable |
| Action limits | Caps on value, volume, frequency and number of steps per task |
| Audit trails | Requests, context retrieved, tool calls, results, approvals and outcomes are logged |
| Clear responsibility | A named business owner and a technical owner for each agent |
| Fallback behaviour | If tools fail or limits are reached, the agent stops safely and hands over with context |

### Automated decisions about people

Where an agent's output could lead to a decision with legal or similarly significant effects on an individual, UK data protection rules on automated decision-making apply. Since 5 February 2026, the UK GDPR's [Articles 22A to 22D](${DUAA_S80}), inserted by the Data (Use and Access) Act 2025, permit solely automated significant decisions subject to safeguards, including information about the decision and the ability to make representations, obtain human intervention and contest it, with stricter conditions for special category data. Many organisations keep a person in the decision for these cases. Take legal advice for your circumstances.`;

const S_SECURITY = `Agents combine the risks of language models with the risks of software that can take actions. No design makes an agent completely secure; the aim is layered controls that limit the likelihood and impact of failures.

| Risk | What it means | Mitigations |
|---|---|---|
| Prompt injection | Instructions hidden in user input or retrieved content try to redirect the agent | Treat all content as untrusted; separate instructions from data; restrict tools; require approval for sensitive actions |
| Insecure tool execution | Model output is passed to systems without checks | Strict schemas, parameter validation and allow-lists before execution |
| Excessive permissions | Tools or credentials allow more than the task needs | Least privilege, read-only defaults, scoped credentials |
| Sensitive data exposure | Confidential or personal data appears in outputs or logs | Data minimisation, output filtering, access-controlled logs |
| Unintended actions | The agent takes a valid but wrong action | Reversible actions, limits, approvals, confirmation steps |
| Weak authentication | Users or services are not properly verified | Strong authentication; agent acts within the user's permissions |
| Missing input validation | Malformed or malicious inputs reach tools | Validate and sanitise inputs at every boundary |
| Missing output validation | Unchecked outputs reach users or systems | Check outputs against rules, formats and policies |
| Poor monitoring and incident handling | Problems go unnoticed or cannot be investigated | Alerts on anomalies, a kill switch, an incident process and logs that support investigation |

### Authoritative guidance

- OWASP describes [prompt injection](${OWASP_LLM01}) as a key risk for LLM applications, including indirect injection through content the model processes.
- OWASP's 2025 entry on [excessive agency](${OWASP_LLM06}) addresses agents given more functionality, permissions or autonomy than they need.
- OWASP's 2025 entry on [improper output handling](${OWASP_LLM05}) covers passing model output to other systems without validation.
- OWASP's 2025 entry on [sensitive information disclosure](${OWASP_LLM02}) covers exposure of confidential data through outputs.
- OWASP's [agentic AI threats and mitigations](${OWASP_AGENTIC}) resource looks specifically at agent systems.
- The NCSC's [guidelines for secure AI system development](${NCSC_AI}) cover secure design, development, deployment, and operation and maintenance.`;

const S_TESTING = `Agents need testing at three levels: the tools, the agent's decisions, and the system as a whole.

| Test type | What to check |
|---|---|
| Functional testing | The agent completes representative tasks correctly end to end |
| Tool-call testing | It chooses the right tool, with correct parameters, and handles tool errors |
| Accuracy testing | Answers and outputs are correct against an agreed evaluation set |
| Permission testing | It cannot call unauthorised tools or reach data beyond the user's access |
| Failure and recovery testing | Behaviour when systems are down, slow or return unexpected data; no duplicate actions on retry |
| Human approval testing | Consequential actions always pause; approvals, rejections and timeouts behave correctly |
| Adversarial testing | Prompt injection attempts in user input and in retrieved content |
| Regression testing | Re-run the evaluation set after every change to prompts, tools, models or data |
| Monitoring after deployment | Track success rate, escalations, errors, tool usage, latency and cost |

### Practical test checklist

- [ ] Evaluation set covers common, unusual and out-of-scope requests
- [ ] Each tool tested independently with valid and invalid inputs
- [ ] Correct tool selection measured across the evaluation set
- [ ] Permission boundaries tested with different user roles
- [ ] Every consequential action confirmed to require approval
- [ ] Step, time and cost limits trigger safe hand-over
- [ ] Retries confirmed not to duplicate actions
- [ ] Prompt injection tests run against inputs and retrieved content
- [ ] Logs confirmed to support investigation of any run
- [ ] Results recorded and compared after each change`;

const S_SCENARIOS = `The following scenarios are **hypothetical examples**. They are not ClickMasters client projects and describe no measured results.

### Customer support

An online retailer's support agent handles "where is my order?" and "can I change my delivery address?" requests. It looks up the order, checks the courier status and, for address changes before dispatch, prepares the change for a support colleague to approve. Refund requests and complaints go straight to a person with a summary. Our [case study on AI chatbots and intelligent agents in support workflows](${CASE_STUDY}) explores this kind of hand-off.

### Sales operations

A B2B distributor's sales assistant researches an account before a call: recent orders, open quotes and support tickets, summarised in one view. After the call it drafts CRM updates and a follow-up email for the account manager to confirm.

### Internal business operations

A facilities team uses an agent to handle room and equipment requests. It checks availability, books within policy and escalates conflicts or unusual requests to a coordinator.

### Knowledge management

An engineering firm's agent answers questions from technical standards and project documents, and when asked, creates a draft query ticket to the relevant specialist with the sources attached.

### Document workflows

A finance team runs a fixed invoice extraction pipeline. When an invoice fails matching, an agent investigates: it checks the purchase order, delivery records and supplier correspondence, then summarises the likely cause for an accounts payable clerk to resolve.

### IT support

An IT service desk agent triages requests, runs approved diagnostics, resets non-privileged settings and guides users through common fixes. Access requests and changes to privileged accounts always require an IT engineer's approval.`;

const S_MISTAKES = `| Mistake | How to avoid it |
|---|---|
| Automating an unclear process | Map the workflow and agree the rules before building |
| Giving agents excessive permissions | Least privilege, read-only defaults, explicit tool allow-lists |
| Using multi-agent architecture unnecessarily | Start with one agent; add agents only on evidence |
| Skipping testing | Build an evaluation set early; test tools, permissions, failures and approvals |
| Ignoring human oversight | Define approval points and escalation triggers in the specification |
| Failing to monitor tool execution | Log every tool call and result; alert on anomalies |
| Deploying without an escalation process | Provide a clear route to a person, with context handed over |
| Treating the model as the control | Enforce rules in the orchestration layer, not only in prompts |
| No owner after launch | Assign business and technical owners with time to review results |`;

const S_CHECKLIST = `### Planning
- [ ] Business objective, owner and success measures agreed
- [ ] Use case confirmed as suitable for an agent rather than a fixed workflow or retrieval assistant
- [ ] Current workflow mapped, including exceptions
- [ ] Agent specification written: goals, boundaries, escalation rules

### Architecture
- [ ] Model choice documented with reasons
- [ ] Single-agent design used unless evidence supports multi-agent
- [ ] Step, time and cost limits defined
- [ ] State management prevents repeated actions

### Integrations
- [ ] Tool catalogue lists inputs, outputs and permissions for every tool
- [ ] Least-privilege credentials per tool; read-only where possible
- [ ] Agent access does not exceed the user's own access

### Security
- [ ] Inputs and outputs validated at every boundary
- [ ] Retrieved content treated as untrusted data
- [ ] Sensitive data minimised in context and logs
- [ ] Data protection assessment completed where personal data is involved

### Testing
- [ ] Functional, tool-call, accuracy, permission, failure and approval tests pass
- [ ] Prompt injection tests completed
- [ ] Regression suite in place

### Deployment
- [ ] Limited rollout or approval of every action at first
- [ ] Escalation route and kill switch available
- [ ] Rollback plan agreed

### Monitoring
- [ ] Outcomes, escalations, errors, tool calls, latency and cost tracked
- [ ] Logs reviewed regularly; incidents investigated
- [ ] Owners review performance and approve changes`;

const S_CONCLUSION = `Successful AI agent development starts with a clear, suitable use case and a written specification of what the agent may and may not do. Build around a single agent with a small set of well-scoped tools, enforce permissions and limits outside the model, keep people in control of consequential actions, test thoroughly, and monitor every tool call after launch. Multi-agent designs and greater autonomy should be earned through evidence, not assumed.

If you are considering an agent for a specific workflow, our [AI agent development services](${AGENTS}) can help you scope, build and govern it. For an overview of related capabilities, explore our [AI services](${AI_HUB}).`;

export const AI_AGENT_DEVELOPMENT_ARTICLE: GuideArticle = {
  crumb: "AI Agent Development",
  typeLabel: "Development guide",
  audience: "UK business owners, CTOs, IT and operations leaders, and technical teams",
  notes: [],
  title: "AI Agent Development Guide for Businesses: Planning, Building and Governance",
  intro: INTRO,
  heroImage: true,
  mobileToc: true,
  sections: [
    { id: "what-is-ai-agent-development", toc: "1. What it is", title: "1. What is AI agent development?", md: S_WHAT },
    {
      id: "how-ai-agents-work",
      toc: "2. How agents work",
      title: "2. How AI agents work",
      md: S_HOW,
      image: {
        src: "/assets/guides/ai-agent-workflow.webp",
        alt: "AI agent workflow: receive a request, understand the objective, gather context, select an approved tool, execute an authorised task, validate the result, then return the outcome or request human approval, with step, time and cost limits and audit logging around the loop",
        caption: "The agent loop. The orchestration layer, not the model, decides whether each action is allowed.",
        credit: "Original diagram by ClickMasters",
      },
    },
    { id: "choosing-use-cases", toc: "3. Choosing use cases", title: "3. Identify the right business use cases", md: S_USE_CASES },
    { id: "ai-agent-architecture", toc: "4. Architecture", title: "4. AI agent architecture", md: S_ARCH },
    { id: "single-vs-multi-agent", toc: "5. Single vs multi-agent", title: "5. Single-agent vs multi-agent systems", md: S_MULTI },
    { id: "development-process", toc: "6. Development process", title: "6. Step-by-step AI agent development process", md: S_PROCESS },
    { id: "tools-and-integrations", toc: "7. Tools and integrations", title: "7. Tools, APIs and enterprise integrations", md: S_INTEGRATIONS },
    { id: "human-in-the-loop-and-governance", toc: "8. Oversight and governance", title: "8. Human-in-the-loop and agent governance", md: S_GOVERNANCE },
    { id: "security-and-risk", toc: "9. Security and risk", title: "9. AI agent security and risk management", md: S_SECURITY },
    { id: "testing-and-evaluation", toc: "10. Testing", title: "10. Testing and evaluation", md: S_TESTING },
    { id: "business-scenarios", toc: "11. Business scenarios", title: "11. AI agent business use cases", md: S_SCENARIOS },
    { id: "common-mistakes", toc: "12. Common mistakes", title: "12. Common AI agent development mistakes", md: S_MISTAKES },
    { id: "development-checklist", toc: "13. Checklist", title: "13. AI agent development checklist", md: S_CHECKLIST },
    { id: "conclusion", toc: "Conclusion", title: "Conclusion", md: S_CONCLUSION },
  ],
  faqs: [
    { q: "What is the difference between an AI agent and a chatbot?", a: ["A chatbot answers messages. An AI agent pursues a goal by choosing and using approved tools, such as looking up records or creating draft updates, and can take several steps to complete a task within defined limits."] },
    { q: "Do AI agents work autonomously?", a: ["They can complete steps without a person, but well-designed business agents operate within boundaries: approved tools, action limits and human approval for consequential actions. Full autonomy is rarely appropriate and should be earned through evidence."] },
    { q: "When should we use an agent instead of workflow automation?", a: ["Use conventional workflow automation when the process is stable and every case follows the same steps. Use an agent when requests vary, several systems are involved and the next step depends on what is found."] },
    { q: "Do we need a multi-agent system?", a: ["Usually not at first. A single agent with a small set of well-scoped tools handles many workflows and is easier to test and maintain. Consider multiple agents only when sub-tasks are distinct, need separate permissions, or one agent cannot handle them reliably."] },
    { q: "How do we stop an agent doing something it should not?", a: ["Limit its tools to an explicit allow-list, give each tool least-privilege access, validate every input and output, set step, value and cost limits, require approval for consequential actions and monitor every tool call."] },
    { q: "What is prompt injection and why does it matter for agents?", a: ["Prompt injection is an attempt to manipulate a model with instructions hidden in user input or in content it reads, such as emails or documents. For agents it matters more because a manipulated agent may try to use its tools. Treating content as untrusted, restricting tools and requiring approvals reduce the risk."] },
    { q: "Which language model should an AI agent use?", a: ["Choose based on how well models perform on your own test tasks, including tool selection, plus latency, cost, hosting and data protection terms. The model matters, but tools, controls and testing usually matter more."] },
    { q: "Can AI agents connect to our CRM and ERP?", a: ["Yes, through their APIs or approved connectors. Agents should usually start with read-only access and create drafts or suggestions, with record changes and financial actions going through existing approval processes."] },
    { q: "How do we test an AI agent?", a: ["Test tools individually, then the agent's tool choices and outputs against an evaluation set, plus permissions, failures, approvals and prompt injection attempts. Re-run the tests after every change to prompts, tools, models or data."] },
    { q: "What does an agent need after deployment?", a: ["Named owners, monitoring of outcomes, escalations, errors, tool calls, latency and cost, regular log reviews, an incident process and a kill switch, and re-testing whenever anything changes."] },
  ],
  relatedServices: [
    { label: "AI agent development", href: AGENTS, text: "Scoped agents with approved tools, approvals and audit trails." },
    { label: "AI automation services", href: AUTOMATION, text: "Fixed workflows for stable processes, with AI where it helps." },
    { label: "RAG development", href: RAG, text: "Knowledge assistants that answer from your documents with sources." },
    { label: "Custom AI development", href: CUSTOM_AI, text: "Bespoke AI components and integrations for specific requirements." },
  ],
  related: [
    {
      label: "Read next",
      links: [
        { label: "AI agents for business operations (article)", href: OPS_BLOG },
        { label: "Agentic AI for enterprise workflows (article)", href: AGENTIC_BLOG },
        { label: "AI automation implementation guide for UK businesses", href: "/resources/guides/ai-automation-implementation-guide-uk-businesses" },
      ],
    },
    { label: "Case study", links: [{ label: "AI chatbots and intelligent agents in support workflows", href: CASE_STUDY }] },
    { label: "Templates", links: [{ label: "AI agent specification template", href: "/resources/templates/ai-agent-specification-template" }] },
  ],
  references: `**References:** [OWASP: Prompt injection](${OWASP_LLM01}) · [OWASP: Excessive agency (2025)](${OWASP_LLM06}) · [OWASP: Improper output handling (2025)](${OWASP_LLM05}) · [OWASP: Sensitive information disclosure (2025)](${OWASP_LLM02}) · [OWASP: Agentic AI threats and mitigations](${OWASP_AGENTIC}) · [NCSC: Guidelines for secure AI system development](${NCSC_AI}) · [Data (Use and Access) Act 2025, section 80](${DUAA_S80})`,
  footnotes: ["Scenarios are hypothetical and do not describe ClickMasters clients or measured results."],
  cta: {
    text: "Considering an AI agent for your business? Tell us which workflow you have in mind, and we will help you decide whether an agent is the right fit and how to build it safely",
    href: "/contact",
    link: { anchor: "how our AI agent development services work", href: AGENTS },
  },
};
