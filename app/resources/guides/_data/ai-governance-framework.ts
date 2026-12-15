/*
 * Guide H81: AI Governance Framework for UK Businesses: A Practical Implementation Guide
 * (written 14 Dec 2026 from the owner's brief; report: seo-reports/guide-ai-governance-framework.md).
 * Registered in ./articles.ts under the slug "ai-governance-framework-for-businesses" and in
 * ./entries.ts as H81 (business-technology cluster).
 *
 * Differentiation (checked 14 Dec 2026):
 * - Blog /resources/blog/ai-governance-for-uk-businesses explains WHY governance matters and
 *   gives a seven-step overview. Keyword: "AI governance for businesses".
 * - Guide /resources/guides/how-to-prepare-for-ai-adoption has one short governance section.
 * - This guide is the implementation toolkit (keyword: "AI governance framework"): RACI,
 *   tiering criteria, inventory fields, risk scoring, policy clauses, vendor questionnaire,
 *   oversight levels, monitoring cadence, phased roadmap, readiness checklist. The "why" is
 *   kept short and links to the blog.
 *
 * Legal accuracy (same basis as the blog; re-check before major edits): no single UK AI Act;
 * UK GDPR + DPA 2018 as amended by the Data (Use and Access) Act 2025 (Articles 22A-22D
 * replaced Article 22); ICO AI guidance is guidance, not a statutory code; NIST AI RMF,
 * ISO/IEC 42001 and the DSIT AI Cyber Security Code of Practice are voluntary.
 * No invented statistics, clients, certifications or results. No author is recorded.
 */
import type { GuideArticle } from "./articles";

const STRATEGY = "/services/aiservices/ai-consulting-strategy";
const BLOG = "/resources/blog/ai-governance-for-uk-businesses";

const ICO_AI = "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/";
const ICO_DPIA = "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/data-protection-impact-assessments/";
const UK_GDPR = "https://www.legislation.gov.uk/eur/2016/679/contents";
const DPA_2018 = "https://www.legislation.gov.uk/ukpga/2018/12/contents";
const DUAA_2025 = "https://www.legislation.gov.uk/ukpga/2025/18/contents";
const WHITE_PAPER = "https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach";
const AI_CYBER_CODE = "https://www.gov.uk/government/publications/ai-cyber-security-code-of-practice";
const NCSC_AI = "https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development";
const NCSC_SUPPLY = "https://www.ncsc.gov.uk/collection/supply-chain-security";
const NIST_RMF = "https://www.nist.gov/itl/ai-risk-management-framework";
const ISO_42001 = "https://www.iso.org/standard/42001";
const OWASP_LLM = "https://owasp.org/www-project-top-10-for-large-language-model-applications/";

const INTRO = `An **AI governance framework** is the working system an organisation uses to decide which AI it will use, who is accountable for it, how its risks are assessed and controlled, and how it is checked once it is live. Most UK businesses already have the raw materials: a data protection lead, information security controls, procurement checks and change management. What they usually lack is a way of applying those consistently to AI, at a level of effort that matches the risk of each system.

This guide is a practical implementation toolkit. It does not repeat the case for governance in detail; our article on [AI governance for UK businesses](${BLOG}) covers why it matters and the main risks. Instead, it gives you the components to build: roles and a responsibility matrix, an AI inventory and risk tiers, a repeatable risk assessment, data protection and security checks, human oversight levels, an employee usage policy, a vendor questionnaire, a monitoring cadence, a phased roadmap and a readiness checklist. Each part can be adopted on its own, and scaled up or down to suit your size and sector.

> **Important:** this guide is general information, not legal advice. It distinguishes binding law from regulatory guidance and voluntary standards, but your obligations depend on the specific system, its purpose and the data involved. Involve your data protection and legal advisers.

**In this guide:** 1. What a framework is · 2. Why you need one · 3. Six principles · 4. Roles and accountability · 5. Inventory and classification · 6. Risk assessment · 7. Data protection and security · 8. Human review and approval · 9. Employee usage policy · 10. Vendor assessment · 11. Monitoring and documentation · 12. Implementation roadmap · 13. Readiness checklist · 14. Worked scenario · 15. When to get support`;

const S_WHAT = `An AI governance framework is a documented, repeatable set of **roles, rules, processes and records** for managing AI across its lifecycle: proposal, approval, build or purchase, deployment, monitoring, change and retirement.

It is useful to be clear about what it is not:

| It is | It is not |
|---|---|
| An operating model that decides who approves what, on what evidence | A one-off policy document filed and forgotten |
| Proportionate: light for low-risk tools, rigorous for high-impact systems | The same heavy process for every AI use |
| Built on existing data protection, security and procurement processes | A separate bureaucracy that duplicates them |
| A way to evidence how legal obligations are met | A guarantee of legal compliance in itself |

Most frameworks have the same building blocks, which the rest of this guide covers in order: principles, roles, an inventory with risk tiers, risk assessment, data protection and security controls, human oversight, policy for staff, supplier assessment, and monitoring with documentation.`;

const S_WHY = `In short: AI tends to spread faster than the controls around it. Staff adopt tools individually, vendors switch on AI features inside existing software, and pilots move into daily use without anyone deciding who owns them. A framework gives the organisation a consistent way to say yes quickly to low-risk uses, and to give high-impact systems the scrutiny they need.

There are also binding obligations that apply to many AI uses. UK GDPR requires organisations to be able to **demonstrate** compliance (the accountability principle), to assess high-risk processing before it starts, and to secure personal data appropriately. A framework is a practical way to produce that evidence. For a fuller discussion of the risks and benefits, see our article on [AI governance for UK businesses](${BLOG}).`;

const S_PRINCIPLES = `Principles turn values into tests you can apply to each system. The six below align with the cross-sector principles in the UK government's white paper [AI regulation: a pro-innovation approach](${WHITE_PAPER}) and with the UK GDPR principles. Note that the white paper principles are not themselves statutory duties; the UK GDPR principles are binding wherever personal data is processed.

| Principle | What it means in practice | Evidence you should be able to show |
|---|---|---|
| **Accountability** | Every AI system has a named business owner and technical owner, and decisions are approved at the right level | Inventory entry with owners; approval record |
| **Transparency** | People know when AI is used in ways that affect them, and the organisation can explain how outputs are produced | Privacy information; user-facing notices; system documentation |
| **Fairness** | Outcomes are tested for unjustified differences between groups, especially in decisions about people | Fairness test results; review of inputs used |
| **Security** | AI systems are protected against both general and AI-specific threats, such as prompt injection | Security assessment; access controls; test results |
| **Privacy** | Personal data use is lawful, minimised, retained appropriately and assessed where high risk | Lawful basis record; DPIA where required; retention settings |
| **Human oversight** | People can review, override or stop AI outputs where the consequences matter | Oversight level per system; review logs; override process |

Keep the principles short and visible. Their value comes from being used as questions in every assessment, not from the wording.`;

const S_ROLES = `Governance fails most often because nobody is clearly responsible. Define roles before writing policies. In a smaller organisation, one person may hold several roles; the important thing is that each responsibility is assigned.

| Role | Typical holder | Core responsibilities |
|---|---|---|
| **Executive sponsor** | Director or senior leader | Sets risk appetite, approves high-tier systems, resolves escalations |
| **AI governance lead** | Operations, risk, IT or a small working group | Maintains the framework, inventory and approval process; reports to leadership |
| **Business owner** | Head of the department using the system | Accountable for how the system is used and for its outcomes |
| **Technical owner** | Engineering or IT lead | Architecture, security, changes, availability and incident response |
| **Data protection lead / DPO** | DPO where appointed, or privacy lead | Lawful basis, DPIA decisions, transparency, data subject rights |
| **Information security lead** | Security or IT manager | Security assessment, access control, supplier security checks |
| **Users and reviewers** | Staff using AI or reviewing its outputs | Follow policy, perform meaningful review, report issues |

### A simple responsibility matrix
R = responsible, A = accountable, C = consulted, I = informed.

| Activity | Sponsor | Governance lead | Business owner | Technical owner | Data protection | Security |
|---|---|---|---|---|---|---|
| Propose a new AI use | I | C | R/A | C | C | C |
| Classify risk tier | I | A | R | C | C | C |
| Approve a high-tier system | A | R | C | C | C | C |
| DPIA decision and completion | I | C | R | C | A | C |
| Security assessment | I | I | C | R | I | A |
| Monitor quality and incidents | I | C | A | R | I | C |
| Annual framework review | A | R | C | C | C | C |

Adapt the matrix to your structure, but avoid leaving the "A" column blank for any activity.`;

const S_INVENTORY = `### The AI inventory
An AI inventory, or register, is the single list of every AI system and significant AI use in the organisation, including AI features inside purchased software. It is a recommended practice rather than a format prescribed by law, but it underpins every other part of the framework and makes existing duties, such as UK GDPR record-keeping for organisations required to keep records of processing, easier to meet.

| Field | Example entry |
|---|---|
| ID and name | AI-007 Customer email triage |
| Purpose and intended use | Classify inbound emails by topic and urgency for routing |
| Out-of-scope uses | Not to be used to decide refunds or complaints outcomes |
| Business owner / technical owner | Head of Customer Service / CRM lead |
| Vendor or model provider | Named provider and product; contract reference |
| Data processed | Customer names, email content; no special category data expected |
| Systems connected | CRM (read and write category field) |
| Risk tier | Tier 2 |
| Oversight level | Sampling review weekly; misroutes corrected by agents |
| DPIA status | Screening completed; full DPIA not required (recorded reasoning) |
| Status | Live since a recorded date |
| Next review date | Set by tier |

### Classifying systems into risk tiers
Tiers decide how much assessment, oversight and monitoring each system receives. The criteria below are a practical starting point; adjust them to your sector and risk appetite.

| Tier | Typical characteristics | Examples | Governance required |
|---|---|---|---|
| **Tier 1: Low** | No personal or confidential data; outputs used internally and checked by the user; no automated actions | Drafting internal text with an approved assistant; summarising public documents | Approved tool list and usage policy; inventory entry |
| **Tier 2: Medium** | Personal or confidential data, or outputs reach customers, but a person reviews before anything consequential happens | Email triage; draft customer replies reviewed by agents; internal knowledge assistant | Risk assessment; DPIA screening; defined oversight; monitoring |
| **Tier 3: High** | Significant effects on individuals (employment, credit, access to services), special category data, automated actions in core systems, or large-scale processing | CV screening support; affordability scoring; AI agents that can update financial records | Full risk assessment; DPIA where required; senior approval; meaningful human review; testing for fairness and security; frequent review |

Some uses may fall outside the organisation's risk appetite altogether. Record those as **prohibited** in the usage policy, for example entering special category data into unapproved public tools.`;

const S_RISK = `Use the same process for every Tier 2 and Tier 3 system so results are comparable. Tier 1 systems normally need only the inventory entry and confirmation that the tool is on the approved list.

1. **Describe the system.** Purpose, users, data, connected systems, vendor and the decision or task it supports.
2. **Identify risks** across eight categories: data protection, confidentiality, accuracy, fairness, security, transparency, third-party dependency and operational continuity.
3. **Score each risk** for likelihood and impact before controls (see below).
4. **Select controls** for each significant risk: technical, procedural or contractual.
5. **Re-score residual risk** after controls.
6. **Decide.** Approve, approve with conditions, redesign or reject, at the approval level the tier requires.
7. **Record** the assessment, decision and conditions, and link it to the inventory entry.
8. **Set review triggers**: a date, plus events such as a model change, a new data source or an incident.

### A simple scoring scale

| Score | Likelihood | Impact |
|---|---|---|
| 1 | Rare | Minimal: easily corrected, no effect on individuals |
| 2 | Unlikely | Minor: limited inconvenience or internal rework |
| 3 | Possible | Moderate: noticeable effect on customers or staff, recoverable |
| 4 | Likely | Major: financial loss, unfair treatment or data breach affecting individuals |
| 5 | Almost certain | Severe: significant harm, regulatory action or serious reputational damage |

Multiply likelihood by impact. Many organisations treat a residual score of 15 or more as requiring senior approval or redesign, and 8 to 14 as requiring specific controls and monitoring. Treat these thresholds as a starting point to calibrate, not a standard.

### Example risk register entry

| Risk | L × I (before) | Controls | L × I (after) | Owner |
|---|---|---|---|---|
| Assistant reveals another customer's order details in reply | 3 × 4 = 12 | Identity check before account data; retrieval filtered by customer ID; agent reviews before sending | 1 × 4 = 4 | Technical owner |

If you want a ready-made format, our free [AI project evaluation checklist](/resources/templates/ai-project-evaluation-checklist) includes a risk register with likelihood, impact, mitigation, owner and status columns. The [NIST AI Risk Management Framework](${NIST_RMF}), a voluntary US framework widely used as a reference, offers a more detailed structure built around four functions: Govern, Map, Measure and Manage.`;

const S_LEGAL = `### What is binding, what is guidance and what is voluntary

| Source | Status | What it means for AI governance |
|---|---|---|
| [UK GDPR](${UK_GDPR}) and the [Data Protection Act 2018](${DPA_2018}), as amended by the [Data (Use and Access) Act 2025](${DUAA_2025}) | **Binding law** wherever personal data is processed | Principles, lawful basis, transparency, rights, security, DPIAs, accountability and rules on automated decision-making |
| Equality Act 2010 and sector regulation (for example FCA rules) | **Binding law or regulation**, where applicable | Fairness in decisions about people; sector-specific duties |
| [ICO guidance on AI and data protection](${ICO_AI}) | **Regulatory guidance** | How the regulator interprets data protection law for AI; not a statute, but a strong indication of expectations |
| UK white paper principles | **Government policy**, non-statutory | Cross-sector principles applied by existing regulators |
| [AI Cyber Security Code of Practice](${AI_CYBER_CODE}) and NCSC [guidelines for secure AI system development](${NCSC_AI}) | **Voluntary** | Baseline security practices for building and deploying AI |
| [NIST AI RMF](${NIST_RMF}) and [ISO/IEC 42001](${ISO_42001}) | **Voluntary** frameworks and standards | Structure for risk management and an auditable AI management system (ISO/IEC 42001 certification is optional) |

At the time of writing, the UK has no single cross-sector AI statute, so AI is governed through existing law and regulators. Check this periodically, and consider the EU AI Act if you offer AI systems in the European Union.

### Data protection checks for each system
Apply these to every system that processes personal data. Not every system needs the same depth of work.

- **Lawful basis** for each purpose, and an additional condition for any special category data.
- **Transparency**: privacy information that explains AI use where it affects how individuals' data is processed.
- **Data minimisation and retention**: only the data needed, kept no longer than necessary, including prompts, outputs and logs held by suppliers.
- **DPIA decision**: a DPIA is legally required where processing is likely to result in a high risk to individuals' rights and freedoms. Screen every Tier 2 and Tier 3 system and record the reasoning either way. The [ICO's DPIA guidance](${ICO_DPIA}) explains the criteria. Many AI uses involving personal data will meet the threshold, but not all.
- **Automated decision-making**: the Data (Use and Access) Act 2025 replaced UK GDPR Article 22 with Articles 22A to 22D. Decisions based **solely** on automated processing with legal or similarly significant effects need safeguards, including informing individuals and enabling them to make representations, obtain human intervention and contest the decision, with stricter limits where special category data is involved. A decision is not "solely" automated if a person is meaningfully involved; a rubber-stamp review does not count. This area has changed recently, so verify the current position and ICO guidance before designing such systems.
- **Data subject rights**: ensure access, rectification, erasure and objection requests can be handled where they apply, including for data held in AI logs.

### Information security checks
Apply normal security controls, plus checks for AI-specific threats:

- Least-privilege access for users and for the AI itself, including agents and integrations.
- Secure management of API keys and service credentials.
- Protection against prompt injection and data leakage, informed by the [OWASP Top 10 for LLM applications](${OWASP_LLM}).
- Permission-aware retrieval, so AI cannot surface content a user is not entitled to see.
- Logging of inputs, sources, outputs and actions, with retention suited to your obligations.
- Encryption in transit and at rest, proportionate to the data.
- Security testing before launch and after significant changes.`;

const S_OVERSIGHT = `Human oversight should be designed per system, not added as a general statement. Three levels cover most situations:

| Oversight level | How it works | Typically suits |
|---|---|---|
| **Human in the loop** | A person reviews and approves each output before it takes effect | Tier 3 decisions about individuals; external communications on sensitive matters; financial postings |
| **Human on the loop** | The system acts, but people monitor, can intervene and handle escalated cases | Tier 2 routing, classification and drafting at volume, with clear escalation rules |
| **Periodic sampling** | Outputs are sampled and reviewed on a schedule | Tier 1 and well-established Tier 2 uses with a good track record |

### What makes review meaningful
- **Authority**: the reviewer can change or reject the outcome without penalty.
- **Information**: the reviewer sees the evidence behind the output, such as sources or the inputs used, not just the answer.
- **Time and capacity**: review volumes are realistic. Approving hundreds of items an hour without reading them is not oversight.
- **Competence**: reviewers are trained on the task and on the system's known weaknesses.
- **Records**: approvals, overrides and reasons are logged, so patterns can be analysed.

### Approval responsibilities
Write down, for each system, which actions require approval and by whom. For example: an agent may approve a drafted reply; a supervisor approves refunds above a set value; the business owner approves changes to the system's prompts or rules; the executive sponsor approves any move from Tier 2 to Tier 3 use. Where AI agents or automations can act in other systems, approval steps should be enforced by the system design, not left to policy alone. Our [AI automation](/services/aiservices/ai-automation) page explains how approval points are built into AI-driven workflows.`;

const S_POLICY = `An employee AI usage policy turns the framework into rules people can follow in daily work. Keep it short, specific and supported by training. A typical outline:

1. **Purpose and scope**: who the policy applies to, including contractors, and which tools and uses it covers.
2. **Approved tools**: the list of approved AI tools and accounts, preferably organisation-managed rather than personal accounts, and how to request a new tool.
3. **Permitted and prohibited uses**, with examples relevant to your organisation.
4. **Data handling rules**: which categories of information may be used with which tools (see the table below).
5. **Checking outputs**: staff remain responsible for accuracy; outputs used externally or in decisions must be reviewed.
6. **Transparency**: when AI assistance should be disclosed to colleagues or customers.
7. **Intellectual property and confidentiality**: respecting third-party rights and client confidentiality.
8. **Decisions about people**: AI must not be used to make or significantly influence decisions about individuals unless the system has been approved for that purpose.
9. **Reporting**: how to report errors, suspected data exposure or misuse, and to whom.
10. **Consequences and review**: how breaches are handled and when the policy is reviewed.

### A simple data handling table

| Information type | Approved enterprise AI tools | Public or personal AI tools |
|---|---|---|
| Public information | Permitted | Permitted |
| Internal, non-sensitive information | Permitted | Not permitted |
| Confidential business or client information | Permitted only where the tool is approved for it | Not permitted |
| Personal data | Only for approved, assessed uses | Not permitted |
| Special category data (for example health) | Only in specifically approved Tier 3 systems | Not permitted |

Adapt the categories to your existing information classification scheme rather than creating a new one.`;

const S_VENDOR = `Most business AI depends on suppliers: model providers, software vendors adding AI features, cloud platforms and development partners. Assess them as part of normal procurement, with depth proportionate to the tier. The NCSC's [supply chain security guidance](${NCSC_SUPPLY}) provides a broader framework.

| Area | Questions to ask |
|---|---|
| **Data use** | Are inputs, files and outputs used to train or improve models? Can that be switched off contractually? |
| **Retention** | How long are prompts, outputs and logs kept, and can retention be configured or deleted on request? |
| **Location** | Where is data stored and processed? Which sub-processors are involved, and how are international transfers handled? |
| **Contract roles** | Is the supplier a processor acting on your instructions? Is there a data processing agreement? |
| **Security** | What security assurances, testing and incident notification commitments are offered? |
| **Access controls** | Does the product support single sign-on, role-based access and respect for existing document permissions? |
| **Logging and audit** | Can you access logs of use, inputs and outputs for investigation and audit? |
| **Model changes** | How and when are customers told about model updates that could change behaviour? |
| **Reliability** | What service levels, support and fallback options exist if the service is unavailable? |
| **Exit** | Can you export your data and configuration, and what happens to your data at contract end? |

Record the answers against the inventory entry, and re-check them at renewal or when the vendor announces significant changes.`;

const S_MONITOR = `Approval is the start of governance, not the end. Monitoring and documentation keep systems within the limits they were approved for.

### What to monitor

| Measure | Why it matters | Typical source |
|---|---|---|
| Output quality or accuracy | Detects degradation after model, prompt or data changes | Sampled reviews; evaluation set re-runs |
| Override and escalation rates | Rising overrides suggest quality problems or misuse | Review logs |
| Fairness indicators (where relevant) | Detects emerging differences between groups | Periodic outcome analysis |
| Security events | Detects injection attempts, unusual access or data exposure | Application and security logs |
| Incidents and complaints | Shows real-world harm or dissatisfaction | Incident register; complaints process |
| Usage and cost | Shows adoption and whether running costs remain justified | Platform and billing data |

### Review cadence by tier (a starting point)

| Tier | Routine review | Additional triggers |
|---|---|---|
| Tier 1 | Annually, as part of the approved tools review | Vendor terms change |
| Tier 2 | At least every six months | Model or prompt change; new data source; incident |
| Tier 3 | At least quarterly | Any change; any incident; complaint about an outcome |

### The documentation set
Keep a proportionate set of records for each Tier 2 and Tier 3 system: the inventory entry, risk assessment and decision, DPIA or screening record, vendor assessment, oversight design, test and evaluation results, change log (model, prompts, data sources), incident records and review outcomes. Good records make it possible to explain a decision, respond to a complaint or regulator and improve the system.

### Incident handling
Define what counts as an AI incident (for example harmful or discriminatory output, data exposure, an unauthorised action, or significant degradation), how staff report it, who triages it, and how lessons feed back into controls. Personal data breaches must also follow your existing breach process, including assessment of whether the ICO must be notified.`;

const S_ROADMAP = `Introduce the framework in phases, so it delivers value early and grows with your AI use. Each phase ends with a tangible output. Duration depends on your size and current maturity, so set dates internally rather than assuming a standard timetable.

| Phase | Key activities | Outputs |
|---|---|---|
| **1. Foundations** | Appoint the sponsor and governance lead; agree principles and risk appetite; publish an interim usage policy and approved tools list | Named roles; principles; interim policy |
| **2. Visibility** | Discover current AI use, including AI features in existing software; create the inventory; classify systems into tiers | AI inventory with owners and tiers |
| **3. Controls** | Introduce the risk assessment and DPIA screening process; define oversight levels; add AI questions to procurement | Assessment templates; vendor questionnaire; oversight design per system |
| **4. Operate** | Assess existing Tier 2 and Tier 3 systems; train staff and reviewers; set up monitoring and incident reporting | Completed assessments; training records; monitoring in place |
| **5. Improve** | Run scheduled reviews; analyse incidents and overrides; refresh the policy; consider alignment with ISO/IEC 42001 or NIST AI RMF if appropriate | Review reports; updated framework |

Two practical tips. First, start with the inventory: discovering what is already in use usually changes priorities. Second, apply the full process to one important system early, so the templates are tested on a real case before being rolled out.`;

const S_CHECKLIST = `Use this checklist to assess your current position. These are recommended governance checks, not a list of universal legal requirements.

**Leadership and roles**
- [ ] An executive sponsor and an AI governance lead have been named.
- [ ] Risk appetite for AI has been discussed and written down.
- [ ] Every AI system has a business owner and a technical owner.

**Visibility**
- [ ] An AI inventory exists and includes AI features inside purchased software.
- [ ] Each system has a risk tier and a next review date.

**Policy and people**
- [ ] An employee AI usage policy with an approved tools list has been published.
- [ ] Staff and reviewers have been trained on the policy and on AI limitations.

**Assessment and controls**
- [ ] Tier 2 and Tier 3 systems have documented risk assessments.
- [ ] DPIA screening has been recorded for systems processing personal data.
- [ ] Oversight levels and approval responsibilities are defined per system.
- [ ] AI-specific security risks, such as prompt injection, have been assessed.
- [ ] AI suppliers have been assessed for data use, retention, location and security.

**Operation and improvement**
- [ ] Quality, overrides, incidents and costs are monitored for live systems.
- [ ] An AI incident reporting route exists and staff know how to use it.
- [ ] The framework and policy have a scheduled review date.

If several items are unticked, start with roles, the inventory and the usage policy: they make the rest possible.`;

const S_SCENARIO = `A UK insurance broker with around 200 staff discovers, during its first inventory exercise, three significant AI uses:

| System | Discovery | Tier and reasoning | Governance applied |
|---|---|---|---|
| General AI assistant used by staff | Several teams using personal accounts | Tier 1 once moved to approved organisation accounts; client data prohibited | Approved enterprise accounts; usage policy; training |
| Claims email triage in the CRM | Vendor AI feature switched on by the CRM administrator | Tier 2: personal data, outputs reviewed by handlers | DPIA screening recorded; vendor questions answered; weekly sampling; misroute tracking |
| Pilot model suggesting renewal pricing adjustments | Built by an analyst on historical data | Tier 3: significant financial effect on customers; potential fairness issues | Paused pending full risk assessment and DPIA; fairness testing; human in the loop for every adjustment; senior approval required |

Within the framework, the broker's executive sponsor approves the tiers, the data protection lead completes the DPIA for the pricing model, and the governance lead adds AI questions to procurement so future vendor AI features are reviewed before being switched on. The pricing pilot is not banned; it is moved onto a controlled path where it can be tested, explained and approved before affecting customers.

The point of the scenario is proportionality: three AI uses, three different levels of governance, decided by the same criteria.`;

const S_SUPPORT = `Many organisations can implement this framework with internal resources, especially if data protection and security functions are already mature. External support tends to help when:

- AI use has spread across departments and the organisation needs an inventory and tiering exercise quickly.
- Leadership wants AI governance planned alongside an AI roadmap, so controls are sequenced with delivery rather than added later.
- High-tier systems, such as AI that influences decisions about customers or employees, are being considered.
- Technical teams need help designing oversight, logging, permission-aware retrieval or security testing into AI systems.
- The organisation is considering alignment with ISO/IEC 42001 or a structured framework such as NIST AI RMF.

ClickMasters' [AI strategy consulting](${STRATEGY}) includes AI governance planning: identifying the controls each prioritised use case needs, such as human review, documentation, monitoring and data protection impact assessments, within a phased roadmap your team can act on. When systems are built, our [AI development services](/services/aiservices/ai-development) put those controls into the software itself: permissions, logging and fallbacks. Legal and regulatory questions should still involve your own legal and data protection advisers; we provide technical and planning support, not legal advice.`;

export const AI_GOVERNANCE_FRAMEWORK_ARTICLE: GuideArticle = {
  crumb: "AI Governance Framework",
  typeLabel: "Implementation guide",
  audience: "business owners, technology leaders, IT managers, compliance teams and decision-makers",
  notes: [],
  title: "AI Governance Framework for UK Businesses: A Practical Implementation Guide",
  intro: INTRO,
  heroImage: true,
  mobileToc: true,
  sections: [
    { id: "what-is-an-ai-governance-framework", toc: "1. What a framework is", title: "1. What an AI governance framework is", md: S_WHAT },
    { id: "why-businesses-need-ai-governance", toc: "2. Why you need one", title: "2. Why businesses need AI governance", md: S_WHY },
    { id: "governance-principles", toc: "3. Six principles", title: "3. Six governance principles and how to apply them", md: S_PRINCIPLES },
    { id: "roles-and-accountability", toc: "4. Roles and accountability", title: "4. Roles, accountability and a responsibility matrix", md: S_ROLES },
    { id: "ai-inventory-and-classification", toc: "5. Inventory and risk tiers", title: "5. AI system inventory and classification", md: S_INVENTORY },
    { id: "ai-risk-assessment", toc: "6. Risk assessment", title: "6. The AI risk assessment process", md: S_RISK },
    { id: "data-protection-and-security", toc: "7. Data protection and security", title: "7. Data protection and information security", md: S_LEGAL },
    { id: "human-review-and-approval", toc: "8. Human review and approval", title: "8. Human review and approval responsibilities", md: S_OVERSIGHT },
    { id: "ai-usage-policy", toc: "9. Employee usage policy", title: "9. AI usage policy for employees", md: S_POLICY },
    { id: "vendor-assessment", toc: "10. Vendor assessment", title: "10. Vendor and third-party AI assessment", md: S_VENDOR },
    { id: "monitoring-and-documentation", toc: "11. Monitoring and documentation", title: "11. Monitoring, documentation and ongoing improvement", md: S_MONITOR },
    {
      id: "implementation-roadmap",
      toc: "12. Implementation roadmap",
      title: "12. A practical AI governance implementation roadmap",
      md: S_ROADMAP,
      image: {
        src: "/assets/guides/ai-governance-framework-roadmap.webp",
        alt: "AI governance implementation roadmap in five phases: foundations, visibility, controls, operate and improve, with the main outputs of each phase",
        caption: "Five phases, each with a tangible output. Durations depend on your size and maturity.",
        credit: "Original diagram by ClickMasters",
      },
    },
    { id: "readiness-checklist", toc: "13. Readiness checklist", title: "13. AI governance readiness checklist", md: S_CHECKLIST },
    { id: "worked-scenario", toc: "14. Worked scenario", title: "14. A hypothetical UK business scenario", md: S_SCENARIO },
    { id: "professional-support", toc: "15. When to get support", title: "15. When professional AI strategy and governance support helps", md: S_SUPPORT },
  ],
  faqs: [
    { q: "What is an AI governance framework?", a: ["It is the documented set of roles, rules, processes and records an organisation uses to manage AI across its lifecycle: deciding which AI to use, who is accountable, how risks are assessed and controlled, and how systems are monitored and reviewed after launch."] },
    { q: "Is an AI governance framework a legal requirement in the UK?", a: ["No UK law requires a framework in a particular format. However, binding obligations such as UK GDPR accountability, security, DPIA and automated decision-making rules apply to many AI uses, along with equality law and sector regulation. A framework is a practical way to meet and evidence them. This is general information, not legal advice."] },
    { q: "How do we decide which risk tier an AI system belongs in?", a: ["Look at the data it uses, who is affected by its outputs, whether a person reviews outputs before they take effect, and whether it can act in other systems. Systems with significant effects on individuals, special category data or automated actions in core systems usually belong in the highest tier."] },
    { q: "Does every AI system need a DPIA?", a: ["No. A DPIA is legally required where processing of personal data is likely to result in a high risk to individuals' rights and freedoms. Screen each system that processes personal data and record the reasoning. Many AI uses involving personal data will need one, but low-risk uses may not."] },
    { q: "What should an employee AI usage policy include?", a: ["Scope, the approved tools list, permitted and prohibited uses, data handling rules by information type, responsibility for checking outputs, transparency expectations, rules on decisions about people, how to report problems, and when the policy will be reviewed."] },
    { q: "How is AI governance different from AI risk management?", a: ["Risk management identifies, scores and treats the risks of specific systems. Governance is the wider operating model that sets roles, decision rights, policies and oversight within which risk management happens."] },
    { q: "Should we adopt ISO/IEC 42001 or the NIST AI RMF?", a: ["Both are voluntary. ISO/IEC 42001 suits organisations that want a formal, auditable AI management system, especially if they already run ISO/IEC 27001. NIST AI RMF is a flexible reference for structuring risk management. Many organisations start with a proportionate internal framework and align with a standard later."] },
    { q: "How often should an AI governance framework be reviewed?", a: ["Review the overall framework and policy at least annually. Review individual systems according to their tier, for example quarterly for high-risk systems, and whenever a model, prompt, data source or supplier changes, or after an incident."] },
  ],
  relatedServices: [
    { label: "AI strategy consulting", href: STRATEGY, text: "AI governance planning alongside use-case scoring and a phased AI roadmap." },
    { label: "AI development services", href: "/services/aiservices/ai-development", text: "AI systems built with permissions, logging, human review and monitoring." },
  ],
  related: [
    { label: "Read next", links: [{ label: "AI governance for UK businesses (article)", href: BLOG }, { label: "How to prepare your business for AI adoption", href: "/resources/guides/how-to-prepare-for-ai-adoption" }] },
    { label: "Templates", links: [{ label: "AI project evaluation checklist (with risk register)", href: "/resources/templates/ai-project-evaluation-checklist" }, { label: "AI agent specification template", href: "/resources/templates/ai-agent-specification-template" }] },
  ],
  references: `**References:** [ICO: Guidance on AI and data protection](${ICO_AI}) · [ICO: Data protection impact assessments](${ICO_DPIA}) · [UK GDPR](${UK_GDPR}) · [Data Protection Act 2018](${DPA_2018}) · [Data (Use and Access) Act 2025](${DUAA_2025}) · [GOV.UK: AI regulation white paper](${WHITE_PAPER}) · [GOV.UK: AI Cyber Security Code of Practice](${AI_CYBER_CODE}) · [NCSC: Secure AI system development](${NCSC_AI}) · [NIST AI RMF](${NIST_RMF}) · [ISO/IEC 42001](${ISO_42001})`,
  footnotes: [],
  cta: {
    text: "Setting up AI governance? Tell us where AI is used in your organisation today and what you are planning, and we will suggest a proportionate way to put governance in place alongside your AI roadmap",
    href: "/contact",
    link: { anchor: "how our AI strategy consulting works", href: STRATEGY },
  },
};
