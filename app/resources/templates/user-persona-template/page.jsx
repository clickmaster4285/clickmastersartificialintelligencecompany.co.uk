// /resources/templates/user-persona-template
// Dedicated, long-form page for the user persona template (Dec 2026 SEO task, British English).
// A static segment takes precedence over ../[slug], which skips this slug. Word download uses the
// shared DownloadLink; the PDF is a plain download link. Copy lives in ./content.ts.
import Link from "next/link";
import {
  RiArrowRightLine, RiArrowRightUpLine, RiCheckLine, RiCloseLine, RiDownload2Line, RiFileWord2Line, RiFileTextLine,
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
  AUDIENCES, ELEMENTS, EXAMPLES, FAQS, FILE_PARTS, ICP_ROWS, MISTAKES, NOT_INCLUDED, PDF_FILE, PERSONA_COVERS, PERSONA_SEO,
  RELATED, SERVICES, STEPS, TOC, TYPES, WHY,
} from "./content";

const SLUG = "user-persona-template";
const t = findTemplate(SLUG);
const PATH = templatePath(t);
const PDF_HREF = `${FILES_BASE}/${PDF_FILE}`;

export const metadata = detailPageMetadata({
  path: PATH, title: PERSONA_SEO.title, description: PERSONA_SEO.description, ogTitle: PERSONA_SEO.ogTitle,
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

export default function UserPersonaTemplatePage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const pdfSize = fileSize(PDF_FILE);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: PERSONA_SEO.h1, path: PATH },
  ];

  const base = templateJsonLd({
    path: PATH, name: t.title, description: PERSONA_SEO.description, encodingFormat: format.mime,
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
        name: `${PERSONA_SEO.title} | ClickMasters`,
        description: PERSONA_SEO.description,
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
              SaaS &amp; Startup Templates
            </Link>
            <h1 id="hero-heading" className="mt-5 text-[34px] font-bold leading-[40px] text-[#1a1a1a] sm:text-[46px] sm:leading-[52px]" style={{ fontFamily: "Garamond, serif" }}>
              {PERSONA_SEO.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              Teams often build for an imagined user, or for themselves. A user persona is a short, research-based profile of a key
              group of people who use your product: what they are trying to achieve, how they work today and what gets in their way.
              This user persona template helps product, UX and development teams turn interviews, analytics and support data into
              profiles that keep decisions focused on real needs.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
              It records the evidence behind every statement and separates assumptions to test, with a completed example for a
              sample product.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download Template (Word)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <PdfLink className={BTN_SECONDARY}>
                Download PDF<span className="sr-only"> version of the user persona template, {pdfSize}</span>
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
                {[["16", "sections"], ["1", "worked example"], ["9-point", "checklist"]].map(([n, l]) => (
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
      <section id="what-is" aria-labelledby="what-is-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <SectionHeading id="what-is-heading" eyebrow="The basics">What Is a User Persona?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A user persona is a research-informed representation of a key user group. It is given a name so that the team can
              talk about it easily, but it describes a pattern found across many real people, not one individual.
            </p>
            <p className={`mt-4 ${P}`}>
              The value of a persona comes from the evidence behind it. A profile built from invented demographics, such as an age,
              a hobby and a stock photo, feels real but can push decisions in the wrong direction. A useful persona is grounded in
              interviews, observation, analytics and support data, and says where each point comes from.
            </p>
            <p className={`mt-4 ${P}`}>
              You may also see this kind of document called a UX persona template, a user profile template or a persona worksheet.
              Whatever the name, the aim is the same: a shared, evidence-based picture of your target audience as people with goals,
              rather than a list of market segments.
            </p>
          </div>
          <div className="rounded-3xl border border-gray-200 bg-white p-6">
            <h3 className="font-bold text-[#1a1a1a]">A persona typically describes</h3>
            <ul className="mt-4 space-y-3">
              {PERSONA_COVERS.map((c) => (
                <li key={c.term} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                  <RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />
                  <span><strong className="text-[#1a1a1a]">{c.term}:</strong> {c.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Include ───────────── */}
      <section id="include" aria-labelledby="include-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="include-heading" eyebrow="Persona components">What Should a User Persona Include?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The first column lists elements commonly recommended for a user persona; the last shows where each appears in this
              template. Not every persona needs every element, and none needs sensitive personal details: include only what helps
              the team make better decisions.
            </p>
          </div>
          <DataTable
            caption="Recommended persona elements and where they appear in the template"
            headers={["Recommended element", "Why it helps", "In this template"]}
            rows={ELEMENTS}
            minWidth="min-w-[760px]"
          />
          <div className="mt-6 max-w-3xl rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="font-bold text-[#1a1a1a]">Not included in the template</h3>
            <ul className="mt-3 space-y-2">
              {NOT_INCLUDED.map((n) => (
                <li key={n} className="flex gap-2.5 text-sm text-gray-700">
                  <RiCloseLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />{n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Create ───────────── */}
      <section id="create" aria-labelledby="create-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14`}>
          <div>
            <SectionHeading id="create-heading" eyebrow="Step by step">How to Create a User Persona</SectionHeading>
            <ol className="mt-8 space-y-4">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-5">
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
            <div className="rounded-3xl bg-[#1a1022] p-6 text-white">
              <p className="text-sm font-semibold">The template follows these steps</p>
              <p className="mt-2 text-sm text-gray-300">Research foundation, persona profile, then product implications and reviews.</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download Template<span className="sr-only"> (Word, {size})</span>
              </DownloadLink>
            </div>
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-[#1a1a1a]">Privacy</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                Anonymise participants, store only what you need and follow UK GDPR and your organisation’s consent process for
                research data.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── Examples ───────────── */}
      <section id="examples" aria-labelledby="examples-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="examples-heading" eyebrow="Worked examples">User Persona Examples</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Four short personas showing how the same structure applies to different products. They are described by role and
              behaviour rather than personal traits.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {EXAMPLES.map((e) => (
              <article key={e.label} className="rounded-3xl border border-gray-200 bg-white p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#faf5fd] px-3 py-1 text-xs font-semibold text-[#7a1fa2]">{e.label}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#1a1a1a]">{e.name}</h3>
                <p className="mt-1 text-sm text-gray-600">{e.context}</p>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {[["Goals", e.goals], ["Needs", e.needs], ["Frustrations", e.frustrations], ["Expects from the product", e.expects]].map(([k, v]) => (
                    <div key={k} className="grid gap-1 sm:grid-cols-[150px_1fr]">
                      <dt className="font-semibold text-[#1a1a1a]">{k}</dt>
                      <dd className="text-gray-700">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
          <p className={`mt-6 max-w-3xl ${P}`}>
            The template’s Appendix A shows a fuller version of the first example, including evidence references, assumptions to
            validate and a separate note on the buyer.
          </p>
        </div>
      </section>

      {/* ───────────── Types ───────────── */}
      <section id="types" aria-labelledby="types-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="types-heading" eyebrow="Approaches">Types of User Personas</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The approaches overlap, and many teams start with proto-personas and replace them with research personas as evidence
              builds. Personas created without enough research reflect the team’s beliefs, so treat them as hypotheses: the template
              asks you to mark the persona type and list assumptions to validate.
            </p>
          </div>
          <DataTable
            caption="Types of user personas"
            headers={["Type", "Based on", "Useful for", "Limitation"]}
            rows={TYPES}
            minWidth="min-w-[760px]"
          />
        </div>
      </section>

      {/* ───────────── User vs buyer ───────────── */}
      <section id="buyer" aria-labelledby="buyer-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <SectionHeading id="buyer-heading" eyebrow="Different people, different goals">User Persona vs Buyer Persona</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A user persona focuses on the person who uses a product or service. A buyer persona, often called a customer persona
              in marketing, focuses on the person or group involved in the purchasing decision.
            </p>
            <p className={`mt-4 ${P}`}>
              In consumer products they are often the same person. In B2B and enterprise software they usually are not: the
              office scheduler uses the system every day, while the owner or operations director chooses and pays for it, and IT
              may approve it. Merging them produces a profile that serves neither, so the template records the buyer separately in
              section 15.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["User persona", ["Uses the product day to day", "Cares about ease, speed and getting tasks done", "Informs UX, features and onboarding"]],
              ["Buyer persona", ["Decides or approves the purchase", "Cares about cost, value, risk and fit", "Informs sales, pricing and marketing"]],
            ].map(([title, items]) => (
              <div key={title} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{title}</h3>
                <ul className="mt-3 space-y-2">
                  {items.map((i) => (
                    <li key={i} className="flex gap-2 text-sm text-gray-700"><RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#AF00E8]" />{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── ICP ───────────── */}
      <section id="icp" aria-labelledby="icp-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="icp-heading" eyebrow="People vs organisations">User Persona vs Ideal Customer Profile</SectionHeading>
            <p className={`mt-6 ${P}`}>
              An ideal customer profile (ICP) describes the type of organisation that is the best fit for a business, mainly in B2B.
              A user persona describes a representative person inside such an organisation. For a scheduling app, the
              comparison might look like this:
            </p>
          </div>
          <DataTable
            caption="User persona compared with an ideal customer profile"
            headers={["", "User persona", "Ideal customer profile (ICP)"]}
            rows={ICP_ROWS}
            minWidth="min-w-[680px]"
          />
        </div>
      </section>

      {/* ───────────── Why ───────────── */}
      <section id="why" aria-labelledby="why-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" eyebrow="User persona for product development">Why User Personas Matter in Product Development</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Personas give the whole team a shared, evidence-based picture of who they are building for. They inform decisions; they
              do not replace direct user feedback, usability testing or product analytics.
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
          <div className="mt-8 grid max-w-4xl gap-3 text-[15px] leading-relaxed text-gray-700">
            <p>
              Persona needs are a strong input when scoring features: a{" "}
              <Link href="/resources/templates/feature-prioritisation-rice-template" className={BODY_LINK}>RICE prioritisation template</Link>{" "}
              lets you estimate how many users a feature reaches and how much it helps them.
            </p>
            <p>
              The problems your primary persona faces can shape the themes and outcomes on your{" "}
              <Link href="/resources/templates/product-roadmap-template" className={BODY_LINK}>product roadmap</Link>, and knowing
              who you are building for first helps define the{" "}
              <Link href="/resources/templates/mvp-development-planning-template" className={BODY_LINK}>scope of an MVP</Link>.
            </p>
            <p>
              Once user needs are validated, they become requirements and acceptance criteria in a{" "}
              <Link href="/resources/templates/software-project-scope-document-template" className={BODY_LINK}>software project scope document</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── Mistakes ───────────── */}
      <section id="mistakes" aria-labelledby="mistakes-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="mistakes-heading" eyebrow="Avoid these">Common Mistakes When Creating User Personas</SectionHeading>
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

      {/* ───────────── Audiences ───────────── */}
      <section aria-labelledby="who-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <SectionHeading id="who-heading" eyebrow="Audience">Who Should Use a User Persona Template?</SectionHeading>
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
                Download the User Persona Template
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                An 8-page Word document with guidance notes in each section, to fill in and copy for each persona. The PDF has the
                same content for reading and printing.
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
            <SectionHeading id="help-heading" eyebrow="From research to product">Building for Your Users</SectionHeading>
            <p className={`mt-6 ${P}`}>
              When you know who you are building for, ClickMasters can help design and build it through its{" "}
              <Link href="/services/software-development/custom-software-development" className={BODY_LINK}>custom software development</Link>{" "}
              service.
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
        intro="Short answers to common questions about user personas and this template."
        faqs={FAQS}
      />

      <FinalCta
        title="Building a Product"
        titleAccent="for Real Users?"
        body={{ text: "Tell us who your users are and what they need, and we will help you plan and build it with our [[link]] team.", link: { anchor: "software development", href: "/services/software-development" } }}
        primaryCta={{ label: "Discuss Your Product", href: "/contact" }}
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
