// /resources/templates/ai-project-requirements-template
// Dedicated, long-form page for the AI project requirements template (Dec 2026 SEO task, British English).
// A static segment takes precedence over ../[slug], which skips this slug. Word download uses the
// shared DownloadLink; the PDF is a plain download link. Copy lives in ./content.ts.
import Link from "next/link";
import {
  RiArrowRightLine, RiArrowRightUpLine, RiCheckLine, RiCloseLine, RiDownload2Line, RiFileTextLine, RiFileWord2Line,
} from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import { WRAP, SectionHeading, BODY_LINK } from "../../../Components/ServicePageUI";
import { FaqSection, FinalCta, faqPageJsonLd } from "../../../Components/ServicePageSections";
import { absoluteUrl, detailPageMetadata, templateJsonLd } from "../../../lib/site";
import { DownloadLink, TemplateCover } from "../_components/TemplateParts";
import { FILES_BASE, FORMATS, TEMPLATES_BASE, TEMPLATES_UPDATED, findTemplate, templatePath } from "../_data/templates";
import { fileSize } from "../_lib/files";
import {
  AIREQ_SEO, ALSO_IN_FILE, AUDIENCES, CATEGORIES, COVERS, EXAMPLES, FAQS, FILE_PARTS, FR_EXAMPLES, METRICS, MISTAKES,
  NFR_EXAMPLES, PDF_FILE, RELATED, SERVICES, STEPS, TOC, WHY,
} from "./content";

const SLUG = "ai-project-requirements-template";
const t = findTemplate(SLUG);
const PATH = templatePath(t);
const PDF_HREF = `${FILES_BASE}/${PDF_FILE}`;

export const metadata = detailPageMetadata({
  path: PATH, title: AIREQ_SEO.title, description: AIREQ_SEO.description, ogTitle: AIREQ_SEO.ogTitle,
});

const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";
const SECTION = "scroll-mt-24 py-14 lg:py-20";
const ALT = "border-y border-gray-100 bg-[#faf9f7]";
const BTN_PRIMARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#AF00E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9b1fe0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";
const BTN_SECONDARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#AF00E8]/30 bg-white px-6 py-3 text-sm font-semibold text-[#7a1fa2] hover:border-[#AF00E8]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";

function PdfLink({ className, children }) {
  return (
    <a href={PDF_HREF} download type="application/pdf" className={className}>
      <RiDownload2Line aria-hidden="true" className="h-4 w-4" />
      {children}
    </a>
  );
}

function Tick({ children, tone = "text-[#AF00E8]" }) {
  return (
    <li className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
      <RiCheckLine aria-hidden="true" className={`mt-0.5 h-4 w-4 shrink-0 ${tone}`} />
      <span>{children}</span>
    </li>
  );
}

export default function AiProjectRequirementsTemplatePage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const pdfSize = fileSize(PDF_FILE);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: AIREQ_SEO.h1, path: PATH },
  ];

  const base = templateJsonLd({
    path: PATH, name: t.title, description: AIREQ_SEO.description, encodingFormat: format.mime,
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
        name: `${AIREQ_SEO.title} | ClickMasters`,
        description: AIREQ_SEO.description,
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
              {AIREQ_SEO.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              Many AI projects stall not because the model is weak, but because nobody agreed what “good” looks like, whether the
              data was usable or who checks the outputs. This AI project requirements template helps business owners, product
              owners, analysts and development teams document those decisions before development begins, in language both business
              and technical people can review.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
              AI requirements go beyond describing software features: they also cover data, model behaviour and limitations,
              human oversight, evaluation and ongoing monitoring.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download Template (Word)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <PdfLink className={BTN_SECONDARY}>
                Download PDF<span className="sr-only"> version of the AI project requirements template, {pdfSize}</span>
              </PdfLink>
            </div>
            <p className="mt-4 text-xs text-gray-500">
              Word (.docx, {size}, editable) or PDF ({pdfSize}, read and print) · Free, no sign-up · Commercial use allowed (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-[#7a1fa2]">licence</Link>)
            </p>
          </div>

          <figure className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <div className="relative aspect-[16/10]">
              <TemplateCover template={t} sizes="(min-width: 1024px) 380px, 90vw" priority />
            </div>
            <figcaption className="space-y-3 p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#1a1a1a]">
                <RiFileWord2Line aria-hidden="true" className="h-5 w-5 text-[#AF00E8]" />
                What’s in the file
              </p>
              <ul className="grid grid-cols-3 gap-2 text-center">
                {[["19", "sections"], ["4", "parts"], ["1", "worked example"]].map(([n, l]) => (
                  <li key={l} className="rounded-xl bg-[#faf5fd] px-2 py-2">
                    <span className="block text-lg font-bold text-[#7a1fa2]">{n}</span>
                    <span className="text-[11px] text-gray-600">{l}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500">Version 2.0 (UK edition), December 2026. 11 pages. Opens in {format.opensIn.replace(/\.$/, "")}.</p>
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

      {/* ───────────── What are ───────────── */}
      <section id="what-are" aria-labelledby="what-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <SectionHeading id="what-heading" eyebrow="The basics">What Are AI Project Requirements?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              AI project requirements describe what an AI solution is expected to do, the problem it should address, the data it
              needs, the constraints it must operate within and how its performance will be judged. Together they form an AI
              project requirements document, sometimes called an AI project specification.
            </p>
            <p className={`mt-4 ${P}`}>
              What you need to capture depends on the use case, the technology and the level of risk. An internal tool that
              suggests email categories needs lighter requirements than a system that informs decisions about customers.
            </p>
            <p className={`mt-4 ${P}`}>
              Compared with ordinary software requirements, AI development requirements add three things: AI data requirements
              (what data exists, who owns it and whether it is good enough), evaluation (how output quality will be measured) and
              oversight (who checks the outputs). An AI requirements template keeps these in one piece of AI project documentation
              rather than scattered across emails and workshops.
            </p>
          </div>
          <div className="rounded-3xl border border-gray-200 bg-white p-6">
            <h3 className="font-bold text-[#1a1a1a]">AI system requirements usually cover</h3>
            <ul className="mt-4 space-y-2.5">{COVERS.map((c) => <Tick key={c}>{c}</Tick>)}</ul>
          </div>
        </div>
      </section>

      {/* ───────────── Why ───────────── */}
      <section id="why" aria-labelledby="why-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="Artificial intelligence project planning">Why Are Requirements Important in AI Projects?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Clear requirements reduce uncertainty. They cannot guarantee model accuracy or project success, but they make it far
              more likely that problems are found early, when they are cheap to fix. They also help with a more basic question:
              which problems are worth solving with AI at all, which is where{" "}
              <Link href="/services/ai-services/ai-consulting-strategy" className={BODY_LINK}>AI consulting and strategy</Link> work
              usually starts.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w) => (
              <li key={w.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Include ───────────── */}
      <section id="include" aria-labelledby="include-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="include-heading" eyebrow="Requirement categories">What Should an AI Project Requirements Document Include?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The eight categories below are generally recommended for AI projects. Each card shows where the category appears in
              the downloadable template; all eight are covered.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {CATEGORIES.map((c) => (
              <article key={c.title} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="flex items-center gap-3 text-lg font-bold text-[#1a1a1a]">
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#faf5fd] text-sm text-[#7a1fa2] ring-1 ring-[#AF00E8]/25">{c.n}</span>
                  {c.title}
                </h3>
                <ul className="mt-3 flex-1 space-y-2">{c.items.map((i) => <Tick key={i}>{i}</Tick>)}</ul>
                <p className="mt-4 rounded-xl bg-[#faf5fd] px-3 py-2 text-xs text-[#7a1fa2]"><strong>In the template:</strong> {c.inFile}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <h3 className="font-bold text-[#1a1a1a]">Also in the template</h3>
              <ul className="mt-3 space-y-2">{ALSO_IN_FILE.map((a) => <Tick key={a}>{a}</Tick>)}</ul>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <h3 className="font-bold text-[#1a1a1a]">What it does not replace</h3>
              <ul className="mt-3 space-y-2">
                {[
                  "A project scope document for deliverables, exclusions and commercial boundaries",
                  "An architecture document for the technical design",
                  "Legal advice: the governance checklist is a set of prompts, and completing it does not make a system compliant with UK GDPR or other laws",
                ].map((x) => (
                  <li key={x} className="flex gap-2.5 text-sm text-gray-700"><RiCloseLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>
            Requirements feed both of those documents: agreed requirements and exclusions shape the{" "}
            <Link href="/resources/templates/software-project-scope-document-template" className={BODY_LINK}>software project scope document</Link>,
            and validated functional, data and non-functional requirements inform the{" "}
            <Link href="/resources/templates/software-architecture-document-template" className={BODY_LINK}>software architecture document</Link>.
          </p>
        </div>
      </section>

      {/* ───────────── Gather ───────────── */}
      <section id="gather" aria-labelledby="gather-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14`}>
          <div>
            <SectionHeading id="gather-heading" eyebrow="Step by step">How to Gather Requirements for an AI Project</SectionHeading>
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
            <div className="rounded-3xl border border-[#f5c08a] bg-[#fff7ed] p-6">
              <h3 className="text-lg font-bold text-[#1a1a1a]">AI is not always the answer</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                Choose AI because it fits the problem, not because it is available. The template’s section 3 asks why rules,
                process changes or standard software are not enough, and what happens when the AI is wrong.
              </p>
            </div>
            <div className="rounded-3xl bg-[#1a1022] p-6 text-white">
              <p className="text-sm font-semibold">The template follows this order</p>
              <p className="mt-2 text-sm text-gray-300">Business context first, then requirements, then risk, acceptance and approval.</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download Template<span className="sr-only"> (Word, {size})</span>
              </DownloadLink>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── Examples ───────────── */}
      <section id="examples" aria-labelledby="examples-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="examples-heading" eyebrow="Worked examples">AI Project Requirements Examples</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Four short examples showing how requirements differ by use case.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {EXAMPLES.map((e) => (
              <article key={e.label} className="rounded-3xl border border-gray-200 bg-white p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">{e.label}</h3>
                </div>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {[["Business objective", e.objective], ["Users", e.users], ["Inputs and outputs", e.io], ["Data dependencies", e.data], ["Expected behaviour", e.behaviour], ["Evaluation", e.evaluation], ["Human review", e.oversight]].map(([k, v]) => (
                    <div key={k} className="grid gap-1 sm:grid-cols-[140px_1fr]">
                      <dt className="font-semibold text-[#1a1a1a]">{k}</dt>
                      <dd className="text-gray-700">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>
            Integrations deserve the same care: when the AI system reads from or writes to other systems, document each interface,
            for example with an{" "}
            <Link href="/resources/templates/api-documentation-template" className={BODY_LINK}>API documentation template</Link>.
            The template’s Appendix A works through a fuller RAG example.
          </p>
        </div>
      </section>

      {/* ───────────── Functional vs non-functional ───────────── */}
      <section id="functional" aria-labelledby="functional-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="functional-heading" eyebrow="AI functional and non-functional requirements">Functional vs Non-Functional AI Requirements</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Functional requirements describe what the AI system must do. Non-functional requirements describe how it must operate.
              Both should be measurable, with targets set for the actual use case rather than copied from elsewhere.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[["Functional: what it must do", FR_EXAMPLES], ["Non-functional: how it must operate", NFR_EXAMPLES]].map(([title, items]) => (
              <div key={title} className="rounded-3xl border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-bold text-[#1a1a1a]">{title}</h3>
                <ul className="mt-4 space-y-2.5">{items.map((i) => <Tick key={i}>{i}</Tick>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Evaluation ───────────── */}
      <section id="evaluation" aria-labelledby="eval-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="eval-heading" eyebrow="AI acceptance criteria">AI Model Evaluation and Acceptance Criteria</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Traditional software is accepted when it behaves as specified. AI systems also need evidence that their outputs are
              good enough, because a system can run perfectly and still give wrong answers. Evaluation methods must match the use
              case; there is no single accuracy threshold that suits every project.
            </p>
          </div>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 bg-white" tabIndex={0} role="region" aria-label="AI evaluation measures">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <caption className="sr-only">AI evaluation measures</caption>
              <thead>
                <tr className="bg-[#faf5fd] text-[#1a1a1a]">
                  {["Measure", "What it checks", "Typically relevant for"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {METRICS.map((row) => (
                  <tr key={row[0]} className="border-t border-gray-100 align-top">
                    <th scope="row" className="px-4 py-3 font-semibold text-gray-900">{row[0]}</th>
                    <td className="px-4 py-3 text-gray-700">{row[1]}</td>
                    <td className="px-4 py-3 text-gray-700">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>
            Test against representative examples, including rare cases and ones where the system should refuse or escalate, and
            agree who labels the expected answers and who signs off the results. Human review of a sample remains important even
            when automated metrics look good.
          </p>
        </div>
      </section>

      {/* ───────────── Mistakes ───────────── */}
      <section id="mistakes" aria-labelledby="mistakes-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <SectionHeading id="mistakes-heading" eyebrow="Avoid these">Common Mistakes When Defining AI Project Requirements</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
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

      {/* ───────────── Audiences ───────────── */}
      <section aria-labelledby="who-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="who-heading" eyebrow="Audience">Who Should Use an AI Project Requirements Template?</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCES.map((a) => (
              <li key={a.who} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{a.who}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Download CTA ───────────── */}
      <section id="download" aria-labelledby="download-heading" className="scroll-mt-24 px-5 pb-14 sm:px-8 lg:pb-20">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#2a0b3a] via-[#1a0d24] to-[#0d0a12] px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#AF00E8]/40 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <div>
              <h2 id="download-heading" className="text-[30px] font-bold leading-[38px] lg:text-[40px] lg:leading-[48px]" style={{ fontFamily: "Garamond, serif" }}>
                Download the AI Project Requirements Template
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                An 11-page Word document with guidance notes in every section, requirement IDs for traceability, and approval and
                change-log tables. The PDF has the same content for reading and printing.
              </p>
              <dl className="mt-6 space-y-3 text-sm">
                {FILE_PARTS.map((w) => (
                  <div key={w.name} className="flex gap-2.5">
                    <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
                    <div><dt className="inline font-semibold text-white">{w.name}: </dt><dd className="inline text-gray-300">{w.text}</dd></div>
                  </div>
                ))}
              </dl>
            </div>
            <div className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:p-8">
              <p className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiFileWord2Line aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="min-w-0 text-sm"><span className="block break-all font-semibold">{t.file}</span><span className="text-gray-400">{format.label} · {size} · editable</span></span>
              </p>
              <DownloadLink template={t} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download Word Template<span className="sr-only">, {size}</span>
              </DownloadLink>
              <p className="flex items-center gap-3 pt-2">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiFileTextLine aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="min-w-0 text-sm"><span className="block break-all font-semibold">{PDF_FILE}</span><span className="text-gray-400">PDF (.pdf) · {pdfSize} · for reading and printing</span></span>
              </p>
              <PdfLink className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download PDF<span className="sr-only">, {pdfSize}</span>
              </PdfLink>
              <p className="text-xs leading-relaxed text-gray-400">
                Files download directly. Free, no sign-up or email required. Free to use and adapt, including commercially (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-white">licence</Link>).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Related + services ───────────── */}
      <section aria-labelledby="related-heading" className={`${SECTION} border-t border-gray-100`}>
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div>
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
          <div>
            <SectionHeading id="help-heading" eyebrow="From requirements to delivery">Building the AI Solution</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Where a solution needs to be built rather than bought, ClickMasters offers{" "}
              <Link href="/services/ai-services/custom-ai-development" className={BODY_LINK}>custom AI development</Link>, from
              requirements and evaluation through to integration.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.href} className="rounded-2xl border border-gray-200 bg-white p-4">
                  <Link href={s.href} className="inline-flex items-center gap-1.5 font-semibold text-[#1a1a1a] hover:text-[#7a1fa2]">
                    {s.title}<RiArrowRightUpLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection
        title="Frequently Asked Questions"
        intro="Short answers to common questions about AI requirements and this template."
        faqs={FAQS}
      />

      <FinalCta
        title="Planning an AI Project"
        titleAccent="and Want a Second Opinion?"
        body={{ text: "Share your use case and requirements, and our [[link]] team can help you test whether AI is the right fit and what it would take.", link: { anchor: "AI development", href: "/services/ai-services/ai-development" } }}
        primaryCta={{ label: "Discuss Your AI Project", href: "/contact" }}
        secondaryCta={{ label: "More Free Templates", href: TEMPLATES_BASE }}
      />

      <div className="sticky bottom-0 z-30 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="grid grid-cols-2 gap-2">
          <DownloadLink template={t} className={`${BTN_PRIMARY} w-full px-3`}>
            Word<span className="text-white/80"> · {size}</span>
          </DownloadLink>
          <PdfLink className={`${BTN_SECONDARY} w-full px-3`}>
            PDF<span className="text-[#7a1fa2]/70"> · {pdfSize}</span>
          </PdfLink>
        </div>
      </div>
    </>
  );
}
