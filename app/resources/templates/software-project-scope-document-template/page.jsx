// /resources/templates/software-project-scope-document-template
// Dedicated, long-form page for the project scope template (Dec 2026 SEO task, UK / British
// English). A static segment takes precedence over ../[slug], which skips this slug. The Word
// download comes from the shared template data (DownloadLink); the PDF is the same document
// exported from Word. Copy lives in ./content.ts.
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
  AUDIENCES, COMPARE_ROWS, COMPONENTS, EXCLUSION_TYPES, EXTRAS, FAQS, FR_EXAMPLES, MISTAKES, NFR_EXAMPLES,
  PDF_FILE, RELATED, SCOPE_SEO, STEPS, TOC, USE_STEPS,
} from "./content";

const SLUG = "software-project-scope-document-template";
const t = findTemplate(SLUG);
const PATH = templatePath(t);
const PDF_HREF = `${FILES_BASE}/${PDF_FILE}`;

export const metadata = detailPageMetadata({
  path: PATH, title: SCOPE_SEO.title, description: SCOPE_SEO.description, ogTitle: SCOPE_SEO.ogTitle,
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

export default function ScopeTemplatePage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const pdfSize = fileSize(PDF_FILE);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: t.title, path: PATH },
  ];

  const base = templateJsonLd({
    path: PATH, name: t.title, description: SCOPE_SEO.description, encodingFormat: format.mime,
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
        name: `${SCOPE_SEO.title} | ClickMasters`,
        description: SCOPE_SEO.description,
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
              Software Project Scope Document Template
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              A software project scope document sets out what a project will deliver, what it will not, who is responsible for each part
              and how the finished work will be accepted. Agreeing it before development starts gives clients, project managers,
              business analysts and developers one shared set of boundaries, so estimates are built on the same understanding and later
              changes are handled deliberately rather than absorbed.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
              This template gives you that structure in 13 sections, from objectives and deliverables to exclusions, responsibilities,
              change control and sign-off, with guidance notes, example rows and a fully worked example.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download Template (Word)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <PdfLink className={BTN_SECONDARY}>
                Download PDF<span className="sr-only"> version of the scope template, {pdfSize}</span>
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
                {[["13", "sections"], ["RACI", "matrix"], ["2", "appendices"]].map(([n, l]) => (
                  <li key={l} className="rounded-xl bg-[#faf5fd] px-2 py-2">
                    <span className="block text-lg font-bold text-[#7a1fa2]">{n}</span>
                    <span className="text-[11px] text-gray-600">{l}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500">Version 2.0 (UK edition), December 2026. A4, about 20 pages. Opens in {format.opensIn.replace(/\.$/, "")}.</p>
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

      {/* ───────────── What is it ───────────── */}
      <section id="what-is" aria-labelledby="what-is-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div className="max-w-3xl">
            <SectionHeading id="what-is-heading" eyebrow="The basics">What Is a Software Project Scope Document?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A software project scope document is the agreed boundary of a project. It states the outcomes the organisation wants, the
              work that will be done to achieve them, the deliverables that will be handed over and the people responsible for each
              part. Just as importantly, it records what is <em>not</em> included.
            </p>
            <p className={`mt-4 ${P}`}>
              Its purpose is to make expectations explicit before money and time are committed. Suppliers price against it, project
              managers plan against it and clients accept the work against it. When someone asks for something new mid-project, the
              scope document shows whether it is already included or is a change that needs assessing.
            </p>
            <p className={`mt-4 ${P}`}>
              A scope document also sets the rules for the project itself: how decisions are made, what the client must provide, how
              the work will be accepted and how changes will be approved.
            </p>
          </div>
          <aside className="self-start rounded-3xl border border-gray-200 bg-[#faf9f7] p-6">
            <h3 className={H3}>Scope document, project brief or specification?</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
              <li><strong className="text-[#1a1a1a]">Project brief:</strong> an early, informal outline of the idea and why it matters. Useful for starting conversations, too loose to price against.</li>
              <li><strong className="text-[#1a1a1a]">Scope document:</strong> the agreed boundaries, deliverables, exclusions, responsibilities and approval process.</li>
              <li><strong className="text-[#1a1a1a]">Technical specification:</strong> detailed, testable requirements and design. See our <Link href="/resources/templates/software-requirements-specification-template" className={BODY_LINK}>software requirements specification template</Link>.</li>
            </ul>
          </aside>
        </div>
      </section>

      {/* ───────────── What's included ───────────── */}
      <section id="included" aria-labelledby="included-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="included-heading" eyebrow="Inside the template">What Is Included in This Software Project Scope Template?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Every item below is a real section of the downloadable document; the right-hand column shows where to find it. Smaller
              projects will not need every section in depth, so delete or shorten what does not apply.
            </p>
          </div>
          <DataTable
            caption="Scope template components, their purpose and their location in the Word file"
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
            <SectionHeading id="how-to-write-heading" eyebrow="Step by step">How to Write a Software Project Scope Document</SectionHeading>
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
              <p className="mt-2 text-sm text-gray-300">Each step maps to a section of the Word document.</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download Template<span className="sr-only"> (Word, {size})</span>
              </DownloadLink>
            </div>
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className={H3}>Estimating the work?</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                Once scope is clear, the <Link href="/resources/free-tools/software-development-cost-calculator" className={BODY_LINK}>software development cost calculator</Link> gives
                an early indication of budget.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── FR vs NFR ───────────── */}
      <section id="fr-nfr" aria-labelledby="fr-nfr-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="fr-nfr-heading" eyebrow="Requirements">Functional vs Non-Functional Requirements in Project Scope</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Functional requirements describe what the system will do. Non-functional requirements describe how well it must do it.
              A scope document summarises both, because each drives cost: a feature list without security, performance or accessibility
              expectations will be estimated too low, and those qualities are much harder to add once the system is built.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200">
              <h3 className={H3}>Functional requirement examples</h3>
              <ul className="mt-4 space-y-2.5">
                {FR_EXAMPLES.map((e) => <Check key={e.term}><strong className="font-semibold text-[#1a1a1a]">{e.term}</strong> {e.text}</Check>)}
              </ul>
            </div>
            <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200">
              <h3 className={H3}>Non-functional requirement examples</h3>
              <ul className="mt-4 space-y-2.5">
                {NFR_EXAMPLES.map((e) => <Check key={e.term} tone="text-[#0F9F94]"><strong className="font-semibold text-[#1a1a1a]">{e.term}</strong> {e.text}</Check>)}
              </ul>
            </div>
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>
            Keep this level brief in the scope document and set measurable targets with your technical lead. For the full,
            testable version of each requirement, read our guide on <Link href="/resources/guides/software-requirements-specification-guide" className={BODY_LINK}>how to write a software requirements specification</Link>.
          </p>
        </div>
      </section>

      {/* ───────────── Exclusions ───────────── */}
      <section id="exclusions" aria-labelledby="exclusions-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="exclusions-heading" eyebrow="Boundaries">What Should Be Excluded from a Software Project Scope?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Exclusions list anything a reasonable person might expect the project to cover but that has not been agreed. Writing them
              down turns an assumption into a decision. If an excluded item is requested later, everyone can see it is a change, and it
              goes through change control instead of quietly expanding the work. That is how exclusions prevent scope creep.
            </p>
          </div>
          <DataTable caption="Types of exclusion with examples" headers={["Type of exclusion", "Example"]} rows={EXCLUSION_TYPES} minWidth="min-w-[560px]" />
          <p className={`mt-6 max-w-3xl ${P}`}>
            For each exclusion, give a short reason and say whether it is planned for a later phase. “Not in phase 1, to be reviewed
            after launch” is clearer, and easier to agree to, than a bare “not included”.
          </p>
        </div>
      </section>

      {/* ───────────── Scope vs requirements ───────────── */}
      <section id="scope-vs-requirements" aria-labelledby="compare-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="compare-heading" eyebrow="Comparison">Software Project Scope vs Project Requirements Document</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The two documents complement each other rather than compete. The scope document agrees the boundaries and the deal;
              the requirements document specifies the detail inside those boundaries. Many projects approve the scope first, then
              expand its requirement summaries into a full specification during discovery.
            </p>
          </div>
          <div className="mt-8">
            <ComparisonTable
              labelledBy="compare-heading"
              headers={[{ label: "Aspect" }, { label: "Project scope document", dot: "#AF00E8" }, { label: "Requirements document (SRS)", dot: "#0F9F94" }]}
              rows={COMPARE_ROWS}
              minWidth="min-w-[820px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── Audiences ───────────── */}
      <section aria-labelledby="who-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="who-heading" eyebrow="Audience">Who Should Use This Project Scope Document Template?</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((a) => (
              <li key={a.who} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{a.who}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{a.text}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 max-w-3xl ${P}`}>
            Still deciding whether to build at all? Our guide to <Link href="/resources/guides/custom-software-vs-off-the-shelf-software" className={BODY_LINK}>custom software vs off-the-shelf software</Link> can
            help before you write a scope. For a new product, the <Link href="/resources/templates/mvp-development-planning-template" className={BODY_LINK}>MVP development planning template</Link> helps
            decide what belongs in the first release.
          </p>
        </div>
      </section>

      {/* ───────────── Using the template ───────────── */}
      <section id="use-template" aria-labelledby="use-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div>
            <SectionHeading id="use-heading" eyebrow="Practical steps">How to Use the Downloadable Template</SectionHeading>
            <ol className="mt-8 space-y-3">
              {USE_STEPS.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-[#7a1fa2] ring-1 ring-[#AF00E8]/25">{i + 1}</span>
                  <p className="pt-0.5 text-[15px] leading-relaxed text-gray-700">{s}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="self-start rounded-3xl border border-gray-200 bg-white p-6">
            <h3 className={H3}>File formats</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
              <li><strong className="text-[#1a1a1a]">Word (.docx):</strong> the editable template. Opens in {format.opensIn.replace(/\.$/, "")}.</li>
              <li><strong className="text-[#1a1a1a]">PDF:</strong> the same document for reading, sharing and printing. It is not designed to be filled in.</li>
            </ul>
            <p className="mt-4 text-xs text-gray-500">The table of contents updates when you right-click it in Word and choose Update Field.</p>
          </aside>
        </div>
      </section>

      {/* ───────────── Mistakes ───────────── */}
      <section id="mistakes" aria-labelledby="mistakes-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="mistakes-heading" eyebrow="Avoid these">Common Mistakes When Defining Software Project Scope</SectionHeading>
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
      <section id="download" aria-labelledby="download-heading" className="scroll-mt-24 px-5 pb-14 sm:px-8 lg:pb-20">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#2a0b3a] via-[#1a0d24] to-[#0d0a12] px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#AF00E8]/40 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 id="download-heading" className="text-[30px] font-bold leading-[38px] lg:text-[40px] lg:leading-[48px]" style={{ fontFamily: "Garamond, serif" }}>
                Start Defining Your Software Project Scope
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                Writing down objectives, deliverables, requirements and exclusions before development starts gives you a firm basis for
                estimates, a clear standard for acceptance and a fair way to handle change. The template walks you through each part,
                with guidance notes, example rows and a worked example to copy from.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-gray-200">
                {["13 sections from summary to sign-off", "RACI matrix and client responsibilities", "Exclusions, assumptions, risks and change log", "Worked example and scope review checklist"].map((x) => (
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
                Download Software Project Scope Template (Word)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <p className="mt-6 flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiFileTextLine aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="text-sm"><span className="block font-semibold">{PDF_FILE}</span><span className="text-gray-400">PDF (.pdf) · {pdfSize} · for reading and printing</span></span>
              </p>
              <PdfLink className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download PDF Version<span className="sr-only"> of the scope template, {pdfSize}</span>
              </PdfLink>
              <p className="mt-4 text-xs leading-relaxed text-gray-400">
                Free, no sign-up or email required. Free to use and adapt, including commercially (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-white">licence</Link>).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Related ───────────── */}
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
            <SectionHeading id="help-heading" eyebrow="Need a delivery partner?">From Scope to Working Software</SectionHeading>
            <p className={`mt-6 ${P}`}>
              ClickMasters designs and builds custom software for UK organisations. We can work from a scope document you have
              written, help you complete one during discovery, or review a draft before you ask suppliers for quotes.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { title: "Custom software development", href: "/services/software-development/custom-software-development" },
                { title: "Web application development", href: "/services/software-development/web-application-development" },
                { title: "MVP and SaaS development", href: "/services/software-development/mvp-saas-development" },
                { title: "ERP and CRM development", href: "/services/enterprise-cloud/erp-crm-development" },
              ].map((s) => (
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
        title="Project Scope Template FAQs"
        intro="Short answers to common questions about software project scope documents and how to use this template."
        faqs={FAQS}
      />

      <FinalCta
        title="Scope Agreed?"
        titleAccent="Let’s Build It."
        body={{ text: "Share your scope document, or an outline of what you need, and we will help you plan [[link]] around it.", link: { anchor: "custom software development", href: "/services/software-development/custom-software-development" } }}
        primaryCta={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryCta={{ label: "More Free Templates", href: TEMPLATES_BASE }}
      />

      <div className="sticky bottom-0 z-30 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="grid grid-cols-[1.4fr_1fr] gap-2">
          <DownloadLink template={t} className={`${BTN_PRIMARY} w-full px-3`}>
            Word<span className="text-white/80"> · {size}</span><span className="sr-only"> download of the scope template</span>
          </DownloadLink>
          <PdfLink className={`${BTN_SECONDARY} w-full px-3`}>
            PDF<span className="sr-only"> download of the scope template, {pdfSize}</span>
          </PdfLink>
        </div>
      </div>
    </>
  );
}
