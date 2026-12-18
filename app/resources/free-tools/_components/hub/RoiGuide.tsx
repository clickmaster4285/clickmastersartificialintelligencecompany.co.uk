// Educational sections for /resources/free-tools/ai-automation-roi-calculator (server-rendered).
// The illustrative example is computed with the calculator's own function, so it cannot drift.
// Internal links checked on 17 Dec 2026 (HTTP 200, "index, follow").
import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHeading, WRAP } from "../../../../Components/ServicePageUI";
import { calculateAutomationRoi, fmtGbp, fmtNum, fmtPct } from "../../_lib/hub-logic";

const A = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";
const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";

function Cards({ items, cols = 3 }: { items: { title: string; body: ReactNode }[]; cols?: 2 | 3 }) {
  return (
    <div className={`mt-10 grid gap-5 md:grid-cols-2 ${cols === 3 ? "xl:grid-cols-3" : ""}`}>
      {items.map((x) => (
        <article key={x.title} className="rounded-3xl border border-gray-200 bg-white p-6">
          <h3 className="text-lg font-bold text-[#1a1a1a]">{x.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-700">{x.body}</p>
        </article>
      ))}
    </div>
  );
}

const EXAMPLE = { employees: "5", hoursPerWeek: "10", hourlyCost: "20", weeksPerYear: "52", automationPct: "50", monthlyCost: "100", implementationCost: "5000" };

export default function RoiGuide() {
  const ex = calculateAutomationRoi(EXAMPLE);
  if (!ex.ok) throw new Error("ROI guide example is invalid");
  const r = ex.result;

  return (
    <>
      {/* ───────── What is it / how to calculate ───────── */}
      <section aria-labelledby="what-roi-heading" className="bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading id="what-roi-heading" eyebrow="The basics">What Is AI Automation ROI?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Return on investment (ROI) compares what you gain from something with what it costs. For AI automation, the gain is usually staff time released from a repetitive task, valued at what that time costs you. The costs are what you pay to set the automation up and to keep it running.
            </p>
            <p className={`mt-4 ${P}`}>
              It is worth separating three ideas that are often blurred. <strong className="font-semibold text-[#1a1a1a]">Hours saved</strong> is the time automation could take off a task. <strong className="font-semibold text-[#1a1a1a]">Gross labour value</strong> is what those hours cost you today. <strong className="font-semibold text-[#1a1a1a]">Net saving</strong> is what is left after the automation&apos;s own costs. ROI expresses the net benefit as a percentage of the money invested.
            </p>
            <p className={`mt-4 ${P}`}>
              None of these is cash in the bank on its own. Time saved becomes a financial saving only when it is redeployed to more valuable work, absorbs growth without extra hiring, or reduces overtime or agency spend.
            </p>
          </div>
          <div>
            <SectionHeading id="calc-heading" eyebrow="Step by step">How to Calculate Automation Savings</SectionHeading>
            <ol className="mt-6 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-gray-700 marker:font-semibold marker:text-[#7a1fa2]">
              <li>Measure the time the task takes today: people involved × hours each per week.</li>
              <li>Estimate the share of that time automation could remove, cautiously.</li>
              <li>Convert to a year using the weeks actually worked, then value the hours at their full hourly cost.</li>
              <li>Subtract the running costs of the automation for the net saving.</li>
              <li>Subtract the one-time implementation cost for the first-year net benefit, and divide by that cost for first-year ROI.</li>
            </ol>
            <div className="mt-6 rounded-2xl border border-[#AF00E8]/20 bg-[#faf5fd] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7a1fa2]">Illustrative example only</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                Five people each spend 10 hours a week on a task costing £20 an hour, over 52 working weeks. If automation removed half that time, at £100 a month to run and £5,000 to implement:
              </p>
              <ul className="mt-3 space-y-1 text-sm text-gray-700">
                <li>Hours saved: {fmtNum(r.weeklyHoursSaved)} a week, {fmtNum(r.annualHoursSaved)} a year</li>
                <li>Gross labour value: {fmtGbp(r.annualGross)} a year ({fmtGbp(r.monthlyGross)} a month)</li>
                <li>Net saving after running costs: {fmtGbp(r.annualNet)} a year</li>
                <li>First-year net benefit: {fmtGbp(r.firstYearNet)}; first-year ROI: {fmtPct(r.firstYearRoiPct)}</li>
              </ul>
              <p className="mt-3 text-xs text-gray-600">These figures are made up to show the method. They are not typical results or a prediction for any business.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Suitable processes ───────── */}
      <section aria-labelledby="suitable-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="suitable-heading" eyebrow="Choosing what to automate">Which Business Processes Are Suitable for Automation?</SectionHeading>
            <p className={`mt-4 ${P}`}>
              The best candidates share a few traits: they happen often, follow recognisable patterns, rely on information that is already digital, and have a clear definition of a correct result. Tasks that need judgement on every case, depend on relationships, or happen rarely are usually poorer candidates, though AI can still help people do them faster.
            </p>
          </div>
          <Cards items={[
            { title: "Document and data handling", body: "Extracting details from invoices, forms, delivery notes or contracts and entering them into your systems, with a person checking anything the system is unsure about." },
            { title: "Routine enquiries", body: "Answering common customer or staff questions, sorting incoming emails and routing requests to the right team, with a clear hand-off to people for anything unusual." },
            { title: "Reporting and summaries", body: "Pulling figures together for regular reports, and summarising long documents, calls or meetings for someone to review." },
            { title: "Scheduling and coordination", body: "Booking appointments, sending reminders and updating records when something changes, where the rules are clear." },
            { title: "Checks and flags", body: "Spotting likely errors, duplicates or unusual cases for a person to investigate, rather than making the final decision." },
            { title: "Less suitable, for now", body: "Work with no consistent pattern, poor or paper-only data, or decisions with significant consequences that need human judgement every time." },
          ]} />
          <p className={`mt-8 max-w-3xl ${P}`}>
            For more examples, read about <Link href="/resources/blog/ai-workflow-automation-uk-businesses" className={A}>seven business processes UK firms automate</Link>. If you are not sure your data and systems are ready, take the <Link href="/resources/free-tools/ai-readiness-assessment" className={A}>free AI readiness assessment</Link> first.
          </p>
        </div>
      </section>

      {/* ───────── Costs ───────── */}
      <section aria-labelledby="costs-heading" className="bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading id="costs-heading" eyebrow="What drives the price">Factors That Affect Automation Costs</SectionHeading>
            <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-gray-700">
              {[
                ["Workflow complexity", "More steps, more exceptions and more decision points mean more design, building and testing."],
                ["Data quality and format", "Clean, structured digital data is cheaper to work with than scanned documents, free text or inconsistent records."],
                ["Integrations", "Connecting to systems with modern APIs is simpler than working with legacy software or manual exports."],
                ["Accuracy and risk", "The more an error would matter, the more checking, human review and testing you need."],
                ["Off-the-shelf or custom", "Configuring an existing product is usually quicker; a custom solution suits needs that products cannot meet."],
                ["Volume and usage", "Many AI services charge by usage, so running costs rise with the number of documents, messages or requests."],
              ].map(([t, d]) => <li key={t} className="border-l-2 border-[#AF00E8]/30 pl-4"><strong className="font-semibold text-[#1a1a1a]">{t}.</strong> {d}</li>)}
            </ul>
          </div>
          <div>
            <SectionHeading id="hidden-heading" eyebrow="Easy to overlook">Hidden Costs to Consider Before Automating</SectionHeading>
            <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-gray-700">
              {[
                ["Staff time during the project", "People who know the process will spend time explaining it, testing and giving feedback."],
                ["Data preparation", "Cleaning and organising data is often needed before automation works reliably."],
                ["Review of automated work", "Checking outputs, especially early on, uses some of the time you expected to save."],
                ["Training and change", "Teams need to learn the new way of working, and processes and documentation need updating."],
                ["Maintenance", "Software updates, changes in connected systems and model changes all need someone to keep the automation working."],
                ["Security and compliance", "Data protection checks, access controls and supplier reviews take time, particularly with personal data."],
              ].map(([t, d]) => <li key={t} className="border-l-2 border-[#E3A600]/60 pl-4"><strong className="font-semibold text-[#1a1a1a]">{t}.</strong> {d}</li>)}
            </ul>
            <p className={`mt-5 ${P}`}>
              The calculator includes the costs you enter, but not the time spent reviewing automated work. Reduce the automation percentage to allow for it.
            </p>
          </div>
        </div>
      </section>

      {/* ───────── Measuring + when to invest ───────── */}
      <section aria-labelledby="measure-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading id="measure-heading" eyebrow="After launch">How to Measure Automation Performance</SectionHeading>
            <p className={`mt-6 ${P}`}>Record a baseline before anything changes, then compare the same measures afterwards:</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-gray-700 marker:text-[#AF00E8]">
              <li><strong className="font-semibold text-[#1a1a1a]">Time per item</strong> and total hours spent on the task each week.</li>
              <li><strong className="font-semibold text-[#1a1a1a]">Share handled automatically</strong>, and how many items still need a person.</li>
              <li><strong className="font-semibold text-[#1a1a1a]">Error and correction rates</strong>, compared with the manual process.</li>
              <li><strong className="font-semibold text-[#1a1a1a]">Turnaround and response times</strong> for customers or colleagues.</li>
              <li><strong className="font-semibold text-[#1a1a1a]">Actual running costs</strong>, including usage-based charges.</li>
              <li><strong className="font-semibold text-[#1a1a1a]">Where the freed time went</strong>: the step that turns hours into value.</li>
            </ul>
            <p className={`mt-4 ${P}`}>
              Re-run this calculator with your measured figures after a few months to compare the estimate with reality. The <Link href="/resources/guides/ai-automation-implementation-guide-uk-businesses" className={A}>AI automation implementation guide</Link> covers measurement and rollout in more depth.
            </p>
          </div>
          <div>
            <SectionHeading id="invest-heading" eyebrow="Making the decision">When Should a Business Invest in AI Automation?</SectionHeading>
            <p className={`mt-6 ${P}`}>The case is usually strongest when most of these are true:</p>
            <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-gray-700">
              {[
                "The task is frequent and takes a meaningful amount of staff time.",
                "The estimate still looks worthwhile with a cautious automation percentage.",
                "The data the task depends on is digital and reasonably reliable.",
                "You have a clear plan for using the time that is freed up.",
                "Someone will own the automation and check its results.",
                "You can start with a small, measurable pilot before committing further.",
              ].map((x) => <li key={x} className="border-l-2 border-[#14b8a6]/50 pl-4">{x}</li>)}
            </ul>
            <p className={`mt-5 ${P}`}>
              If the numbers only work with optimistic assumptions, or the process itself is unclear, fix the process first. When you are ready to go further, see our <Link href="/services/ai-services/ai-automation" className={A}>AI automation services</Link>, the wider range of <Link href="/services/ai-services" className={A}>AI services for UK businesses</Link>, or our <Link href="/services/ai-services/ai-development" className={A}>AI development services</Link> for automation that needs bespoke AI.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

