// /resources/templates/rag-application-architecture-planning-template
// Dedicated, long-form page for the RAG architecture planning template (Dec 2026 SEO task, British English).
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
  AUDIENCES, CATEGORIES, EXAMPLE_CONCERNS, EXAMPLE_FLOW, FACTORS, FAQS, FILE_PARTS, MISTAKES, PDF_FILE, PIPELINE, RAG_SEO,
  RELATED, SECTIONS, SERVICES, STEPS, TOC, WHY,
} from "./content";

const SLUG = "rag-application-architecture-planning-template";
const t = findTemplate(SLUG);
const PATH = templatePath(t);
const PDF_HREF = `${FILES_BASE}/${PDF_FILE}`;

export const metadata = detailPageMetadata({
  path: PATH, title: RAG_SEO.title, description: RAG_SEO.description, ogTitle: RAG_SEO.ogTitle,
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

function Tick({ children }) {
  return (
    <li className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
      <span>{children}</span>
    </li>
  );
}

/** Vertical numbered flow used for the pipeline and the example architecture. */
function Flow({ items, start = 1, label }) {
  return (
    <ol aria-label={label} className="space-y-0">
      {items.map((s, i) => (
        <li key={s.title} className="relative flex gap-4 pb-5 last:pb-0">
          {i < items.length - 1 && <span aria-hidden="true" className="absolute left-4 top-9 h-[calc(100%-2.25rem)] w-px bg-[#AF00E8]/30" />}
          <span aria-hidden="true" className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#7a1fa2] ring-1 ring-[#AF00E8]/40">{start + i}</span>
          <div className="pt-1">
            <h4 className="font-semibold text-[#1a1a1a]">{s.title}</h4>
            <p className="mt-0.5 text-sm leading-relaxed text-gray-600">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function RagArchitecturePlanningTemplatePage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const pdfSize = fileSize(PDF_FILE);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: RAG_SEO.h1, path: PATH },
  ];

  const base = templateJsonLd({
    path: PATH, name: t.title, description: RAG_SEO.description, encodingFormat: format.mime,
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
        name: `${RAG_SEO.title} | ClickMasters`,
        description: RAG_SEO.description,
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
              {RAG_SEO.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              The quality of a retrieval-augmented generation (RAG) application depends on the whole pipeline, not only the
              language model: which documents go in, how they are split and indexed, what retrieval returns and who is allowed to
              see it. This RAG application architecture planning template helps developers, architects, AI engineers and technical
              leads align those data, retrieval, model and infrastructure decisions before implementation, and record why each
              choice was made.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
              Use it as a RAG architecture template for the ingestion pipeline, query pipeline, application layer, security,
              deployment and evaluation. It includes a worked example for an internal knowledge assistant.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download Template (Word)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <PdfLink className={BTN_SECONDARY}>
                Download PDF<span className="sr-only"> version of the RAG architecture planning template, {pdfSize}</span>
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
                {[["16", "sections"], ["4", "parts"], ["8", "evaluation measures"]].map(([n, l]) => (
                  <li key={l} className="rounded-xl bg-[#faf5fd] px-2 py-2">
                    <span className="block text-lg font-bold text-[#7a1fa2]">{n}</span>
                    <span className="text-[11px] text-gray-600">{l}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500">Version 2.0 (UK edition), December 2026. 8 pages. Opens in {format.opensIn.replace(/\.$/, "")}.</p>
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
            <SectionHeading id="what-heading" eyebrow="The basics">What Is RAG Application Architecture?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Retrieval-augmented generation (often written Retrieval Augmented Generation, or RAG) combines information retrieval
              with a generative language model. Instead of answering
              only from what the model learned in training, the application first retrieves relevant passages from your own
              content and gives them to the model as context. RAG application architecture is the set of components and data flows
              that make this work: an ingestion pipeline that prepares content in advance (RAG document ingestion), and a RAG
              retrieval pipeline that runs for each question.
            </p>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-[#1a1a1a]">Ingestion pipeline <span className="text-sm font-normal text-gray-500">(in advance)</span></h3>
              <div className="mt-5"><Flow items={PIPELINE.ingestion} label="RAG ingestion pipeline steps" /></div>
            </div>
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-[#1a1a1a]">Query pipeline <span className="text-sm font-normal text-gray-500">(for each question)</span></h3>
              <div className="mt-5"><Flow items={PIPELINE.query} start={6} label="RAG query pipeline steps" /></div>
            </div>
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>
            This is a typical RAG pipeline design, not a fixed recipe. Implementation details vary with the use case, data types,
            scale and technology choices. RAG can improve access to relevant information, but it does not guarantee that every
            answer is correct or fully grounded in the sources.
          </p>
        </div>
      </section>

      {/* ───────────── Why ───────────── */}
      <section id="why" aria-labelledby="why-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <SectionHeading id="why-heading" eyebrow="RAG architecture planning">Why Plan a RAG Application Architecture?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Many RAG problems start before a model is called: missing or outdated documents, chunks that cut answers in half,
              passages shown to users who should not see them, or no way to tell whether a change made answers better or worse.
              Planning the architecture brings these decisions into the open while they are still cheap to change.
            </p>
            <p className={`mt-4 ${P}`}>
              A plan does not guarantee accuracy or performance. It makes choices explicit and testable, and keeps a record of the
              reasons when models, content or requirements change.
            </p>
          </div>
          <div className="rounded-3xl border border-gray-200 bg-white p-6">
            <h3 className="font-bold text-[#1a1a1a]">Planning helps teams</h3>
            <ul className="mt-4 space-y-2.5">{WHY.map((w) => <Tick key={w}>{w}</Tick>)}</ul>
          </div>
        </div>
      </section>

      {/* ───────────── Include ───────────── */}
      <section id="include" aria-labelledby="include-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="include-heading" eyebrow="RAG system design">What Should a RAG Architecture Planning Document Include?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The eleven areas below are generally recommended. Each card shows where the downloadable template covers it. In the
              file, most areas are decision tables with a column for the reason or evidence behind each choice.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SECTIONS.map((c) => (
              <article key={c.title} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="flex items-center gap-3 text-lg font-bold text-[#1a1a1a]">
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#faf5fd] text-sm text-[#7a1fa2] ring-1 ring-[#AF00E8]/25">{c.n}</span>
                  {c.title}
                </h3>
                <ul className="mt-3 flex-1 space-y-2">{c.items.map((i) => <Tick key={i}>{i}</Tick>)}</ul>
                <p className="mt-4 rounded-xl bg-[#faf5fd] px-3 py-2 text-xs text-[#7a1fa2]"><strong>In the template:</strong> {c.inFile}</p>
              </article>
            ))}
            <article className="flex flex-col rounded-2xl bg-[#1a1022] p-6 text-white">
              <h3 className="text-lg font-bold">Also in the file</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-300">
                A decisions and open questions log, approval and change log, a worked example and a planning checklist.
                The file does not include a drawn diagram: section 2 has a component table and a place to add your own.
              </p>
            </article>
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>
            Business objectives and system-level constraints for the wider project belong in the{" "}
            <Link href="/resources/templates/ai-project-requirements-template" className={BODY_LINK}>AI project requirements template</Link>;
            this document assumes they are agreed and focuses on the RAG pipeline itself.
          </p>
        </div>
      </section>

      {/* ───────────── Plan ───────────── */}
      <section id="plan" aria-labelledby="plan-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14`}>
          <div>
            <SectionHeading id="plan-heading" eyebrow="Step by step">How to Plan a RAG Application Architecture</SectionHeading>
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
              <h3 className="text-lg font-bold text-[#1a1a1a]">Test, don’t follow fashion</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                Choose components by testing them against representative data and queries, not because a technology is popular.
                The template’s decision tables include a column for that evidence.
              </p>
            </div>
            <div className="rounded-3xl bg-[#1a1022] p-6 text-white">
              <p className="text-sm font-semibold">RAG application development planning</p>
              <p className="mt-2 text-sm text-gray-300">Work through Parts A to D in this order.</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download Template<span className="sr-only"> (Word, {size})</span>
              </DownloadLink>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── Example ───────────── */}
      <section id="example" aria-labelledby="example-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="example-heading" eyebrow="Worked example">RAG Architecture Example</SectionHeading>
            <p className={`mt-6 ${P}`}>
              An enterprise RAG architecture for an internal knowledge assistant that answers staff questions about policies and
              procedures. The choices are examples rather than recommended settings.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-bold text-[#1a1a1a]">RAG workflow architecture</h3>
              </div>
              <div className="mt-5"><Flow items={EXAMPLE_FLOW} label="Example architecture flow for an internal knowledge assistant" /></div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#1a1a1a]">How the example handles</h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {EXAMPLE_CONCERNS.map((c) => (
                  <li key={c.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                    <h4 className="font-bold text-[#1a1a1a]">{c.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{c.text}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                The template’s Appendix A works through a similar example section by section.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Components ───────────── */}
      <section id="components" aria-labelledby="components-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="components-heading" eyebrow="Vector database architecture and more">Choosing RAG Architecture Components</SectionHeading>
            <p className={`mt-6 ${P}`}>
              No single technology is best for every RAG application. The right combination depends on your content, users and
              constraints, and is best confirmed by testing a shortlist against your own questions.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
            <div className="self-start rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className="font-bold text-[#1a1a1a]">Factors that shape the choice</h3>
              <ul className="mt-4 space-y-2.5">{FACTORS.map((f) => <Tick key={f}>{f}</Tick>)}</ul>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {CATEGORIES.map((c) => (
                <li key={c.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                  <h3 className="font-bold text-[#1a1a1a]">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{c.text}</p>
                </li>
              ))}
              <li className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">The wider system</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  How these components relate to the rest of your application belongs in a{" "}
                  <Link href="/resources/templates/software-architecture-document-template" className={BODY_LINK}>software architecture document</Link>;
                  interfaces and integrations in your{" "}
                  <Link href="/resources/templates/api-documentation-template" className={BODY_LINK}>API documentation</Link>.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Mistakes ───────────── */}
      <section id="mistakes" aria-labelledby="mistakes-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="mistakes-heading" eyebrow="Avoid these">Common RAG Architecture Planning Mistakes</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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

      {/* ───────────── vs agent ───────────── */}
      <section id="vs-agent" aria-labelledby="vsagent-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="vsagent-heading" eyebrow="Different questions">RAG Architecture vs AI Agent Architecture</SectionHeading>
            <p className={`mt-6 ${P}`}>
              RAG architecture is about getting the right knowledge to a model: ingestion, retrieval and grounded answers. Agent
              architecture is about an agent’s goals, decisions, tools and workflows, and the actions it may take. RAG can be one
              component of an agent, for example as a knowledge retrieval tool, but a RAG application does not need an autonomous
              agent; many work well as a straightforward question-and-answer service.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              { title: "RAG architecture", items: ["Retrieves relevant content and supplies it as context", "Sources, chunking, embeddings, indexing, retrieval", "Main risks: wrong or missing passages, permission leakage", "Planned with this template"] },
              { title: "AI agent architecture", items: ["Works towards a goal over several steps", "Tools, permissions, autonomy and workflows", "Main risks: wrong or unauthorised actions", "Specified per agent"] },
            ].map((col) => (
              <div key={col.title} className="rounded-3xl border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-bold text-[#1a1a1a]">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">{col.items.map((i) => <Tick key={i}>{i}</Tick>)}</ul>
              </div>
            ))}
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>
            If an agent will use your RAG pipeline as a knowledge source, describe that tool and its permissions in the{" "}
            <Link href="/resources/templates/ai-agent-specification-template" className={BODY_LINK}>AI agent specification template</Link>.
          </p>
        </div>
      </section>

      {/* ───────────── Audiences ───────────── */}
      <section aria-labelledby="who-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="who-heading" eyebrow="Audience">Who Should Use a RAG Architecture Planning Template?</SectionHeading>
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
      <section id="download" aria-labelledby="download-heading" className="scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#2a0b3a] via-[#1a0d24] to-[#0d0a12] px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#AF00E8]/40 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <div>
              <h2 id="download-heading" className="text-[30px] font-bold leading-[38px] lg:text-[40px] lg:leading-[48px]" style={{ fontFamily: "Garamond, serif" }}>
                Download the RAG Application Architecture Planning Template
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                An 8-page Word document with guidance notes and decision tables in each section. The PDF has the same content for
                reading and printing.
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
            <SectionHeading id="help-heading" eyebrow="From plan to pipeline">Building the RAG Application</SectionHeading>
            <p className={`mt-6 ${P}`}>
              When the architecture is agreed, ClickMasters can help build, evaluate and run it through its{" "}
              <Link href="/services/ai-services/rag-development" className={BODY_LINK}>RAG development</Link> and{" "}
              <Link href="/services/ai-services/custom-ai-development" className={BODY_LINK}>custom AI development</Link> services.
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
        intro="Short answers to common questions about RAG architecture and this template."
        faqs={FAQS}
      />

      <FinalCta
        title="Planning a RAG Application"
        titleAccent="for Your Organisation?"
        body={{ text: "Share your content sources and the questions users need answered, and our [[link]] team can help you plan and test the architecture.", link: { anchor: "RAG development", href: "/services/ai-services/rag-development" } }}
        primaryCta={{ label: "Discuss Your RAG Project", href: "/contact" }}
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
