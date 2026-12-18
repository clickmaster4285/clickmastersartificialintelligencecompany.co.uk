// Educational sections for /resources/free-tools/ai-project-complexity-estimator (server-rendered).
// The illustrative examples are scored with the estimator's own function, so they cannot drift.
// No prices, timelines or statistics. Internal links checked on 17 Dec 2026 (HTTP 200, "index, follow").
import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHeading, WRAP } from "../../../../Components/ServicePageUI";
import { assessComplexity, type ComplexityInput } from "../../_lib/complexity";

const A = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";
const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";

function Cards({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((x) => (
        <article key={x.title} className="rounded-3xl border border-gray-200 bg-white p-6">
          <h3 className="text-lg font-bold text-[#1a1a1a]">{x.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-700">{x.body}</p>
        </article>
      ))}
    </div>
  );
}

const Bullets = ({ items, border = "border-[#AF00E8]/30" }: { items: [string, ReactNode][]; border?: string }) => (
  <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-gray-700">
    {items.map(([t, d]) => <li key={t} className={`border-l-2 ${border} pl-4`}><strong className="font-semibold text-[#1a1a1a]">{t}.</strong> {d}</li>)}
  </ul>
);

const EXAMPLES: { title: string; summary: string; input: ComplexityInput }[] = [
  {
    title: "Internal policy assistant",
    summary: "Staff ask questions and get answers drawn from internal policies, with an admin area, usage reports and a review step for sensitive answers.",
    input: {
      projectName: "", projectType: "rag", objective: "Answer staff questions from internal policies", targetUsers: "Staff", userRoles: "2",
      features: ["auth", "adminDash", "conversation", "reporting"], ai: ["existingModel", "rag", "humanApproval"], data: ["internalDocs", "largeDocs"],
      integrations: ["comms", "apis"], security: ["standardAuth", "rbac", "audit"],
    },
  },
  {
    title: "Claims-handling agent",
    summary: "An agent reads claim documents, checks policy records in a legacy system and an ERP, and prepares decisions for approval, with sensitive data, audit and compliance review.",
    input: {
      projectName: "", projectType: "agent", objective: "Prepare insurance claim decisions for approval", targetUsers: "Claims handlers", userRoles: "4",
      features: ["auth", "adminDash", "userDash", "documents", "workflows", "reporting", "notifications"], ai: ["existingModel", "agents", "rag", "humanApproval"],
      data: ["internalDocs", "structured", "sensitive"], integrations: ["erp", "legacy"], security: ["standardAuth", "rbac", "audit", "encryption", "compliance"],
    },
  },
];

export default function ComplexityGuide() {
  const examples = EXAMPLES.map((e) => {
    const r = assessComplexity(e.input);
    if (!r.ok) throw new Error(`Complexity guide example "${e.title}" is invalid`);
    return { ...e, r: r.result };
  });

  return (
    <>
      {/* ───────── What is it / factors ───────── */}
      <section aria-labelledby="what-complexity-heading" className="bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="what-complexity-heading" eyebrow="The basics">What Is AI Project Complexity?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Complexity is how much has to be designed, built, connected, tested and governed for a project to work reliably. It is not the same as size: a small project that relies on sensitive data, a legacy system and an AI agent acting on its own can be more complex than a larger application built from familiar parts.
            </p>
            <p className={`mt-4 ${P}`}>
              AI projects carry an extra layer of uncertainty that ordinary software does not. The output of an AI model is probabilistic, so its quality has to be measured on real data rather than assumed, and the results can change as the data or the model changes. That is why complexity is a useful planning signal: it shows where uncertainty and effort are likely to sit before anyone commits to a budget or a date.
            </p>
          </div>
          <div>
            <SectionHeading id="factors-heading" eyebrow="What drives it">Factors That Affect AI Development Complexity</SectionHeading>
            <Bullets items={[
              ["The AI approach", "Calling an existing model is usually far simpler than retrieval over your own documents, which is simpler again than agents that act or models you train yourself."],
              ["Features and users", "Each feature needs design, building and testing, and every extra user role adds permissions to define and check."],
              ["Data", "How much data there is, where it lives, how clean and current it is, and how sensitive it is."],
              ["Integrations", "Each connected system adds work, especially older systems without documented interfaces."],
              ["Security, compliance and hosting", "Audit, access controls, regulatory review, private hosting and availability targets all add design and testing effort."],
              ["Clarity of scope", "Unclear goals or success measures add more uncertainty than any single technical choice."],
            ]} />
          </div>
        </div>
      </section>

      {/* ───────── Illustrative examples ───────── */}
      <section aria-labelledby="examples-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="examples-heading" eyebrow="Illustrative examples only">How Two Example Projects Score</SectionHeading>
            <p className={`mt-4 ${P}`}>
              These made-up projects are scored with the estimator above, using the same rules. They show how the categories add up; they are not typical results or recommendations for any business.
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {examples.map((e) => (
              <article key={e.title} className="rounded-3xl border border-gray-200 bg-white p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">{e.title}</h3>
                  <p className="text-sm font-semibold text-[#7a1fa2]">{e.r.score}/100 · {e.r.level}</p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">{e.summary}</p>
                <ul className="mt-4 space-y-1 text-sm text-gray-700">
                  {e.r.categories.map((c) => (
                    <li key={c.id} className="flex justify-between gap-3 border-b border-gray-100 py-1">
                      <span>{c.title} <span className="text-gray-500">({c.raw} of {c.cap} points)</span></span>
                      <span className="tabular-nums">{c.score} / {c.weight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Data / integrations ───────── */}
      <section aria-labelledby="data-heading" className="bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="data-heading" eyebrow="Data">How Data Requirements Affect AI Projects</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Data usually decides whether an AI project works at all. A model can only answer from documents it can reach, and only predict from history that exists and is reasonably clean. Before design starts, it is worth knowing:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-gray-700 marker:text-[#AF00E8]">
              <li><strong className="font-semibold text-[#1a1a1a]">Where it lives and who owns it.</strong> Shared drives, databases and business systems each need access, and someone to approve it.</li>
              <li><strong className="font-semibold text-[#1a1a1a]">How good it is.</strong> Duplicates, outdated documents and inconsistent records lead directly to poor answers.</li>
              <li><strong className="font-semibold text-[#1a1a1a]">How current it must be.</strong> A nightly refresh is far simpler than real-time updates.</li>
              <li><strong className="font-semibold text-[#1a1a1a]">How sensitive it is.</strong> Personal or regulated data brings UK GDPR obligations, possibly a data protection impact assessment, and limits on where it can be processed.</li>
              <li><strong className="font-semibold text-[#1a1a1a]">Whether it must move.</strong> Migrating data from an old system needs mapping, cleansing and checks.</li>
            </ul>
            <p className={`mt-5 ${P}`}>
              If you are unsure about the state of your data, the <Link href="/resources/free-tools/ai-readiness-assessment" className={A}>free AI readiness assessment</Link> covers data, systems and governance in more depth.
            </p>
          </div>
          <div>
            <SectionHeading id="integrations-heading" eyebrow="Architecture">AI Integrations and Architecture Considerations</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Most business AI is useful only when it is connected to the systems people already use. Each connection raises its own questions: whether there is a documented interface and a test environment, which system is the source of truth for each record, and what happens when a connected system is slow or unavailable.
            </p>
            <Bullets items={[
              ["Existing model or your own", "Using an existing AI model through an API is usually the fastest route; training or fine-tuning your own model is justified only when there is a clear gain and suitable data."],
              ["Retrieval architecture", "Answering from your own documents needs ingestion, indexing and search, with the same access permissions as the source systems."],
              ["Agents and actions", "Systems that take actions need scoped permissions, limits, approval steps and a full audit trail."],
              ["Hosting", "Hosted AI services, private cloud and on-premise deployment each have different trade-offs for control, cost and operations."],
              ["Evaluation and monitoring", "Every AI component needs a way to measure quality before launch and to monitor it afterwards."],
            ]} />
          </div>
        </div>
      </section>

      {/* ───────── Security / brief ───────── */}
      <section aria-labelledby="security-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0`}>
          <div>
            <SectionHeading id="security-heading" eyebrow="Governance">Security and Governance Planning</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Security and governance are far cheaper to design in than to add later. Decide early:
            </p>
            <Bullets border="border-[#E3A600]/60" items={[
              ["Who can see and do what", "Map user roles and make sure AI answers respect the same permissions as the underlying data."],
              ["What the AI may do on its own", "Agree which outputs and actions need a person to approve them."],
              ["What is recorded", "Decide what to log, such as prompts, sources, outputs and approvals, and how long to keep it."],
              ["Where data is processed", "Check AI providers' data processing terms, locations and retention, especially for personal data."],
              ["Who signs off", "Identify the data protection, security and compliance owners and when they need to review."],
            ]} />
          </div>
          <div>
            <SectionHeading id="brief-heading" eyebrow="Getting ready">How to Prepare an AI Project Brief</SectionHeading>
            <p className={`mt-6 ${P}`}>A short, clear brief makes every conversation with a development partner more productive. It should cover:</p>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-gray-700 marker:font-semibold marker:text-[#7a1fa2]">
              <li>The problem, who has it and how it is handled today.</li>
              <li>The outcome you want and how you will measure success.</li>
              <li>The users and roles, and what each needs to do.</li>
              <li>The features for the first release, and what can wait.</li>
              <li>The data and systems involved, with owners and any known quality issues.</li>
              <li>Security, compliance and hosting constraints.</li>
              <li>Known budget, timing or approval constraints.</li>
            </ol>
            <p className={`mt-5 ${P}`}>
              The report this estimator produces covers several of these points. For a fuller structure, use the <Link href="/resources/templates/ai-project-requirements-template" className={A}>AI project requirements template</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* ───────── After estimating ───────── */}
      <section aria-labelledby="after-heading" className="bg-white py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="after-heading" eyebrow="Next steps">What to Do After Estimating Project Complexity</SectionHeading>
            <p className={`mt-4 ${P}`}>
              The score is a starting point for a conversation, not an answer. Whatever your result, these steps turn it into a plan:
            </p>
          </div>
          <Cards items={[
            { title: "Answer the open questions", body: "Work through the clarification questions in your report with the people who own the process, the data and the systems." },
            { title: "Cut the first release", body: "Ask which features and integrations are essential at launch. Removing even one demanding requirement can change the shape of the project." },
            { title: "Test the riskiest assumption", body: "A focused proof of concept on real data shows whether the AI approach works before you commit to the full build." },
            { title: "Check your readiness", body: <>If the data or processes are not ready, fix that first. The <Link href="/resources/free-tools/ai-readiness-assessment" className={A}>AI readiness assessment</Link> helps you find the gaps.</> },
            { title: "Compare the business case", body: <>For automation projects, estimate the value with the <Link href="/resources/free-tools/ai-automation-roi-calculator" className={A}>AI automation ROI calculator</Link>.</> },
            { title: "Talk to a development partner", body: <>Share your report to get a properly scoped estimate. See our <Link href="/services/ai-services/ai-development" className={A}>AI development</Link>, <Link href="/services/ai-services/custom-ai-development" className={A}>custom AI development</Link> and <Link href="/services/ai-services/ai-automation" className={A}>AI automation</Link> services.</> },
          ]} />
          <p className={`mt-8 max-w-3xl ${P}`}>
            For a deeper look at the decisions involved, read the <Link href="/resources/guides/custom-ai-development-planning-guide" className={A}>custom AI development planning guide</Link>, or browse all our <Link href="/resources/free-tools" className={A}>free tools</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
