// /resources/templates/mvp-development-planning-template
// Dedicated, long-form page for the MVP planning template (Dec 2026 SEO task, British English).
// A static segment takes precedence over ../[slug], which skips this slug. The Word download comes
// from the shared template data (DownloadLink); the PDF is the same document. Copy lives in ./content.ts.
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
  AUDIENCES, COMPARE, COMPONENTS, COST_FACTORS, FAQS, METRICS, MISTAKES, MOSCOW, MVP_POINTS, MVP_SEO, PDF_FILE,
  PLAN_AREAS, RELATED, ROADMAP, SCOPE_IN, SCOPE_LATER, SERVICES, STEPS, TOC, USE_STEPS,
} from "./content";

const SLUG = "mvp-development-planning-template";
const t = findTemplate(SLUG);
const PATH = templatePath(t);
const PDF_HREF = `${FILES_BASE}/${PDF_FILE}`;

export const metadata = detailPageMetadata({
  path: PATH, title: MVP_SEO.title, description: MVP_SEO.description, ogTitle: MVP_SEO.ogTitle,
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

export default function MvpTemplatePage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const pdfSize = fileSize(PDF_FILE);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: t.title, path: PATH },
  ];

  const base = templateJsonLd({
    path: PATH, name: t.title, description: MVP_SEO.description, encodingFormat: format.mime,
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
        name: `${MVP_SEO.title} | ClickMasters`,
        description: MVP_SEO.description,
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
            <Link href={`${TEMPLATES_BASE}#saas`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#7a1fa2] ring-1 ring-[#AF00E8]/20 hover:ring-[#AF00E8]/50">
              SaaS &amp; Startup Templates
            </Link>
            <h1 id="hero-heading" className="mt-5 text-[34px] font-bold leading-[40px] text-[#1a1a1a] sm:text-[46px] sm:leading-[52px]" style={{ fontFamily: "Garamond, serif" }}>
              MVP Development Planning Template
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              A minimum viable product (MVP) is the smallest version of a product that real people can use and that tests whether
              your idea is worth building further. Validating first, before funding a complete product, means you spend on what
              users actually need. Good MVP planning defines that first release: clear objectives, a strictly prioritised feature
              list, firm scope boundaries and an agreed way to measure success.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
              This template turns those decisions into a 19-section plan your team, investors and developers can work from, with a
              fully worked example of a booking app.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download Template (Word)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <PdfLink className={BTN_SECONDARY}>
                Download PDF<span className="sr-only"> version of the MVP development planning template, {pdfSize}</span>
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
                {[["19", "sections"], ["MoSCoW", "prioritisation"], ["8", "success measures"]].map(([n, l]) => (
                  <li key={l} className="rounded-xl bg-[#faf5fd] px-2 py-2">
                    <span className="block text-lg font-bold text-[#7a1fa2]">{n}</span>
                    <span className="text-[11px] text-gray-600">{l}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500">Version 2.0 (UK edition), December 2026. A4, 23 pages. Opens in {format.opensIn.replace(/\.$/, "")}.</p>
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

      {/* ───────────── What is an MVP ───────────── */}
      <section id="what-is" aria-labelledby="what-is-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="what-is-heading" eyebrow="The basics">What Is a Minimum Viable Product (MVP)?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              An MVP is a deliberately scoped first version of a product, built to test the most important assumptions behind it
              with real users. It is not an unfinished or low-quality product: what it does, it does reliably. It simply does less,
              so that the team learns sooner and spends less before knowing whether the idea works.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MVP_POINTS.map((m) => (
              <li key={m.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{m.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── What is a planning template ───────────── */}
      <section id="planning-template" aria-labelledby="pt-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div className="max-w-3xl">
            <SectionHeading id="pt-heading" eyebrow="The document">What Is an MVP Development Planning Template?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              An MVP development planning template is a structured document that takes an idea to a plan for its first release. It
              records why the product should exist, who it is for, what the first version must prove, what it will and will not
              include, how it will be built and launched, and how you will know whether it worked.
            </p>
            <p className={`mt-4 ${P}`}>
              It differs from a full{" "}
              <Link href="/resources/templates/software-project-scope-document-template" className={BODY_LINK}>project scope document</Link>,
              which fixes the deliverables of a whole project. An MVP plan is about learning: it is built around hypotheses and
              expects the scope of later releases to change with what users show you.
            </p>
          </div>
          <aside className="self-start rounded-3xl border border-gray-200 bg-white p-6">
            <h3 className={H3}>What an MVP plan organises</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {PLAN_AREAS.map((a) => <Check key={a}>{a}</Check>)}
            </ul>
            <p className="mt-4 text-xs text-gray-500">All ten have their own section in this template.</p>
          </aside>
        </div>
      </section>

      {/* ───────────── Included ───────────── */}
      <section id="included" aria-labelledby="included-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="included-heading" eyebrow="Inside the template">What Is Included in This MVP Development Planning Template?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The file is a Word document with 19 sections and two appendices. Each has guidance notes and example rows to
              replace. Everything listed below is in the file; the right-hand column shows where.
            </p>
          </div>
          <DataTable
            caption="MVP planning template contents and where they are"
            headers={["What it covers", "Where it is in the template"]}
            rows={COMPONENTS.map((c) => [c.name, c.where])}
            minWidth="min-w-[620px]"
          />
          <p className="mt-4 text-sm text-gray-600">
            Personas, timelines and budgets are structured placeholders: the template does not include prices or delivery times,
            because those depend on your scope.
          </p>
        </div>
      </section>

      {/* ───────────── Step by step ───────────── */}
      <section id="how-to" aria-labelledby="how-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14`}>
          <div>
            <SectionHeading id="how-heading" eyebrow="Step by step">How to Create an MVP Development Plan Step by Step</SectionHeading>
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
            <div className="rounded-3xl bg-[#1a1022] p-6 text-white">
              <p className="text-sm font-semibold">Follow along in the template</p>
              <p className="mt-2 text-sm text-gray-300">Each step has its own section, with the TrimTime example in Appendix A.</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download Template<span className="sr-only"> (Word, {size})</span>
              </DownloadLink>
            </div>
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className={H3}>Building a SaaS product?</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                Our guide on <Link href="/resources/guides/how-to-build-a-saas-mvp" className={BODY_LINK}>how to build a SaaS MVP</Link> covers
                the technical foundations in more depth.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── Prioritisation ───────────── */}
      <section id="prioritisation" aria-labelledby="prio-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="prio-heading" eyebrow="MVP feature prioritisation">MVP Feature Prioritisation: What Should You Build First?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Essential features are the ones the core journey cannot work without, or that a key hypothesis cannot be tested
              without. Everything else is optional for now. MoSCoW is one useful way to sort them: Must have, Should have, Could
              have and Won’t have this time. The example below is for a booking app; your priorities depend on your own
              product, users and business model.
            </p>
          </div>
          <DataTable
            caption="MoSCoW prioritisation with a booking app example"
            headers={["Priority", "Meaning", "Booking app example"]}
            rows={MOSCOW.map((m) => [m.level, m.meaning, m.examples])}
            minWidth="min-w-[680px]"
          />
          <p className={`mt-6 max-w-3xl ${P}`}>
            The template’s feature table adds a value and effort score (1–3) to each feature, which helps when two Must-haves
            compete for the same time. Items marked Won’t have this time move to the template’s Not in the MVP list, and from there
            to your <Link href="/resources/templates/product-roadmap-template" className={BODY_LINK}>product roadmap</Link>.
          </p>
        </div>
      </section>

      {/* ───────────── Scope ───────────── */}
      <section id="scope" aria-labelledby="scope-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="scope-heading" eyebrow="MVP scope">MVP Scope: What to Include and What to Leave for Later</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Clear boundaries are what make an MVP small. Every feature added during the build increases cost, delivery complexity
              and time to launch, and delays the feedback the MVP exists to collect. The template records deferred items in writing,
              with what would bring each one back, and sets a simple change-control rule: a new request comes in only if something
              of similar effort goes out.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className={H3}>Include in the MVP</h3>
              <ul className="mt-4 space-y-2.5">{SCOPE_IN.map((x) => <Check key={x}>{x}</Check>)}</ul>
            </div>
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-6">
              <h3 className={H3}>Usually waits until after validation</h3>
              <ul className="mt-4 space-y-2.5">{SCOPE_LATER.map((x) => <Check key={x} tone="text-gray-400">{x}</Check>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Roadmap ───────────── */}
      <section id="roadmap" aria-labelledby="roadmap-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="roadmap-heading" eyebrow="MVP roadmap">MVP Roadmap and Development Milestones</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A practical MVP roadmap describes stages by their outcome, with exit criteria that show a stage is finished. Durations
              depend on scope and team, so agree dates only once you have a development estimate. These are the nine stages in the
              template’s roadmap table.
            </p>
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ROADMAP.map((r, i) => (
              <li key={r.stage} className="rounded-2xl border border-gray-200 bg-white p-5">
                <span aria-hidden="true" className="text-xs font-bold text-[#AF00E8]">STAGE {i + 1}</span>
                <h3 className="mt-1 font-bold text-[#1a1a1a]">{r.stage}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{r.text}</p>
              </li>
            ))}
          </ol>
          <p className={`mt-6 max-w-3xl ${P}`}>
            Before stage 4, a short{" "}
            <Link href="/resources/templates/software-architecture-document-template" className={BODY_LINK}>software architecture document</Link>{" "}
            helps record key technical decisions, and during stage 7 a{" "}
            <Link href="/resources/templates/test-case-and-defect-log-template" className={BODY_LINK}>test case and defect log</Link>{" "}
            keeps testing organised.
          </p>
        </div>
      </section>

      {/* ───────────── Cost ───────────── */}
      <section id="cost" aria-labelledby="cost-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="cost-heading" eyebrow="Budget">MVP Development Cost and Budget Planning</SectionHeading>
            <p className={`mt-6 ${P}`}>
              There is no reliable fixed price for an MVP: cost follows scope. A clearly defined scope supports a more reliable
              estimate, and lets you compare quotes on the same basis. The template’s budget section lists these drivers so you
              can brief developers precisely. For an early indication, try the{" "}
              <Link href="/resources/free-tools/software-development-cost-calculator" className={BODY_LINK}>software development cost calculator</Link>.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COST_FACTORS.map((f) => (
              <li key={f.name} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{f.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Metrics ───────────── */}
      <section id="metrics" aria-labelledby="metrics-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div>
            <SectionHeading id="metrics-heading" eyebrow="Validation">MVP Success Metrics: How to Measure Initial Validation</SectionHeading>
            <p className={`mt-6 max-w-3xl ${P}`}>
              Measures should reflect the hypotheses you set out to test and your business objectives, not whatever is easiest to
              count. Decide the target, and what you will do if you miss it, before launch.
            </p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {METRICS.map((m) => (
                <div key={m.name} className="rounded-2xl border border-gray-200 bg-white p-4">
                  <dt className="font-bold text-[#1a1a1a]">{m.name}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-gray-600">{m.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <aside className="self-start rounded-3xl border border-gray-200 bg-[#faf9f7] p-6">
            <h3 className={H3}>Decision rules in the template</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              Section 6 links each measure to a hypothesis and sets decision rules in advance: persevere if targets are met,
              investigate if activation is good but conversion is not, pivot or stop if people do not use the product.
            </p>
          </aside>
        </div>
      </section>

      {/* ───────────── MVP vs prototype vs PoC ───────────── */}
      <section id="mvp-vs-prototype" aria-labelledby="compare-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="compare-heading" eyebrow="Comparison">MVP vs Prototype vs Proof of Concept</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Use a proof of concept when you are unsure something can be built, a prototype when you need to test the design and
              journey cheaply, and an MVP when you need to know whether real users will use, and pay for, working software. Many
              products use all three, in that order.
            </p>
          </div>
          <div className="mt-8">
            <ComparisonTable
              labelledBy="compare-heading"
              headers={[{ label: "Aspect" }, { label: "MVP", dot: "#AF00E8" }, { label: "Prototype", dot: "#0F9F94" }, { label: "Proof of concept", dot: "#E3A600" }]}
              rows={COMPARE}
              minWidth="min-w-[880px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── Audiences ───────────── */}
      <section aria-labelledby="who-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="who-heading" eyebrow="Audience">Who Should Use an MVP Development Planning Template?</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
      <section id="use-template" aria-labelledby="use-heading" className={`${SECTION} ${ALT}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div>
            <SectionHeading id="use-heading" eyebrow="Practical steps">How to Use the Downloadable MVP Planning Template</SectionHeading>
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
              <li><strong className="text-[#1a1a1a]">Word (.docx):</strong> the editable template. Opens in {format.opensIn.replace(/\.$/, "")}</li>
              <li><strong className="text-[#1a1a1a]">PDF:</strong> the same content for reading, sharing and printing. It is not designed to be edited.</li>
            </ul>
            <p className="mt-4 text-xs text-gray-500">After editing headings in Word, right-click the contents list and choose Update Field.</p>
          </aside>
        </div>
      </section>

      {/* ───────────── Mistakes ───────────── */}
      <section id="mistakes" aria-labelledby="mistakes-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="mistakes-heading" eyebrow="Avoid these">Common MVP Planning Mistakes to Avoid</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
      <section id="download" aria-labelledby="download-heading" className="scroll-mt-24 px-5 pb-14 sm:px-8 lg:pb-20">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#2a0b3a] via-[#1a0d24] to-[#0d0a12] px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#AF00E8]/40 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 id="download-heading" className="text-[30px] font-bold leading-[38px] lg:text-[40px] lg:leading-[48px]" style={{ fontFamily: "Garamond, serif" }}>
                Turn Your Product Idea into a Clearly Planned MVP
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                A structured MVP plan defines the first release before development starts: what it must prove, which features are
                essential, what waits, and the milestones and measures that tell you whether it worked. It is also the brief a
                development team needs to give you a realistic estimate.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-gray-200">
                {["Problem, users and testable hypotheses", "MoSCoW feature prioritisation and a written Not in the MVP list", "Requirements, foundations, milestones and budget inputs", "Launch checklist, success measures and decision rules"].map((x) => (
                  <li key={x} className="flex gap-2.5"><RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />{x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:p-8">
              <p className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiFileWord2Line aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="min-w-0 text-sm"><span className="block break-all font-semibold">{t.file}</span><span className="text-gray-400">{format.label} · {size}</span></span>
              </p>
              <DownloadLink template={t} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download MVP Planning Template (Word)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <p className="mt-6 flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiFileTextLine aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="min-w-0 text-sm"><span className="block break-all font-semibold">{PDF_FILE}</span><span className="text-gray-400">PDF (.pdf) · {pdfSize} · for reading and printing</span></span>
              </p>
              <PdfLink className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download PDF Version<span className="sr-only"> of the MVP development planning template, {pdfSize}</span>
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
            <SectionHeading id="help-heading" eyebrow="Ready to build?">From MVP Plan to First Release</SectionHeading>
            <p className={`mt-6 ${P}`}>
              ClickMasters offers{" "}
              <Link href="/services/software-development/mvp-saas-development" className={BODY_LINK}>MVP and SaaS development</Link>:
              we can review your plan, help sharpen the scope and estimate the build.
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
        title="MVP Planning Template FAQs"
        intro="Short answers to common questions about planning a minimum viable product."
        faqs={FAQS}
      />

      <FinalCta
        title="Have a Product Idea"
        titleAccent="Ready to Test?"
        body={{ text: "Share your MVP plan with us, and we will help you scope the first release and plan the [[link]] behind it.", link: { anchor: "custom software", href: "/services/software-development/custom-software-development" } }}
        primaryCta={{ label: "Discuss Your MVP", href: "/contact" }}
        secondaryCta={{ label: "More Free Templates", href: TEMPLATES_BASE }}
      />

      <div className="sticky bottom-0 z-30 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="grid grid-cols-[1.4fr_1fr] gap-2">
          <DownloadLink template={t} className={`${BTN_PRIMARY} w-full px-3`}>
            Word<span className="text-white/80"> · {size}</span><span className="sr-only"> download of the MVP planning template</span>
          </DownloadLink>
          <PdfLink className={`${BTN_SECONDARY} w-full px-3`}>
            PDF<span className="sr-only"> download of the MVP planning template, {pdfSize}</span>
          </PdfLink>
        </div>
      </div>
    </>
  );
}
