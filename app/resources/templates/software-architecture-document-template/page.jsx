// /resources/templates/software-architecture-document-template
// Dedicated, long-form page for the software architecture document template (Dec 2026 SEO task,
// UK / British English). A static segment takes precedence over ../[slug], which skips this slug.
// The Word download comes from the shared template data (DownloadLink); the PDF is the same
// document exported from Word. Copy lives in ./content.ts.
import Link from "next/link";
import {
  RiArrowRightLine, RiArrowRightUpLine, RiCheckLine, RiCloseLine, RiDownload2Line, RiFileTextLine, RiFileWord2Line,
} from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import { WRAP, SectionHeading, BODY_LINK } from "../../../Components/ServicePageUI";
import { ComparisonTable, FaqSection, FinalCta, faqPageJsonLd } from "../../../Components/ServicePageSections";
import { absoluteUrl, detailPageMetadata, templateJsonLd } from "../../../lib/site";
import { DownloadLink, TemplateCover } from "../_components/TemplateParts";
import { FILES_BASE, FORMATS, TEMPLATES_BASE, TEMPLATES_UPDATED, findTemplate, templatePath } from "../_data/templates";
import { fileSize } from "../_lib/files";
import {
  ARCH_SEO, AUDIENCES, COMPARE_ROWS, COMPONENTS, EXTRAS, FAQS, MISTAKES, PATTERNS, PDF_FILE, QUALITY, RELATED,
  SERVICES, STEPS, TOC, USE_STEPS, VIEWS,
} from "./content";

const SLUG = "software-architecture-document-template";
const t = findTemplate(SLUG);
const PATH = templatePath(t);
const PDF_HREF = `${FILES_BASE}/${PDF_FILE}`;

export const metadata = detailPageMetadata({
  path: PATH, title: ARCH_SEO.title, description: ARCH_SEO.description, ogTitle: ARCH_SEO.ogTitle,
});

const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";
const H3 = "text-lg font-bold text-[#1a1a1a]";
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

function Check({ children, tone = "text-[#AF00E8]" }) {
  return (
    <li className="flex gap-2.5 text-[15px] leading-relaxed text-gray-700">
      <RiCheckLine aria-hidden="true" className={`mt-1 h-4 w-4 shrink-0 ${tone}`} />
      <span>{children}</span>
    </li>
  );
}

function DataTable({ caption, headers, rows, minWidth = "min-w-[640px]" }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 bg-white" tabIndex={0} role="region" aria-label={caption}>
      <table className={`w-full ${minWidth} border-collapse text-left text-sm`}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-[#faf5fd] text-[#1a1a1a]">
            {headers.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-gray-100 align-top">
              {row.map((cell, i) => i === 0
                ? <th key={i} scope="row" className="px-4 py-3 font-semibold text-gray-900">{cell}</th>
                : <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArchitectureTemplatePage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const pdfSize = fileSize(PDF_FILE);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: t.title, path: PATH },
  ];

  const base = templateJsonLd({
    path: PATH, name: t.title, description: ARCH_SEO.description, encodingFormat: format.mime,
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
        name: `${ARCH_SEO.title} | ClickMasters`,
        description: ARCH_SEO.description,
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
            <Link href={`${TEMPLATES_BASE}#software`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20 hover:ring-[#AF00E8]/50">
              Software Development Templates
            </Link>
            <h1 id="hero-heading" className="mt-5 text-[34px] font-bold leading-[40px] text-[#1a1a1a] sm:text-[46px] sm:leading-[52px]" style={{ fontFamily: "Garamond, serif" }}>
              Software Architecture Document Template
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              A software architecture document (SAD) explains how a system is put together: its context, the main parts and how they
              communicate, where it runs and how it meets goals such as security, performance and resilience. Written before and
              during development, it gives architects, developers, operations staff and stakeholders the same technical picture, and
              it keeps a record of why key decisions were made long after the people who made them have moved on.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
              This template organises that information into 19 sections based on the C4 model and arc42, with diagram placeholders,
              example rows, architecture decision records and a worked example.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download Template (Word)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <PdfLink className={BTN_SECONDARY}>
                Download PDF<span className="sr-only"> version of the architecture template, {pdfSize}</span>
              </PdfLink>
            </div>
            <a href="#included" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7a1fa2] hover:text-[#AF00E8]">
              See what’s included<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
            </a>
            <p className="mt-3 text-xs text-gray-500">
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
                {[["19", "sections"], ["C4", "views"], ["ADR", "log + format"]].map(([n, l]) => (
                  <li key={l} className="rounded-xl bg-[#faf5fd] px-2 py-2">
                    <span className="block text-lg font-bold text-[#7a1fa2]">{n}</span>
                    <span className="text-[11px] text-gray-600">{l}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500">Version 2.0 (UK edition), December 2026. A4, about 26 pages. Opens in {format.opensIn.replace(/\.$/, "")}.</p>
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

      {/* ───────────── What is a SAD ───────────── */}
      <section id="what-is" aria-labelledby="what-is-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div className="max-w-3xl">
            <SectionHeading id="what-is-heading" eyebrow="The basics">What Is a Software Architecture Document?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A software architecture document is the reference description of a system’s structure. It identifies the major
              components and their responsibilities, how they communicate (synchronous APIs, messages, events), the technology each one
              uses and how the whole system meets its quality requirements such as security, availability and scalability.
            </p>
            <p className={`mt-4 ${P}`}>
              Its most valuable content is often the reasoning. Code shows what was built; architecture decision records explain why one
              option was chosen over another, which constraints applied and what trade-offs were accepted. That context is what new
              developers, reviewers and future maintainers need most.
            </p>
            <p className={`mt-4 ${P}`}>
              The document works best when it reflects your requirements. If the scope is still being agreed, start with the{" "}
              <Link href="/resources/templates/software-project-scope-document-template" className={BODY_LINK}>software project scope document template</Link>,
              and keep detailed requirements in a specification.
            </p>
          </div>
          <aside className="self-start rounded-3xl border border-gray-200 bg-[#faf9f7] p-6">
            <h3 className={H3}>Architecture vs implementation documentation</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              Architecture documentation stays at the level of system structure, interfaces and decisions. Implementation
              documentation (code comments, API references, class and schema designs) describes how individual parts work. A good
              architecture document links to implementation detail rather than copying it, which keeps it shorter and easier to keep
              accurate.
            </p>
          </aside>
        </div>
      </section>

      {/* ───────────── What's included ───────────── */}
      <section id="included" aria-labelledby="included-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="included-heading" eyebrow="Inside the template">What Is Included in This Software Architecture Document Template?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Each item below is a real section of the downloadable document; the right-hand column shows where to find it. Not every
              system needs every view, so remove what does not add value.
            </p>
          </div>
          <DataTable
            caption="Architecture template contents, their purpose and their location in the Word file"
            headers={["What it covers", "What it is for", "Where it is in the template"]}
            rows={COMPONENTS.map((c) => [c.name, c.use, c.where])}
            minWidth="min-w-[760px]"
          />
          <div className="mt-8 rounded-2xl bg-white p-6 ring-1 ring-gray-200">
            <h3 className={H3}>Also in the file</h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {EXTRAS.map((x) => <Check key={x}>{x}</Check>)}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── How to write ───────────── */}
      <section id="how-to-write" aria-labelledby="how-to-write-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14`}>
          <div>
            <SectionHeading id="how-to-write-heading" eyebrow="Step by step">How to Write a Software Architecture Document</SectionHeading>
            <ol className="mt-8 space-y-6">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#faf5fd] text-sm font-bold text-[#7a1fa2] ring-1 ring-[#AF00E8]/25">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-[#1a1a1a]">{s.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-gray-700">{s.text}</p>
                    <p className="mt-2 rounded-xl bg-[#faf9f7] px-4 py-2.5 text-sm text-gray-600"><span className="font-semibold text-gray-800">Example: </span>{s.example}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="space-y-5 self-start lg:sticky lg:top-24">
            <div className="rounded-3xl bg-[#1a1022] p-6 text-white">
              <p className="text-sm font-semibold">Follow along in the template</p>
              <p className="mt-2 text-sm text-gray-300">Each step maps to one or more sections of the Word document.</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download Template<span className="sr-only"> (Word, {size})</span>
              </DownloadLink>
            </div>
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className={H3}>Documenting APIs?</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                Keep endpoint detail out of the architecture document and in the <Link href="/resources/templates/api-documentation-template" className={BODY_LINK}>API documentation template</Link>,
                following the principles in our <Link href="/resources/guides/rest-api-design-guide" className={BODY_LINK}>REST API design guide</Link>.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── Views ───────────── */}
      <section id="views" aria-labelledby="views-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="views-heading" eyebrow="Perspectives">Software Architecture Design: Key Components and Views</SectionHeading>
            <p className={`mt-6 ${P}`}>
              No single diagram can show everything, so architecture is described through views, each answering a different question
              for a different reader. Include only the views that help someone understand or change your system; an unnecessary
              diagram is one more thing to keep up to date.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {VIEWS.map((v) => (
              <li key={v.name} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{v.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">{v.what}</p>
                <p className="mt-3 text-sm leading-relaxed text-gray-600"><span className="font-semibold text-[#7a1fa2]">Use it: </span>{v.when}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Patterns ───────────── */}
      <section id="patterns" aria-labelledby="patterns-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="patterns-heading" eyebrow="Options">Common Software Architecture Patterns</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Patterns are proven ways of structuring a system, each with costs as well as benefits. None is automatically better:
              the right choice depends on team size, how independently parts must change and scale, and how much operational
              complexity you can support. Record the choice and the alternatives in a decision record.
            </p>
          </div>
          <DataTable
            caption="Common software architecture patterns with use cases and trade-offs"
            headers={["Pattern", "Good fit for", "Trade-offs"]}
            rows={PATTERNS.map((p) => [p.name, p.use, p.tradeoffs])}
            minWidth="min-w-[720px]"
          />
          <p className={`mt-6 max-w-3xl ${P}`}>
            Many systems combine patterns, for example a layered modular monolith with an event-driven integration layer. For a deeper
            comparison of the most common decision, read <Link href="/resources/guides/monolith-vs-microservices" className={BODY_LINK}>monolith vs microservices: how to choose</Link>.
          </p>
        </div>
      </section>

      {/* ───────────── Architecture vs design ───────────── */}
      <section id="architecture-vs-design" aria-labelledby="compare-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="compare-heading" eyebrow="Comparison">Software Architecture vs Software Design Document</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The architecture document sets the structure and the rules; design documents work within them. Each detailed design
              should reference the architecture it implements, and significant design decisions that affect other parts of the system
              should be raised to the architecture level as decision records.
            </p>
          </div>
          <div className="mt-8">
            <ComparisonTable
              labelledBy="compare-heading"
              headers={[{ label: "Aspect" }, { label: "Software architecture document", dot: "#AF00E8" }, { label: "Software design document", dot: "#0F9F94" }]}
              rows={COMPARE_ROWS}
              minWidth="min-w-[820px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── Quality ───────────── */}
      <section id="quality" aria-labelledby="quality-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="quality-heading" eyebrow="Quality attributes">Security, Scalability and Performance Considerations</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Quality attributes are where architecture earns its keep: they are expensive to retrofit and usually span every part of
              the system. The template’s security and resilience sections ask for each of the points below. Documenting them records
              the design; it does not by itself demonstrate compliance with any standard or law.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {QUALITY.map((q) => (
              <li key={q.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="flex items-center gap-2 font-bold text-[#1a1a1a]"><RiCheckLine aria-hidden="true" className="h-4 w-4 shrink-0 text-[#AF00E8]" />{q.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{q.text}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 max-w-3xl ${P}`}>
            For data-heavy systems, our <Link href="/resources/guides/postgresql-database-design" className={BODY_LINK}>PostgreSQL database design guide</Link> covers
            indexing, constraints and performance in more depth.
          </p>
        </div>
      </section>

      {/* ───────────── Audiences ───────────── */}
      <section aria-labelledby="who-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <SectionHeading id="who-heading" eyebrow="Audience">Who Should Use a Software Architecture Document Template?</SectionHeading>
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

      {/* ───────────── Using the template ───────────── */}
      <section id="use-template" aria-labelledby="use-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div>
            <SectionHeading id="use-heading" eyebrow="Practical steps">How to Use the Downloadable Architecture Template</SectionHeading>
            <ol className="mt-8 space-y-3">
              {USE_STEPS.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#faf5fd] text-xs font-bold text-[#7a1fa2] ring-1 ring-[#AF00E8]/25">{i + 1}</span>
                  <p className="pt-0.5 text-[15px] leading-relaxed text-gray-700">{s}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="self-start rounded-3xl border border-gray-200 bg-[#faf9f7] p-6">
            <h3 className={H3}>File formats</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
              <li><strong className="text-[#1a1a1a]">Word (.docx):</strong> the editable template. Opens in {format.opensIn.replace(/\.$/, "")}.</li>
              <li><strong className="text-[#1a1a1a]">PDF:</strong> the same document for reading, sharing and printing. It is not designed to be filled in.</li>
            </ul>
            <p className="mt-4 text-xs text-gray-500">Diagrams can be drawn in any tool and pasted into the dashed placeholders. To refresh the table of contents in Word, right-click it and choose Update Field.</p>
          </aside>
        </div>
      </section>

      {/* ───────────── Mistakes ───────────── */}
      <section id="mistakes" aria-labelledby="mistakes-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <SectionHeading id="mistakes-heading" eyebrow="Avoid these">Common Mistakes in Software Architecture Documentation</SectionHeading>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {MISTAKES.map((m) => (
              <li key={m.mistake} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="flex items-center gap-2 font-bold text-[#1a1a1a]">
                  <RiCloseLine aria-hidden="true" className="h-4 w-4 shrink-0 text-[#c2410c]" />{m.mistake}
                </h3>
                <p className="mt-2 flex gap-2 text-sm leading-relaxed text-gray-600">
                  <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9F94]" />
                  <span>{m.fix}</span>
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
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 id="download-heading" className="text-[30px] font-bold leading-[38px] lg:text-[40px] lg:leading-[48px]" style={{ fontFamily: "Garamond, serif" }}>
                Document Your Software Architecture with a Structured Template
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                A consistent structure helps teams explain the system to each other, review it with security and operations, record
                why decisions were made and keep one shared reference throughout development and beyond.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-gray-200">
                {["Context, container and component views (C4)", "Data, integration, deployment and security architecture", "Scalability, RPO/RTO and monitoring targets", "ADR log, review checklist and worked example"].map((x) => (
                  <li key={x} className="flex gap-2.5"><RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />{x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:p-8">
              <p className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiFileWord2Line aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="text-sm"><span className="block font-semibold">{t.file}</span><span className="text-gray-400">{format.label} · {size}</span></span>
              </p>
              <DownloadLink template={t} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download Architecture Template (Word)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <p className="mt-6 flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiFileTextLine aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="text-sm"><span className="block font-semibold">{PDF_FILE}</span><span className="text-gray-400">PDF (.pdf) · {pdfSize} · for reading and printing</span></span>
              </p>
              <PdfLink className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download PDF Version<span className="sr-only"> of the architecture template, {pdfSize}</span>
              </PdfLink>
              <p className="mt-4 text-xs leading-relaxed text-gray-400">
                Free, no sign-up or email required. Free to use and adapt, including commercially (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-white">licence</Link>).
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
            <SectionHeading id="help-heading" eyebrow="Need architecture support?">From Architecture to Delivery</SectionHeading>
            <p className={`mt-6 ${P}`}>
              ClickMasters designs and builds custom software, cloud platforms and integrations. We can review an existing architecture
              document, help you prepare one during discovery, or plan the move from a legacy system to a new architecture.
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
        title="Architecture Template FAQs"
        intro="Short answers to common questions about software architecture documents and how to use this template."
        faqs={FAQS}
      />

      <FinalCta
        title="Planning a New System"
        titleAccent="or Modernising One?"
        body={{ text: "Share your architecture document or your goals, and we will help you plan [[link]] that fits them.", link: { anchor: "custom software", href: "/services/software-development/custom-software-development" } }}
        primaryCta={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryCta={{ label: "More Free Templates", href: TEMPLATES_BASE }}
      />

      <div className="sticky bottom-0 z-30 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="grid grid-cols-[1.4fr_1fr] gap-2">
          <DownloadLink template={t} className={`${BTN_PRIMARY} w-full px-3`}>
            Word<span className="text-white/80"> · {size}</span><span className="sr-only"> download of the architecture template</span>
          </DownloadLink>
          <PdfLink className={`${BTN_SECONDARY} w-full px-3`}>
            PDF<span className="sr-only"> download of the architecture template, {pdfSize}</span>
          </PdfLink>
        </div>
      </div>
    </>
  );
}
