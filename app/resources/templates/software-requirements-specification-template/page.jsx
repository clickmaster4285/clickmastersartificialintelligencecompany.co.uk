// /resources/templates/software-requirements-specification-template
// Dedicated, long-form page for the SRS template (Dec 2026 SEO task). A static segment takes
// precedence over ../[slug], which skips this slug in generateStaticParams. The download is the
// real Word file from the shared template data (DownloadLink), so file name, MIME type and size
// stay in one place. Copy lives in ./content.ts.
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

/** Print-ready PDF of the same Word file (exported from Microsoft Word, not a separate document). */
const PDF_FILE = "software-requirements-specification-template.pdf";
const PDF_HREF = `${FILES_BASE}/${PDF_FILE}`;

function PdfLink({ className, children }) {
  return (
    <a href={PDF_HREF} download type="application/pdf" className={className}>
      <RiDownload2Line aria-hidden="true" className="h-4 w-4" />
      {children}
    </a>
  );
}
import {
  AUDIENCES, BENEFITS, COMPONENTS, DOC_ROWS, EXAMPLE, EXTRAS, FAQS, FR_EXAMPLES, FR_NFR_ROWS, LIFECYCLE,
  NFR_EXAMPLES, PRACTICES, RELATED_RESOURCES, SERVICES, SRS_SEO, STEPS, TOC, VAGUE_VS_CLEAR,
} from "./content";

const SLUG = "software-requirements-specification-template";
const t = findTemplate(SLUG);
const PATH = templatePath(t);

export const metadata = (() => {
  const m = detailPageMetadata({
    path: PATH, title: SRS_SEO.title, description: SRS_SEO.description,
    ogTitle: SRS_SEO.ogTitle,
  });
  return { ...m, title: { absolute: SRS_SEO.title }, openGraph: { ...m.openGraph, locale: "en_US" } };
})();

const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";
const H3 = "text-lg font-bold text-[#1a1a1a]";
const SECTION = "scroll-mt-24 py-14 lg:py-20";
const BTN_PRIMARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#AF00E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9b1fe0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";
const BTN_SECONDARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#AF00E8]/30 bg-white px-6 py-3 text-sm font-semibold text-[#7a1fa2] hover:border-[#AF00E8]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";

/** Simple data table (header row + rows; first cell is the row header). */
function DataTable({ caption, headers, rows, minWidth = "min-w-[640px]" }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-2xl border border-gray-200 bg-white" tabIndex={0} role="region" aria-label={caption}>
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
                ? <th key={i} scope="row" className="whitespace-nowrap px-4 py-3 font-semibold text-gray-900">{cell}</th>
                : <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TermList({ items }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((it) => (
        <li key={it.term} className="flex gap-2.5 text-[15px] leading-relaxed text-gray-700">
          <RiCheckLine aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#AF00E8]" />
          <span><strong className="font-semibold text-[#1a1a1a]">{it.term}</strong> {it.text}</span>
        </li>
      ))}
    </ul>
  );
}

export default function SrsTemplatePage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const pdfSize = fileSize(PDF_FILE);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: t.title, path: PATH },
  ];

  // DigitalDocument + BreadcrumbList from the shared helper, plus the WebPage that holds them.
  const base = templateJsonLd({
    path: PATH, name: t.title, description: SRS_SEO.description, encodingFormat: format.mime,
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
        name: SRS_SEO.title,
        description: SRS_SEO.description,
        inLanguage: "en-US",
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

      {/* ───────────── 1. Hero + download ───────────── */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-[#9b1fe0]/15 bg-[#faf9f7]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#AF00E8]/10 blur-3xl" />
        <div className={`${WRAP} relative grid gap-10 py-12 lg:grid-cols-[1fr_380px] lg:items-center lg:gap-14 lg:py-16`}>
          <div className="max-w-3xl">
            <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.path }))} schema={false} />
            <Link href={`${TEMPLATES_BASE}#software`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20 hover:ring-[#AF00E8]/50">
              Software Development Templates
            </Link>
            <h1 id="hero-heading" className="mt-5 text-[34px] font-bold leading-[40px] text-[#1a1a1a] sm:text-[46px] sm:leading-[52px]" style={{ fontFamily: "Garamond, serif" }}>
              Software Requirements Specification (SRS) Template
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              Use this free software requirements specification template to describe what your software must do and the qualities it must have,
              clearly enough for a team to estimate, build and test it. The Word document walks you through goals, scope, user roles,
              business rules, functional and non-functional requirements, data, integrations, constraints and acceptance criteria.
            </p>
            <p className="mt-3 text-[15px] text-gray-600">
              <strong className="font-semibold text-gray-800">Built for:</strong> founders, product managers, business analysts, project managers
              and development teams planning web applications, internal systems, portals and SaaS products.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download SRS Template (Word)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <PdfLink className={BTN_SECONDARY}>
                Download PDF<span className="sr-only"> version of the SRS template, {pdfSize}</span>
              </PdfLink>
            </div>
            <a href="#included" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7a1fa2] hover:text-[#AF00E8]">
              Explore What’s Included<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
            </a>
            <p className="mt-3 text-xs text-gray-500">
              Word (.docx, {size}, editable) or PDF ({pdfSize}, print-ready) · Free, no sign-up · Commercial use allowed (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-[#7a1fa2]">license</Link>)
            </p>
          </div>

          {/* Template cover art (scripts/build-template-covers.py). */}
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
                {[["19", "sections"], ["2", "appendices"], ["12", "starter NFRs"]].map(([n, l]) => (
                  <li key={l} className="rounded-xl bg-[#faf5fd] px-2 py-2">
                    <span className="block text-lg font-bold text-[#7a1fa2]">{n}</span>
                    <span className="text-[11px] text-gray-600">{l}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500">Version 2.0 (US edition), December 2026. US Letter, about 28 pages. Opens in {format.opensIn.replace(/\.$/, "")}.</p>
            </figcaption>
          </figure>
        </div>

        {/* On-page navigation */}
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

      {/* ───────────── 2. What is an SRS ───────────── */}
      <section id="what-is-srs" aria-labelledby="what-is-srs-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div className="max-w-3xl">
            <SectionHeading id="what-is-srs-heading" eyebrow="The basics">What Is a Software Requirements Specification?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A software requirements specification (SRS) is a document that describes what a software system must do and the qualities it
              must have. It records the system’s expected behavior, its users and their permissions, the data it handles, the systems it
              connects to and the limits it must work within.
            </p>
            <p className={`mt-4 ${P}`}>
              Its purpose is to give stakeholders and the development team one agreed reference. Business owners use it to confirm the team
              has understood the need. Designers, developers and testers use it to plan, build and verify the work. When questions come up
              mid-project, the SRS is where the answer is recorded.
            </p>
            <p className={`mt-4 ${P}`}>
              Requirements are gathered through interviews, workshops and reviews of current processes, then written as numbered, testable
              statements. They are validated by walking through the draft with users, developers and testers, and by agreeing acceptance
              criteria that show how each requirement will be checked.
            </p>
          </div>
          <aside className="self-start rounded-3xl border border-gray-200 bg-[#faf9f7] p-6">
            <h3 className={H3}>SRS vs business requirements document</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              A business requirements document (BRD) explains <em>why</em> a project exists: the business need, objectives and expected
              benefits. An SRS explains <em>what</em> the software must do to meet that need, in enough detail to design, build and test it.
              Many projects start with a short BRD and follow it with an SRS. See the <a href="#documents" className={BODY_LINK}>full comparison</a> below.
            </p>
          </aside>
        </div>
      </section>

      {/* ───────────── 3. What's included ───────────── */}
      <section id="included" aria-labelledby="included-heading" className={`${SECTION} border-y border-gray-100 bg-[#faf9f7]`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="included-heading" eyebrow="Inside the template">What Is Included in Our SRS Template?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The template covers the components below. The right-hand column shows where each one sits in the Word file. Not every project
              needs every component: a small internal tool may need a few pages, while a regulated enterprise system needs more depth.
              Adapt the document to your software’s complexity, domain and delivery model.
            </p>
          </div>
          <DataTable
            caption="SRS template components, their purpose and their location in the Word file"
            headers={["Component", "What it is used for", "Where it is in the template"]}
            rows={COMPONENTS.map((c, i) => [`${i + 1}. ${c.name}`, c.use, c.where])}
            minWidth="min-w-[760px]"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200">
              <h3 className={H3}>Also in the file</h3>
              <ul className="mt-4 space-y-2.5">
                {EXTRAS.map((x) => (
                  <li key={x} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                    <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />{x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200">
              <h3 className={H3}>Good to know before you start</h3>
              <p className="mt-4 text-sm leading-relaxed text-gray-700">
                Purple guidance notes explain what to write in each section, gray placeholders show what to replace, and example rows
                show the expected level of detail. Delete the sections you do not need. Appendix A is a fully worked example you can
                copy from, and the privacy section lists US laws to check with your legal adviser.
              </p>
              <DownloadLink template={t} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
                Download the Word template<span className="sr-only"> ({size})</span>
              </DownloadLink>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── 4. Functional vs non-functional ───────────── */}
      <section id="fr-vs-nfr" aria-labelledby="fr-vs-nfr-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="fr-vs-nfr-heading" eyebrow="Requirement types">Functional vs Non-Functional Requirements</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Functional requirements describe what the system must do. Non-functional requirements describe how well it must do it. Both
              belong in an SRS, in separate sections, and both need to be testable.
            </p>
          </div>
          <div className="mt-8">
            <ComparisonTable
              labelledBy="fr-vs-nfr-heading"
              headers={[{ label: "Aspect" }, { label: "Functional requirements", dot: "#AF00E8" }, { label: "Non-functional requirements", dot: "#0F9F94" }]}
              rows={FR_NFR_ROWS}
            />
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className={H3}>Functional requirement examples</h3>
              <p className="mt-2 text-sm text-gray-600">Adapt the wording to your system.</p>
              <TermList items={FR_EXAMPLES} />
            </div>
            <div>
              <h3 className={H3}>Non-functional requirement examples</h3>
              <p className="mt-2 text-sm text-gray-600">Set the actual numbers with your team, based on expected load, risk and budget.</p>
              <TermList items={NFR_EXAMPLES} />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── 5. Example ───────────── */}
      <section id="example" aria-labelledby="example-heading" className={`${SECTION} border-y border-gray-100 bg-[#faf9f7]`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="example-heading" eyebrow="Worked example">SRS Template Example: Online Appointment Booking Platform</SectionHeading>
          </div>

          <div className="mt-8 space-y-10">
            <div className="max-w-3xl">
              <h3 className={H3}>Project overview</h3>
              <p className={`mt-3 ${P}`}>{EXAMPLE.overview}</p>
            </div>

            <div>
              <h3 className={H3}>Project objectives</h3>
              <p className="mt-2 text-sm text-gray-600">Record a baseline before launch so the target can be measured.</p>
              <DataTable caption="Example project objectives" headers={["ID", "Goal", "Success measure", "Baseline", "Target"]} rows={EXAMPLE.objectives} />
            </div>

            <div>
              <h3 className={H3}>User roles</h3>
              <DataTable caption="Example user roles" headers={["Role", "Main tasks", "Permissions"]} rows={EXAMPLE.roles} />
            </div>

            <div>
              <h3 className={H3}>Functional requirements</h3>
              <p className="mt-2 text-sm text-gray-600">Priorities use MoSCoW: Must, Should, Could, Won’t (this time).</p>
              <DataTable caption="Example functional requirements" headers={["ID", "Requirement", "Priority", "Acceptance criteria"]} rows={EXAMPLE.functional} minWidth="min-w-[820px]" />
            </div>

            <div>
              <h3 className={H3}>Non-functional requirements</h3>
              <DataTable caption="Example non-functional requirements" headers={["ID", "Category", "Requirement", "How it will be verified"]} rows={EXAMPLE.nonFunctional} minWidth="min-w-[820px]" />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200">
                <h3 className={H3}>System constraints</h3>
                <ul className="mt-4 space-y-2.5">
                  {EXAMPLE.constraints.map((c) => (
                    <li key={c} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />{c}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200">
                <h3 className={H3}>Release acceptance criteria</h3>
                <ul className="mt-4 space-y-2.5">
                  {EXAMPLE.acceptance.map((c) => (
                    <li key={c} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                      <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9F94]" />{c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── 6 + 7. Who should use it / benefits ───────────── */}
      <section aria-labelledby="who-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="who-heading" eyebrow="Audience">Who Should Use an SRS Template?</SectionHeading>
          <p className={`mt-6 max-w-3xl ${P}`}>
            Anyone who needs to agree what software should do before money is spent building it. Each group uses the document at different
            points: during planning to set scope, during development as the reference, during review to check progress, and at delivery to
            confirm acceptance.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((a) => (
              <li key={a.who} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{a.who}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{a.text}</p>
              </li>
            ))}
          </ul>

          <h2 id="benefits-heading" className="section-h2 mt-16">Benefits of Using an SRS Document</h2>
          <p className={`mt-5 max-w-3xl ${P}`}>
            An SRS does not remove every project risk or guarantee delivery, but it makes the most common sources of trouble, such as unclear
            scope, assumed features and disputed sign-off, visible early, while they are still cheap to fix.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-labelledby="benefits-heading">
            {BENEFITS.map((b) => (
              <li key={b.title} className="rounded-2xl bg-[#faf5fd] p-5 ring-1 ring-[#AF00E8]/15">
                <h3 className="flex items-center gap-2 font-bold text-[#1a1a1a]">
                  <RiCheckLine aria-hidden="true" className="h-4 w-4 shrink-0 text-[#AF00E8]" />{b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── 8. How to write ───────────── */}
      <section id="how-to-write" aria-labelledby="how-to-write-heading" className={`${SECTION} border-y border-gray-100 bg-[#faf9f7]`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14`}>
          <div>
            <SectionHeading id="how-to-write-heading" eyebrow="Step by step">How to Write a Software Requirements Specification</SectionHeading>
            <ol className="mt-8 space-y-5">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#7a1fa2] ring-1 ring-[#AF00E8]/25">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-[#1a1a1a]">{s.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-gray-700">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="space-y-5 self-start lg:sticky lg:top-24">
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className={H3}>Want more detail?</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                Our <Link href="/resources/guides/software-requirements-specification-guide" className={BODY_LINK}>step-by-step guide to writing an SRS</Link> covers
                elicitation techniques and common mistakes. For a quick first draft, try the <Link href="/resources/free-tools/software-requirements-generator" className={BODY_LINK}>software requirements generator</Link>.
              </p>
            </div>
            <div className="rounded-3xl bg-[#1a1022] p-6 text-white">
              <p className="text-sm font-semibold">Follow along in the template</p>
              <p className="mt-2 text-sm text-gray-300">Each step maps to a section of the Word file.</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download SRS Template<span className="sr-only"> ({format.short}, {size})</span>
              </DownloadLink>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── 9. Best practices ───────────── */}
      <section id="best-practices" aria-labelledby="best-practices-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="best-practices-heading" eyebrow="Quality">Best Practices for Writing SRS Documents</SectionHeading>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {PRACTICES.map((p) => (
              <li key={p} className="flex gap-2.5 text-[15px] leading-relaxed text-gray-700">
                <RiCheckLine aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#AF00E8]" />{p}
              </li>
            ))}
          </ul>
          <h3 className={`${H3} mt-12`}>Vague vs measurable requirements</h3>
          <p className="mt-2 max-w-3xl text-sm text-gray-600">Vague words such as “fast”, “easy” and “flexible” mean different things to different people. Replace them with something a tester can check.</p>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-gray-200" tabIndex={0} role="region" aria-label="Vague requirements and clearer rewrites">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <caption className="sr-only">Vague requirements and clearer rewrites</caption>
              <thead>
                <tr className="bg-[#faf5fd]">
                  <th scope="col" className="px-4 py-3 font-semibold text-gray-900"><span className="inline-flex items-center gap-1.5"><RiCloseLine aria-hidden="true" className="h-4 w-4 text-[#c2410c]" />Vague</span></th>
                  <th scope="col" className="px-4 py-3 font-semibold text-gray-900"><span className="inline-flex items-center gap-1.5"><RiCheckLine aria-hidden="true" className="h-4 w-4 text-[#0F9F94]" />Clear and testable</span></th>
                </tr>
              </thead>
              <tbody>
                {VAGUE_VS_CLEAR.map(([v, c]) => (
                  <tr key={v} className="border-t border-gray-100 align-top">
                    <td className="px-4 py-3 text-gray-600">{v}</td>
                    <td className="px-4 py-3 text-gray-800">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ───────────── 10. Document comparison ───────────── */}
      <section id="documents" aria-labelledby="documents-heading" className={`${SECTION} border-y border-gray-100 bg-[#faf9f7]`}>
        <div className={WRAP}>
          <SectionHeading id="documents-heading" eyebrow="Comparison">SRS Template vs Other Software Documents</SectionHeading>
          <p className={`mt-6 max-w-3xl ${P}`}>
            These documents answer different questions and are not interchangeable. Smaller projects often combine some of them; for example,
            many teams fold the FRD into the SRS. Larger or regulated projects usually keep them separate.
          </p>
          <div className="mt-8">
            <ComparisonTable
              labelledBy="documents-heading"
              headers={[{ label: "Document" }, { label: "Purpose" }, { label: "Usually written by" }, { label: "When" }, { label: "Main readers" }]}
              rows={DOC_ROWS}
              minWidth="min-w-[960px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── 11. Lifecycle ───────────── */}
      <section aria-labelledby="lifecycle-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="lifecycle-heading" eyebrow="Across the SDLC">How SRS Documentation Supports Software Development</SectionHeading>
          <p className={`mt-6 max-w-3xl ${P}`}>
            An approved SRS is a reference for the whole software development lifecycle, not a document that is filed after kickoff. Each
            stage draws on different sections.
          </p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LIFECYCLE.map((l, i) => (
              <li key={l.stage} className="rounded-2xl border border-gray-200 bg-white p-5">
                <span className="text-xs font-bold text-[#7a1fa2]">Stage {i + 1}</span>
                <h3 className="mt-1 font-bold text-[#1a1a1a]">{l.stage}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{l.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-gray-600">
            To connect requirements with testing, record requirement IDs in the <Link href="/resources/templates/test-case-and-defect-log-template" className={BODY_LINK}>test case and defect log template</Link>.
          </p>
        </div>
      </section>

      {/* ───────────── 12. Download ───────────── */}
      <section id="download" aria-labelledby="download-heading" className="scroll-mt-24 px-5 pb-14 sm:px-8 lg:pb-20">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#2a0b3a] via-[#1a0d24] to-[#0d0a12] px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#AF00E8]/40 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 id="download-heading" className="text-[30px] font-bold leading-[38px] lg:text-[40px] lg:leading-[48px]" style={{ fontFamily: "Garamond, serif" }}>
                Download the SRS Template
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                You get one editable Word document with 19 sections, ready-made tables, example rows, purple guidance notes, a traceability matrix and a fully worked example.
                It suits web applications, internal business systems, customer portals and SaaS products, from a short startup brief to a
                detailed enterprise specification.
              </p>
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-gray-400">How to use it on a new project</h3>
              <ol className="mt-3 space-y-2 text-sm text-gray-200">
                {[
                  "Fill in the document details on the cover page, then complete sections 1 to 4: goals, scope, stakeholders and users shape everything else.",
                  "Delete sections that do not apply and add any your organization needs.",
                  "Replace the example rows and currency, and update the privacy references for your jurisdiction.",
                  "Review the draft with users, developers and testers, approve version 1.0 and log changes after that.",
                ].map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:p-8">
              <p className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                  <RiFileWord2Line aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" />
                </span>
                <span className="text-sm">
                  <span className="block font-semibold">{t.file}</span>
                  <span className="text-gray-400">{format.label} · {size}</span>
                </span>
              </p>
              <DownloadLink
                template={t}
                className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Download Software Requirements Specification Template (Word)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <p className="mt-6 flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                  <RiFileTextLine aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" />
                </span>
                <span className="text-sm">
                  <span className="block font-semibold">{PDF_FILE}</span>
                  <span className="text-gray-400">PDF (.pdf) · {pdfSize} · for reading and printing</span>
                </span>
              </p>
              <PdfLink className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download PDF Version<span className="sr-only"> of the SRS template, {pdfSize}</span>
              </PdfLink>
              <p className="mt-4 text-xs leading-relaxed text-gray-400">
                Free, no sign-up or email required. Choose Word to fill in the template; the PDF is the same document for reading,
                sharing and printing. The Word file opens in {format.opensIn.replace(/\.$/, "")}. Free to use and adapt, including
                commercially (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-white">license</Link>).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── 13 + 14. Related resources, services, why ClickMasters ───────────── */}
      <section aria-labelledby="related-heading" className={`${SECTION} border-t border-gray-100`}>
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading id="related-heading" eyebrow="Keep going">Related Resources</SectionHeading>
            <ul className="mt-8 divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-white">
              {RELATED_RESOURCES.map((r) => (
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
            <Link href={TEMPLATES_BASE} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#AF00E8] hover:text-[#7a1fa2]">
              All free templates<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div>
            <SectionHeading id="why-heading" eyebrow="Development partner">Why Work With ClickMasters Artificial Intelligence Company?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A requirements document is only useful if someone turns it into working software. ClickMasters designs and builds custom
              software and AI solutions, and we can start from an SRS you have written, help you complete one during discovery, or review
              an existing draft for gaps before you request estimates.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.href} className="rounded-2xl border border-gray-200 bg-white p-4">
                  <Link href={s.href} className="group inline-flex items-center gap-1.5 font-semibold text-[#1a1a1a] hover:text-[#7a1fa2]">
                    {s.title}<RiArrowRightUpLine aria-hidden="true" className="h-4 w-4 text-[#AF00E8]" />
                  </Link>
                  <p className="mt-1 text-sm text-gray-600">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── 15. FAQ ───────────── */}
      <FaqSection
        title="SRS Template FAQs"
        intro="Short answers to common questions about software requirements specifications and how to use this template."
        faqs={FAQS}
      />

      <FinalCta
        title="Have Requirements Ready"
        titleAccent="to Build?"
        body={{ text: "Share your SRS, or a rough outline of what you need, and we will help you turn it into a plan for [[link]].", link: { anchor: "custom software development", href: "/services/software-development/custom-software-development" } }}
        primaryCta={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryCta={{ label: "More Free Templates", href: TEMPLATES_BASE }}
      />

      {/* Mobile: keep the download one tap away. */}
      <div className="sticky bottom-0 z-30 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="grid grid-cols-[1.4fr_1fr] gap-2">
          <DownloadLink template={t} className={`${BTN_PRIMARY} w-full px-3`}>
            Word<span className="text-white/80"> · {size}</span><span className="sr-only"> download of the SRS template</span>
          </DownloadLink>
          <PdfLink className={`${BTN_SECONDARY} w-full px-3`}>
            PDF<span className="sr-only"> download of the SRS template, {pdfSize}</span>
          </PdfLink>
        </div>
      </div>
    </>
  );
}

