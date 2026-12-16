/*
 * Blog post: Is Your Business Ready for AI? A Practical AI Readiness Checklist for UK Companies.
 * Added 16 Dec 2026 from the owner's brief. Registered in ./articles.ts.
 *
 * Intent: informational / commercial investigation. Primary keyword: "AI readiness
 * assessment". Supporting: business AI readiness, AI implementation planning, data
 * readiness for AI, AI adoption strategy, AI strategy for businesses, preparing for AI adoption.
 *
 * Kept distinct from:
 * - the guide /resources/guides/how-to-prepare-for-ai-adoption (step-by-step preparation);
 *   this post is the diagnostic: readiness judged per use case, seven areas with question
 *   sets, warning signs and maturity levels rather than a pass/fail score. Linked, not repeated.
 * - the free tool /resources/free-tools/ai-readiness-assessment (a quick eight-question
 *   self-score); this post explains the full assessment and points to the tool.
 * - from-ai-pilot-to-production (delivery detail), linked from the implementation section.
 * Commercial link: /services/ai-services/ai-consulting-strategy, described consistently with
 * that page (use cases scored on value, feasibility, data readiness and risk; written plan).
 *
 * Sources checked 16 Dec 2026: legislation.gov.uk (UK GDPR Arts 5, 25, 28, 35; DUAA s.80),
 * GOV.UK (AI regulation white paper 2023 and government response Feb 2024; DUAA
 * commencement plans, incl. the Information Commission replacing the ICO on 30 Sep 2026),
 * NCSC secure AI guidelines. ICO pages could not be fetched, so none are cited.
 * Scenarios are illustrative. No statistics, prices, timelines or client results.
 */
import type { BlogArticleRecord } from "./articles";

const SLUG = "ai-readiness-checklist-uk-businesses";
const IMG = "/assets/blog";
const CONSULTING = "/services/ai-services/ai-consulting-strategy";
const TOOL = "/resources/free-tools/ai-readiness-assessment";

const UK_GDPR_ART5 = "https://www.legislation.gov.uk/eur/2016/679/article/5";
const UK_GDPR_ART25 = "https://www.legislation.gov.uk/eur/2016/679/article/25";
const UK_GDPR_ART28 = "https://www.legislation.gov.uk/eur/2016/679/article/28";
const UK_GDPR_ART35 = "https://www.legislation.gov.uk/eur/2016/679/article/35";
const DUAA_S80 = "https://www.legislation.gov.uk/ukpga/2025/18/section/80";
const DUAA_COMMENCEMENT = "https://www.gov.uk/guidance/data-use-and-access-act-2025-plans-for-commencement";
const AI_WHITE_PAPER = "https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach/white-paper";
const AI_RESPONSE = "https://www.gov.uk/government/consultations/ai-regulation-a-pro-innovation-approach-policy-proposals/outcome/a-pro-innovation-approach-to-ai-regulation-government-response";
const NCSC_AI = "https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development";

const INTRO = `Many AI conversations in UK businesses begin with a tool: a chatbot someone has seen, a copilot bundled with existing software, or a supplier demonstration. The tool may well be good. But whether it will deliver anything useful depends far more on the business than on the tool: whether the problem is clear, whether the data exists and can be used, whether the process is stable enough to change, and whether anyone will own the result.

That is why AI adoption should start with an **AI readiness assessment**. Done properly, it is not a quiz that labels a company "ready" or "not ready". It is a structured look at a specific opportunity, the data and systems behind it, the risks involved and the organisation's capacity to deliver and maintain it.

This article explains what an AI readiness assessment covers, sets out seven areas to examine with practical questions for each, describes the warning signs that a business is not yet ready, and shows how to move from assessment to a low-risk pilot. If you would like help running the assessment itself, our [AI consulting and strategy](${CONSULTING}) team works through exactly these questions with business and technical stakeholders.`;

const S_WHAT = `An AI readiness assessment is a structured review of whether an organisation is in a position to use AI successfully for a particular purpose, and what needs to change first if it is not.

It typically looks at:

- **The opportunity:** the business problem, who it affects and how success would be measured.
- **The foundations:** data, systems, processes and skills.
- **The constraints:** security, data protection, governance, budget and capacity.
- **The gaps:** what must be fixed, and in what order, before building anything.

The output should be practical: a shortlist of use cases worth pursuing, the conditions each one depends on, and the actions needed to meet them.

### Readiness depends on the use case

Business AI readiness is not a single property of a company. The same organisation might be well placed to use AI to summarise internal documents, poorly placed to automate credit decisions, and somewhere in between for customer service. Each use case has different data needs, risks and integration requirements. A useful assessment therefore asks "ready for what?" before it asks "how ready?".

For a quick first indication, our free [AI readiness assessment tool](${TOOL}) asks eight questions and highlights likely gaps. It is a self-assessment, not an audit, but it is a good way to start the conversation internally.`;

const S_WHY = `Assessing readiness before implementation is the most useful part of preparing for AI adoption, and it saves money and credibility. Specifically, it helps UK businesses to:

- **Avoid building on weak foundations.** Many AI projects stall because the data turns out to be incomplete, inaccessible or not permitted for the intended use.
- **Choose opportunities that can succeed.** A clear view of data, systems and risk shows which ideas are realistic now and which need groundwork first.
- **Spend proportionately.** Knowing the gaps allows a realistic budget, including integration, testing and ongoing maintenance, not just the model or licence.
- **Meet legal and governance expectations early.** Data protection, security and oversight are easier to design in from the start than to retrofit.
- **Build internal confidence.** A transparent assessment gives leadership, staff and customers a clear account of why AI is being used and how it will be controlled.

An assessment is part of AI implementation planning, not a delay to it. It is usually far quicker than recovering from a pilot that was set up to fail.`;

const S_AREA_OBJECTIVES = `AI should solve a defined business problem, not demonstrate that the organisation is "doing AI".

**What good looks like.** A named problem, such as slow responses to customer enquiries or hours spent re-keying invoices, with a business owner, an understanding of the current cost or delay, and an agreed way to measure improvement.

**Questions to ask**

- What specific problem are we trying to solve, and for whom?
- How do we measure it today: volume, time, errors, cost, customer satisfaction?
- What would a meaningful improvement look like, and how would we know?
- Who owns the outcome, and do they have authority to change the process?
- Is AI genuinely needed, or would simpler software, better process or training solve it?

**Example.** A distributor's leadership team wants to "use AI in customer service". The assessment narrows this to one measurable problem: order-status emails take staff time and delay replies. That is specific enough to evaluate.`;

const S_AREA_DATA = `Data readiness for AI is often the deciding factor. AI cannot make sense of information that does not exist, cannot be reached or is not allowed to be used.

**What good looks like.** The data or documents the use case needs are identified, accessible through systems or exports, reasonably complete and accurate, and owned by someone who can approve their use.

**Questions to ask**

- What data or documents does this use case need, and where do they live?
- Is the data complete, consistent and up to date? Are there duplicates or conflicting versions?
- Who owns it, and who can approve its use for this purpose?
- Does it include personal, special category or commercially sensitive information?
- Is there a lawful basis and a clear purpose for using any personal data involved?
- How will data be kept current once the system is live?

**Example.** A property management firm wants an assistant to answer staff questions about tenancy procedures. The assessment finds three versions of the procedures manual in different folders. Agreeing a single, current source is a precondition, not an afterthought.`;

const S_AREA_SYSTEMS = `Most useful AI works inside existing systems: the CRM, ERP, help desk, accounting package or document store. The ability to connect to them shapes what is possible.

**What good looks like.** Core systems have documented APIs or reliable export routes, integrations are supported by the vendors, and someone understands how data flows between them.

**Questions to ask**

- Which systems would the AI need to read from or write to?
- Do they have APIs or approved connectors, and do licences permit this use?
- Are there legacy systems with no modern interface?
- Does any software you already pay for include AI features that would meet the need?
- Where would the solution be hosted, and does that meet your security requirements?

Where integration is complex, our [AI development services](/services/ai-services/ai-development) include assessing how AI would fit your current systems before any build decision.`;

const S_AREA_PROCESS = `AI amplifies the process it is applied to. A chaotic process automated with AI becomes chaos at speed.

**What good looks like.** The process is documented, reasonably stable, followed consistently and has clear handling for exceptions.

**Questions to ask**

- Is the current process written down, and do people actually follow it?
- How often does it change?
- What are the exceptions, and how are they handled today?
- Where would human review or approval be needed?
- Could the process be simplified before any technology is added?

Processes that are repetitive, high-volume and rule-heavy, with some unstructured input such as emails or documents, are often good candidates for [AI automation](/services/ai-services/ai-automation), once they are stable.`;

const S_AREA_PEOPLE = `AI changes how people work. Without the right skills and a plan for change, even a technically sound system may not be adopted.

**What good looks like.** An executive sponsor, a business owner for each use case, subject matter experts who can define good output, access to technical capability (in-house or external) and a plan to communicate with and train staff.

**Questions to ask**

- Who will sponsor the work and remove obstacles?
- Who understands the process well enough to judge whether outputs are right?
- What technical skills do we have, and what must be brought in?
- How will affected staff be involved, informed and trained?
- How will roles change, and how will concerns be addressed?

**Example.** A finance team is wary of invoice automation because they expect to be blamed for errors they cannot see. Involving them in designing the exception queue and review steps turns them from sceptics into owners.`;

const S_AREA_GOVERNANCE = `Security, privacy and governance determine whether AI can be used safely and lawfully, and they are much easier to design in than to add later.

**What good looks like.** Clear rules on acceptable AI use, data protection processes including DPIAs where needed, supplier due diligence, access controls, and defined human oversight for decisions that matter.

**Questions to ask**

- Do we have an AI usage policy, and do staff know what tools they may use and with what data?
- Have we identified personal data in the use case, and is a DPIA needed?
- Will any supplier process personal or confidential data, and on what contractual terms?
- Who can see what, and are permissions enforced in the AI system?
- Which decisions require human review, and who is accountable for them?
- How will we log, monitor and investigate problems?

Our separate article on AI governance for UK businesses covers this area in more depth.`;

const S_AREA_BUDGET = `An AI system is not a one-off purchase. It needs building, integrating, testing, running and maintaining.

**What good looks like.** A budget that covers discovery, build, integration, testing, training and ongoing running costs, plus people with time to support the project, not just enthusiasm.

**Questions to ask**

- Have we budgeted for integration, data preparation, testing and change management, not just licences or model usage?
- Who will maintain the system, monitor quality and handle issues after launch?
- How will usage-based costs scale with volume?
- Do the people needed for the project have time alongside their day jobs?
- What would we stop or postpone to make capacity?

It is better to fund one well-supported pilot than several under-resourced ones.`;

const S_CHECKLIST = `Use this AI readiness checklist as a discussion tool for a specific use case. A "no" is not a failure; it is a gap to plan for.

### Business objectives
- The problem is specific, measurable and has a named owner.
- We have a baseline for current performance.
- We have considered whether a non-AI solution would work.

### Data
- Required data and documents are identified and accessible.
- Data quality is understood, and known issues have an owner.
- Use of personal data has a lawful basis and is minimised.

### Systems and integration
- Systems involved have APIs or approved connectors.
- Hosting and security requirements are known.
- Existing tools have been checked for built-in AI features.

### Processes
- The process is documented, stable and consistently followed.
- Exceptions and human review points are defined.

### People and change
- There is an executive sponsor and a business owner.
- Subject matter experts are available to define and review outputs.
- Staff communication and training are planned.

### Security, privacy and governance
- An AI usage policy exists or is being written.
- The need for a DPIA has been considered.
- Supplier terms, data locations and access controls are reviewed.

### Budget and capacity
- The budget covers integration, testing and ongoing maintenance.
- People have time allocated to the project.
- Ownership after launch is agreed.

### Reading the result

Rather than adding up a score, look at the pattern. Many "yes" answers in one use case suggest it may be ready for a focused pilot. Gaps in data or ownership usually need resolving first. Gaps in governance or skills can often be closed alongside an early pilot, provided the risk of the use case is low.`;

const S_SIGNS = `These signs suggest a business, or a particular use case, needs groundwork before AI implementation:

- **No one can describe the problem in measurable terms.** "We should be using AI" is an ambition, not a use case.
- **The data cannot be found, accessed or trusted.** Or nobody is sure whether it can be used for this purpose.
- **The process differs depending on who does it.** Automation needs a process to automate.
- **No one owns the outcome.** The project is an IT experiment with no business sponsor.
- **Staff already use public AI tools with business data, without rules.** This is a governance gap to close now, regardless of other plans.
- **The budget covers a licence but not integration, testing or support.**
- **The expected benefit depends on AI being right every time.** If errors would be serious and undetectable, the use case needs a different design or a different approach.

None of these is a reason to abandon AI. Each points to a specific action.`;

const S_PRIORITISE = `Most organisations have more ideas than capacity. A simple way to compare them is to rate each candidate on four dimensions with the people who own them:

| Dimension | Questions |
| --- | --- |
| Value | How much time, cost, delay or risk would this address? How many people benefit? |
| Feasibility | Are the data, systems and skills in place, or close? |
| Data readiness | Is the right data available, of adequate quality and permitted for this use? |
| Risk | What happens if the AI is wrong? Does it affect individuals, money or compliance? |

The best early candidates tend to combine meaningful value with good feasibility and low to moderate risk. High-value, high-risk ideas are not ruled out, but they usually benefit from being tackled after the organisation has delivered something simpler and built its governance and skills.

Be wary of choosing by visibility alone. A modest internal use case that works is worth more to an AI adoption strategy than an ambitious customer-facing one that stalls.`;

const S_PILOT = `A good first pilot is designed to learn safely, not to impress. Look for:

- **A narrow, well-defined task** with a clear start and end.
- **Low consequences of error**, or human review of every output during the pilot.
- **Available data** that can be used lawfully for the purpose.
- **A willing business owner** and users who want the problem solved.
- **Measurable success criteria**, agreed before the pilot starts, including what result would mean stopping.
- **A realistic route to production**, so that a successful pilot is not a dead end.

**Examples of lower-risk pilots** include summarising internal documents for staff, drafting replies for agents to review, classifying incoming emails into queues, or extracting fields from a standard document type with human checking.

**Examples that are usually poor first pilots** include fully automated decisions about individuals, customer-facing advice in regulated areas without review, and projects that depend on data the organisation does not yet hold.`;

const S_IMPLEMENTATION = `Readiness assessment is the first stage of a wider journey.

1. **Discovery.** Gather candidate use cases, understand current processes and systems, and identify constraints.
2. **Strategy.** Prioritise use cases (the core of any AI strategy for businesses), decide what to build or buy, and set out a phased roadmap with governance requirements.
3. **Pilot.** Deliver one focused use case with real users and agreed success measures.
4. **Testing.** Evaluate accuracy, reliability, security and user experience against representative data, including difficult cases.
5. **Integration.** Connect the solution to the systems people already use, with appropriate permissions and logging.
6. **Monitoring.** Track quality, usage, costs and incidents after launch, and assign ownership for improvement.

Our article on [moving from AI pilot to production](/resources/blog/from-ai-pilot-to-production-ai-implementation-for-uk-businesses) covers the later stages in more detail. For the wider range of AI capabilities available once foundations are in place, see our [AI services](/services/ai-services).`;

const S_LEGAL = `Most AI use cases involve personal data at some point, so data protection should be part of any readiness assessment. The following is general information, not legal advice.

- **Data protection principles.** [Article 5 of the UK GDPR](${UK_GDPR_ART5}) requires personal data to be processed lawfully, fairly and transparently, for specified purposes, limited to what is necessary, accurate, retained no longer than needed and secure, with the controller able to demonstrate compliance.
- **Data protection by design.** [Article 25](${UK_GDPR_ART25}) requires appropriate technical and organisational measures, such as pseudonymisation and data minimisation, to be built into processing from the outset. A readiness assessment is a natural point to identify them.
- **DPIAs.** Under [Article 35](${UK_GDPR_ART35}), a data protection impact assessment must be carried out before processing, particularly using new technologies, that is likely to result in a high risk to individuals.
- **Suppliers.** Where an AI provider processes personal data on your behalf, [Article 28](${UK_GDPR_ART28}) requires a written contract with processor terms.
- **Automated decisions.** The Data (Use and Access) Act 2025 replaced the UK GDPR's rules on automated decision-making with new [Articles 22A to 22D](${DUAA_S80}), in force from 5 February 2026. Solely automated decisions with legal or similarly significant effects are permitted subject to safeguards, including information about the decision and the ability to make representations, obtain human intervention and contest it, with stricter conditions for special category data.
- **The regulator.** The Information Commissioner's Office was replaced by the Information Commission on 30 September 2026, as set out in [GOV.UK's commencement plans for the Act](${DUAA_COMMENCEMENT}). Check its current guidance on AI and data protection.

### Responsible AI principles

The UK has not created a single AI regulator. The government's [AI regulation white paper](${AI_WHITE_PAPER}) set out five cross-sectoral principles for existing regulators to apply within their remits: safety, security and robustness; appropriate transparency and explainability; fairness; accountability and governance; and contestability and redress. The [government's response](${AI_RESPONSE}) in February 2024 confirmed that approach. Even where they are not legal requirements for your business, they are a sensible lens for an assessment, alongside any rules from your own sector's regulator.

For security, the NCSC's [guidelines for secure AI system development](${NCSC_AI}) cover secure design, development, deployment, and operation and maintenance.`;

const S_MISTAKES = `- **Starting with a tool rather than a problem.** The question becomes "where can we use this?" instead of "what do we need to fix?".
- **Treating readiness as a one-off score.** Readiness changes by use case and over time; revisit it as plans develop.
- **Underestimating data work.** Finding, cleaning, permissioning and maintaining data is often the largest part of the effort.
- **Ignoring existing software.** AI features in tools you already license may meet simple needs at lower risk.
- **Leaving governance until after launch.** Retrofitting data protection, access controls and oversight is harder and riskier.
- **Not involving the people who do the work.** They know the exceptions and decide whether the system is adopted.
- **Running pilots with no route to production.** A pilot without integration, ownership or budget for the next stage rarely progresses.
- **Expecting perfection.** AI outputs need validation and human review where errors matter; design for that from the start.`;

const S_ACTION_PLAN = `A practical sequence for the next few weeks, at whatever pace suits your organisation:

1. **List candidate problems**, not AI ideas, with the teams who experience them.
2. **Pick two or three candidates** and answer the checklist questions for each with the business owner, a data owner and someone technical.
3. **Take the free readiness self-assessment tool mentioned above** with several colleagues and compare answers; differences are informative.
4. **Identify the critical gaps** for the strongest candidate, particularly data, ownership and governance.
5. **Agree an AI usage policy** for staff if you do not have one, regardless of project plans.
6. **Consider whether a DPIA is needed** for the strongest candidate.
7. **Define a low-risk pilot** with success criteria and a route to production.
8. **Decide what support you need**: internal capacity, external specialists or a combination.`;

const S_FINAL = `AI readiness is less about technology than about clarity: a clear problem, data you can trust and use, systems you can connect to, a process worth improving, people who will own it, controls that keep it safe and the capacity to sustain it. Few organisations have all of these in place for every use case, and that is normal.

The value of an assessment is that it turns a general ambition into a specific, prioritised plan with a realistic first step. Start with one well-understood opportunity, close the gaps that matter for it, and build from there.`;

export const AI_READINESS_CHECKLIST_ARTICLE: BlogArticleRecord = {
  slug: SLUG,
  title: "Is Your Business Ready for AI? A Practical AI Readiness Checklist for UK Companies",
  seoTitle: "AI Readiness Checklist for UK Businesses: Are You Ready for AI?",
  absoluteTitle: true,
  excerpt:
    "AI success depends on the business more than the tool. Assess objectives, data, systems, processes, skills, governance and capacity with this practical checklist.",
  metaDescription:
    "Plan an AI readiness assessment for your UK business: seven areas to review, checklist questions, warning signs, how to pick a low-risk pilot and UK GDPR points.",
  about: [
    { name: "AI readiness assessment" },
    { name: "Artificial intelligence", sameAs: "https://en.wikipedia.org/wiki/Artificial_intelligence" },
    { name: "Change management", sameAs: "https://en.wikipedia.org/wiki/Change_management" },
  ],
  categoryId: "ai-trends",
  typeLabel: "Analysis",
  published: "2026-12-16",
  image: {
    src: `${IMG}/${SLUG}.webp`,
    alt: "AI readiness assessment: seven areas to review for a specific use case, namely business objectives, data, systems and integration, processes, people and change, security and governance, and budget and capacity",
    caption: "Readiness is assessed for a specific use case, area by area, rather than as a single pass or fail score.",
    credit: "Original diagram by ClickMasters",
  },
  intro: INTRO,
  summary: [
    "An AI readiness assessment looks at a specific opportunity, the data and systems behind it, the risks and the organisation's capacity to deliver.",
    "Readiness depends on the use case: the same business can be ready for one AI application and not for another.",
    "Seven areas matter: objectives, data, systems, processes, people, security and governance, and budget and capacity.",
    "Gaps in data and ownership usually need resolving first; some governance and skills gaps can be closed alongside a low-risk pilot.",
    "The output should be a prioritised plan and a realistic first pilot, not a score.",
  ],
  mobileToc: true,
  sections: [
    { id: "what-is-an-ai-readiness-assessment", toc: "What is an assessment?", title: "What Is an AI Readiness Assessment?", md: S_WHAT },
    { id: "why-assess-readiness", toc: "Why assess first", title: "Why UK Businesses Should Assess Readiness Before Implementation", md: S_WHY },
    { id: "business-objectives", toc: "1. Business objectives", title: "1. Business Objectives and Measurable Problems", md: S_AREA_OBJECTIVES },
    { id: "data-readiness", toc: "2. Data readiness", title: "2. Data Quality, Availability and Ownership", md: S_AREA_DATA },
    { id: "systems-and-integration", toc: "3. Systems and integration", title: "3. Existing Software, Systems and Integrations", md: S_AREA_SYSTEMS },
    { id: "process-maturity", toc: "4. Process maturity", title: "4. Processes and Workflow Maturity", md: S_AREA_PROCESS },
    { id: "skills-and-change", toc: "5. Skills and change", title: "5. Team Skills and Change Management", md: S_AREA_PEOPLE },
    { id: "security-and-governance", toc: "6. Security and governance", title: "6. Security, Privacy and Governance", md: S_AREA_GOVERNANCE },
    { id: "budget-and-capacity", toc: "7. Budget and capacity", title: "7. Budget, Implementation Capacity and Ongoing Maintenance", md: S_AREA_BUDGET },
    { id: "readiness-checklist", toc: "The checklist", title: "A Practical AI Readiness Checklist", md: S_CHECKLIST },
    { id: "signs-not-ready", toc: "Signs you are not ready", title: "Common Signs a Business Is Not Yet Ready for AI", md: S_SIGNS },
    { id: "prioritising-opportunities", toc: "Prioritising opportunities", title: "How to Prioritise Suitable AI Opportunities", md: S_PRIORITISE },
    { id: "choosing-a-pilot", toc: "Choosing a pilot", title: "How to Select a Low-Risk Pilot Project", md: S_PILOT },
    { id: "assessment-to-implementation", toc: "Assessment to implementation", title: "From Assessment to Implementation", md: S_IMPLEMENTATION },
    { id: "uk-gdpr-and-responsible-ai", toc: "UK GDPR and responsible AI", title: "UK GDPR, Data Protection and Responsible AI", md: S_LEGAL },
    { id: "common-mistakes", toc: "Common mistakes", title: "Common AI Adoption Mistakes", md: S_MISTAKES },
    { id: "next-steps", toc: "Next-step action plan", title: "A Practical Next-Step Action Plan", md: S_ACTION_PLAN },
    { id: "final-thoughts", toc: "Final thoughts", title: "Final Thoughts", md: S_FINAL },
  ],
  faqs: [
    { q: "What is an AI readiness assessment?", a: ["A structured review of whether an organisation can use AI successfully for a specific purpose. It examines the business problem, data, systems, processes, skills, governance and capacity, and identifies what must change before implementation."] },
    { q: "Is AI readiness a pass or fail score?", a: ["No. Readiness depends on the use case, the data available, the level of risk and the organisation's capacity. A business can be ready for a low-risk internal use case while needing groundwork for a higher-risk, customer-facing one."] },
    { q: "How long does an AI readiness assessment take?", a: ["It depends on scope. A review of a single use case with a few stakeholders is much shorter than an organisation-wide assessment across several departments. Agree the scope, and who needs to be involved, before starting."] },
    { q: "Who should be involved in assessing AI readiness?", a: ["At minimum: a business owner for the problem, someone who understands the relevant data, someone who understands the systems involved, and someone responsible for data protection or information security. Involving staff who do the work adds valuable practical insight."] },
    { q: "What is the most common reason businesses are not ready for AI?", a: ["Often it is data: the information needed is incomplete, scattered, of uncertain quality or not clearly permitted for the intended use. Unclear ownership of the problem is another frequent obstacle."] },
    { q: "Do small businesses need an AI readiness assessment?", a: ["A lighter version is still worthwhile. Even a short review of the problem, the data, existing software and data protection obligations can prevent spending on tools that do not fit. Many small businesses find that AI features in software they already use meet their first needs."] },
    { q: "What is data readiness for AI?", a: ["It means the data a use case needs exists, can be accessed, is accurate and complete enough for the purpose, has a clear owner and can be used lawfully, with personal data minimised and protected."] },
    { q: "Do we need a DPIA before starting an AI project?", a: ["Under UK GDPR, a DPIA is required before processing that is likely to result in a high risk to individuals, particularly when using new technologies. Many AI projects involving personal data will need one, so consider it during the readiness assessment and take advice where unsure."] },
    { q: "What makes a good first AI pilot?", a: ["A narrow, well-defined task with available data, a willing business owner, measurable success criteria, low consequences of error or full human review, and a realistic route to production if it succeeds."] },
    { q: "What happens after an AI readiness assessment?", a: ["Typically a prioritised list of use cases, a plan to close critical gaps, governance requirements for each use case and a defined pilot. From there, the work moves into strategy, pilot delivery, testing, integration and monitoring."] },
  ],
  cta: {
    text: "Considering AI but unsure where to start? We can work through a readiness assessment with your team: scoring use cases on value, feasibility, data readiness and risk, and producing a written plan you can act on with or without us.",
    link: { anchor: "how our AI consulting and strategy work is structured", href: CONSULTING },
  },
  relatedServices: [
    { label: "AI consulting and strategy", href: CONSULTING, text: "Use-case scoring, data readiness and a phased AI roadmap." },
    { label: "AI development services", href: "/services/ai-services/ai-development", text: "From discovery and pilot to monitored production systems." },
    { label: "AI automation", href: "/services/ai-services/ai-automation", text: "Automating stable, well-understood processes with AI and rules." },
  ],
  relatedGuides: [
    { label: "How to prepare your business for AI adoption", href: "/resources/guides/how-to-prepare-for-ai-adoption" },
  ],
};
