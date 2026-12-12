/*
 * Copy for /resources/templates/user-persona-template (Dec 2026 SEO task). British English.
 *
 * Accuracy rules:
 *   • Fields named as part of the template must match the real file, version 2.0 (UK edition,
 *     12 Dec 2026): public/resources/templates/files/user-persona-template.docx (+ .pdf, 8 pages).
 *     Part A (1–3), Part B (4–13), Part C (14–16), Appendix A (worked example), Appendix B (checklist).
 *   • Search intent: understanding the people who use a product. Not feature scoring (RICE),
 *     roadmap direction (roadmap) or first-release scope (MVP).
 *   • Examples are hypothetical. No real research, statistics, customers or sensitive traits.
 *   • Links: published pages only (checked 12 Dec 2026).
 */

export const PERSONA_SEO = {
  /** The layout appends " | ClickMasters". */
  title: "User Persona Template | Understand Your Target Users",
  description:
    "Free user persona template (Word and PDF). Document user goals, needs, behaviours and frustrations from real research, with a worked example and checklist.",
  ogTitle: "User Persona Template (Word and PDF): Research-Based Personas",
  h1: "User Persona Template",
};

export const PDF_FILE = "user-persona-template.pdf";

export const TOC = [
  { id: "what-is", label: "What is a persona?" },
  { id: "include", label: "What to include" },
  { id: "create", label: "How to create one" },
  { id: "examples", label: "Examples" },
  { id: "types", label: "Types" },
  { id: "buyer", label: "User vs buyer" },
  { id: "icp", label: "Persona vs ICP" },
  { id: "why", label: "Why it matters" },
  { id: "mistakes", label: "Mistakes" },
  { id: "download", label: "Download" },
  { id: "faq-heading", label: "FAQ" },
];

export const PERSONA_COVERS = [
  { term: "Characteristics", text: "the role, experience and situation that shape how they use the product" },
  { term: "Goals and motivations", text: "the outcomes they are trying to achieve, and why" },
  { term: "Needs and expectations", text: "what they need from a product to reach those goals" },
  { term: "Behaviours and preferences", text: "how they work today, the tools they rely on and how they learn" },
  { term: "Challenges and frustrations", text: "what slows them down or makes them give up" },
  { term: "Context", text: "where, when and on what device they use the product" },
];

/** Recommended element → where it sits in the actual file (sections verified against the .docx). */
export const ELEMENTS: string[][] = [
  ["Persona name or identifier", "Makes the persona easy to refer to", "Yes: section 4, Persona summary"],
  ["User background", "Explains the situation behind their behaviour", "Yes: section 5, Background and context"],
  ["Relevant demographics", "Only where they genuinely affect the design", "Guided: section 5 advises leaving them out unless evidence shows they matter"],
  ["Role or occupation", "Shapes tasks and constraints in B2B products", "Yes: section 4, Role and context"],
  ["Goals and motivations", "The outcomes the product must support", "Yes: section 6, with an evidence column"],
  ["Needs and expectations", "Turns goals into things the product must do", "Yes: section 10, with priority and requirement reference"],
  ["Pain points and frustrations", "Shows where the product can help most", "Yes: section 9, with effect, frequency and evidence"],
  ["Behaviour patterns", "How they actually work, not how we imagine", "Yes: section 8, Behaviours and technology use"],
  ["Technology use and preferences", "Devices, tools and digital confidence", "Yes: section 8, plus devices in section 7"],
  ["Key tasks and scenarios", "What they will use the product for", "Yes: section 7, with frequency and current workaround"],
  ["Product requirements", "Links research to delivery", "Partly: a requirement reference column in section 10"],
  ["Quotes and observations", "Keeps the persona grounded in real voices", "Yes: section 12, with source and date"],
  ["Accessibility and context", "Situations and impairments to design for", "Yes: section 11"],
  ["Research sources", "Shows what each statement is based on", "Yes: section 2, each source with an ID and limitations"],
];

export const NOT_INCLUDED = [
  "Survey questions or an interview script",
  "Automatic analysis or charts (it is a Word document)",
  "A buyer persona or ICP template: section 15 records the buyer only briefly, separately from the user",
  "Your own research data: you add findings from your interviews and analytics",
];

export const STEPS = [
  { title: "Define the purpose", text: "Decide which product or journey the personas cover and which decisions they will inform. This keeps research focused and stops personas collecting irrelevant detail. (Template section 1.)" },
  { title: "Identify the target user groups", text: "List the kinds of people who use or will use the product, and roughly how they differ: role, task, setting or level of experience." },
  { title: "Gather relevant user research", text: "Use what you already have first, such as analytics, support tickets and sales notes, then fill the gaps with interviews or surveys. Record each source with an ID. (Section 2.)" },
  { title: "Review interviews, surveys and behaviour", text: "Read across sources for goals, tasks, workarounds and frustrations. Note what people do, not only what they say." },
  { title: "Identify common needs and patterns", text: "Look for repeated goals and problems. Treat anything mentioned once as a lead, not a finding." },
  { title: "Group users with meaningful similarities", text: "Group by shared goals, tasks or behaviours, not by age or gender. Each group that needs something significantly different may need a persona. (Section 3.)" },
  { title: "Create evidence-based profiles", text: "Write each persona, citing the source behind each statement and listing assumptions separately. Keep it to about two pages. (Sections 4 to 13.)" },
  { title: "Validate with stakeholders and research", text: "Check the personas with people who talk to users, such as support and sales, and test open assumptions in the next round of research." },
  { title: "Review and update", text: "Revisit personas when research, the market or the product changes, record what changed, and retire personas that no longer reflect real users. (Section 16.)" },
];

/** Hypothetical illustrations only. No sensitive traits; characteristics are role- and behaviour-based. */
export const EXAMPLES = [
  {
    label: "SaaS product user",
    name: "The office scheduler",
    context: "Books jobs for a small trades business using a scheduling app; works at a desk with frequent interruptions.",
    goals: "Book every job without clashes; give customers accurate arrival times.",
    needs: "One view of who is where today; clash warnings; automatic customer updates.",
    frustrations: "Hearing about cancellations late; copying details between tools.",
    expects: "Quick to resume after an interruption; works on a phone in an emergency.",
  },
  {
    label: "E-commerce customer",
    name: "The repeat household shopper",
    context: "Reorders the same everyday items online every few weeks, usually on a phone.",
    goals: "Reorder quickly and know exactly when the delivery will arrive.",
    needs: "Saved baskets, clear delivery slots, easy substitutions.",
    frustrations: "Items out of stock at checkout; vague delivery windows.",
    expects: "Reordering in a few taps, and honest stock information before payment.",
  },
  {
    label: "Mobile app user",
    name: "The commuter learner",
    context: "Uses a language-learning app in short sessions while travelling, often with poor signal.",
    goals: "Keep making progress in ten-minute sessions.",
    needs: "Offline lessons, progress that syncs later, sessions that can be paused.",
    frustrations: "Lessons that fail without signal; losing progress.",
    expects: "Works offline and picks up exactly where they left off.",
  },
  {
    label: "Enterprise software user",
    name: "The finance approver",
    context: "Approves supplier invoices in an enterprise finance system alongside a full workload.",
    goals: "Approve the right invoices on time without chasing information.",
    needs: "All supporting documents in one place; clear approval limits; an audit trail.",
    frustrations: "Missing purchase order details; approval requests buried in email.",
    expects: "A single approval queue with everything needed to decide.",
  },
];

export const TYPES: string[][] = [
  ["Goal-oriented", "What users are trying to achieve", "Designing journeys and features around outcomes", "Needs research into real goals, not assumed ones"],
  ["Role-based", "The user's role in an organisation and its responsibilities", "B2B and enterprise products with several roles", "Can miss differences between people in the same role"],
  ["Behaviour-based", "Patterns in how people actually use a product", "Products with usage data to segment", "Analytics show what people do, not why"],
  ["Proto-persona", "The team's current assumptions, written down", "Early discovery, to make assumptions explicit and testable", "Not evidence: must be validated before major decisions"],
  ["Data-informed research persona", "Combined qualitative and quantitative research", "Decisions with significant cost or risk", "Takes time and needs updating as evidence changes"],
];

export const ICP_ROWS: string[][] = [
  ["Describes", "A representative person who uses the product", "The type of organisation most suited to the business"],
  ["Typical content", "Goals, tasks, frustrations, context, needs", "Industry, size, location, budget, technology, buying triggers"],
  ["Used by", "Product, UX, support, content", "Sales, marketing, leadership"],
  ["Answers", "How should the product work for this person?", "Which customers should we pursue?"],
  ["Example", "An office scheduler who books 30 jobs a day and needs to see clashes instantly", "UK trades businesses with 5 to 50 staff that schedule field engineers"],
];

export const WHY = [
  { title: "Product discovery", text: "Focus research questions on the groups that matter most." },
  { title: "User experience design", text: "Design around real tasks and contexts rather than the team's own habits." },
  { title: "Feature requirements", text: "Turn needs into requirements that can be traced back to evidence." },
  { title: "User journey planning", text: "Map journeys from a specific person's starting point and goal." },
  { title: "Product prioritisation", text: "Weigh ideas by how far they meet a primary persona's needs." },
  { title: "Customer onboarding", text: "Decide what each persona must achieve in the first session." },
  { title: "Product messaging", text: "Use the words users use and the benefits they actually care about." },
  { title: "Usability testing", text: "Recruit participants who match the persona and test their key tasks." },
];

export const MISTAKES = [
  { title: "Building personas on assumptions", fix: "Write assumptions down as a proto-persona, then test them before relying on it." },
  { title: "Using irrelevant demographics", fix: "Include only details that change the design, and never assume sensitive traits." },
  { title: "Creating too many personas", fix: "Most products need two to four. Merge groups whose needs do not meaningfully differ." },
  { title: "Treating personas as permanent", fix: "Set a review date and update them as evidence changes." },
  { title: "Ignoring conflicting needs", fix: "Record conflicts between personas and decide which is primary for each decision." },
  { title: "Failing to validate", fix: "Check personas with support and sales, and in the next research round." },
  { title: "Confusing buyers with users", fix: "Keep the buyer's goals separate from the user's, especially in B2B." },
  { title: "No clear purpose", fix: "Name the decisions the personas will inform before starting research." },
];

export const AUDIENCES = [
  { who: "UX designers and user researchers", text: "Summarise research into profiles that design decisions can refer to." },
  { who: "Product managers and product owners", text: "Keep discovery, requirements and priorities focused on real users." },
  { who: "Business analysts", text: "Link user needs to requirements and acceptance criteria." },
  { who: "Software development teams", text: "Understand who they are building for and the context of use." },
  { who: "SaaS founders", text: "Test early assumptions about who the product is for." },
  { who: "Marketing and customer experience teams", text: "Align messaging, onboarding and support with user needs." },
];

export const FILE_PARTS = [
  { name: "Part A. Research foundation", text: "1. Purpose and scope; 2. Research sources (ID, method, sample, date, findings and limitations); 3. User groups." },
  { name: "Part B. Persona profile", text: "4. Summary; 5. Background and context; 6. Goals and motivations; 7. Key tasks and scenarios; 8. Behaviours and technology use; 9. Frustrations and pain points; 10. Needs and expectations; 11. Accessibility and context; 12. Quotes and observations; 13. Assumptions to validate." },
  { name: "Part C. Using and maintaining", text: "14. Product implications; 15. Buyer and other stakeholders; 16. Validation and review log." },
  { name: "Appendices", text: "A. A completed example persona for a scheduling app; B. A persona quality checklist." },
];

export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is a user persona template?", a: ["A structured document for recording a research-based profile of a key user group: who they are in relation to the product, their goals, tasks, frustrations, needs and context, and the evidence behind each point."] },
  { q: "How do you create a user persona?", a: ["Decide what the persona is for, gather research such as interviews, analytics and support data, look for shared goals and behaviours, group similar users, write a profile for each group citing the evidence, then validate and review it over time."] },
  { q: "What information should a user persona include?", a: ["Usually a name or label, role and context, goals, key tasks, behaviours and tools, frustrations, needs, accessibility considerations, quotes and the research sources. Include demographics only where they affect the design."] },
  { q: "What is the difference between a user persona and a buyer persona?", a: ["A user persona describes the person who uses the product day to day. A buyer persona describes who decides to buy it. In B2B software these are often different people with different priorities, such as ease of use versus cost and risk."] },
  { q: "How many user personas should a product have?", a: ["Usually two to four, with one primary persona the design must serve first. More than that is hard for a team to remember and act on; merge groups whose needs do not meaningfully differ."] },
  { q: "Where can user research data for personas come from?", a: ["User interviews, surveys, product analytics, support tickets and chats, usability tests, sales and onboarding calls, and site or app reviews. Combining qualitative and quantitative sources gives a more reliable picture."] },
  { q: "How often should user personas be updated?", a: ["Whenever significant new research arrives or the product, market or user base changes, and otherwise at an agreed interval, for example every six to twelve months."] },
  { q: "How are user personas used in software development?", a: ["To shape requirements and acceptance criteria, guide design and prioritisation, plan onboarding, and define tasks and recruitment criteria for usability testing, so the team builds for real users rather than for itself."] },
];

export const RELATED = [
  { label: "Feature prioritisation RICE template", href: "/resources/templates/feature-prioritisation-rice-template", kind: "Template" },
  { label: "Product roadmap template", href: "/resources/templates/product-roadmap-template", kind: "Template" },
  { label: "MVP development planning template", href: "/resources/templates/mvp-development-planning-template", kind: "Template" },
  { label: "Software project scope document template", href: "/resources/templates/software-project-scope-document-template", kind: "Template" },
  { label: "How to build a SaaS MVP", href: "/resources/guides/how-to-build-a-saas-mvp", kind: "Guide" },
];

export const SERVICES = [
  { title: "Custom software development", href: "/services/software-development/custom-software-development" },
  { title: "MVP and SaaS development", href: "/services/software-development/mvp-saas-development" },
  { title: "Web application development", href: "/services/software-development/web-application-development" },
  { title: "Mobile app development", href: "/services/software-development/mobile-app-development" },
];
