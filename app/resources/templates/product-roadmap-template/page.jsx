// /resources/templates/product-roadmap-template
// Dedicated, long-form page for the product roadmap workbook (Dec 2026 SEO task, British English).
// A static segment takes precedence over ../[slug], which skips this slug. The download is the
// shared DownloadLink (Excel only). Copy lives in ./content.ts.
import Link from "next/link";
import {
  RiArrowRightLine, RiArrowRightUpLine, RiCheckLine, RiCloseLine, RiTable2,
} from "../../../Components/icons";

import Breadcrumbs from "../../../Components/Breadcrumbs";
import JsonLd from "../../../Components/JsonLd";
import { WRAP, SectionHeading, BODY_LINK } from "../../../Components/ServicePageUI";
import { ComparisonTable, FaqSection, FinalCta, faqPageJsonLd } from "../../../Components/ServicePageSections";
import { absoluteUrl, detailPageMetadata, templateJsonLd } from "../../../lib/site";
import { DownloadLink, TemplateCover } from "../_components/TemplateParts";
import { FORMATS, TEMPLATES_BASE, TEMPLATES_UPDATED, findTemplate, templatePath } from "../_data/templates";
import { fileSize } from "../_lib/files";
import {
  AUDIENCES, BACKLOG_ROWS, ELEMENTS, EXAMPLES, FAQS, NOT_INCLUDED, PLAN_ROWS, PRACTICES, RELATED, ROADMAP_SEO,
  SERVICES, SHEETS, STEPS, TOC, TYPES,
} from "./content";

const SLUG = "product-roadmap-template";
const t = findTemplate(SLUG);
const PATH = templatePath(t);

export const metadata = detailPageMetadata({
  path: PATH, title: ROADMAP_SEO.title, description: ROADMAP_SEO.description, ogTitle: ROADMAP_SEO.ogTitle,
});

const P = "text-[15px] leading-relaxed text-gray-700 lg:text-base";
const H3 = "text-lg font-bold text-[#1a1a1a]";
const SECTION = "scroll-mt-24 py-14 lg:py-20";
const ALT = "border-y border-gray-100 bg-[#faf9f7]";
const BTN_PRIMARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#AF00E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9b1fe0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF00E8]";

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

export default function ProductRoadmapTemplatePage() {
  const format = FORMATS[t.format];
  const size = fileSize(t.file);
  const crumbs = [
    { name: "Resources", path: "/resources" },
    { name: "Free Templates", path: TEMPLATES_BASE },
    { name: ROADMAP_SEO.h1, path: PATH },
  ];

  const base = templateJsonLd({
    path: PATH, name: t.title, description: ROADMAP_SEO.description, encodingFormat: format.mime,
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
        name: `${ROADMAP_SEO.title} | ClickMasters`,
        description: ROADMAP_SEO.description,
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
              {ROADMAP_SEO.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-700 lg:text-[17px]">
              A product roadmap shows where a product is heading, why its priorities are in that order and how the work is expected
              to progress. This template is for product managers, founders and software teams who need to share that direction
              with leadership, developers and customers, without promising dates they cannot yet support.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
              The Excel workbook links each initiative to a strategic objective, a theme and a success measure, places it in Now,
              Next or Later, and builds a quarterly timeline, release list and summary from the same data.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <DownloadLink template={t} className={BTN_PRIMARY}>
                Download Template (Excel)<span className="sr-only">, {size}</span>
              </DownloadLink>
              <a href="#include" className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-[#AF00E8]/30 bg-white px-6 py-3 text-sm font-semibold text-[#7a1fa2] hover:border-[#AF00E8]/60">
                See what’s included<RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-xs text-gray-500">
              {format.label}, {size} · Free, no sign-up · Commercial use allowed (<Link href={`${TEMPLATES_BASE}#licence`} className="underline underline-offset-2 hover:text-[#7a1fa2]">licence</Link>)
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
                {[["9", "sheets"], ["3", "horizons"], ["8", "quarter timeline"]].map(([n, l]) => (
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
      <section id="what-is" aria-labelledby="what-is-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14`}>
          <div className="max-w-3xl">
            <SectionHeading id="what-is-heading" eyebrow="The basics">What Is a Product Roadmap?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A product roadmap is a shared, high-level view of a product’s direction over time: the problems it will tackle, in
              what order and why. In product management it is the bridge between business objectives and development work. Leaders
              see how product investment supports strategy; development teams see why upcoming work matters; sales and support know
              what to expect, and what not to promise.
            </p>
            <p className={`mt-4 ${P}`}>
              Because it is shared with so many people, a roadmap is as much a communication tool as a plan. A good one makes
              trade-offs visible and is honest about uncertainty: near-term work is specific, later work is direction rather than
              commitment.
            </p>
          </div>
          <aside className="self-start rounded-3xl border border-gray-200 bg-white p-6">
            <h3 className={H3}>Roadmap or MVP plan?</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              An{" "}
              <Link href="/resources/templates/mvp-development-planning-template" className={BODY_LINK}>MVP development plan</Link>{" "}
              decides what to build first and how to validate it. A product roadmap takes over from there: where the product goes
              next, and in what order.
            </p>
          </aside>
        </div>
      </section>

      {/* ───────────── What to include ───────────── */}
      <section id="include" aria-labelledby="include-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="include-heading" eyebrow="Roadmap format">What Should a Product Roadmap Include?</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The first two columns describe elements generally recommended for a product roadmap. The third shows where each is
              covered in this template’s Excel workbook.
            </p>
          </div>
          <DataTable
            caption="Recommended product roadmap elements and where the template covers them"
            headers={["Element", "Why it matters", "In this template"]}
            rows={ELEMENTS}
            minWidth="min-w-[820px]"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200">
              <h3 className={H3}>The nine sheets</h3>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                <div><dt className="font-semibold text-[#1a1a1a]">About</dt><dd className="text-gray-600">Purpose, how to use the workbook and good practice.</dd></div>
                {SHEETS.map((s) => (
                  <div key={s.name}><dt className="font-semibold text-[#1a1a1a]">{s.name}</dt><dd className="text-gray-600">{s.text}</dd></div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-gray-500">
                Dropdowns, colour coding and notes on column headings are built in. Examples describe FieldDesk, a
                field-service SaaS product, to replace with your own.
              </p>
            </div>
            <div className="self-start rounded-2xl border border-dashed border-gray-300 bg-white p-6">
              <h3 className={H3}>Not included</h3>
              <ul className="mt-4 space-y-2.5">
                {NOT_INCLUDED.map((x) => (
                  <li key={x} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                    <RiCloseLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />{x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── How to use ───────────── */}
      <section id="how-to" aria-labelledby="how-heading" className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14`}>
          <div>
            <SectionHeading id="how-heading" eyebrow="Step by step">How to Use This Product Roadmap Template</SectionHeading>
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
              <p className="text-sm font-semibold">Start from the worked example</p>
              <p className="mt-2 text-sm text-gray-300">The workbook includes a complete example roadmap to adapt.</p>
              <DownloadLink template={t} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa]">
                Download Template<span className="sr-only"> (Excel, {size})</span>
              </DownloadLink>
            </div>
            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h3 className={H3}>Scoring features first?</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                The <Link href="/resources/templates/feature-prioritisation-rice-template" className={BODY_LINK}>RICE feature prioritisation template</Link> helps
                rank candidate features before they go on the roadmap.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────────── Examples ───────────── */}
      <section id="examples" aria-labelledby="examples-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="examples-heading" eyebrow="Worked examples">Product Roadmap Examples</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Each product roadmap example is shown in the Now / Next / Later format the template uses.
            </p>
          </div>
          <ul className="mt-8 grid gap-5 lg:grid-cols-2">
            {EXAMPLES.map((e) => (
              <li key={e.title} className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className={H3}>{e.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{e.context}</p>
                <dl className="mt-4 space-y-2 text-sm">
                  {[["Now", e.now, "bg-[#f3e8ff] text-[#7a1fa2]"], ["Next", e.next, "bg-[#e0f2fe] text-[#075985]"], ["Later", e.later, "bg-gray-100 text-gray-700"]].map(([k, v, c]) => (
                    <div key={k} className="grid grid-cols-[64px_1fr] items-start gap-3">
                      <dt className={`rounded-full px-2 py-0.5 text-center text-xs font-semibold ${c}`}>{k}</dt>
                      <dd className="text-gray-700">{v}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Types ───────────── */}
      <section id="types" aria-labelledby="types-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="types-heading" eyebrow="Formats">Types of Product Roadmaps</SectionHeading>
            <p className={`mt-6 ${P}`}>
              Most teams combine approaches: for example a Now / Next / Later roadmap organised by theme, with target quarters for
              the near term. The right-hand column shows how far the template supports each.
            </p>
          </div>
          <DataTable
            caption="Types of product roadmap, when to use them and template support"
            headers={["Type", "When it is useful", "In this template"]}
            rows={TYPES.map((x) => [x.name, x.when, x.support])}
            minWidth="min-w-[760px]"
          />
          <p className="mt-4 text-sm text-gray-600">
            The Timeline sheet is a quarterly view, not a day-by-day Gantt chart. For detailed scheduling, use a delivery plan.
          </p>
        </div>
      </section>

      {/* ───────────── vs backlog ───────────── */}
      <section id="vs-backlog" aria-labelledby="backlog-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="backlog-heading" eyebrow="Comparison">Product Roadmap vs Product Backlog</SectionHeading>
            <p className={`mt-6 ${P}`}>
              The roadmap sets strategic direction, outcomes and priorities; the backlog holds the detailed work items that deliver
              them. Keeping them separate stops the roadmap filling with tasks and keeps the backlog focused on what is next.
            </p>
          </div>
          <div className="mt-8">
            <ComparisonTable
              labelledBy="backlog-heading"
              headers={[{ label: "Aspect" }, { label: "Product roadmap", dot: "#AF00E8" }, { label: "Product backlog", dot: "#0F9F94" }]}
              rows={BACKLOG_ROWS}
              minWidth="min-w-[700px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── vs development plan ───────────── */}
      <section id="vs-plan" aria-labelledby="plan-heading" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-3xl">
            <SectionHeading id="plan-heading" eyebrow="Comparison">Product Roadmap vs Product Development Plan</SectionHeading>
            <p className={`mt-6 ${P}`}>
              A roadmap communicates direction and priorities across the whole product. When an initiative moves into delivery, a
              development plan sets out the execution: tasks, estimates, resources and schedule. For a significant initiative,
              a{" "}
              <Link href="/resources/templates/software-project-scope-document-template" className={BODY_LINK}>project scope document</Link>{" "}
              and a{" "}
              <Link href="/resources/templates/software-architecture-document-template" className={BODY_LINK}>software architecture document</Link>{" "}
              often sit between the two.
            </p>
          </div>
          <div className="mt-8">
            <ComparisonTable
              labelledBy="plan-heading"
              headers={[{ label: "Aspect" }, { label: "Product roadmap", dot: "#AF00E8" }, { label: "Development plan", dot: "#0F9F94" }]}
              rows={PLAN_ROWS}
              minWidth="min-w-[700px]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── Best practices ───────────── */}
      <section id="best-practices" aria-labelledby="practices-heading" className={`${SECTION} ${ALT}`}>
        <div className={WRAP}>
          <SectionHeading id="practices-heading" eyebrow="Quality">Best Practices for Maintaining a Product Roadmap</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRACTICES.map((p) => (
              <li key={p.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#1a1a1a]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{p.text}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 max-w-3xl ${P}`}>
            The workbook supports several of these directly: the Summary sheet flags Now items with no owner, items with no
            success measure and Later items with dates, and the Change log records what changed and who was told.
          </p>
        </div>
      </section>

      {/* ───────────── Audiences ───────────── */}
      <section aria-labelledby="who-heading" className={SECTION}>
        <div className={WRAP}>
          <SectionHeading id="who-heading" eyebrow="Audience">Who Should Use a Product Roadmap Template?</SectionHeading>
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
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 id="download-heading" className="text-[30px] font-bold leading-[38px] lg:text-[40px] lg:leading-[48px]" style={{ fontFamily: "Garamond, serif" }}>
                Download the Product Roadmap Template
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                One Excel workbook ({format.label}) with nine sheets, a worked example to replace and an automatic summary. It
                opens in {format.opensIn.replace(/\.$/, "")}.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-gray-200">
                {["Strategy: vision, objectives and themes", "Roadmap: Now / Next / Later with outcomes, owners and confidence", "Timeline, releases and milestones from the same data", "Change log, summary and health checks"].map((x) => (
                  <li key={x} className="flex gap-2.5"><RiCheckLine aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />{x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:p-8">
              <p className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><RiTable2 aria-hidden="true" className="h-6 w-6 text-[#e9c2ff]" /></span>
                <span className="min-w-0 text-sm"><span className="block break-all font-semibold">{t.file}</span><span className="text-gray-400">{format.label} · {size}</span></span>
              </p>
              <DownloadLink template={t} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-[#7a1fa2] hover:bg-[#f7effa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Download Product Roadmap Template (Excel)<span className="sr-only">, {size}</span>
              </DownloadLink>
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
            <SectionHeading id="help-heading" eyebrow="From roadmap to delivery">Building What Comes Next</SectionHeading>
            <p className={`mt-6 ${P}`}>
              When roadmap items move into delivery, ClickMasters can help through its{" "}
              <Link href="/services/software-development" className={BODY_LINK}>software development services</Link>, from
              scoping an initiative to building and releasing it.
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
        intro="Short answers to common questions about product roadmaps and this template."
        faqs={FAQS}
      />

      <FinalCta
        title="Planning the Next Stage"
        titleAccent="of Your Product?"
        body={{ text: "Tell us what is on your roadmap, and we will help you scope and deliver it with our [[link]] team.", link: { anchor: "custom software development", href: "/services/software-development/custom-software-development" } }}
        primaryCta={{ label: "Discuss Your Roadmap", href: "/contact" }}
        secondaryCta={{ label: "More Free Templates", href: TEMPLATES_BASE }}
      />

      <div className="sticky bottom-0 z-30 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <DownloadLink template={t} className={`${BTN_PRIMARY} w-full`}>
          Download Excel Template<span className="text-white/80"> · {size}</span>
        </DownloadLink>
      </div>
    </>
  );
}
