// Educational sections for /resources/free-tools/ai-readiness-assessment (server-rendered).
// Area weights and level bands come from ../../_lib/readiness.ts so the text cannot drift from the tool.
// Internal links checked on 17 Dec 2026 (HTTP 200, "index, follow").
import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHeading, WRAP } from "../../../../Components/ServicePageUI";
import { AREAS, READINESS_LEVELS, type AreaId } from "../../_lib/readiness";

const SERIF = { fontFamily: "Garamond, serif" };
const A = "font-medium text-[#7a1fa2] underline decoration-[#AF00E8]/40 underline-offset-4 hover:decoration-[#AF00E8]";
const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";

const AREA_COPY: { id: AreaId; covers: string; why: string; good: string }[] = [
  {
    id: "foundations",
    covers: "How much of your day-to-day work runs through digital systems rather than paper, inboxes and personal spreadsheets.",
    why: "AI works on digital information. Work that happens on paper or in someone's head is out of its reach.",
    good: "Core processes run in shared systems, and you can see how they are performing.",
  },
  {
    id: "data",
    covers: "Whether the data you need is recorded, accurate, consistently organised and accessible to the right people.",
    why: "Most AI either learns from your data or works on it, so its results are only as good as that data, and it tends to repeat the errors in it.",
    good: "Key data has a named owner, is recorded consistently in central systems, is checked regularly and can be reached with controlled access.",
  },
  {
    id: "technology",
    covers: "Your core business software, whether it can share data through APIs or integrations, where it is hosted and how much is already automated.",
    why: "AI usually needs to read from and write to the systems you already use. Systems that cannot share data make it harder to connect, secure and maintain.",
    good: "Established systems with documented APIs, supported hosting with backups, and some automation already in use.",
  },
  {
    id: "people",
    covers: "How well you understand your repetitive work, your team's familiarity with AI, your in-house technical skills and staff attitudes to change.",
    why: "AI changes how people work. Projects stall when nobody owns them, when the process is not understood, or when staff are not brought along.",
    good: "Repetitive tasks are documented and measured, there is an internal owner, and staff are trained and involved in choosing what to try.",
  },
  {
    id: "governance",
    covers: "Whether you have defined goals for AI, and rules for data protection, human oversight and security.",
    why: "Clear goals make results measurable; agreed rules keep personal data protected and make sure a person checks outputs that matter.",
    good: "Specific, measurable goals with an owner; UK GDPR considered before personal data is used; defined human review; AI covered by your policies.",
  },
];

const IMPROVE: { title: string; body: ReactNode }[] = [
  { title: "Start with one process, not the whole business", body: "Choose a process that happens often, follows clear rules and takes noticeable time, such as handling routine enquiries or keying in documents. Map it step by step with the people who do it." },
  { title: "Fix the data behind that process", body: "Give the data an owner, agree how it is recorded, check it regularly and keep it in one central system. This is usually the most valuable preparation you can do." },
  { title: "Check what your systems can connect to", body: "List your core systems and ask your suppliers whether they offer an API or built-in integrations. The answer shows where AI can realistically plug in." },
  {
    title: "Agree simple rules before you scale",
    body: <>Decide which AI tools may be used, what data may go into them and who reviews outputs before they are relied on. Our <Link href="/resources/guides/ai-governance-framework-for-businesses" className={A}>practical AI governance framework guide</Link> covers this in more depth.</>,
  },
  { title: "Build skills and confidence", body: "Give your team a practical introduction to AI tools, including where they make mistakes, and name an internal owner for AI work, even if it is part of an existing role." },
  { title: "Measure before and after", body: "Record a baseline, such as time spent, error rates or response times, before you change anything. Then take this assessment again in three to six months to see what has moved." },
];

const AFTER: { level: (typeof READINESS_LEVELS)[number]["name"]; body: ReactNode }[] = [
  {
    level: "Getting Started",
    body: <>Concentrate on groundwork rather than tools: digitise and map one important process, organise the data behind it and agree basic rules for AI use. If you would like help deciding where to begin, our <Link href="/services/ai-services/ai-consulting-strategy" className={A}>AI consultancy service</Link> helps prioritise use cases and plan the foundations, and the <Link href="/resources/guides/how-to-prepare-for-ai-adoption" className={A}>guide to preparing your business for AI adoption</Link> walks through the steps.</>,
  },
  {
    level: "Developing",
    body: <>Run a focused, time-boxed pilot on one process while you close the gaps the assessment highlighted, with a clear measure of success agreed in advance. Many first pilots automate a routine workflow; see our <Link href="/services/ai-services/ai-automation" className={A}>AI automation services</Link>, and estimate what a task is worth automating with the <Link href="/resources/free-tools/ai-automation-roi-calculator" className={A}>AI automation ROI calculator</Link>.</>,
  },
  {
    level: "Ready to Scale",
    body: <>Plan for production: integration with your systems, monitoring, security and ownership, and how successful uses will be extended. Our <Link href="/services/ai-services/ai-development" className={A}>AI development services</Link> cover building and integrating AI into your systems, and <Link href="/services/ai-services/custom-ai-development" className={A}>custom AI development</Link> suits requirements that off-the-shelf tools cannot meet. To outline a project first, try the <Link href="/resources/free-tools/ai-project-complexity-estimator" className={A}>AI project complexity estimator</Link>.</>,
  },
];

export default function ReadinessGuide() {
  const band = (name: string) => {
    const i = READINESS_LEVELS.findIndex((l) => l.name === name);
    const from = READINESS_LEVELS[i].min;
    const to = i === 0 ? 100 : READINESS_LEVELS[i - 1].min - 1;
    return `${from}–${to}`;
  };
  return (
    <>
      {/* ───────── What is AI readiness / why it matters ───────── */}
      <section aria-labelledby="what-is-heading" className="bg-white py-16 lg:py-20">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading id="what-is-heading" eyebrow="The basics">What Is AI Readiness?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              AI readiness describes how prepared a business is to use artificial intelligence in a way that is useful, safe and sustainable. It is less about the AI tools themselves, which are increasingly easy to buy, and more about what they depend on: digital processes, usable data, systems that can share information, people with the skills and confidence to use AI, and clear rules for how it is used.
            </p>
            <p className={`mt-4 ${P}`}>
              Readiness is not pass or fail. Most businesses are ready for some uses of AI and not yet for others. A firm with well-organised customer records may be ready for an assistant that answers routine enquiries, but not for forecasting if its sales history is incomplete. That is why this assessment scores each area separately as well as giving an overall score.
            </p>
          </div>
          <div>
            <SectionHeading id="why-heading" eyebrow="Before you invest">Why AI Readiness Matters for Businesses</SectionHeading>
            <p className={`mt-6 ${P}`}>Checking your readiness before you buy software or commission a project helps you:</p>
            <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-gray-700">
              {[
                ["Choose realistic first projects", "Start where your data and systems can already support AI, rather than where the idea is most exciting."],
                ["Avoid paying for tools you cannot use yet", "An AI tool cannot fix missing, inaccurate or scattered data; it tends to repeat the problems in it."],
                ["Reduce risk", "Thinking about data protection, security and human review early is far easier than adding them after something goes wrong."],
                ["Bring people with you", "Staff who understand why AI is being introduced, and help choose how, are more likely to use it well."],
                ["Plan and budget sensibly", "Knowing your gaps shows what preparation to include in a plan, and in any quote you ask for."],
              ].map(([t, d]) => (
                <li key={t} className="border-l-2 border-[#AF00E8]/30 pl-4"><strong className="font-semibold text-[#1a1a1a]">{t}.</strong> {d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── The five areas ───────── */}
      <section aria-labelledby="areas-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="areas-heading" eyebrow="What the assessment measures">The Five Areas of AI Readiness</SectionHeading>
            <p className={`mt-4 ${P}`}>
              The assessment scores five areas. Data and strategy and governance carry the most weight because problems there are the hardest to fix once an AI tool is in use. The weights are our judgement, explained openly, not an industry standard.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {AREA_COPY.map((a, i) => (
              <article key={a.id} className="flex flex-col rounded-3xl border border-gray-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7a1fa2]">Area {i + 1} · {AREAS[a.id].weight} points</p>
                <h3 className="mt-2 text-xl font-bold text-[#1a1a1a]" style={SERIF}>{AREAS[a.id].title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">{a.covers}</p>
                <dl className="mt-4 space-y-3 border-t border-dashed border-gray-200 pt-4 text-sm leading-relaxed">
                  <div><dt className="font-semibold text-[#1a1a1a]">Why it matters</dt><dd className="mt-0.5 text-gray-700">{a.why}</dd></div>
                  <div><dt className="font-semibold text-[#1a1a1a]">What good looks like</dt><dd className="mt-0.5 text-gray-700">{a.good}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── How to improve ───────── */}
      <section aria-labelledby="improve-heading" className="bg-white py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="improve-heading" eyebrow="Closing the gaps">How to Improve Your AI Readiness</SectionHeading>
            <p className={`mt-4 ${P}`}>Readiness improves fastest when you work on one process at a time. These steps apply whatever your score:</p>
          </div>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {IMPROVE.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-gray-200 bg-[#fcfbfa] p-6">
                <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#AF00E8] text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── After the assessment ───────── */}
      <section aria-labelledby="after-heading" className="border-t border-[#9b1fe0]/10 bg-[#faf9f7] py-16 lg:py-20">
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="after-heading" eyebrow="Next steps">What to Do After Your Assessment</SectionHeading>
            <p className={`mt-4 ${P}`}>
              Share your results with the colleagues who answered alongside you and agree which gap to close first. Then use the guidance for your level. If you would rather talk it through, see our <Link href="/services/ai-services" className={A}>AI services for UK businesses</Link> or <Link href="/contact" className={A}>contact our team</Link>.
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {AFTER.map((x) => (
              <article key={x.level} className="rounded-3xl border border-gray-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-500">Score {band(x.level)}</p>
                <h3 className="mt-2 text-xl font-bold text-[#7a1fa2]" style={SERIF}>{x.level}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-700">{x.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
