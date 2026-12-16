// /resources/templates/ai-project-evaluation-checklist
// Dedicated, long-form page for the AI project evaluation checklist (Dec 2026 SEO task, British English).
// A static segment takes precedence over ../[slug], which skips this slug. Download uses the
// shared DownloadLink (Excel only). Copy lives in ./content.ts.
import Link from "next/link";
import {
  RiArrowRightLine, RiArrowRightUpLine, RiCheckLine, RiCloseLine, RiTable2,
} from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import { WRAP, SectionHeading, BODY_LINK } from "../../../Components/ServicePageUI";
import { FaqSection, FinalCta, faqPageJsonLd } from "../../../Components/ServicePageSections";
import { absoluteUrl, detailPageMetadata, templateJsonLd } from "../../../lib/site";
import { DownloadLink, TemplateCover } from "../_components/TemplateParts";
import { FORMATS, TEMPLATES_BASE, TEMPLATES_UPDATED, findTemplate, templatePath } from "../_data/templates";
import { fileSize } from "../_lib/files";
import {
  AREAS, DISTINCTIONS, EVAL_SEO, EXAMPLE, FAQS, FILE_SHEETS, INTRO_QUESTIONS, MISTAKES, OUTCOMES, RELATED, STEPS, SUPPORT, TOC,
} from "./content";

const SLUG = "ai-project-evaluation-checklist";
const t = findTemplate(SLUG);
const PATH = templatePath(t);

export const metadata = detailPageMetadata({
  path: PATH, title: EVAL_SEO.title, description: EVAL_SEO.description, ogTitle: EVAL_SEO.ogTitle,
});

const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";
const SECTION = "scroll-mt-24 py-14 lg:py-20";
const ALT = "border-y border-gray-100 bg-[#faf9f7]";
const BTN_PRIMARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#AF00E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9b1fe0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";
const TONES = {
  green: "border-[#0F9F94]/30 bg-[#ecfdf5]",
  amber: "border-[#f5c08a] bg-[#fff7ed]",
  red: "border-[#fca5a5] bg-[#fef2f2]",
};
const DOT = { green: "bg-[#0F9F94]", amber: "bg-[#d97706]", red: "bg-[#dc2626]" };

function Tick({ children }) {
  return (
    <li className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
      <span>{children}</span>
    </li>
  );
}

export default function AiProjectEvaluationChecklistPage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: EVAL_SEO.h1, path: PATH },
  ];

  const base = templateJsonLd({
    path: PATH, name: t.title, description: EVAL_SEO.description, encodingFormat: format.mime,
    license: `${TEMPLATES_BASE}#licence`, dateModified: TEMPLATES_UPDATED, crumbs,
  });
  const url = absoluteUrl(PATH);
  const jsonLd = {
    ...base,
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${EVAL_SEO.title} | ClickMasters`,
        description: EVAL_SEO.description,
        inLanguage: "en-GB",
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#document` },
        dateModified: TEMPLATES_UPDATED,
      },
      ...base["@graph"],
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={faqPageJsonLd(FAQS)} />

      {/* ───────────── Hero + download ───────────── */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-[#9b1fe0]/15 bg-[#faf9f7]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#AF00E8]/10 blur-3xl" />
        <div className={`${WRAP} relative grid gap-10 py-12 lg:grid-cols-[1fr_380px] lg:items-center lg:gap-14 lg:py-16`}>
          <div className="max-w-3xl">
            <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.path }))} schema={false} />
            <Link href={`${TEMPLATES_BASE}#${t.category}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20 hover:ring-[#AF00E8]/50">
              AI &amp; Automation Templates
            </Link>
            <h1 id="hero-heading" className="mt-5 text-[34px] font-bold leading-[40px] text-[#1a1a1a] sm:text-[46px] sm:leading-[52px]" style={{ fontFamily: "Garamond, serif" }}>
              {EVAL_SEO.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              Before committing significant time, budget and people to an AI initiative, it pays to check that it stands up. This
              AI project evaluation checklist helps UK business and technology leaders test an idea against six questions, record
              the evidence and agree a clear next step: proceed, proceed with conditions, or reassess.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">{INTRO_QUESTIONS.map((q) => <Tick key={q}>{q}</Tick>)}</ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download Checklist (Excel)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <a href="#evaluate" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#AF00E8]/30 bg-white px-6 py-3 text-sm font-semibold text-[#7a1fa2] hover:border-[#AF00E8]/60">
                See what it covers
              </a>
            </div>
            <p className="mt-4 text-xs text-gray-500">
              Excel (.xlsx, {size}) · Free, no sign-up · Commercial use allowed (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-[#7a1fa2]">licence</Link>)
            </p>
          </div>

          <figure className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <div className="relative aspect-[16/10]">
              <TemplateCover template={t} sizes="(min-width: 1024px) 380px, 90vw" priority />
            </div>
            <figcaption className="space-y-3 p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#1a1a1a]">
                <RiTable2 aria-hidden="true" className="h-5 w-5 text-[#AF00E8]" />
                What’s in the workbook
              </p>
              <ul className="grid grid-cols-3 gap-2 text-center">
                {[["41", "questions"], ["8", "areas"], ["7", "sheets"]].map(([n, l]) => (
                  <li key={l} className="rounded-xl bg-[#faf5fd] px-2 py-2">
                    <span className="block text-lg font-bold text-[#7a1fa2]">{n}</span>
                    <span className="text-[11px] text-gray-600">{l}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500">Version 2.0 (UK edition), December 2026. Opens in {format.opensIn.replace(/\.$/, "")}.</p>
            </figcaption>
          </figure>
        </div>

        <nav aria-label="On this page" className="relative border-t border-[#9b1fe0]/10 bg-white/70">
          <ul className={`${WRAP} flex gap-2 overflow-x-auto py-3 text-sm`}>
            {TOC.map((s) => (
              <li key={s.id} className="shrink-0">
                <a href={`#${s.id}`} className="inline-flex min-h-9 items-center rounded-full px-3 font-medium text-gray-700 hover:bg-[#faf5fd] hover:text-[#7a1fa2]">{s.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* ───────────── What is ───────────── */}
      <section id="what-is" aria-labelledby="what-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="what-heading" eyebrow="The basics">What Is an AI Project Evaluation Checklist?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              An AI project evaluation checklist is a structured AI project assessment checklist: a set of questions that a business
              owner, technical lead and data owner answer together, with evidence, before an AI initiative is approved. It turns a
              general sense that “AI could help here” into an AI project decision framework that others can review and challenge.
            </p>
            <p className={`mt-4 ${P}`}>
              It sits early in the life of a project and answers a different question from the activities around it:
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DISTINCTIONS.map((d) => (
              <li key={d.title} className={`rounded-2xl border p-5 ${d.current ? "border-[#AF00E8]/40 bg-[#faf5fd]" : "border-gray-200 bg-white"}`}>
                <h3 className="font-bold text-[#1a1a1a]">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{d.text}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 max-w-3xl ${P}`}>
            For an organisation-wide view, try the free{" "}
            <Link href="/resources/free-tools/ai-readiness-assessment" className={BODY_LINK}>AI readiness assessment</Link>. Once a
            project is approved, capture what it must deliver in the{" "}
            <Link href="/resources/templates/ai-project-requirements-template" className={BODY_LINK}>AI project requirements template</Link>.
          </p>
        </div>
      </section>

      {/* ───────────── Evaluate ───────────── */}
      <section id="evaluate" aria-labelledby="evaluate-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="evaluate-heading" eyebrow="AI project evaluation framework">What Should You Evaluate Before Starting an AI Project?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The checklist groups its questions into eight areas, which together form a practical AI project feasibility
              assessment and AI project risk assessment. Each card shows example topics; the number of questions is what the
              Assessment sheet actually contains.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {AREAS.map((a) => (
              <article key={a.title} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="flex items-start gap-3 font-bold text-[#1a1a1a]">
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#faf5fd] text-sm text-[#7a1fa2] ring-1 ring-[#AF00E8]/25">{a.n}</span>
                  <span className="pt-1">{a.title}</span>
                </h3>
                <ul className="mt-3 flex-1 space-y-2">{a.items.map((i) => <Tick key={i}>{i}</Tick>)}</ul>
                <p className="mt-4 rounded-xl bg-[#faf5fd] px-3 py-2 text-xs text-[#7a1fa2]"><strong>In the file:</strong> {a.count} questions</p>
              </article>
            ))}
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <p className={`rounded-2xl border border-gray-200 bg-white p-5 ${P}`}>
              <strong className="text-[#1a1a1a]">Security, privacy and compliance:</strong> the checklist prompts you to consider a
              data protection impact assessment (DPIA), supplier data terms and sector obligations. It is not legal advice, and
              completing it does not make a project compliant; take specialist advice where needed.
            </p>
            <p className={`rounded-2xl border border-gray-200 bg-white p-5 ${P}`}>
              <strong className="text-[#1a1a1a]">Business case evaluation:</strong> estimate benefits and costs as assumptions to
              test, not promises. The free <Link href="/resources/free-tools/ai-roi-calculator" className={BODY_LINK}>AI ROI calculator</Link>{" "}
              can help with a first estimate.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── Use ───────────── */}
      <section id="use" aria-labelledby="use-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14`}>
          <div>
            <SectionHeading id="use-heading" eyebrow="Step by step">How to Use the AI Project Evaluation Checklist</SectionHeading>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4">
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#faf5fd] text-sm font-bold text-[#7a1fa2] ring-1 ring-[#AF00E8]/25">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-[#1a1a1a]">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-700">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="space-y-5 self-start lg:sticky lg:top-24">
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-[#1a1a1a]">What the workbook calculates</h3>
              <ul className="mt-4 space-y-2.5">
                <Tick>Yes, Partly, No and Not assessed counts for each area</Tick>
                <Tick>Critical questions answered Partly or No</Tick>
                <Tick>Risk ratings from likelihood × impact, and open high risks</Tick>
                <Tick>An indicator that flags critical gaps</Tick>
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-gray-500">There is no overall score or pass mark. The decision is recorded by the people accountable.</p>
            </div>
            <div className="rounded-3xl bg-[#1a1022] p-6 text-white">
              <p className="text-sm font-semibold">Complete it together</p>
              <p className="mt-2 text-sm text-gray-300">Plan a working session with the business owner, technical lead and data owner.</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download Checklist<span className="sr-only"> (Excel, {size})</span>
              </DownloadLink>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── Interpret ───────────── */}
      <section id="interpret" aria-labelledby="interpret-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="interpret-heading" eyebrow="Making the decision">How to Interpret Your AI Project Assessment</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The Summary sheet shows where the gaps are, but the decision is a judgement. Use these three outcomes as general
              guidance; the same wording appears in the workbook’s decision record.
            </p>
          </div>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {OUTCOMES.map((o) => (
              <li key={o.title} className={`rounded-3xl border p-6 ${TONES[o.tone]}`}>
                <h3 className="flex items-center gap-2.5 text-lg font-bold text-[#1a1a1a]">
                  <span aria-hidden="true" className={`h-3 w-3 rounded-full ${DOT[o.tone]}`} />{o.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">{o.text}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 max-w-3xl ${P}`}>
            A good evaluation leads to an AI implementation assessment later on: before a pilot or launch, the workbook’s Launch
            readiness, Test set and Results sheets help check that the built system meets the bar you set here.
          </p>
        </div>
      </section>

      {/* ───────────── Example ───────────── */}
      <section id="example" aria-labelledby="example-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="example-heading" eyebrow="Worked example">Example: Evaluating a Tenant Enquiry Assistant</SectionHeading>
            <p className={`mt-6 ${P}`}>{EXAMPLE.intro}</p>
          </div>
          <ul className="mt-6 space-y-3 sm:hidden">
            {EXAMPLE.findings.map((f) => (
              <li key={f.area} className="rounded-2xl border border-gray-200 bg-white p-4 text-sm">
                <p className="flex items-center justify-between gap-3"><strong className="text-[#1a1a1a]">{f.area}</strong><span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-700">{f.status}</span></p>
                <p className="mt-1.5 leading-relaxed text-gray-700">{f.note}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 hidden overflow-x-auto rounded-2xl border border-gray-200 bg-white sm:block" tabIndex={0} role="region" aria-label="Evaluation findings">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">Evaluation findings for a lettings agency</caption>
              <thead>
                <tr className="bg-[#faf5fd] text-[#1a1a1a]">
                  {["Area", "Status", "Finding"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {EXAMPLE.findings.map((f) => (
                  <tr key={f.area} className="border-t border-gray-100 align-top">
                    <th scope="row" className="px-4 py-3 font-semibold text-gray-900">{f.area}</th>
                    <td className="whitespace-nowrap px-4 py-3 text-gray-700">{f.status}</td>
                    <td className="px-4 py-3 text-gray-700">{f.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl rounded-2xl border border-[#f5c08a] bg-[#fff7ed] p-5 text-sm leading-relaxed text-gray-800">
            <strong>Decision:</strong> {EXAMPLE.decision}
          </p>
        </div>
      </section>

      {/* ───────────── Mistakes ───────────── */}
      <section id="mistakes" aria-labelledby="mistakes-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <SectionHeading id="mistakes-heading" eyebrow="Avoid these">Common Mistakes When Evaluating AI Projects</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MISTAKES.map((m) => (
              <li key={m.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="flex items-start gap-2 font-bold text-[#1a1a1a]">
                  <RiCloseLine aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#c2410c]" />{m.title}
                </h3>
                <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-gray-700">
                  <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9F94]" />{m.fix}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Download CTA ───────────── */}
      <section id="download" aria-labelledby="download-heading" className="scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#2a0b3a] via-[#1a0d24] to-[#0d0a12] px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#AF00E8]/40 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <div>
              <h2 id="download-heading" className="text-[30px] font-bold leading-[38px] lg:text-[40px] lg:leading-[48px]" style={{ fontFamily: "Garamond, serif" }}>
                Download the AI Project Evaluation Checklist
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                One Excel workbook ({format.label}) with seven sheets. Yellow cells are for your answers; purple cells are
                calculated. It opens in {format.opensIn.replace(/\.$/, "")}.
              </p>
              <dl className="mt-6 space-y-3 text-sm">
                {FILE_SHEETS.map((w) => (
                  <div key={w.name} className="flex gap-2.5">
                    <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
                    <div><dt className="inline font-semibold text-white">{w.name}: </dt><dd className="inline text-gray-300">{w.text}</dd></div>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:p-8">
              <p className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiTable2 aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="min-w-0 text-sm"><span className="block break-all font-semibold">{t.file}</span><span className="text-gray-400">{format.label} · {size}</span></span>
              </p>
              <DownloadLink template={t} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download Checklist (Excel)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <p className="mt-4 text-xs leading-relaxed text-gray-400">
                The file downloads directly. Free, no sign-up or email required. Free to use and adapt, including commercially (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-white">licence</Link>).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Support ───────────── */}
      <section id="support" aria-labelledby="support-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="support-heading" eyebrow="Getting help">When Should You Seek Professional AI Development Support?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Many organisations can complete the checklist themselves. Outside help is most useful when the evaluation reveals
              gaps you cannot close internally. After a decision to proceed, the usual sequence is the{" "}
              <Link href="/resources/templates/ai-project-requirements-template" className={BODY_LINK}>AI project requirements</Link>, then
              a <Link href="/resources/templates/software-architecture-document-template" className={BODY_LINK}>software architecture document</Link>,
              then implementation. For an agent or a retrieval-based assistant, the{" "}
              <Link href="/resources/templates/ai-agent-specification-template" className={BODY_LINK}>AI agent specification</Link> and{" "}
              <Link href="/resources/templates/rag-application-architecture-planning-template" className={BODY_LINK}>RAG architecture planning</Link>{" "}
              templates cover the design detail.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SUPPORT.map((s) => (
              <li key={s.title} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{s.text}</p>
                <Link href={s.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7a1fa2] hover:text-[#AF00E8]">
                  Explore {s.anchor}<RiArrowRightUpLine aria-hidden="true" className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Related ───────────── */}
      <section aria-labelledby="related-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} max-w-3xl`}>
          <SectionHeading id="related-heading" eyebrow="Keep going">Related Resources</SectionHeading>
          <ul className="mt-8 divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-white">
            {RELATED.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="group flex items-center justify-between gap-4 px-5 py-4 hover:bg-[#faf9f7]">
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500">{r.kind}</span>
                    <span className="font-semibold text-[#1a1a1a] group-hover:text-[#7a1fa2]">{r.label}</span>
                  </span>
                  <RiArrowRightLine aria-hidden="true" className="h-4 w-4 shrink-0 text-[#AF00E8]" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection
        title="Frequently Asked Questions"
        intro="Short answers to common questions about evaluating AI projects and this checklist."
        faqs={FAQS}
      />

      <FinalCta
        title="Weighing Up an AI Project"
        titleAccent="for Your Business?"
        body={{ text: "Share the problem you want to solve, and our [[link]] team can help you test feasibility, value and risk before you commit.", link: { anchor: "AI consulting", href: "/services/ai-services/ai-consulting-strategy" } }}
        primaryCta={{ label: "Talk Through Your AI Idea", href: "/contact" }}
        secondaryCta={{ label: "More Free Templates", href: TEMPLATES_BASE }}
      />

      <div className="sticky bottom-0 z-30 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <DownloadLink template={t} className={`${BTN_PRIMARY} w-full`}>
          Download Checklist<span className="text-white/80"> · Excel, {size}</span>
        </DownloadLink>
      </div>
    </>
  );
}
